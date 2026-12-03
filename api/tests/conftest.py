import os, tempfile, sys
_tmp = tempfile.mkdtemp()
os.environ["DATABASE_URL"] = os.environ.get("TEST_DATABASE_URL", f"sqlite:///{_tmp}/test.db")
os.environ["UPLOAD_DIR"] = f"{_tmp}/uploads"
os.environ["SECRET_KEY"] = "test-secret-key-that-is-long-enough-123456"
os.environ.pop("SMTP_HOST", None)
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import pytest
from fastapi.testclient import TestClient
from app.db import Base, engine, SessionLocal
from app import models
from app.main import app
from app.security import hash_password, limiter


@pytest.fixture(autouse=True)
def fresh_db():
    from sqlalchemy.orm import close_all_sessions
    close_all_sessions()
    engine.dispose()
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)
    limiter.reset()
    yield


@pytest.fixture
def client():
    return TestClient(app)


def make_user(email="admin@example.com", role="super_admin", pw="correct horse battery"):
    db = SessionLocal()
    u = models.User(email=email, name=email.split("@")[0].title(), role=role, password_hash=hash_password(pw))
    db.add(u); db.commit(); db.refresh(u); db.close()
    return u


def login(client, email="admin@example.com", pw="correct horse battery"):
    r = client.post("/api/v1/admin/auth/login", json={"email": email, "password": pw})
    assert r.status_code == 200, r.text
    return r.json()["csrf_token"]
