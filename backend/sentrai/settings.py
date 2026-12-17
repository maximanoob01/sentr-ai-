"""
Django settings for Sentr AI backend.
"""

import importlib.util
from pathlib import Path
import os
from urllib.parse import urlparse, parse_qs, unquote

try:
    import pymysql
    pymysql.version_info = (2, 2, 1, 'final', 0)
    pymysql.install_as_MySQLdb()
except ImportError:
    pass

# Build paths
BASE_DIR = Path(__file__).resolve().parent.parent


def _load_env_file(env_path: Path) -> None:
    """Load KEY=VALUE pairs from a local .env file without overriding set env vars."""
    if not env_path.is_file():
        return
    for raw_line in env_path.read_text(encoding='utf-8').splitlines():
        line = raw_line.strip()
        if not line or line.startswith('#') or '=' not in line:
            continue
        key, value = line.split('=', 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key:
            os.environ.setdefault(key, value)


_load_env_file(BASE_DIR / '.env')
_load_env_file(BASE_DIR.parent / '.env')

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = os.environ.get('DJANGO_DEBUG', 'False').lower() in ('true', '1', 'yes')

# SECURITY WARNING: Set DJANGO_SECRET_KEY in production!
_env_secret_key = os.environ.get('DJANGO_SECRET_KEY', '').strip()
if _env_secret_key:
    SECRET_KEY = _env_secret_key
elif DEBUG:
    SECRET_KEY = 'django-insecure-sentrai-dev-key-change-in-production-immediately'
else:
    raise RuntimeError('DJANGO_SECRET_KEY environment variable must be set when DEBUG is False.')

_env_hosts = os.environ.get('DJANGO_ALLOWED_HOSTS', '').strip()
ALLOWED_HOSTS = (
    [h.strip() for h in _env_hosts.split(',') if h.strip()]
    if _env_hosts
    else (['localhost', '127.0.0.1', '0.0.0.0'] if DEBUG else [])
)

# Application definition
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    # Third party
    'rest_framework',
    'corsheaders',
    # Local
    'api',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    *(
        ['whitenoise.middleware.WhiteNoiseMiddleware']
        if importlib.util.find_spec('whitenoise') is not None
        else []
    ),
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'sentrai.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'sentrai.wsgi.application'

# Database
_database_url = os.environ.get('DATABASE_URL', '').strip()
if _database_url:
    _parsed_db = urlparse(_database_url)
    _db_scheme = _parsed_db.scheme.lower()
    if _db_scheme in ('postgres', 'postgresql', 'pgsql'):
        _db_options = {}
        _db_query = parse_qs(_parsed_db.query)
        if 'sslmode' in _db_query and _db_query['sslmode']:
            _db_options['sslmode'] = _db_query['sslmode'][0]
        DATABASES = {
            'default': {
                'ENGINE': 'django.db.backends.postgresql',
                'NAME': unquote(_parsed_db.path.lstrip('/')),
                'USER': unquote(_parsed_db.username or ''),
                'PASSWORD': unquote(_parsed_db.password or ''),
                'HOST': _parsed_db.hostname or '',
                'PORT': str(_parsed_db.port) if _parsed_db.port else '',
                **({'OPTIONS': _db_options} if _db_options else {}),
            }
        }
    elif _db_scheme == 'sqlite':
        DATABASES = {
            'default': {
                'ENGINE': 'django.db.backends.sqlite3',
                'NAME': unquote(_parsed_db.path.lstrip('/')) or (BASE_DIR / 'db.sqlite3'),
            }
        }
    else:
        raise RuntimeError(f'Unsupported DATABASE_URL scheme: {_parsed_db.scheme}')
elif os.environ.get('DB_ENGINE') or os.environ.get('DB_NAME'):
    _db_engine = os.environ.get('DB_ENGINE', 'django.db.backends.postgresql').strip()
    _default_port = '3306' if 'mysql' in _db_engine.lower() else '5432'
    _db_sslmode = os.environ.get('DB_SSLMODE', '').strip()
    DATABASES = {
        'default': {
            'ENGINE': _db_engine,
            'NAME': os.environ.get('DB_NAME', '').strip(),
            'USER': os.environ.get('DB_USER', '').strip(),
            'PASSWORD': os.environ.get('DB_PASSWORD', ''),
            'HOST': os.environ.get('DB_HOST', 'localhost').strip(),
            'PORT': os.environ.get('DB_PORT', _default_port).strip(),
            **({'OPTIONS': {'sslmode': _db_sslmode}} if _db_sslmode else {}),
        }
    }
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }

