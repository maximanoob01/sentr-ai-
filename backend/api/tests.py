import io
import json
import os
import runpy
import shutil
import tempfile
import urllib.error
from pathlib import Path
from unittest.mock import MagicMock, patch

from django.conf import settings
from django.contrib.auth.models import User
from django.core import mail
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from rest_framework import status
from rest_framework.test import APIClient

from .admin_models import (
    ActivityLog,
    FAQ,
    Media,
    PageContent,
    SEO,
    SiteSettings,
    Testimonial,
)


class _DummyUploadFile:
    """Lightweight file-like object for testing MediaSerializer size validation without allocating 26 MB."""

    def __init__(self, name: str, size: int):
        self.name = name
        self.size = size


class AdminCmsApiTests(TestCase):
    def setUp(self):
        cache.clear()
        self.media_dir = tempfile.mkdtemp(prefix='sentrai_test_media_')
        self.override = override_settings(MEDIA_ROOT=self.media_dir)
        self.override.enable()

        self.client = APIClient()
        self.staff_user = User.objects.create_user(
            username='cms_admin',
            email='admin@sentrai.in',
            password='StrongPassword!123',
            is_staff=True,
        )
        self.regular_user = User.objects.create_user(
            username='regular_user',
            email='user@sentrai.in',
            password='StrongPassword!123',
            is_staff=False,
        )

    def tearDown(self):
        cache.clear()
        self.override.disable()
        shutil.rmtree(self.media_dir, ignore_errors=True)

    def test_admin_endpoints_reject_unauthenticated_and_non_staff_users(self):
        endpoints = [
            '/api/admin/page-content/',
            '/api/admin/faqs/',
            '/api/admin/testimonials/',
            '/api/admin/media/',
            '/api/admin/seo/',
            '/api/admin/site-settings/',
        ]

        # Unauthenticated
        for url in endpoints:
            resp = self.client.get(url)
            self.assertIn(
                resp.status_code,
                (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN),
                f'Expected 401/403 for unauthenticated GET {url}, got {resp.status_code}',
            )

        # Authenticated non-staff user
        self.client.force_authenticate(user=self.regular_user)
        for url in endpoints:
            resp = self.client.get(url)
            self.assertEqual(
                resp.status_code,
                status.HTTP_403_FORBIDDEN,
                f'Expected 403 for non-staff GET {url}, got {resp.status_code}',
            )

    def test_page_content_crud_and_activity_log(self):
        self.client.force_authenticate(user=self.staff_user)

        create_resp = self.client.post(
            '/api/admin/page-content/',
            {
                'page_identifier': 'products-roadmap',
                'title': 'Product Roadmap',
                'content_data': {'hero': {'heading': 'Roadmap 2026'}},
            },
            format='json',
        )
        self.assertEqual(create_resp.status_code, status.HTTP_201_CREATED)
        self.assertEqual(create_resp.data['page_identifier'], 'products-roadmap')

        get_resp = self.client.get('/api/admin/page-content/products-roadmap/')
        self.assertEqual(get_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(get_resp.data['title'], 'Product Roadmap')

        patch_resp = self.client.patch(
            '/api/admin/page-content/products-roadmap/',
            {'title': 'Updated Product Roadmap'},
            format='json',
        )
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_resp.data['title'], 'Updated Product Roadmap')

        del_resp = self.client.delete('/api/admin/page-content/products-roadmap/')
        self.assertEqual(del_resp.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(PageContent.objects.filter(page_identifier='products-roadmap').exists())

        actions = list(
            ActivityLog.objects.filter(resource_type='PageContent', resource_id='products-roadmap')
            .order_by('id')
            .values_list('action', flat=True)
        )
        self.assertEqual(actions, ['create', 'update', 'delete'])

    def test_faq_crud_and_query_filters(self):
        self.client.force_authenticate(user=self.staff_user)

        resp1 = self.client.post(
            '/api/admin/faqs/',
            {
                'question': 'How does Aindri integrate with CCTV?',
                'answer': 'Via RTSP and ONVIF streams.',
                'category': 'Aindri',
                'page_assignment': 'aindri',
                'display_order': 1,
                'is_published': True,
            },
            format='json',
        )
        self.assertEqual(resp1.status_code, status.HTTP_201_CREATED)
        faq_id = resp1.data['id']

        resp2 = self.client.post(
            '/api/admin/faqs/',
            {
                'question': 'Do you support AWS & Azure?',
                'answer': 'Yes, multi-cloud architecture.',
                'category': 'Cloud',
                'page_assignment': 'cloud',
                'display_order': 2,
                'is_published': True,
            },
            format='json',
        )
        self.assertEqual(resp2.status_code, status.HTTP_201_CREATED)

        by_page = self.client.get('/api/admin/faqs/?page_assignment=aindri')
        self.assertEqual(by_page.status_code, status.HTTP_200_OK)
        self.assertEqual(len(by_page.data), 1)
        self.assertEqual(by_page.data[0]['id'], faq_id)

        by_cat = self.client.get('/api/admin/faqs/?category=Cloud')
        self.assertEqual(by_cat.status_code, status.HTTP_200_OK)
        self.assertEqual(len(by_cat.data), 1)
        self.assertEqual(by_cat.data[0]['page_assignment'], 'cloud')

        upd = self.client.patch(
            f'/api/admin/faqs/{faq_id}/',
            {'answer': 'Via RTSP, ONVIF, and edge gateway streams.'},
            format='json',
        )
        self.assertEqual(upd.status_code, status.HTTP_200_OK)

        delete_resp = self.client.delete(f'/api/admin/faqs/{faq_id}/')
        self.assertEqual(delete_resp.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(FAQ.objects.filter(id=faq_id).exists())

    def test_testimonial_crud_with_media_fk_and_photo_details(self):
        self.client.force_authenticate(user=self.staff_user)

        img_file = SimpleUploadedFile('avatar.webp', b'RIFF\x00\x00\x00\x00WEBP', content_type='image/webp')
        media = Media.objects.create(title='Client Avatar', file=img_file, uploaded_by=self.staff_user)

        create_resp = self.client.post(
            '/api/admin/testimonials/',
            {
                'name': 'Rohan Verma',
                'designation': 'Plant Head',
                'company': 'Precision Auto Components',
                'testimonial': 'Aindri reduced safety incidents by 40%.',
                'photo': media.id,
                'status': True,
                'display_order': 1,
            },
            format='json',
        )
        self.assertEqual(create_resp.status_code, status.HTTP_201_CREATED)
        self.assertEqual(create_resp.data['photo'], media.id)
        self.assertIsNotNone(create_resp.data['photo_details'])
        self.assertEqual(create_resp.data['photo_details']['id'], media.id)
        self.assertTrue(create_resp.data['photo_details']['file_url'].startswith('/media/'))

        tid = create_resp.data['id']
        patch_resp = self.client.patch(
            f'/api/admin/testimonials/{tid}/',
            {'photo': None, 'status': False},
            format='json',
        )
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        self.assertIsNone(patch_resp.data['photo'])
        self.assertIsNone(patch_resp.data['photo_details'])

        del_resp = self.client.delete(f'/api/admin/testimonials/{tid}/')
        self.assertEqual(del_resp.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Testimonial.objects.filter(id=tid).exists())

    def test_media_upload_filters_size_limit_and_delete_cleanup(self):
        self.client.force_authenticate(user=self.staff_user)

        img = SimpleUploadedFile('plant-floor.png', b'\x89PNG\r\n\x1a\nfake-png', content_type='image/png')
        upload_resp = self.client.post(
            '/api/admin/media/',
            {'title': 'Plant Floor Camera', 'alt_text': 'Shop floor overview', 'file': img},
            format='multipart',
        )
        self.assertEqual(upload_resp.status_code, status.HTTP_201_CREATED)
        self.assertTrue(upload_resp.data['file_url'].startswith('/media/'))
        self.assertNotIn('localhost', upload_resp.data['file_url'])
        self.assertEqual(upload_resp.data['file_type'], 'image')
        self.assertGreater(upload_resp.data['file_size'], 0)
        media_id = upload_resp.data['id']

        doc = SimpleUploadedFile('brief.pdf', b'%PDF-1.4\n%test', content_type='application/pdf')
        doc_resp = self.client.post(
            '/api/admin/media/',
            {'title': 'Architecture Brief', 'file': doc},
            format='multipart',
        )
        self.assertEqual(doc_resp.status_code, status.HTTP_201_CREATED)
        self.assertEqual(doc_resp.data['file_type'], 'document')

        # Filter by type and search
        img_filter = self.client.get('/api/admin/media/?type=image')
        self.assertEqual(img_filter.status_code, status.HTTP_200_OK)
        self.assertEqual(len(img_filter.data), 1)
        self.assertEqual(img_filter.data[0]['id'], media_id)

        search_filter = self.client.get('/api/admin/media/?search=Architecture')
        self.assertEqual(search_filter.status_code, status.HTTP_200_OK)
        self.assertEqual(len(search_filter.data), 1)
        self.assertEqual(search_filter.data[0]['title'], 'Architecture Brief')

        # Size limit > 25 MB rejected with 400
        from .admin_serializers import MediaSerializer

        oversized = _DummyUploadFile('huge.mp4', (25 * 1024 * 1024) + 1)
        ser = MediaSerializer(data={'title': 'Too Large', 'file': oversized})
        self.assertFalse(ser.is_valid())
        self.assertIn('file', ser.errors)

        # Real > 25 MB upload rejected with HTTP 400
        oversized_upload = SimpleUploadedFile(
            'oversized.mp4',
            b'\x00' * (25 * 1024 * 1024 + 1),
            content_type='video/mp4',
        )
        bad_resp = self.client.post(
            '/api/admin/media/',
            {'title': 'Too Large API', 'file': oversized_upload},
            format='multipart',
        )
        self.assertEqual(bad_resp.status_code, status.HTTP_400_BAD_REQUEST)

        # Verify file exists on disk before DELETE and is removed after DELETE
        media_obj = Media.objects.get(id=media_id)
        stored_path = Path(media_obj.file.path)
        self.assertTrue(stored_path.is_file())

        del_resp = self.client.delete(f'/api/admin/media/{media_id}/')
        self.assertEqual(del_resp.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Media.objects.filter(id=media_id).exists())
        self.assertFalse(stored_path.exists())

    def test_seo_crud_validation_duplicate_returns_400_and_filters(self):
        self.client.force_authenticate(user=self.staff_user)

        invalid_type = self.client.post(
            '/api/admin/seo/',
            {'target_type': 'unknown_type', 'target_id': 'foo', 'seo_title': 'Bad'},
            format='json',
        )
        self.assertEqual(invalid_type.status_code, status.HTTP_400_BAD_REQUEST)

        create_resp = self.client.post(
            '/api/admin/seo/',
            {
                'target_type': 'page',
                'target_id': 'products/roadmap',
                'seo_title': 'Roadmap SEO Title',
                'meta_description': 'Roadmap description',
                'noindex': False,
            },
            format='json',
        )
        self.assertEqual(create_resp.status_code, status.HTTP_201_CREATED)
        seo_id = create_resp.data['id']

        # Duplicate (target_type, target_id) returns 400, not 500
        dup_resp = self.client.post(
            '/api/admin/seo/',
            {
                'target_type': 'page',
                'target_id': 'products/roadmap',
                'seo_title': 'Duplicate',
            },
            format='json',
        )
        self.assertEqual(dup_resp.status_code, status.HTTP_400_BAD_REQUEST)

        self.client.post(
            '/api/admin/seo/',
            {
                'target_type': 'blog',
                'target_id': 'understanding-edr-and-xdr',
                'seo_title': 'EDR & XDR Guide',
                'meta_description': 'Security overview',
            },
            format='json',
        )

        by_type = self.client.get('/api/admin/seo/?target_type=blog')
        self.assertEqual(by_type.status_code, status.HTTP_200_OK)
        self.assertEqual(len(by_type.data), 1)
        self.assertEqual(by_type.data[0]['target_id'], 'understanding-edr-and-xdr')

        by_search = self.client.get('/api/admin/seo/?search=Roadmap')
        self.assertEqual(by_search.status_code, status.HTTP_200_OK)
        self.assertEqual(len(by_search.data), 1)
        self.assertEqual(by_search.data[0]['id'], seo_id)

        patch_resp = self.client.patch(
            f'/api/admin/seo/{seo_id}/',
            {'seo_title': 'Updated Roadmap SEO Title'},
            format='json',
        )
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_resp.data['seo_title'], 'Updated Roadmap SEO Title')

        del_resp = self.client.delete(f'/api/admin/seo/{seo_id}/')
        self.assertEqual(del_resp.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(SEO.objects.filter(id=seo_id).exists())

    def test_site_settings_create_update_and_activity_log_safe_ip(self):
        self.client.force_authenticate(user=self.staff_user)

        create_resp = self.client.post(
            '/api/admin/site-settings/',
            {
                'key': 'general',
                'value': {'site_name': 'Sentr AI', 'contact_email': 'info@sentrai.in'},
            },
            format='json',
            HTTP_X_FORWARDED_FOR='203.0.113.5, invalid-ip',
        )
        self.assertEqual(create_resp.status_code, status.HTTP_201_CREATED)

        put_resp = self.client.put(
            '/api/admin/site-settings/general/',
            {
                'key': 'general',
                'value': {'site_name': 'Sentr AI Private Limited', 'contact_email': 'info@sentrai.in'},
            },
            format='json',
            HTTP_X_FORWARDED_FOR='malformed-ip',
            REMOTE_ADDR='198.51.100.42',
        )
        self.assertEqual(put_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(put_resp.data['value']['site_name'], 'Sentr AI Private Limited')

        patch_resp = self.client.patch(
            '/api/admin/site-settings/general/',
            {'value': {'site_name': 'Sentr AI Updated'}},
            format='json',
            HTTP_X_FORWARDED_FOR='not-an-ip, also-not-ip',
            REMOTE_ADDR='invalid-remote',
        )
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(SiteSettings.objects.get(key='general').value['site_name'], 'Sentr AI Updated')

        logs = list(
            ActivityLog.objects.filter(resource_type='SiteSettings', resource_id='general').order_by('id')
        )
        self.assertEqual(len(logs), 3)
        self.assertEqual(logs[0].ip_address, '203.0.113.5')
        self.assertEqual(logs[1].ip_address, '198.51.100.42')
        self.assertIsNone(logs[2].ip_address)


class SettingsAndSecurityTests(TestCase):
    def setUp(self):
        cache.clear()
        self.client = APIClient()
        self.staff_user = User.objects.create_user(
            username='sec_admin',
            email='secadmin@sentrai.in',
            password='AdminPassword!123',
            is_staff=True,
        )

    def tearDown(self):
        cache.clear()

    def test_settings_has_no_duplicate_import_os(self):
        settings_path = Path(settings.BASE_DIR) / 'sentrai' / 'settings.py'
        source = settings_path.read_text(encoding='utf-8')
        import_os_lines = [line.strip() for line in source.splitlines() if line.strip() == 'import os']
        self.assertEqual(len(import_os_lines), 1)

    def test_settings_env_parsing_postgres_smtp_and_fallbacks(self):
        settings_path = str(Path(settings.BASE_DIR) / 'sentrai' / 'settings.py')

        # 1. PostgreSQL DATABASE_URL + SMTP auto-enable when EMAIL_HOST is set
        env_prod = {
            'DJANGO_DEBUG': 'False',
            'DJANGO_SECRET_KEY': 'unit-test-secret-key',
            'DATABASE_URL': 'postgresql://appuser:s3cr%40t@db.sentrai.internal:5433/sentrai_prod?sslmode=require',
            'EMAIL_HOST': 'smtp.resend.com',
            'EMAIL_PORT': '587',
        }
        with patch.dict(os.environ, env_prod, clear=True), patch('pathlib.Path.is_file', return_value=False):
            ns = runpy.run_path(settings_path)

        db = ns['DATABASES']['default']
        self.assertEqual(db['ENGINE'], 'django.db.backends.postgresql')
        self.assertEqual(db['NAME'], 'sentrai_prod')
        self.assertEqual(db['USER'], 'appuser')
        self.assertEqual(db['PASSWORD'], 's3cr@t')
        self.assertEqual(db['HOST'], 'db.sentrai.internal')
        self.assertEqual(db['PORT'], '5433')
        self.assertEqual(db['OPTIONS'], {'sslmode': 'require'})
        self.assertEqual(ns['EMAIL_BACKEND'], 'django.core.mail.backends.smtp.EmailBackend')

        # 2. Local dev fallback (SQLite + console email)
        env_dev = {'DJANGO_DEBUG': 'True'}
        with patch.dict(os.environ, env_dev, clear=True), patch('pathlib.Path.is_file', return_value=False):
            ns_dev = runpy.run_path(settings_path)

        self.assertEqual(ns_dev['DATABASES']['default']['ENGINE'], 'django.db.backends.sqlite3')
        self.assertEqual(ns_dev['EMAIL_BACKEND'], 'django.core.mail.backends.console.EmailBackend')

    @override_settings(
        EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',
        BACKEND_BASE_URL='https://api.example.com',
        TURNSTILE_SECRET_KEY='',
    )
    @patch('api.views.send_aindri_demo_confirmation_email')
    def test_demo_request_email_uses_configured_backend_base_url(self, mock_resend):
        mail.outbox.clear()
        resp = self.client.post(
            '/api/demo-request/',
            {
                'full_name': 'Ananya Sharma',
                'company': 'Acme Manufacturing',
                'email': 'ananya@acme.example',
                'phone': '+91 9876543210',
                'industry': 'manufacturing',
                'requirement': 'PPE monitoring for 20 cameras',
            },
            format='json',
        )
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        mock_resend.assert_called_once()
        self.assertEqual(len(mail.outbox), 1)
        body = mail.outbox[0].body
        self.assertIn(f"https://api.example.com/admin/api/demorequest/{resp.data['id']}/change/", body)
        self.assertNotIn('localhost:8000', body)

    def test_admin_login_throttle_rate_is_stricter_than_3000_and_enforced(self):
        from .admin_views import AdminLoginView

        rate = settings.REST_FRAMEWORK['DEFAULT_THROTTLE_RATES']['admin_login']
        count_str, _period = rate.split('/', 1)
        self.assertLess(int(count_str), 3000)
        self.assertEqual(AdminLoginView.throttle_scope, 'admin_login')

        # Enforce the configured admin_login throttle rate (e.g. 20/hour)
        with override_settings(
            PASSWORD_HASHERS=[
                'django.contrib.auth.hashers.MD5PasswordHasher',
                'django.contrib.auth.hashers.PBKDF2PasswordHasher',
            ]
        ):
            cache.clear()
            allowed_count = int(count_str)
            for _ in range(allowed_count):
                resp = self.client.post(
                    '/api/admin/login/',
                    {'username': 'nonexistent_throttle_probe', 'password': 'wrong-password'},
                    format='json',
                )
                self.assertEqual(resp.status_code, status.HTTP_401_UNAUTHORIZED)

            throttled = self.client.post(
                '/api/admin/login/',
                {'username': 'sec_admin', 'password': 'AdminPassword!123'},
                format='json',
            )
            self.assertEqual(throttled.status_code, status.HTTP_429_TOO_MANY_REQUESTS)


class TurnstileVerificationTests(TestCase):
    def setUp(self):
        cache.clear()
        self.client = APIClient()

    def tearDown(self):
        cache.clear()

    def _mock_siteverify(self, payload: dict, status_code: int = 200):
        resp_mock = MagicMock()
        resp_mock.status = status_code
        resp_mock.read.return_value = json.dumps(payload).encode('utf-8')
        cm = MagicMock()
        cm.__enter__.return_value = resp_mock
        cm.__exit__.return_value = False
        return cm

    @override_settings(
        EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',
        TURNSTILE_SECRET_KEY='',
    )
    @patch('api.views.send_aindri_demo_confirmation_email')
    @patch('api.views.schedule_contact_confirmation_email')
    @patch('api.views.send_cloud_enquiry_confirmation_email')
    @patch('api.views.send_career_application_email')
    def test_turnstile_dev_bypass_when_secret_key_empty(
        self, mock_career, mock_cloud, mock_contact, mock_demo
    ):
        demo_resp = self.client.post(
            '/api/demo-request/',
            {
                'full_name': 'Dev User',
                'company': 'Dev Corp',
                'email': 'dev@example.com',
                'phone': '9999999999',
                'industry': 'manufacturing',
            },
            format='json',
        )
        self.assertEqual(demo_resp.status_code, status.HTTP_201_CREATED)

        contact_resp = self.client.post(
            '/api/contact/',
            {
                'full_name': 'Dev User',
                'email': 'dev@example.com',
                'inquiry_type': 'general',
                'message': 'Testing dev bypass',
            },
            format='json',
        )
        self.assertEqual(contact_resp.status_code, status.HTTP_201_CREATED)

        cloud_resp = self.client.post(
            '/api/cloud-enquiries/',
            {
                'company': 'Dev Corp',
                'contact_person': 'Dev User',
                'email': 'dev@example.com',
                'phone': '9999999999',
                'services': 'Cloud Migration',
            },
            format='json',
        )
        self.assertEqual(cloud_resp.status_code, status.HTTP_201_CREATED)

        career_resp = self.client.post(
            '/api/careers/apply/',
            {
                'full_name': 'Dev Candidate',
                'email': 'candidate@example.com',
                'phone': '9999999999',
                'position': 'AI Engineer',
            },
            format='json',
        )
        self.assertEqual(career_resp.status_code, status.HTTP_201_CREATED)

        self.assertTrue(mock_demo.called)
        self.assertTrue(mock_contact.called)
        self.assertTrue(mock_cloud.called)
        self.assertTrue(mock_career.called)

    @override_settings(
        EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',
        TURNSTILE_SECRET_KEY='test-turnstile-secret',
    )
    def test_turnstile_missing_token_returns_403_across_public_forms(self):
        endpoints_payloads = [
            (
                '/api/demo-request/',
                {
                    'full_name': 'Test User',
                    'company': 'Test Co',
                    'email': 'test@example.com',
                    'phone': '9999999999',
                    'industry': 'manufacturing',
                },
            ),
            (
                '/api/contact/',
                {
                    'full_name': 'Test User',
                    'email': 'test@example.com',
                    'inquiry_type': 'general',
                    'message': 'Hello',
                },
            ),
            (
                '/api/cloud-enquiries/',
                {
                    'company': 'Test Co',
                    'contact_person': 'Test User',
                    'email': 'test@example.com',
                    'phone': '9999999999',
                    'services': 'Azure',
                },
            ),
            (
                '/api/careers/apply/',
                {
                    'full_name': 'Test Candidate',
                    'email': 'candidate@example.com',
                    'phone': '9999999999',
                    'position': 'Backend Engineer',
                },
            ),
        ]

        for url, payload in endpoints_payloads:
            resp = self.client.post(url, payload, format='json')
            self.assertEqual(resp.status_code, status.HTTP_403_FORBIDDEN, f'Expected 403 for {url}')

    @override_settings(
        EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',
        TURNSTILE_SECRET_KEY='test-turnstile-secret',
        TURNSTILE_ALLOWED_HOSTNAMES=['sentrai.in'],
    )
    @patch('api.views.send_aindri_demo_confirmation_email')
    @patch('api.turnstile.urllib.request.urlopen')
    def test_turnstile_valid_token_passes_and_rejects_bad_responses(self, mock_urlopen, _mock_resend):
        payload = {
            'full_name': 'Verified User',
            'company': 'Verified Co',
            'email': 'verified@example.com',
            'phone': '9999999999',
            'industry': 'manufacturing',
            'cf-turnstile-response': 'valid-token-123',
        }

        # Valid response
        mock_urlopen.return_value = self._mock_siteverify(
            {'success': True, 'action': 'demo_request', 'hostname': 'sentrai.in'}
        )
        ok_resp = self.client.post('/api/demo-request/', payload, format='json')
        self.assertEqual(ok_resp.status_code, status.HTTP_201_CREATED)

        # Invalid token (success: False)
        mock_urlopen.return_value = self._mock_siteverify(
            {'success': False, 'error-codes': ['invalid-input-response']}
        )
        invalid_resp = self.client.post('/api/demo-request/', payload, format='json')
        self.assertEqual(invalid_resp.status_code, status.HTTP_403_FORBIDDEN)

        # Mismatched action
        mock_urlopen.return_value = self._mock_siteverify(
            {'success': True, 'action': 'contact', 'hostname': 'sentrai.in'}
        )
        bad_action_resp = self.client.post('/api/demo-request/', payload, format='json')
        self.assertEqual(bad_action_resp.status_code, status.HTTP_403_FORBIDDEN)

        # Disallowed hostname
        mock_urlopen.return_value = self._mock_siteverify(
            {'success': True, 'action': 'demo_request', 'hostname': 'evil.example.com'}
        )
        bad_host_resp = self.client.post('/api/demo-request/', payload, format='json')
        self.assertEqual(bad_host_resp.status_code, status.HTTP_403_FORBIDDEN)

        # Network error during siteverify
        mock_urlopen.side_effect = urllib.error.URLError('network unreachable')
        net_err_resp = self.client.post('/api/demo-request/', payload, format='json')
        self.assertEqual(net_err_resp.status_code, status.HTTP_403_FORBIDDEN)
