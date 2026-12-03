import json
import secrets
from datetime import datetime, timedelta, timezone

import httpx
from fastapi import APIRouter, BackgroundTasks, Depends, File, Form, Header, HTTPException, Request, UploadFile
from fastapi.responses import HTMLResponse, JSONResponse
from pydantic import ValidationError
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_db
from .. import models
from ..outbox import process_pending
from ..schemas import ConsentIn, LeadCreated, LeadIn, NewsletterIn
from ..security import client_ip, keyed_hash, limiter, sha256
from ..uploads import read_and_validate, store

router = APIRouter(prefix="/api/v1", tags=["public"])
settings = get_settings()
DEDUPE_WINDOW = timedelta(minutes=30)


def make_reference() -> str:
    return f"MAN-{datetime.now(timezone.utc):%y%m%d}-{secrets.token_hex(3).upper()}"


def score(lead: LeadIn) -> int:
    s = 10
    s += 10 if lead.email else 0
    s += 10 if lead.phone else 0
    s += 10 if lead.company else 0
    s += 10 if len(lead.requirement) > 120 else 0
    s += {"₹1 lakh–₹5 lakhs": 15, "₹5 lakhs–₹15 lakhs": 20, "Above ₹15 lakhs": 25, "₹25,000–₹1 lakh": 8}.get(lead.budget or "", 0)
    s += 10 if lead.timeline in ("As soon as possible", "Within 1 month", "1–3 months") else 0
    s += 5 if lead.form_type in ("consultation", "demo", "quote") else 0
    return min(s, 100)


def _channel(t: dict | None) -> str | None:
    return (t or {}).get("channel") if isinstance(t, dict) else None


async def verify_captcha(token: str | None, ip: str) -> bool:
    if not settings.turnstile_secret:
        return True  # not configured: rely on honeypot + rate limiting (documented)
    if not token:
        return False
    async with httpx.AsyncClient(timeout=10) as c:
        r = await c.post("https://challenges.cloudflare.com/turnstile/v0/siteverify", data={"secret": settings.turnstile_secret, "response": token, "remoteip": ip})
        return bool(r.json().get("success"))


@router.get("/health")
def health(db: Session = Depends(get_db)):
    db.execute(models.Lead.__table__.select().limit(1))
    return {"status": "ok"}


@router.post("/leads", response_model=LeadCreated, status_code=201)
async def create_lead(
    request: Request,
    background: BackgroundTasks,
    payload: str = Form(...),
    files: list[UploadFile] = File(default=[]),
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),
):
    ip = client_ip(request)
    # Idempotent replay: same key returns the original reference without counting against the limit
    if idempotency_key:
        if len(idempotency_key) > 80:
            raise HTTPException(400, "Invalid Idempotency-Key")
        existing = db.query(models.Lead).filter_by(idempotency_key=idempotency_key).first()
        if existing:
            return LeadCreated(reference=existing.reference, duplicate=True)

    if not limiter.hit(f"lead:{ip}", settings.rate_limit_per_10min, 600):
        raise HTTPException(429, "Too many submissions. Please try again later.")

    try:
        raw = json.loads(payload)
        if not isinstance(raw, dict):
            raise ValueError
    except ValueError:
        raise HTTPException(400, "Invalid payload")
    try:
        data = LeadIn.model_validate(raw)
    except ValidationError as e:
        field_errors = {}
        for err in e.errors():
            loc = err["loc"][0] if err["loc"] else "form"
            field_errors[str(loc)] = err["msg"].removeprefix("Value error, ")
        return JSONResponse(status_code=422, content={"detail": "Validation failed", "field_errors": field_errors})

    if data.website:  # honeypot filled: accept silently, store nothing
        return LeadCreated(reference=make_reference())
    if not await verify_captcha(data.captcha_token, ip):
        raise HTTPException(400, "Verification failed. Please refresh and try again.")

    contact_key = (data.email or "").lower() + "|" + (data.phone or "").replace(" ", "")
    dedupe = keyed_hash(f"{data.form_type}|{contact_key}|{' '.join(data.requirement.lower().split())}")
    recent = (
        db.query(models.Lead)
        .filter(models.Lead.dedupe_hash == dedupe, models.Lead.created_at >= datetime.now(timezone.utc) - DEDUPE_WINDOW)
        .first()
    )
    if recent:
        return LeadCreated(reference=recent.reference, duplicate=True)

    stored_files = await read_and_validate(files) if files else []
    attr = data.attribution or {}
    last, first = attr.get("last_touch") or {}, attr.get("first_touch") or {}
    lead = models.Lead(
        reference=make_reference(),
        form_type=data.form_type,
        name=data.name,
        email=str(data.email).lower() if data.email else None,
        phone=data.phone,
        company=data.company,
        designation=data.designation,
        industry=data.industry,
        service_interest=data.service_interest,
        product_interest=data.product_interest,
        requirement=data.requirement,
        budget=data.budget,
        timeline=data.timeline,
        details=data.details,
        landing_page=(last.get("landing_page") if isinstance(last, dict) else None) or data.page_url,
        source_channel=_channel(last) or "direct",
        first_touch_channel=_channel(first),
        campaign=(last.get("utm_campaign") if isinstance(last, dict) else None),
        attribution={"first_touch": first, "last_touch": last, "submitted_on": data.page_url},
        consent_contact=True,
        consent_marketing=data.consent_marketing,
        consent_at=datetime.now(timezone.utc),
        lead_score=score(data),
        idempotency_key=idempotency_key,
        dedupe_hash=dedupe,
        ip_hash=keyed_hash(ip),
    )
    db.add(lead)
    db.flush()
    for f in stored_files:
        key = store(f["data"])
        db.add(models.LeadAttachment(lead_id=lead.id, original_name=f["name"], storage_key=key, content_type=f["content_type"], size_bytes=len(f["data"]), sha256=f["sha256"]))
    db.add(models.LeadStatusHistory(lead_id=lead.id, from_stage=None, to_stage="New"))
    base = {"lead_id": lead.id, "reference": lead.reference, "form_type": lead.form_type, "service_interest": lead.service_interest, "product_interest": lead.product_interest, "company": lead.company, "lead_score": lead.lead_score}
    if lead.email:
        db.add(models.OutboxEvent(kind="email.ack", payload={**base, "email": lead.email, "name": lead.name}))
    db.add(models.OutboxEvent(kind="email.admin", payload=base))
    db.add(models.OutboxEvent(kind="crm.sync", payload={**base, "name": lead.name, "email": lead.email, "phone": lead.phone, "requirement": lead.requirement, "source": lead.source_channel}))
    if data.consent_marketing and lead.email and not db.query(models.NewsletterSubscriber).filter_by(email=lead.email).first():
        _new_subscriber(db, lead.email, f"lead:{lead.reference}")
    try:
        db.commit()  # durable save happens here; success is only reported after this point
    except IntegrityError:
        db.rollback()
        existing = db.query(models.Lead).filter_by(idempotency_key=idempotency_key).first() if idempotency_key else None
        if existing:
            return LeadCreated(reference=existing.reference, duplicate=True)
        raise HTTPException(500, "Could not save the enquiry. Please try again.")
    background.add_task(process_pending)
    return LeadCreated(reference=lead.reference)


