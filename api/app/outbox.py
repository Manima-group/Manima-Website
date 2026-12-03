"""Processes outbox events with retries and exponential backoff."""
import logging
from datetime import datetime, timedelta, timezone

from sqlalchemy import or_
from .db import SessionLocal
from . import models
from .config import get_settings
from .security import keyed_hash
from .integrations.email import EmailNotConfigured, send_email
from .integrations.manima_hub import CRMNotConfigured, sync_lead

log = logging.getLogger("manima.outbox")
MAX_ATTEMPTS = 6


def _render(kind: str, p: dict) -> tuple[str, str, str]:
    s = get_settings()
    if kind == "email.ack":
        return p["email"], f"We received your enquiry ({p['reference']})", (
            f"Hello {p['name']},\n\nThank you for contacting Manima AI-Tech Solutions. We have received your enquiry "
            f"(reference {p['reference']}) and a member of our team will reply within one business day.\n\n"
            f"If it is urgent, call +91 93912 67369 or reply to this email.\n\nManima AI-Tech Solutions\nHyderabad, India\n"
        )
    if kind == "email.admin":
        return s.admin_notify_email, f"New {p['form_type']} lead {p['reference']}: {p.get('service_interest') or ''}", (
            f"New website lead {p['reference']}\nForm: {p['form_type']}\nService: {p.get('service_interest')}\n"
            f"Product: {p.get('product_interest')}\nCompany: {p.get('company')}\nScore: {p.get('lead_score')}\n\n"
            f"Open in admin: {s.site_url}/admin/leads/{p['lead_id']}\n"
        )
    if kind == "email.newsletter_confirm":
        return p["email"], "Confirm your Manima newsletter subscription", (
            f"Please confirm your subscription to the Manima weekly AI newsletter:\n{s.site_url}/api/v1/newsletter/confirm?token={p['token']}\n\n"
            "If you did not request this, ignore this email.\n"
        )
    raise ValueError(kind)


def process_pending(limit: int = 20) -> dict:
    db = SessionLocal()
    stats = {"done": 0, "skipped": 0, "failed": 0, "retry": 0}
    try:
        now = datetime.now(timezone.utc)
        events = (
            db.query(models.OutboxEvent)
            .filter(models.OutboxEvent.status == "pending")
            .filter(or_(models.OutboxEvent.next_attempt_at <= now, models.OutboxEvent.next_attempt_at.is_(None)))
            .order_by(models.OutboxEvent.id)
            .limit(limit)
            .all()
        )
        for ev in events:
            ev.attempts += 1
            try:
                if ev.kind.startswith("email."):
                    to, subject, body = _render(ev.kind, ev.payload)
                    provider = send_email(to, subject, body)
                    db.add(models.NotificationLog(channel="email", recipient_hash=keyed_hash(to), template=ev.kind, status="sent", provider=provider))
                elif ev.kind == "crm.sync":
                    ext = sync_lead(ev.payload)
                    lead = db.get(models.Lead, ev.payload["lead_id"])
                    if lead:
                        lead.crm_sync_status, lead.crm_external_id = "synced", ext
                ev.status, ev.processed_at, ev.last_error = "done", now, None
                stats["done"] += 1
            except (EmailNotConfigured, CRMNotConfigured) as e:
                ev.status, ev.last_error, ev.processed_at = "skipped", str(e), now
                if ev.kind == "crm.sync":
                    lead = db.get(models.Lead, ev.payload["lead_id"])
                    if lead:
                        lead.crm_sync_status = "not_configured"
                stats["skipped"] += 1
            except Exception as e:  # network/provider errors: retry with backoff
                log.warning("Outbox event %s failed: %s", ev.id, e)
                ev.last_error = str(e)[:500]
                if ev.attempts >= MAX_ATTEMPTS:
                    ev.status = "failed"
                    stats["failed"] += 1
                else:
                    ev.next_attempt_at = now + timedelta(minutes=2 ** ev.attempts)
                    stats["retry"] += 1
            db.commit()
    finally:
        db.close()
    return stats
