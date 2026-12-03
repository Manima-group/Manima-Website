import json
from app.db import SessionLocal
from app import models
from tests.conftest import login, make_user

BASE = {"form_type": "quick", "name": "Test Person", "email": "test@example.com", "service_interest": "AI/ML Development", "requirement": "We need demand forecasting for 40 SKUs.", "consent_contact": True}


def post(client, data, files=None, key=None):
    headers = {"Idempotency-Key": key} if key else {}
    return client.post("/api/v1/leads", data={"payload": json.dumps(data)}, files=files or [], headers=headers)


def test_lead_saved_with_reference_and_outbox(client):
    r = post(client, {**BASE, "attribution": {"last_touch": {"channel": "google_organic", "landing_page": "/services/ai-ml-development"}}})
    assert r.status_code == 201, r.text
    ref = r.json()["reference"]
    assert ref.startswith("MAN-")
    db = SessionLocal()
    lead = db.query(models.Lead).filter_by(reference=ref).one()
    assert lead.source_channel == "google_organic" and lead.landing_page == "/services/ai-ml-development"
    assert lead.stage == "New" and lead.consent_contact
    kinds = sorted(e.kind for e in db.query(models.OutboxEvent))
    assert kinds == ["crm.sync", "email.ack", "email.admin"]
    # integrations are not configured, so events must be marked skipped, not done
    statuses = {e.kind: e.status for e in db.query(models.OutboxEvent)}
    assert set(statuses.values()) == {"skipped"}
    assert lead.crm_sync_status == "not_configured"


def test_requires_contact_and_consent(client):
    r = post(client, {**BASE, "email": None, "phone": None})
    assert r.status_code == 422
    r = post(client, {**BASE, "consent_contact": False})
    assert r.status_code == 422


def test_invalid_phone_rejected(client):
    r = post(client, {**BASE, "phone": "abc"})
    assert r.status_code == 422 and "phone" in r.json()["field_errors"]


def test_idempotency_returns_same_reference(client):
    a = post(client, BASE, key="k-123")
    b = post(client, BASE, key="k-123")
    assert a.json()["reference"] == b.json()["reference"] and b.json()["duplicate"]
    assert SessionLocal().query(models.Lead).count() == 1


def test_duplicate_submission_prevented(client):
    a = post(client, BASE, key="k-1")
    b = post(client, BASE, key="k-2")
    assert b.json()["duplicate"] and a.json()["reference"] == b.json()["reference"]
    assert SessionLocal().query(models.Lead).count() == 1


def test_honeypot_stores_nothing(client):
    r = post(client, {**BASE, "website": "http://spam"})
    assert r.status_code == 201
    assert SessionLocal().query(models.Lead).count() == 0


def test_rate_limit(client):
    for i in range(8):
        assert post(client, {**BASE, "requirement": f"Requirement number {i} with detail"}).status_code == 201
    assert post(client, {**BASE, "requirement": "one more requirement"}).status_code == 429


def test_digital_twin_details_kept(client):
    r = post(client, {**BASE, "form_type": "digital_twin", "company": "Plant Co", "asset_type": "CNC machine", "protocols": "OPC UA", "control_mode": "Read-only monitoring"})
    assert r.status_code == 201
    lead = SessionLocal().query(models.Lead).one()
    assert lead.details["asset_type"] == "CNC machine" and lead.details["control_mode"] == "Read-only monitoring"


def test_file_upload_validation(client):
    ok = post(client, BASE, files=[("files", ("brief.pdf", b"%PDF-1.4 test", "application/pdf"))])
    assert ok.status_code == 201
    bad = post(client, {**BASE, "requirement": "different requirement text"}, files=[("files", ("evil.pdf", b"MZ\x90\x00", "application/pdf"))])
    assert bad.status_code == 422
    exe = post(client, {**BASE, "requirement": "another requirement text"}, files=[("files", ("x.exe", b"MZ", "application/octet-stream"))])
    assert exe.status_code == 422
    assert SessionLocal().query(models.LeadAttachment).count() == 1


def test_consent_and_newsletter(client):
    assert client.post("/api/v1/consent", json={"consent_id": "abcd-1234-efgh", "analytics": True, "policy_version": "2026-12-01"}).status_code == 201
    assert client.post("/api/v1/consent", json={"consent_id": "abcd-1234-efgh", "policy_version": "2026-12-01", "withdrawn": True}).status_code == 201
    assert client.post("/api/v1/newsletter", json={"email": "a@example.com", "consent": True}).status_code == 202
    sub = SessionLocal().query(models.NewsletterSubscriber).one()
    assert sub.status == "pending"
    assert client.get("/api/v1/newsletter/confirm", params={"token": "wrong"}).status_code == 400


def test_full_pipeline_to_admin(client):
    """Visitor submits → database → admin sees it → sales stage update with history."""
    make_user()
    ref = post(client, BASE).json()["reference"]
    csrf = login(client)
    leads = client.get("/api/v1/admin/leads").json()
    assert leads["total"] == 1 and leads["items"][0]["reference"] == ref
    lid = leads["items"][0]["id"]
    r = client.patch(f"/api/v1/admin/leads/{lid}", json={"stage": "Qualified"}, headers={"X-CSRF-Token": csrf})
    assert r.status_code == 200 and r.json()["stage"] == "Qualified"
    assert client.post(f"/api/v1/admin/leads/{lid}/notes", json={"body": "Called, interested"}, headers={"X-CSRF-Token": csrf}).status_code == 201
    detail = client.get(f"/api/v1/admin/leads/{lid}").json()
    assert [h["to"] for h in detail["history"]] == ["Qualified", "New"] and detail["notes"][0]["body"] == "Called, interested"
    summary = client.get("/api/v1/admin/reports/summary").json()
    assert summary["total_leads"] == 1 and summary["qualified"] == 1
    assert summary["integrations"]["manima_hub_crm"] == "not_configured"
