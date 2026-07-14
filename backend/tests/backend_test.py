"""
Backend smoke tests for MedSpaBookings.co API.

Architecture (Feb 2026): GoHighLevel is the single source of truth for leads.
The backend only exposes health endpoints — no lead form, no Mongo lead storage,
no Resend email, no /admin. These tests assert that contract.
"""
import os

import httpx
import pytest

API_URL = os.environ.get(
    "API_URL",
    "https://medspa-audit-preview.preview.emergentagent.com",
).rstrip("/")


def _get(path):
    return httpx.get(f"{API_URL}/api{path}", timeout=15)


def test_root_alive():
    r = _get("/")
    assert r.status_code == 200
    assert "MedSpaBookings" in r.json().get("message", "")


def test_health_reports_ghl_source_of_truth():
    r = _get("/health")
    assert r.status_code == 200
    body = r.json()
    assert body["status"] == "ok"
    assert body["lead_source_of_truth"] == "gohighlevel"


@pytest.mark.parametrize("path", ["/audit-requests", "/admin/leads", "/admin/login"])
def test_removed_lead_endpoints_are_gone(path):
    # Old custom-form / admin endpoints must no longer exist.
    r = httpx.get(f"{API_URL}/api{path}", timeout=15)
    assert r.status_code == 404
