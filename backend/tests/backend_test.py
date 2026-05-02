"""Backend tests for MedSpaBookings.co API endpoints."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://medspa-audit-preview.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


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
        assert "message" in data
        assert isinstance(data["message"], str)
        assert len(data["message"]) > 0


# ---------- Audit Requests ----------
class TestAuditRequests:
    def test_create_valid(self, api_client):
        payload = _valid_payload()
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "message" in data
        assert "Thank you" in data["message"]
        # Verify persisted via GET list
        r2 = api_client.get(f"{API}/audit-requests")
        assert r2.status_code == 200
        items = r2.json()
        ids = [it["id"] for it in items]
        assert data["id"] in ids
        # Ensure _id is excluded
        for it in items:
            assert "_id" not in it

    def test_create_without_optional_field(self, api_client):
        payload = _valid_payload()
        payload.pop("estimated_monthly_leads", None)
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 201, r.text
        assert "id" in r.json()

    def test_create_optional_null(self, api_client):
        payload = _valid_payload(estimated_monthly_leads=None)
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 201, r.text

    def test_invalid_email_422(self, api_client):
        payload = _valid_payload(email="not-an-email")
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 422

    @pytest.mark.parametrize("missing_field", [
        "full_name", "clinic_name", "website_url", "instagram_handle",
        "email", "phone", "city_state", "biggest_issue",
    ])
    def test_missing_required_field_422(self, api_client, missing_field):
        payload = _valid_payload()
        payload.pop(missing_field)
        r = api_client.post(f"{API}/audit-requests", json=payload)
        assert r.status_code == 422, f"Expected 422 when missing {missing_field}, got {r.status_code}"

    def test_list_sorted_desc(self, api_client):
        # create two
        p1 = _valid_payload(clinic_name="TEST_A_Clinic")
        p2 = _valid_payload(clinic_name="TEST_B_Clinic")
        r1 = api_client.post(f"{API}/audit-requests", json=p1)
        r2 = api_client.post(f"{API}/audit-requests", json=p2)
        assert r1.status_code == 201 and r2.status_code == 201
        r = api_client.get(f"{API}/audit-requests")
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list) and len(items) >= 2
        # Check sorted desc by created_at
        dates = [it["created_at"] for it in items]
        assert dates == sorted(dates, reverse=True)
