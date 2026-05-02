"""Backend tests for MedSpaBookings.co API endpoints (iteration 2 — admin auth)."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "http://localhost:8001").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_USER = os.environ.get("ADMIN_USERNAME", "admin")
ADMIN_PASS = os.environ.get("ADMIN_PASSWORD", "ChangeMe!MSB2025")


@pytest.fixture
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture
def admin_auth():
    return (ADMIN_USER, ADMIN_PASS)


def _valid_payload(**overrides):
    data = {
        "full_name": "TEST_Jane Doe",
        "clinic_name": "TEST_Glow Aesthetic",
        "website_url": "https://testclinic.com",
        "instagram_handle": "@testclinic",
        "email": "test_jane@example.com",
        "phone": "(555) 123-4567",
        "city_state": "Miami, FL",
        "biggest_issue": "Missed calls",
        "estimated_monthly_leads": "20 – 50",
    }
    data.update(overrides)
    return data


# ---------- Root ----------
class TestRoot:
    def test_root_greeting(self, api_client):
        r = api_client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data and isinstance(data["message"], str) and len(data["message"]) > 0


# ---------- Public POST remains unauthenticated ----------
class TestAuditRequestsPublicPost:
    def test_create_no_auth_ok_with_thankyou(self, api_client):
        payload = _valid_payload()
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "message" in data
        # Exact thank-you message per spec
        assert data["message"] == (
            "Thank you. Your audit request has been received. "
            "Our team will review your clinic\u2019s booking flow and contact you shortly."
        )

    def test_create_without_optional_field(self, api_client):
        payload = _valid_payload()
        payload.pop("estimated_monthly_leads", None)
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 201, r.text
        assert "id" in r.json()

    def test_invalid_email_422(self, api_client):
        r = api_client.post(f"{API}/audit-requests", json=_valid_payload(email="not-an-email"))
        assert r.status_code == 422

    @pytest.mark.parametrize("missing_field", [
        "full_name", "clinic_name", "website_url", "instagram_handle",
        "email", "phone", "city_state", "biggest_issue",
    ])
    def test_missing_required_field_422(self, api_client, missing_field):
        payload = _valid_payload()
        payload.pop(missing_field)
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 422


# ---------- Protected GET /api/audit-requests ----------
class TestAuditRequestsProtectedGet:
    def test_list_requires_auth_401(self, api_client):
        r = api_client.get(f"{API}/audit-requests")
        assert r.status_code == 401

    def test_list_wrong_creds_401(self, api_client):
        r = api_client.get(f"{API}/audit-requests", auth=("admin", "wrong-password"))
        assert r.status_code == 401

    def test_list_with_admin_auth_ok(self, api_client, admin_auth):
        # ensure at least one record
        api_client.post(f"{API}/audit-requests", json=_valid_payload(clinic_name="TEST_ProtectedGET"))
        r = api_client.get(f"{API}/audit-requests", auth=admin_auth)
        assert r.status_code == 200, r.text
        items = r.json()
        assert isinstance(items, list) and len(items) >= 1
        for it in items:
            assert "_id" not in it
            assert "id" in it and "email" in it
        # Sorted desc by created_at
        dates = [it["created_at"] for it in items]
        assert dates == sorted(dates, reverse=True)


# ---------- Admin endpoints ----------
class TestAdminEndpoints:
    def test_admin_login_no_auth_401(self, api_client):
        r = api_client.post(f"{API}/admin/login")
        assert r.status_code == 401

    def test_admin_login_wrong_creds_401(self, api_client):
        r = api_client.post(f"{API}/admin/login", auth=("admin", "wrong"))
        assert r.status_code == 401

    def test_admin_login_ok(self, api_client, admin_auth):
        r = api_client.post(f"{API}/admin/login", auth=admin_auth)
        assert r.status_code == 200, r.text
        assert r.json() == {"ok": True}

    def test_admin_leads_no_auth_401(self, api_client):
        r = api_client.get(f"{API}/admin/leads")
        assert r.status_code == 401

    def test_admin_leads_ok_shape(self, api_client, admin_auth):
        # ensure a record exists
        api_client.post(f"{API}/audit-requests", json=_valid_payload(clinic_name="TEST_AdminLeadsShape"))
        r = api_client.get(f"{API}/admin/leads?limit=500", auth=admin_auth)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "total" in data and isinstance(data["total"], int)
        assert "items" in data and isinstance(data["items"], list)
        assert data["total"] >= 1
        assert len(data["items"]) >= 1
        for it in data["items"]:
            assert "_id" not in it
            for k in ("id", "full_name", "clinic_name", "email", "phone",
                      "city_state", "website_url", "instagram_handle",
                      "biggest_issue", "created_at"):
                assert k in it, f"missing key {k} in lead item"
