"""
Resend API integration for automated Sentr AI email responses.
"""
import base64
import html
import json
import logging
import re
import threading
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

from django.conf import settings

logger = logging.getLogger(__name__)

RESEND_API_URL = 'https://api.resend.com/emails'
TEMPLATE_PATH = (
    Path(__file__).resolve().parent / 'templates' / 'emails' / 'contact_confirmation.html'
)
CAREER_TEMPLATE_PATH = (
    Path(__file__).resolve().parent / 'templates' / 'emails' / 'career_application.html'
)
CLOUD_ENQUIRY_TEMPLATE_PATH = (
    Path(__file__).resolve().parent / 'templates' / 'emails' / 'cloud_enquiry_confirmation.html'
)
AINDRI_DEMO_TEMPLATE_PATH = (
    Path(__file__).resolve().parent / 'templates' / 'emails' / 'aindri_demo_confirmation.html'
)
EMAIL_ASSETS_DIR = Path(__file__).resolve().parent / 'templates' / 'emails' / 'assets'


def build_contact_confirmation_html(
    full_name: str,
    inquiry_subject: str = '',
) -> str:
    """
    Build the confirmation email HTML from the React-rendered template
    (`frontend/src/emails/ContactConfirmationEmail.tsx`).
    """
    safe_name = html.escape(full_name.strip() or 'there')
    safe_subject = html.escape(inquiry_subject.strip()) if inquiry_subject else ''

    template_html = TEMPLATE_PATH.read_text(encoding='utf-8')
    rendered = template_html.replace('__FULL_NAME__', safe_name)

    if safe_subject:
        rendered = rendered.replace('__INQUIRY_SUBJECT__', safe_subject)
    else:
        rendered = re.sub(
            r'<div[^>]*>\s*<div[^>]*>Your Inquiry</div>\s*<div[^>]*>__INQUIRY_SUBJECT__</div>\s*</div>',
            '',
            rendered,
            flags=re.DOTALL,
        )

    return rendered


def build_career_application_html(
    full_name: str,
    position_title: str = '',
) -> str:
    """
    Build the career application confirmation email HTML from the React-rendered
    template (`frontend/src/emails/CareerApplicationEmail.tsx`).
    """
    safe_name = html.escape(full_name.strip() or 'there')
    safe_position = html.escape(position_title.strip() or 'Open Position')

    template_html = CAREER_TEMPLATE_PATH.read_text(encoding='utf-8')
    return (
        template_html
        .replace('__FULL_NAME__', safe_name)
        .replace('__POSITION_TITLE__', safe_position)
    )


def _get_resend_api_keys(prefer_secondary: bool = False) -> list[str]:
    """Return configured Resend API keys in priority order."""
    keys = list(getattr(settings, 'RESEND_API_KEYS', []) or [])
    for attr in ('RESEND_API_KEY', 'RESEND_API_KEY_SECONDARY'):
        val = str(getattr(settings, attr, '') or '').strip()
        if val and val not in keys:
            keys.append(val)
    if prefer_secondary:
        secondary = str(getattr(settings, 'RESEND_API_KEY_SECONDARY', '') or '').strip()
        if secondary:
            keys = [secondary] + [k for k in keys if k != secondary]
    return keys


