import json
from tests.conftest import login, make_user
from app.db import SessionLocal
from app import models


def _lead(client, i=0):
    return client.post("/api/v1/leads", data={"payload": json.dumps({"form_type": "quick", "name": "Visitor", "phone": "+91 90000 0000" + str(i), "requirement": f"Need an ERP system {i}", "consent_contact": True})})


def test_admin_requires_auth(client):
    assert client.get("/api/v1/admin/leads").status_code == 401
    assert client.get("/api/v1/admin/reports/summary").status_code == 401


def test_wrong_password_and_lockout(client):
    make_user()
    for _ in range(5):
        assert client.post("/api/v1/admin/auth/login", json={"email": "admin@example.com", "password": "nope"}).status_code == 401
    assert client.post("/api/v1/admin/auth/login", json={"email": "admin@example.com", "password": "correct horse battery"}).status_code == 429


def test_csrf_required_for_mutations(client):
    make_user()
    _lead(client)
    login(client)
    lid = client.get("/api/v1/admin/leads").json()["items"][0]["id"]
    assert client.patch(f"/api/v1/admin/leads/{lid}", json={"stage": "Contacted"}).status_code == 403
    assert client.patch(f"/api/v1/admin/leads/{lid}", json={"stage": "Contacted"}, headers={"X-CSRF-Token": "wrong"}).status_code == 403


def test_sales_executive_sees_only_assigned(client):
    make_user()
    exec_user = make_user("exec@example.com", "sales_executive")
    _lead(client, 1); _lead(client, 2)
    csrf = login(client)
    first = client.get("/api/v1/admin/leads").json()["items"][0]["id"]
    assert client.patch(f"/api/v1/admin/leads/{first}", json={"assigned_to_id": exec_user.id}, headers={"X-CSRF-Token": csrf}).status_code == 200
    client.cookies.clear()
    ecsrf = login(client, "exec@example.com")
    items = client.get("/api/v1/admin/leads").json()["items"]
    assert [i["id"] for i in items] == [first]
    # executives cannot export, reassign, or view reports
    assert client.get("/api/v1/admin/leads/export").status_code == 403
    assert client.patch(f"/api/v1/admin/leads/{first}", json={"unassign": True}, headers={"X-CSRF-Token": ecsrf}).status_code == 403
    assert client.get("/api/v1/admin/reports/summary").status_code == 403


def test_analytics_viewer_cannot_read_leads(client):
    make_user("viewer@example.com", "analytics_viewer")
    login(client, "viewer@example.com")
    assert client.get("/api/v1/admin/leads").status_code == 403
    assert client.get("/api/v1/admin/reports/summary").status_code == 200


def test_export_csv_escapes_formulas(client):
    make_user()
    client.post("/api/v1/leads", data={"payload": json.dumps({"form_type": "quick", "name": "=HYPERLINK(1)", "email": "x@example.com", "requirement": "Need a website soon", "consent_contact": True})})
    login(client)
    r = client.get("/api/v1/admin/leads/export?format=csv")
    assert r.status_code == 200 and "'=HYPERLINK(1)" in r.text
    x = client.get("/api/v1/admin/leads/export?format=xlsx")
    assert x.status_code == 200 and x.content[:2] == b"PK"


def test_delete_personal_data(client):
    make_user()
    _lead(client)
    csrf = login(client)
    lid = client.get("/api/v1/admin/leads").json()["items"][0]["id"]
    assert client.delete(f"/api/v1/admin/leads/{lid}", headers={"X-CSRF-Token": csrf}).status_code == 200
    lead = SessionLocal().get(models.Lead, lid)
    assert lead.phone is None and lead.name == "[deleted]"
    assert client.get("/api/v1/admin/leads").json()["total"] == 0


def test_logout_invalidates_session(client):
    make_user()
    csrf = login(client)
    assert client.post("/api/v1/admin/auth/logout", headers={"X-CSRF-Token": csrf}).status_code == 200
    assert client.get("/api/v1/admin/auth/me").status_code == 401
