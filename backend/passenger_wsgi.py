"""Phusion Passenger WSGI entrypoint for GoDaddy cPanel Python App hosting."""
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sentrai.settings')

from sentrai.wsgi import application as _django_application  # noqa: E402


def application(environ, start_response):
    """Preserve /api prefix when cPanel Passenger mounts the app at /api."""
    script_name = environ.get('SCRIPT_NAME', '')
    path_info = environ.get('PATH_INFO', '')
    if script_name.rstrip('/') == '/api' and not path_info.startswith('/api'):
        environ['PATH_INFO'] = f'/api{path_info}' if path_info.startswith('/') else f'/api/{path_info}'
        environ['SCRIPT_NAME'] = ''
    return _django_application(environ, start_response)
