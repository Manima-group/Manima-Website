import smtplib
from unittest import mock

import pytest

from app.config import get_settings
from app.integrations import email


@pytest.fixture
def smtp_settings(monkeypatch):
    def apply(port: int, ssl_flag=None):
        s = get_settings()
        monkeypatch.setattr(s, "smtp_host", "smtp.example.com")
        monkeypatch.setattr(s, "smtp_port", port)
        monkeypatch.setattr(s, "smtp_user", "business@example.com")
        monkeypatch.setattr(s, "smtp_password", "pw")
        monkeypatch.setattr(s, "smtp_ssl", ssl_flag)
    return apply


def test_port_465_uses_implicit_ssl(smtp_settings):
    smtp_settings(465)
    with mock.patch.object(smtplib, "SMTP_SSL") as ssl_cls, mock.patch.object(smtplib, "SMTP") as plain_cls:
        email.send_email("a@example.com", "Hi", "Body")
    ssl_cls.assert_called_once()
    plain_cls.assert_not_called()
    conn = ssl_cls.return_value
    conn.starttls.assert_not_called()
    conn.login.assert_called_once_with("business@example.com", "pw")
    conn.send_message.assert_called_once()


def test_port_587_uses_starttls(smtp_settings):
    smtp_settings(587)
    with mock.patch.object(smtplib, "SMTP_SSL") as ssl_cls, mock.patch.object(smtplib, "SMTP") as plain_cls:
        email.send_email("a@example.com", "Hi", "Body")
    ssl_cls.assert_not_called()
    conn = plain_cls.return_value
    conn.starttls.assert_called_once()
    conn.send_message.assert_called_once()


def test_explicit_override(smtp_settings):
    smtp_settings(2525, ssl_flag=True)
    with mock.patch.object(smtplib, "SMTP_SSL") as ssl_cls:
        email.send_email("a@example.com", "Hi", "Body")
    ssl_cls.assert_called_once()
