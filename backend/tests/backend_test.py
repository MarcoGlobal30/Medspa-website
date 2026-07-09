"""
Backend regression tests for MedSpaBookings.co — iteration 4.
Focus: new 12-field canonical AuditRequest schema with sms_consent + graceful
GHL webhook skipping when GHL_WEBHOOK_URL is empty.
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://medspa-audit-preview.preview.emergentagent.com").rstrip("/")
ADMIN_USER = "admin"
ADMIN_PASS = "S6Mzm_S0KRS*To^LwB9NYT!q7dZq"


def _valid_payload(suffix: str = None):
    suffix = suffix or uuid.uuid4().hex[:8]
    return {
        "first_name": "TESTJane",
        "last_name": f"Doe-{suffix}",
        "email": f"test_{suffix}@example.com",
        "phone": "+1 (555) 010-0100",
        "clinic_name": f"TEST_Clinic_{suffix}",
        "website": "https://example.com",
        "instagram_url": "https://instagram.com/example",
        "city": "Miami",
        "state": "FL",
        "main_challenge": "Missed Instagram / website enquiries",
        "monthly_lead_volume": "50 – 100 / month",
        "current_crm": "None yet",
        "sms_consent": True,
    }


# ---------- Health ----------
class TestHealth:
    def test_root(self):
        r = requests.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert "MedSpaBookings" in r.json().get("message", "")


# ---------- Audit Request (public) ----------
class TestAuditRequest:
    def test_create_valid_returns_201_with_id(self):
        payload = _valid_payload()
        r = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "message" in data

    def test_missing_required_returns_422(self):
        payload = _valid_payload()
        del payload["first_name"]
        r = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert r.status_code == 422

    def test_missing_sms_consent_returns_422(self):
        payload = _valid_payload()
        del payload["sms_consent"]
        r = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert r.status_code == 422

    def test_invalid_email_returns_422(self):
        payload = _valid_payload()
        payload["email"] = "not-an-email"
        r = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert r.status_code == 422

    def test_sms_consent_false_is_accepted_by_backend(self):
        """Backend does not enforce sms_consent=True (frontend does)."""
        payload = _valid_payload()
        payload["sms_consent"] = False
        r = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert r.status_code == 201

    def test_optional_fields_can_be_omitted(self):
        payload = _valid_payload()
        for k in ("website", "instagram_url", "monthly_lead_volume", "current_crm"):
            payload.pop(k, None)
        r = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert r.status_code == 201

    def test_ghl_skip_when_env_empty(self):
        """GHL_WEBHOOK_URL is empty in env — the backend must NOT crash, still 201."""
        payload = _valid_payload()
        r = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert r.status_code == 201


# ---------- Admin ----------
class TestAdmin:
    def test_login_unauth(self):
        r = requests.post(f"{BASE_URL}/api/admin/login")
        assert r.status_code == 401

    def test_login_wrong_creds(self):
        r = requests.post(f"{BASE_URL}/api/admin/login", auth=("admin", "wrong"))
        assert r.status_code == 401

    def test_login_ok(self):
        r = requests.post(f"{BASE_URL}/api/admin/login", auth=(ADMIN_USER, ADMIN_PASS))
        assert r.status_code == 200
        assert r.json().get("ok") is True

    def test_admin_leads_requires_auth(self):
        r = requests.get(f"{BASE_URL}/api/admin/leads")
        assert r.status_code == 401

    def test_admin_leads_returns_items_and_total(self):
        r = requests.get(f"{BASE_URL}/api/admin/leads", auth=(ADMIN_USER, ADMIN_PASS))
        assert r.status_code == 200
        data = r.json()
        assert "total" in data and "items" in data
        assert isinstance(data["items"], list)

    def test_new_lead_visible_in_admin_with_new_fields(self):
        # Create fresh lead
        payload = _valid_payload("adminview")
        c = requests.post(f"{BASE_URL}/api/audit-requests", json=payload)
        assert c.status_code == 201
        lead_id = c.json()["id"]

        # Fetch admin list
        r = requests.get(f"{BASE_URL}/api/admin/leads?limit=500", auth=(ADMIN_USER, ADMIN_PASS))
        assert r.status_code == 200
        items = r.json()["items"]
        found = next((it for it in items if it.get("id") == lead_id), None)
        assert found is not None, "Newly created lead not found in admin listing"
        # Verify new canonical fields persist
        assert found["first_name"] == payload["first_name"]
        assert found["last_name"] == payload["last_name"]
        assert found["email"] == payload["email"]
        assert found["clinic_name"] == payload["clinic_name"]
        assert found["city"] == payload["city"]
        assert found["state"] == payload["state"]
        assert found["main_challenge"] == payload["main_challenge"]
        assert found["sms_consent"] is True
        # No leaked _id
        assert "_id" not in found