# Password validation
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# Internationalization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'
USE_I18N = True
USE_TZ = True

# Static files
STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Default primary key field type
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# ============================================================
# CORS Configuration
# Allow requests from the React dev server
# ============================================================
_env_cors = os.environ.get('DJANGO_CORS_ALLOWED_ORIGINS', '').strip()
CORS_ALLOWED_ORIGINS = (
    [o.strip() for o in _env_cors.split(',') if o.strip()]
    if _env_cors
    else [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:3000',
    ]
)

CORS_ALLOW_ALL_ORIGINS = False

_env_csrf = os.environ.get('DJANGO_CSRF_TRUSTED_ORIGINS', '').strip()
if _env_csrf:
    CSRF_TRUSTED_ORIGINS = [o.strip() for o in _env_csrf.split(',') if o.strip()]

if not DEBUG:
    SECURE_SSL_REDIRECT = os.environ.get('DJANGO_SECURE_SSL_REDIRECT', 'True').lower() in ('true', '1', 'yes')
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_HSTS_SECONDS = 31536000
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_CONTENT_TYPE_NOSNIFF = True

# ============================================================
# Django REST Framework
# ============================================================
REST_FRAMEWORK = {
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
    ],
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
        'rest_framework.authentication.SessionAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAdminUser',
    ],
    'DEFAULT_THROTTLE_CLASSES': [
        'rest_framework.throttling.AnonRateThrottle',
    ],
    'DEFAULT_THROTTLE_RATES': {
        'anon': '3000/hour',
        'form_submit': '10/hour',
        'admin_login': os.environ.get('DJANGO_ADMIN_LOGIN_THROTTLE_RATE', '20/hour'),
    },
}

# ============================================================
# Email (auto-SMTP when EMAIL_HOST is set, else console fallback)
# ============================================================
EMAIL_HOST = os.environ.get('EMAIL_HOST', '').strip()
EMAIL_PORT = int(os.environ.get('EMAIL_PORT', '587') or '587')
EMAIL_HOST_USER = os.environ.get('EMAIL_HOST_USER', '').strip()
EMAIL_HOST_PASSWORD = os.environ.get('EMAIL_HOST_PASSWORD', '')
EMAIL_USE_TLS = os.environ.get('EMAIL_USE_TLS', 'True').lower() in ('true', '1', 'yes')
EMAIL_USE_SSL = os.environ.get('EMAIL_USE_SSL', 'False').lower() in ('true', '1', 'yes')
EMAIL_BACKEND = (
    os.environ.get('DJANGO_EMAIL_BACKEND')
    or os.environ.get('EMAIL_BACKEND')
    or (
        'django.core.mail.backends.smtp.EmailBackend'
        if EMAIL_HOST
        else 'django.core.mail.backends.console.EmailBackend'
    )
).strip()
DEFAULT_FROM_EMAIL = os.environ.get('DEFAULT_FROM_EMAIL', 'noreply@sentrai.in').strip()
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', 'info@sentrai.in').strip()

# ============================================================
# Deployment & Cloudflare Turnstile
# ============================================================
BACKEND_BASE_URL = os.environ.get('BACKEND_BASE_URL', '').strip().rstrip('/')
TURNSTILE_SECRET_KEY = os.environ.get('TURNSTILE_SECRET_KEY', '').strip()
TURNSTILE_ALLOWED_HOSTNAMES = [
    h.strip() for h in os.environ.get('TURNSTILE_ALLOWED_HOSTNAMES', '').split(',') if h.strip()
]

# Resend API Configuration (loaded from .env / environment variables)
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
RESEND_API_KEY_SECONDARY = os.environ.get('RESEND_API_KEY_SECONDARY', '')
RESEND_API_KEYS = [
    key.strip()
    for key in (
        os.environ.get('RESEND_API_KEYS', '').split(',')
        if os.environ.get('RESEND_API_KEYS')
        else [RESEND_API_KEY, RESEND_API_KEY_SECONDARY]
    )
    if key and key.strip()
]
RESEND_FROM_EMAIL = 'Sentr AI <noreply@sentrai.in>'
RESEND_CAREERS_FROM_EMAIL = 'Sentr AI Careers <careers@sentrai.in>'
RESEND_AINDRI_FROM_EMAIL = 'Aindri by Sentr AI <aindri@sentrai.in>'

MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')