def _send_resend_email_sync(payload: dict, prefer_secondary: bool = False) -> None:
    """Send an email request synchronously to the Resend API with key failover."""
    api_keys = _get_resend_api_keys(prefer_secondary=prefer_secondary)
    if not api_keys:
        logger.warning('RESEND_API_KEY is not configured; skipping Resend email.')
        return

    data = json.dumps(payload).encode('utf-8')
    for idx, api_key in enumerate(api_keys):
        req = urllib.request.Request(
            RESEND_API_URL,
            data=data,
            method='POST',
            headers={
                'Authorization': f'Bearer {api_key}',
                'Content-Type': 'application/json',
                'User-Agent': 'SentrAI-Backend/1.0',
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=15) as resp:
                body = resp.read().decode('utf-8', errors='replace')
                logger.info('Resend email sent (key #%d): %s', idx + 1, body)
                return
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode('utf-8', errors='replace')
            logger.error('Resend API HTTP error %s (key #%d): %s', exc.code, idx + 1, err_body)
        except Exception as exc:
            logger.error('Resend API request failed (key #%d): %s', idx + 1, exc)


def schedule_contact_confirmation_email(
    to_email: str,
    full_name: str,
    inquiry_subject: str = '',
    delay_minutes: int = 5,
) -> None:
    """
    Queue an automated thank-you email via Resend scheduled 5 minutes after
    the contact form is submitted.
    """
    scheduled_at = (
        datetime.now(timezone.utc) + timedelta(minutes=delay_minutes)
    ).strftime('%Y-%m-%dT%H:%M:%SZ')

    payload: dict = {
        'from': getattr(settings, 'RESEND_FROM_EMAIL', 'Sentr AI <noreply@sentrai.in>'),
        'to': [to_email],
        'subject': 'We received your inquiry | Sentr AI',
        'html': build_contact_confirmation_html(full_name, inquiry_subject),
        'scheduled_at': scheduled_at,
    }

    thread = threading.Thread(
        target=_send_resend_email_sync,
        args=(payload,),
        daemon=True,
    )
    thread.start()


def send_career_application_email(
    to_email: str,
    full_name: str,
    position_title: str = '',
) -> None:
    """
    Send an automated career application confirmation email from careers@sentrai.in
    via Resend for any position applied through the Careers form.
    """
    clean_position = (position_title or '').strip() or 'Open Position'
    sentrai_logo_path = EMAIL_ASSETS_DIR / 'sentrai-logo.png'
    attachments = []
    if sentrai_logo_path.is_file():
        attachments.append({
            'filename': 'sentrai-logo.png',
            'content': base64.b64encode(sentrai_logo_path.read_bytes()).decode('ascii'),
            'content_id': 'sentrai-logo',
        })

    payload: dict = {
        'from': getattr(
            settings,
            'RESEND_CAREERS_FROM_EMAIL',
            'Sentr AI Careers <careers@sentrai.in>',
        ),
        'to': [to_email],
        'subject': f'Application Submitted — {clean_position} | Sentr AI',
        'html': build_career_application_html(full_name, clean_position),
    }
    if attachments:
        payload['attachments'] = attachments

    thread = threading.Thread(
        target=_send_resend_email_sync,
        args=(payload,),
        daemon=True,
    )
    thread.start()


def build_cloud_enquiry_confirmation_html(enquiry) -> str:
    """
    Build a detailed, compact HTML confirmation email for the Cloud Services
    Requirement Form, including submitted specs and Sentr AI Private Limited details.
    """
    def val(raw: str | None, fallback: str = 'Not specified') -> str:
        cleaned = str(raw or '').strip()
        return html.escape(cleaned) if cleaned else fallback

    designation = str(getattr(enquiry, 'designation', '') or '').strip()
    designation_str = f' ({html.escape(designation)})' if designation else ''

    workload_raw = str(getattr(enquiry, 'workload', '') or '').strip()
    remarks_raw = str(getattr(enquiry, 'remarks', '') or '').strip()
    notes_parts = []
    if workload_raw:
        notes_parts.append(f'Workload: {html.escape(workload_raw)}')
    if remarks_raw:
        notes_parts.append(f'Remarks: {html.escape(remarks_raw)}')

    workload_row = ''
    if notes_parts:
        workload_row = (
            '<tr>'
            '<td class="spec-label" style="width:140px;padding:6px 10px 6px 0;color:#64748b;'
            'font-size:12px;font-weight:600;vertical-align:top;">Notes</td>'
            f'<td class="spec-val spec-val--last" style="padding:6px 0;color:#0f172a;font-size:12.5px;line-height:1.5;">'
            f'{"<br/>".join(notes_parts)}</td>'
            '</tr>'
        )

    template_html = CLOUD_ENQUIRY_TEMPLATE_PATH.read_text(encoding='utf-8')
    replacements = {
        '__ENQUIRY_ID__': str(getattr(enquiry, 'id', '') or 'NEW'),
        '__COMPANY__': val(getattr(enquiry, 'company', ''), 'Your Organization'),
        '__INDUSTRY__': val(getattr(enquiry, 'industry', ''), 'Enterprise'),
        '__CONTACT_PERSON__': val(getattr(enquiry, 'contact_person', ''), 'there'),
        '__DESIGNATION__': designation_str,
        '__PHONE__': val(getattr(enquiry, 'phone', ''), 'Not provided'),
        '__SERVICES__': val(getattr(enquiry, 'services', ''), 'Cloud Solutions'),
        '__CLOUD_PROVIDER__': val(getattr(enquiry, 'cloud_provider', ''), 'Consultation Required'),
        '__INFRASTRUCTURE__': val(getattr(enquiry, 'infrastructure', ''), 'Not specified'),
        '__USERS__': val(getattr(enquiry, 'users', ''), 'N/A'),
        '__SERVERS__': val(getattr(enquiry, 'servers', ''), 'N/A'),
        '__OS__': val(getattr(enquiry, 'os', ''), 'N/A'),
        '__STORAGE__': val(getattr(enquiry, 'storage', ''), 'N/A'),
        '__MIGRATION__': val(getattr(enquiry, 'migration', ''), 'N/A'),
        '__BACKUP__': val(getattr(enquiry, 'backup', ''), 'N/A'),
        '__SECURITY__': val(getattr(enquiry, 'security', ''), 'N/A'),
        '__REGION__': val(getattr(enquiry, 'region', ''), 'Not specified'),
        '__AVAILABILITY__': val(getattr(enquiry, 'availability', ''), 'Standard'),
        '__TIMELINE__': val(getattr(enquiry, 'timeline', ''), 'Flexible'),
        '__BUDGET__': val(getattr(enquiry, 'budget', ''), 'To be discussed'),
        '__WORKLOAD_ROW__': workload_row,
    }
    rendered = template_html
    for placeholder, replacement in replacements.items():
        rendered = rendered.replace(placeholder, replacement)
    return rendered


def build_cloud_enquiry_confirmation_text(enquiry) -> str:
    """Build a clean plain-text alternative for the Cloud Services Requirement email."""
    def val(raw: str | None, fallback: str = 'Not specified') -> str:
        cleaned = str(raw or '').strip()
        return cleaned if cleaned else fallback

    enquiry_id = getattr(enquiry, 'id', '') or 'NEW'
    contact = val(getattr(enquiry, 'contact_person', ''), 'there')
    company = val(getattr(enquiry, 'company', ''), 'Your Organization')
    industry = val(getattr(enquiry, 'industry', ''), 'Enterprise')
    designation = str(getattr(enquiry, 'designation', '') or '').strip()
    designation_str = f' ({designation})' if designation else ''

    lines = [
        f'SENTR AI PRIVATE LIMITED — Cloud Services Requirement (Ref #{enquiry_id})',
        '',
        f'Dear {contact},',
        '',
        f'Thank you for submitting the Cloud Services Requirement Form for {company}.',
        f'We have logged your request (Ref #{enquiry_id}) and assigned it to our cloud architecture team covering AWS, Microsoft Azure, and Google Cloud.',
        'A cloud specialist will review your specifications and follow up within 1 business day.',
        '',
        'Requirement Summary:',
        f'- Company: {company} ({industry})',
        f'- Contact: {contact}{designation_str} | {val(getattr(enquiry, "phone", ""), "Not provided")}',
        f'- Required Services: {val(getattr(enquiry, "services", ""), "Cloud Solutions")}',
        f'- Cloud Platform: {val(getattr(enquiry, "cloud_provider", ""), "Consultation Required")}',
        f'- Current Setup: {val(getattr(enquiry, "infrastructure", ""), "Not specified")}',
        f'- Sizing & OS: Users: {val(getattr(enquiry, "users", ""), "N/A")} | VMs: {val(getattr(enquiry, "servers", ""), "N/A")} | OS: {val(getattr(enquiry, "os", ""), "N/A")} | Storage: {val(getattr(enquiry, "storage", ""), "N/A")}',
        f'- Migration & Security: Migration: {val(getattr(enquiry, "migration", ""), "N/A")} | Backup: {val(getattr(enquiry, "backup", ""), "N/A")} | Security: {val(getattr(enquiry, "security", ""), "N/A")}',
        f'- Region & SLA: {val(getattr(enquiry, "region", ""), "Not specified")} | Availability: {val(getattr(enquiry, "availability", ""), "Standard")}',
        f'- Timeline & Budget: {val(getattr(enquiry, "timeline", ""), "Flexible")} | {val(getattr(enquiry, "budget", ""), "To be discussed")}',
        '',
        'Next Steps:',
        '1. Technical review of your workload sizing and compliance requirements.',
        '2. Discovery call with our cloud team within 1 business day.',
        '3. Custom architecture proposal with implementation timeline and pricing.',
        '',
        'Reply to this email or write to info@sentrai.in if you have additional details to share.',
        '',
        'Best regards,',
        'Cloud Architecture Team — Sentr AI Private Limited',
        'Enterprise Cloud Infrastructure (AWS, Azure, GCP) | AI Vision & Cybersecurity',
        'Office: F2, Sector-8, Noida, Uttar Pradesh, India',
        'Email: info@sentrai.in | Web: https://sentrai.in',
    ]
    return '\n'.join(lines)


def send_cloud_enquiry_confirmation_email(enquiry) -> None:
    """
    Send an immediate automated confirmation email via Resend when the
    Cloud Services Requirement Form is submitted.
    """
    to_email = str(getattr(enquiry, 'email', '') or '').strip()
    if not to_email:
        return

    enquiry_id = getattr(enquiry, 'id', '') or 'NEW'
    company_name = str(getattr(enquiry, 'company', '') or '').strip() or 'Your Company'
    payload: dict = {
        'from': getattr(settings, 'RESEND_FROM_EMAIL', 'Sentr AI <noreply@sentrai.in>'),
        'reply_to': 'info@sentrai.in',
        'to': [to_email],
        'subject': f'Re: Cloud Services Requirement (#{enquiry_id}) — {company_name} | Sentr AI Private Limited',
        'html': build_cloud_enquiry_confirmation_html(enquiry),
        'text': build_cloud_enquiry_confirmation_text(enquiry),
    }

    thread = threading.Thread(
        target=_send_resend_email_sync,
        args=(payload,),
        daemon=True,
    )
    thread.start()


def build_aindri_demo_confirmation_html(demo_request) -> str:
    """Build the HTML confirmation email for an Aindri Demo request."""
    def val(raw: str | None, fallback: str = 'Not provided') -> str:
        cleaned = str(raw or '').strip()
        return html.escape(cleaned) if cleaned else fallback

    industry_display = (
        str(demo_request.get_industry_display() or '').strip()
        if hasattr(demo_request, 'get_industry_display')
        else str(getattr(demo_request, 'industry', '') or '').strip()
    )

    template_html = AINDRI_DEMO_TEMPLATE_PATH.read_text(encoding='utf-8')
    replacements = {
        '__DEMO_ID__': str(getattr(demo_request, 'id', '') or 'NEW'),
        '__FULL_NAME__': val(getattr(demo_request, 'full_name', ''), 'there'),
        '__COMPANY__': val(getattr(demo_request, 'company', ''), 'Your Organization'),
        '__PHONE__': val(getattr(demo_request, 'phone', ''), 'Not provided'),
        '__INDUSTRY__': html.escape(industry_display) if industry_display else 'General',
        '__REQUIREMENT__': val(getattr(demo_request, 'requirement', ''), 'General Aindri Product Demonstration'),
    }
    rendered = template_html
    for placeholder, replacement in replacements.items():
        rendered = rendered.replace(placeholder, replacement)
    return rendered


def build_aindri_demo_confirmation_text(demo_request) -> str:
    """Build the plain-text alternative for an Aindri Demo request."""
    def val(raw: str | None, fallback: str = 'Not provided') -> str:
        cleaned = str(raw or '').strip()
        return cleaned if cleaned else fallback

    demo_id = getattr(demo_request, 'id', '') or 'NEW'
    full_name = val(getattr(demo_request, 'full_name', ''), 'there')
    company = val(getattr(demo_request, 'company', ''), 'Your Organization')
    industry_display = (
        str(demo_request.get_industry_display() or '').strip()
        if hasattr(demo_request, 'get_industry_display')
        else str(getattr(demo_request, 'industry', '') or '').strip()
    ) or 'General'

    return '\n'.join([
        f'SENTR AI PRIVATE LIMITED — Aindri Demo Request (Ref #{demo_id})',
        '',
        f'Dear {full_name},',
        '',
        f'Thank you for reaching out to Sentr AI Private Limited. Your request for an Aindri Demo (Ref #{demo_id}) has been submitted for {company}.',
        'Our Aindri solutions team is reviewing your operational environment and will get in touch within 1-2 business days to schedule a tailored live demonstration.',
        '',
        'Submitted Demo Request:',
        f'- Name: {full_name}',
        f'- Company: {company}',
        f'- Phone: {val(getattr(demo_request, "phone", ""), "Not provided")}',
        f'- Industry: {industry_display}',
        f'- Requirement: {val(getattr(demo_request, "requirement", ""), "General Aindri Product Demonstration")}',
        '',
        'Reply to this email or write to info@sentrai.in if you have additional details to share.',
        '',
        'Best regards,',
        'Aindri Solutions Team — Sentr AI Private Limited',
        'Industrial AI Video Intelligence | Enterprise Cloud & Cybersecurity',
        'Office: F2, Sector-8, Noida, Uttar Pradesh, India',
        'Email: info@sentrai.in | Web: https://sentrai.in',
    ])


def _get_aindri_demo_logo_attachments() -> list[dict]:
    """Load compressed Sentr AI and Aindri logos as inline CID attachments."""
    attachments = []
    for filename, content_id in (
        ('sentrai-logo.png', 'sentrai-logo'),
        ('aindri-logo.png', 'aindri-logo'),
    ):
        logo_path = EMAIL_ASSETS_DIR / filename
        if logo_path.is_file():
            encoded = base64.b64encode(logo_path.read_bytes()).decode('ascii')
            attachments.append({
                'filename': filename,
                'content': encoded,
                'content_id': content_id,
            })
    return attachments


def send_aindri_demo_confirmation_email(demo_request) -> None:
    """
    Send an automated confirmation email via Resend (using the secondary API key
    first, with primary failover) when the Request an Aindri Demo form is submitted.
    """
    to_email = str(getattr(demo_request, 'email', '') or '').strip()
    if not to_email:
        return

    demo_id = getattr(demo_request, 'id', '') or 'NEW'
    company_name = str(getattr(demo_request, 'company', '') or '').strip() or 'Your Organization'
    payload: dict = {
        'from': getattr(
            settings,
            'RESEND_AINDRI_FROM_EMAIL',
            'Aindri by Sentr AI <aindri@sentrai.in>',
        ),
        'reply_to': 'info@sentrai.in',
        'to': [to_email],
        'subject': f'Re: Aindri Demo Request (#{demo_id}) — {company_name} | Sentr AI Private Limited',
        'html': build_aindri_demo_confirmation_html(demo_request),
        'text': build_aindri_demo_confirmation_text(demo_request),
        'attachments': _get_aindri_demo_logo_attachments(),
    }

    thread = threading.Thread(
        target=_send_resend_email_sync,
        args=(payload, True),
        daemon=True,
    )
    thread.start()
