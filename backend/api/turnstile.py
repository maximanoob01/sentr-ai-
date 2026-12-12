"""
Cloudflare Turnstile server-side siteverify helper.
"""
import json
import logging
import urllib.error
import urllib.parse
import urllib.request

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import validate_ipv46_address

logger = logging.getLogger(__name__)

SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'


def _extract_client_ip(request) -> str:
    forwarded = request.META.get('HTTP_X_FORWARDED_FOR', '')
    candidates = [ip.strip() for ip in forwarded.split(',') if ip.strip()] if forwarded else []
    remote_addr = (request.META.get('REMOTE_ADDR') or '').strip()
    if remote_addr:
        candidates.append(remote_addr)

    for candidate in candidates:
        try:
            validate_ipv46_address(candidate)
            return candidate
        except ValidationError:
            continue
    return ''


def verify_turnstile_token(request, expected_action: str | None = None) -> tuple[bool, str | None]:
    """
    Verify a Cloudflare Turnstile token via Cloudflare's siteverify API.
    When TURNSTILE_SECRET_KEY is not configured, verification is bypassed safely for local dev.
    """
    secret_key = getattr(settings, 'TURNSTILE_SECRET_KEY', '').strip()
    if not secret_key:
        if not settings.DEBUG:
            logger.warning('TURNSTILE_SECRET_KEY is not configured; bypassing Turnstile verification.')
        return True, None

    data = getattr(request, 'data', {}) or {}
    token = data.get('cf-turnstile-response')
    if token is None:
        token = data.get('turnstile_token')

    if not isinstance(token, str):
        return False, 'Security verification failed. Please complete the Turnstile check and try again.'

    token = token.strip()
    if not token or len(token) > 2048:
        return False, 'Security verification failed. Please complete the Turnstile check and try again.'

    payload = {
        'secret': secret_key,
        'response': token,
    }
    client_ip = _extract_client_ip(request)
    if client_ip:
        payload['remoteip'] = client_ip

    encoded_payload = urllib.parse.urlencode(payload).encode('utf-8')
    req = urllib.request.Request(
        SITEVERIFY_URL,
        data=encoded_payload,
        headers={'Content-Type': 'application/x-www-form-urlencoded'},
        method='POST',
    )

    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            if resp.status < 200 or resp.status >= 300:
                logger.warning('Turnstile siteverify returned HTTP %s', resp.status)
                return False, 'Security verification failed. Please try again.'
            result = json.loads(resp.read().decode('utf-8'))
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, json.JSONDecodeError, ValueError) as exc:
        logger.warning('Turnstile siteverify request failed: %s', exc)
        return False, 'Security verification failed. Please try again.'

    if not isinstance(result, dict) or result.get('success') is not True:
        logger.warning('Turnstile verification rejected: error_codes=%s', result.get('error-codes') if isinstance(result, dict) else None)
        return False, 'Security verification failed. Please complete the check and try again.'

    returned_action = (result.get('action') or '').strip()
    if expected_action and returned_action and returned_action != expected_action:
        logger.warning('Turnstile action mismatch: expected=%s got=%s', expected_action, returned_action)
        return False, 'Security verification failed for this form action.'

    allowed_hostnames = getattr(settings, 'TURNSTILE_ALLOWED_HOSTNAMES', []) or []
    if allowed_hostnames:
        returned_hostname = (result.get('hostname') or '').strip()
        if returned_hostname not in allowed_hostnames:
            logger.warning('Turnstile hostname mismatch: got=%s', returned_hostname)
            return False, 'Security verification failed for this domain.'

    return True, None
