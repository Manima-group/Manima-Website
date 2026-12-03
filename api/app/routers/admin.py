import csv
import io
from datetime import datetime, timezone
from decimal import Decimal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response
from fastapi.responses import FileResponse, StreamingResponse
from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_db
from .. import models
from ..models import LEAD_STAGES, ROLES
from ..outbox import process_pending
from ..schemas import LeadUpdate, LoginIn, NoteIn, UserCreate
from ..security import (
    PERMISSIONS, SESSION_COOKIE, audit, can, client_ip, create_session, current_session, current_user,
    hash_password, limiter, require, sha256, verify_password,
)
from ..uploads import path_for

router = APIRouter(prefix="/api/v1/admin", tags=["admin"])
settings = get_settings()


def _user_out(u: models.User, csrf: str | None = None) -> dict:
    d = {"id": u.id, "email": u.email, "name": u.name, "role": u.role, "permissions": sorted(PERMISSIONS.get(u.role, []))}
    if csrf:
        d["csrf_token"] = csrf
    return d


@router.post("/auth/login")
def login(body: LoginIn, request: Request, response: Response, db: Session = Depends(get_db)):
    ip = client_ip(request)
    key = f"login:{ip}:{body.email.lower()}"
    if limiter.count(key, 900) >= 5:
        raise HTTPException(429, "Too many failed attempts. Try again in 15 minutes.")
    user = db.query(models.User).filter(func.lower(models.User.email) == body.email.lower()).first()
    if not user or not user.is_active or not verify_password(body.password, user.password_hash):
        limiter.hit(key, 1000, 900)
        audit(db, None, "auth.login_failed", "user", None, {"email_hash": sha256(body.email.lower())}, ip)
        db.commit()
        raise HTTPException(401, "Invalid email or password")
    token, csrf = create_session(db, user)
    audit(db, user, "auth.login", "user", str(user.id), None, ip)
    db.commit()
    response.set_cookie(SESSION_COOKIE, token, httponly=True, secure=settings.cookie_secure, samesite="strict", max_age=settings.session_hours * 3600, path="/")
    return _user_out(user, csrf)


@router.post("/auth/logout")
def logout(response: Response, sess: models.Session = Depends(current_session), db: Session = Depends(get_db)):
    s = db.get(models.Session, sess.id)
    if s:
        db.delete(s)
        db.commit()
    response.delete_cookie(SESSION_COOKIE, path="/")
    return {"ok": True}


@router.get("/auth/me")
def me(sess: models.Session = Depends(current_session)):
    return _user_out(sess.user, sess.csrf_token)


# ---------- Leads ----------

def _visible(q, user: models.User):
    q = q.filter(models.Lead.deleted_at.is_(None))
    if not can(user, "leads.read_all"):
        q = q.filter(models.Lead.assigned_to_id == user.id)
    return q


def _lead_row(l: models.Lead) -> dict:
    return {
        "id": l.id, "reference": l.reference, "form_type": l.form_type, "name": l.name, "email": l.email, "phone": l.phone,
        "company": l.company, "service_interest": l.service_interest, "product_interest": l.product_interest, "industry": l.industry,
        "stage": l.stage, "lead_score": l.lead_score, "source_channel": l.source_channel, "budget": l.budget, "timeline": l.timeline,
        "assigned_to": {"id": l.assigned_to.id, "name": l.assigned_to.name} if l.assigned_to else None,
        "follow_up_at": l.follow_up_at.isoformat() if l.follow_up_at else None,
        "expected_value": float(l.expected_value) if l.expected_value is not None else None,
        "won_value": float(l.won_value) if l.won_value is not None else None,
        "crm_sync_status": l.crm_sync_status, "created_at": l.created_at.isoformat(),
    }


def _filtered(db: Session, user: models.User, q: str | None, stage: str | None, form_type: str | None, service: str | None, source: str | None, assigned: str | None):
    query = _visible(db.query(models.Lead), user)
    if q:
        like = f"%{q.strip()[:100]}%"
        query = query.filter(or_(models.Lead.name.ilike(like), models.Lead.email.ilike(like), models.Lead.phone.ilike(like), models.Lead.company.ilike(like), models.Lead.reference.ilike(like), models.Lead.requirement.ilike(like)))
    if stage:
        query = query.filter(models.Lead.stage == stage)
    if form_type:
        query = query.filter(models.Lead.form_type == form_type)
    if service:
        query = query.filter(models.Lead.service_interest == service)
    if source:
        query = query.filter(models.Lead.source_channel == source)
    if assigned == "me":
        query = query.filter(models.Lead.assigned_to_id == user.id)
    elif assigned == "none":
        query = query.filter(models.Lead.assigned_to_id.is_(None))
    return query