@router.post("/consent", status_code=201)
def record_consent(body: ConsentIn, request: Request, db: Session = Depends(get_db)):
    if not limiter.hit(f"consent:{client_ip(request)}", 30, 600):
        raise HTTPException(429, "Too many requests")
    db.add(models.ConsentRecord(**body.model_dump(), expires_at=datetime.now(timezone.utc) + timedelta(days=180)))
    db.commit()
    return {"ok": True}


def _new_subscriber(db: Session, email: str, source: str | None):
    token = secrets.token_urlsafe(24)
    db.add(models.NewsletterSubscriber(email=email, status="pending", confirm_token_hash=sha256(token), unsubscribe_token_hash=sha256(secrets.token_urlsafe(24)), source=source))
    db.add(models.OutboxEvent(kind="email.newsletter_confirm", payload={"email": email, "token": token}))


@router.post("/newsletter", status_code=202)
def subscribe(body: NewsletterIn, request: Request, background: BackgroundTasks, db: Session = Depends(get_db)):
    if not body.consent:
        raise HTTPException(422, "Consent is required")
    if not limiter.hit(f"nl:{client_ip(request)}", 5, 600):
        raise HTTPException(429, "Too many requests")
    email = str(body.email).lower()
    sub = db.query(models.NewsletterSubscriber).filter_by(email=email).first()
    if not sub:
        _new_subscriber(db, email, body.source)
    elif sub.status == "unsubscribed":
        db.delete(sub)
        db.flush()
        _new_subscriber(db, email, body.source)
    db.commit()
    background.add_task(process_pending)
    return {"ok": True}  # same response whether or not the address exists (no enumeration)


@router.get("/newsletter/confirm", response_class=HTMLResponse)
def confirm(token: str, db: Session = Depends(get_db)):
    sub = db.query(models.NewsletterSubscriber).filter_by(confirm_token_hash=sha256(token)).first()
    if not sub:
        return HTMLResponse("<p>This confirmation link is invalid or has already been used.</p>", status_code=400)
    sub.status, sub.confirmed_at, sub.confirm_token_hash = "confirmed", datetime.now(timezone.utc), None
    db.commit()
    return HTMLResponse(f'<p>Subscription confirmed. <a href="{settings.site_url}">Return to Manima</a></p>')


@router.get("/newsletter/unsubscribe", response_class=HTMLResponse)
def unsubscribe(token: str, db: Session = Depends(get_db)):
    sub = db.query(models.NewsletterSubscriber).filter_by(unsubscribe_token_hash=sha256(token)).first()
    if sub:
        sub.status, sub.unsubscribed_at = "unsubscribed", datetime.now(timezone.utc)
        db.commit()
    return HTMLResponse("<p>You have been unsubscribed.</p>")
