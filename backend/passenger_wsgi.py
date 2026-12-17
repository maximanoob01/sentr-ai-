"""Phusion Passenger WSGI entrypoint for GoDaddy cPanel Python App hosting."""
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sentrai.settings')

from sentrai.wsgi import application  # noqa: E402, F401