@router.get("/leads")
def list_leads(
    q: str | None = None, stage: str | None = None, form_type: str | None = None, service: str | None = None,
    source: str | None = None, assigned: str | None = None,
    page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=200), sort: str = "-created_at",
    user: models.User = Depends(require("leads.read")), db: Session = Depends(get_db),
):
    query = _filtered(db, user, q, stage, form_type, service, source, assigned)
    col = {"created_at": models.Lead.created_at, "lead_score": models.Lead.lead_score, "follow_up_at": models.Lead.follow_up_at}.get(sort.lstrip("-"), models.Lead.created_at)
    query = query.order_by(col.desc() if sort.startswith("-") else col.asc(), models.Lead.id.desc())
    total = query.count()
    items = query.offset((page - 1) * page_size).limit(page_size).all()
    return {"total": total, "page": page, "page_size": page_size, "items": [_lead_row(l) for l in items], "stages": LEAD_STAGES}


@router.get("/leads/export")
def export_leads(
    request: Request,
    format: str = Query("csv", pattern="^(csv|xlsx)$"), q: str | None = None, stage: str | None = None, form_type: str | None = None,
    service: str | None = None, source: str | None = None, assigned: str | None = None,
    user: models.User = Depends(require("leads.export")), db: Session = Depends(get_db),
):
    rows = _filtered(db, user, q, stage, form_type, service, source, assigned).order_by(models.Lead.created_at.desc()).limit(10000).all()
    headers = ["reference", "created_at", "form_type", "stage", "name", "email", "phone", "company", "industry", "service_interest", "product_interest", "budget", "timeline", "lead_score", "source_channel", "assigned_to", "expected_value", "won_value", "requirement"]

    def val(l, h):
        v = l.assigned_to.name if h == "assigned_to" and l.assigned_to else getattr(l, h, None) if h != "assigned_to" else ""
        if isinstance(v, datetime):
            v = v.isoformat()
        if isinstance(v, Decimal):
            v = float(v)
        v = "" if v is None else v
        if isinstance(v, str) and v[:1] in ("=", "+", "-", "@"):  # prevent CSV/Excel formula injection
            v = "'" + v
        return v

    audit(db, user, "leads.export", "lead", None, {"count": len(rows), "format": format}, client_ip(request))
    db.commit()
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d")
    if format == "csv":
        buf = io.StringIO()
        w = csv.writer(buf)
        w.writerow(headers)
        for l in rows:
            w.writerow([val(l, h) for h in headers])
        return StreamingResponse(iter([buf.getvalue()]), media_type="text/csv", headers={"Content-Disposition": f'attachment; filename="manima-leads-{stamp}.csv"'})
    from openpyxl import Workbook

    wb = Workbook()
    ws = wb.active
    ws.title = "Leads"
    ws.append(headers)
    for l in rows:
        ws.append([val(l, h) for h in headers])
    out = io.BytesIO()
    wb.save(out)
    out.seek(0)
    return StreamingResponse(out, media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", headers={"Content-Disposition": f'attachment; filename="manima-leads-{stamp}.xlsx"'})


def _get_lead(db: Session, user: models.User, lead_id: int) -> models.Lead:
    l = _visible(db.query(models.Lead), user).filter(models.Lead.id == lead_id).first()
    if not l:
        raise HTTPException(404, "Lead not found")
    return l


@router.get("/leads/{lead_id}")
def get_lead(lead_id: int, request: Request, user: models.User = Depends(require("leads.read")), db: Session = Depends(get_db)):
    l = _get_lead(db, user, lead_id)
    audit(db, user, "lead.view", "lead", str(l.id), None, client_ip(request))
    db.commit()
    d = _lead_row(l)
    d.update({
        "designation": l.designation, "requirement": l.requirement, "details": l.details, "attribution": l.attribution,
        "landing_page": l.landing_page, "first_touch_channel": l.first_touch_channel, "campaign": l.campaign,
        "consent_contact": l.consent_contact, "consent_marketing": l.consent_marketing, "consent_at": l.consent_at.isoformat() if l.consent_at else None,
        "notes": [{"id": n.id, "body": n.body, "author": n.author.name if n.author else None, "created_at": n.created_at.isoformat()} for n in l.notes],
        "history": [{"from": h.from_stage, "to": h.to_stage, "by": h.changed_by.name if h.changed_by else "Website", "at": h.created_at.isoformat()} for h in l.history],
        "attachments": [{"id": a.id, "name": a.original_name, "size": a.size_bytes, "content_type": a.content_type} for a in l.attachments],
    })
    return d


@router.patch("/leads/{lead_id}")
def update_lead(lead_id: int, body: LeadUpdate, request: Request, user: models.User = Depends(require("leads.write")), db: Session = Depends(get_db)):
    l = _get_lead(db, user, lead_id)
    changes = {}
    if body.stage and body.stage != l.stage:
        if body.stage not in LEAD_STAGES:
            raise HTTPException(422, "Unknown stage")
        db.add(models.LeadStatusHistory(lead_id=l.id, from_stage=l.stage, to_stage=body.stage, changed_by_id=user.id))
        changes["stage"] = [l.stage, body.stage]
        l.stage = body.stage
    if body.assigned_to_id is not None or body.unassign:
        if not can(user, "leads.assign"):
            raise HTTPException(403, "You cannot assign leads")
        if body.unassign:
            l.assigned_to_id = None
        else:
            target = db.get(models.User, body.assigned_to_id)
            if not target or not target.is_active:
                raise HTTPException(422, "Unknown user")
            l.assigned_to_id = target.id
        changes["assigned_to_id"] = l.assigned_to_id
    for f in ("follow_up_at", "expected_value", "won_value", "lead_score"):
        v = getattr(body, f)
        if v is not None:
            setattr(l, f, v)
            changes[f] = str(v)
    audit(db, user, "lead.update", "lead", str(l.id), changes, client_ip(request))
    db.commit()
    db.refresh(l)
    return _lead_row(l)


@router.post("/leads/{lead_id}/notes", status_code=201)
def add_note(lead_id: int, body: NoteIn, request: Request, user: models.User = Depends(require("leads.write")), db: Session = Depends(get_db)):
    l = _get_lead(db, user, lead_id)
    n = models.LeadNote(lead_id=l.id, author_id=user.id, body=body.body.strip())
    db.add(n)
    audit(db, user, "lead.note", "lead", str(l.id), None, client_ip(request))
    db.commit()
    return {"id": n.id, "body": n.body, "author": user.name, "created_at": n.created_at.isoformat()}


@router.get("/leads/{lead_id}/attachments/{att_id}")
def download_attachment(lead_id: int, att_id: int, request: Request, user: models.User = Depends(require("leads.read")), db: Session = Depends(get_db)):
    l = _get_lead(db, user, lead_id)
    a = next((x for x in l.attachments if x.id == att_id), None)
    if not a:
        raise HTTPException(404, "Attachment not found")
    audit(db, user, "lead.attachment_download", "lead", str(l.id), {"attachment": a.id}, client_ip(request))
    db.commit()
    return FileResponse(path_for(a.storage_key), media_type="application/octet-stream", filename=a.original_name, headers={"X-Content-Type-Options": "nosniff", "Cache-Control": "no-store"})


@router.delete("/leads/{lead_id}")
def delete_lead(lead_id: int, request: Request, user: models.User = Depends(require("leads.delete")), db: Session = Depends(get_db)):
    """Data deletion workflow: personal fields are erased, an anonymised record is kept for reporting."""
    l = _get_lead(db, user, lead_id)
    l.name, l.email, l.phone, l.company, l.designation = "[deleted]", None, None, None, None
    l.requirement, l.details, l.attribution, l.ip_hash = "[deleted on request]", {}, {}, None
    l.deleted_at = datetime.now(timezone.utc)
    for a in list(l.attachments):
        try:
            path_for(a.storage_key).unlink(missing_ok=True)
        except Exception:
            pass
        db.delete(a)
    for n in list(l.notes):
        db.delete(n)
    audit(db, user, "lead.delete_personal_data", "lead", str(l.id), None, client_ip(request))
    db.commit()
    return {"ok": True}


# ---------- Reports ----------

@router.get("/reports/summary")
def summary(user: models.User = Depends(require("reports.read")), db: Session = Depends(get_db)):
    base = db.query(models.Lead).filter(models.Lead.deleted_at.is_(None))
    total = base.count()
    by_stage = dict(base.with_entities(models.Lead.stage, func.count()).group_by(models.Lead.stage).all())
    by_form = dict(base.with_entities(models.Lead.form_type, func.count()).group_by(models.Lead.form_type).all())
    by_source = dict(base.with_entities(models.Lead.source_channel, func.count()).group_by(models.Lead.source_channel).all())
    by_service = dict(base.with_entities(models.Lead.service_interest, func.count()).group_by(models.Lead.service_interest).all())
    won_rows = base.filter(models.Lead.stage.in_(["Won", "Client Onboarded"]))
    won = won_rows.count()
    won_value = float(won_rows.with_entities(func.coalesce(func.sum(models.Lead.won_value), 0)).scalar() or 0)
    revenue_by_source = {k or "unknown": float(v or 0) for k, v in won_rows.with_entities(models.Lead.source_channel, func.sum(models.Lead.won_value)).group_by(models.Lead.source_channel).all()}
    qualified_stages = LEAD_STAGES[2:10]
    qualified = base.filter(models.Lead.stage.in_(qualified_stages)).count()
    proposals = base.filter(models.Lead.stage.in_(["Proposal Preparation", "Quotation Sent", "Negotiation", "Won", "Client Onboarded"])).count()
    due = base.filter(models.Lead.follow_up_at.isnot(None), models.Lead.follow_up_at <= datetime.now(timezone.utc), models.Lead.stage.notin_(["Won", "Client Onboarded", "Lost", "Unqualified"])).count()
    outbox = dict(db.query(models.OutboxEvent.kind, func.count()).filter(models.OutboxEvent.status != "done").group_by(models.OutboxEvent.kind).all())
    return {
        "total_leads": total, "qualified": qualified, "proposals": proposals, "won": won, "won_value": won_value,
        "conversion_rate": round(won / total * 100, 1) if total else 0.0,
        "by_stage": by_stage, "by_form_type": by_form, "by_source": by_source, "by_service": {k or "Not specified": v for k, v in by_service.items()},
        "revenue_by_source": revenue_by_source, "follow_ups_due": due,
        "integrations": {
            "email": "configured" if settings.smtp_host else "not_configured",
            "manima_hub_crm": "configured" if settings.manima_hub_api_url and settings.manima_hub_api_key else "not_configured",
            "turnstile": "configured" if settings.turnstile_secret else "not_configured",
            "google_analytics": "configured in frontend env only; traffic data is viewed in GA4",
        },
        "pending_integration_events": outbox,
    }


@router.post("/integrations/process-outbox")
def run_outbox(user: models.User = Depends(require("integrations.manage")), db: Session = Depends(get_db)):
    # Re-queue skipped events so newly configured integrations can pick them up
    db.query(models.OutboxEvent).filter(models.OutboxEvent.status.in_(["skipped", "failed"])).update({"status": "pending", "attempts": 0}, synchronize_session=False)
    db.commit()
    return process_pending(limit=500)


# ---------- Users and audit ----------

@router.get("/users")
def list_users(user: models.User = Depends(current_user), db: Session = Depends(get_db)):
    if not (can(user, "leads.assign") or can(user, "users.manage")):
        raise HTTPException(403, "Forbidden")
    return [{"id": u.id, "name": u.name, "email": u.email, "role": u.role, "is_active": u.is_active} for u in db.query(models.User).order_by(models.User.name)]


@router.post("/users", status_code=201)
def create_user(body: UserCreate, request: Request, user: models.User = Depends(require("users.manage")), db: Session = Depends(get_db)):
    if body.role not in ROLES:
        raise HTTPException(422, "Unknown role")
    if db.query(models.User).filter(func.lower(models.User.email) == body.email.lower()).first():
        raise HTTPException(409, "User already exists")
    u = models.User(email=body.email.lower(), name=body.name, role=body.role, password_hash=hash_password(body.password))
    db.add(u)
    db.flush()
    audit(db, user, "user.create", "user", str(u.id), {"role": body.role}, client_ip(request))
    db.commit()
    return {"id": u.id}


@router.get("/audit-logs")
def audit_logs(page: int = Query(1, ge=1), user: models.User = Depends(require("audit.read")), db: Session = Depends(get_db)):
    q = db.query(models.AuditLog).order_by(models.AuditLog.id.desc())
    return [{"id": a.id, "user_id": a.user_id, "action": a.action, "entity": a.entity, "entity_id": a.entity_id, "detail": a.detail, "at": a.created_at.isoformat()} for a in q.offset((page - 1) * 50).limit(50)]
