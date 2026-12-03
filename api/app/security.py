import hashlib
import hmac
import secrets
import time
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone

from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from fastapi import Depends, HTTPException, Request
from sqlalchemy.orm import Session as DBSession

from .config import get_settings
from .db import get_db
from . import models

settings = get_settings()
ph = PasswordHasher()
SESSION_COOKIE = "manima_admin"

# Backend-enforced RBAC. Keep in sync with ADMIN_USER_GUIDE.md.
PERMISSIONS: dict[str, set[str]] = {
    "super_admin": {"leads.read", "leads.read_all", "leads.write", "leads.assign", "leads.export", "leads.delete", "reports.read", "users.manage", "audit.read", "integrations.manage"},
    "sales_manager": {"leads.read", "leads.read_all", "leads.write", "leads.assign", "leads.export", "reports.read"},
    "sales_executive": {"leads.read", "leads.write"},  # only leads assigned to them
    "marketing_manager": {"leads.read", "leads.read_all", "reports.read", "leads.export"},
    "content_editor": set(),
    "analytics_viewer": {"reports.read"},
}


def hash_password(pw: str) -> str:
    return ph.hash(pw)


def verify_password(pw: str, hashed: str) -> bool:
    try:
        return ph.verify(hashed, pw)
    except VerifyMismatchError:
        return False
    except Exception:
        return False


def sha256(value: str) -> str:
    return hashlib.sha256(value.encode()).hexdigest()


def keyed_hash(value: str) -> str:
    """HMAC used for IPs and contact dedupe so raw values are not stored twice."""
    return hmac.new(settings.secret_key.encode(), value.encode(), hashlib.sha256).hexdigest()


def client_ip(request: Request) -> str:
    # Trust X-Forwarded-For only from the reverse proxy (Next.js / nginx) in front of the API.
    fwd = request.headers.get("x-forwarded-for")
    if fwd:
        return fwd.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


class SlidingWindowLimiter:
    """In-memory limiter. Sufficient for a single API instance; use Redis for multiple instances."""

    def __init__(self):
        self.hits: dict[str, deque] = defaultdict(deque)

    def hit(self, key: str, limit: int, window_s: int) -> bool:
        now = time.monotonic()
        q = self.hits[key]
        while q and q[0] < now - window_s:
            q.popleft()
        if len(q) >= limit:
            return False
        q.append(now)
        return True

    def count(self, key: str, window_s: int) -> int:
        now = time.monotonic()
        q = self.hits[key]
        while q and q[0] < now - window_s:
            q.popleft()
        return len(q)

    def reset(self):
        self.hits.clear()


limiter = SlidingWindowLimiter()


def create_session(db: DBSession, user: models.User) -> tuple[str, str]:
    token = secrets.token_urlsafe(32)
    csrf = secrets.token_urlsafe(24)
    db.add(models.Session(token_hash=sha256(token), csrf_token=csrf, user_id=user.id, expires_at=datetime.now(timezone.utc) + timedelta(hours=settings.session_hours)))
    user.last_login_at = datetime.now(timezone.utc)
    db.commit()
    return token, csrf


def _aware(dt: datetime) -> datetime:
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def current_session(request: Request, db: DBSession = Depends(get_db)) -> models.Session:
    token = request.cookies.get(SESSION_COOKIE)
    if not token:
        raise HTTPException(401, "Not authenticated")
    sess = db.query(models.Session).filter_by(token_hash=sha256(token)).first()
    if not sess or _aware(sess.expires_at) < datetime.now(timezone.utc) or not sess.user.is_active:
        raise HTTPException(401, "Session expired")
    if request.method not in ("GET", "HEAD", "OPTIONS"):
        sent = request.headers.get("x-csrf-token", "")
        if not hmac.compare_digest(sent, sess.csrf_token):
            raise HTTPException(403, "CSRF token missing or invalid")
    return sess


def current_user(sess: models.Session = Depends(current_session)) -> models.User:
    return sess.user


def require(permission: str):
    def dep(user: models.User = Depends(current_user)) -> models.User:
        if permission not in PERMISSIONS.get(user.role, set()):
            raise HTTPException(403, "You do not have permission for this action")
        return user

    return dep


def can(user: models.User, permission: str) -> bool:
    return permission in PERMISSIONS.get(user.role, set())


def audit(db: DBSession, user: models.User | None, action: str, entity: str | None = None, entity_id: str | None = None, detail: dict | None = None, ip: str | None = None):
    db.add(models.AuditLog(user_id=user.id if user else None, action=action, entity=entity, entity_id=entity_id, detail=detail, ip_hash=keyed_hash(ip) if ip else None))
