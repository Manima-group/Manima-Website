"""Email adapter. Uses SMTP when configured; otherwise logs and reports 'not_configured' (never pretends to send)."""
import logging
import smtplib
import ssl
from email.message import EmailMessage

from ..config import get_settings

log = logging.getLogger("manima.email")


class EmailNotConfigured(Exception):
    pass


def send_email(to: str, subject: str, body: str) -> str:
    s = get_settings()
    if not s.smtp_host:
        log.info("Email not sent (SMTP not configured): to=<redacted> subject=%s", subject)
        raise EmailNotConfigured("SMTP is not configured")
    msg = EmailMessage()
    msg["From"] = s.smtp_from
    msg["To"] = to
    msg["Subject"] = subject
    msg.set_content(body)
    # Port 465 (e.g. GoDaddy Professional Email) uses implicit SSL; other ports use STARTTLS.
    use_ssl = s.smtp_ssl if s.smtp_ssl is not None else s.smtp_port == 465
    context = ssl.create_default_context()
    smtp: smtplib.SMTP
    if use_ssl:
        smtp = smtplib.SMTP_SSL(s.smtp_host, s.smtp_port, timeout=15, context=context)
    else:
        smtp = smtplib.SMTP(s.smtp_host, s.smtp_port, timeout=15)
    with smtp:
        if not use_ssl:
            smtp.starttls(context=context)
        if s.smtp_user:
            smtp.login(s.smtp_user, s.smtp_password or "")
        smtp.send_message(msg)
    return "smtp"
