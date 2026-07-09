from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBasic, HTTPBasicCredentials
import secrets
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

import httpx

from emailer import send_lead_email

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ---------- Admin basic auth ----------
security = HTTPBasic()


def require_admin(credentials: HTTPBasicCredentials = Depends(security)):
    expected_user = os.environ.get("ADMIN_USERNAME", "admin")
    expected_pass = os.environ.get("ADMIN_PASSWORD", "")
    if not expected_pass:
        raise HTTPException(status_code=503, detail="Admin access is not configured.")
    u_ok = secrets.compare_digest(credentials.username.encode(), expected_user.encode())
    p_ok = secrets.compare_digest(credentials.password.encode(), expected_pass.encode())
    if not (u_ok and p_ok):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials",
            headers={"WWW-Authenticate": "Basic"},
        )
    return credentials.username

# ---------- Models ----------

class AuditRequestCreate(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=120)
    first_name: Optional[str] = Field(default=None, max_length=80)
    last_name: Optional[str] = Field(default=None, max_length=80)
    clinic_name: str = Field(..., min_length=1, max_length=160)
    website_url: str = Field(..., min_length=1, max_length=300)
    instagram_handle: Optional[str] = Field(default=None, max_length=200)
    email: EmailStr
    phone: str = Field(..., min_length=4, max_length=40)
    city_state: str = Field(..., min_length=1, max_length=160)
    city: Optional[str] = Field(default=None, max_length=80)
    state: Optional[str] = Field(default=None, max_length=80)
    biggest_issue: str = Field(..., min_length=1, max_length=160)
    estimated_monthly_leads: Optional[str] = Field(default=None, max_length=60)
    current_crm: Optional[str] = Field(default=None, max_length=120)
    sms_consent: bool = Field(default=False)


class AuditRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    clinic_name: str
    website_url: str
    instagram_handle: Optional[str] = None
    email: EmailStr
    phone: str
    city_state: str
    city: Optional[str] = None
    state: Optional[str] = None
    biggest_issue: str
    estimated_monthly_leads: Optional[str] = None
    current_crm: Optional[str] = None
    sms_consent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class AuditRequestResponse(BaseModel):
    id: str
    message: str = "Thank you. Your audit request has been received. Our team will review your clinic’s booking flow and contact you shortly."


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


# ---------- Helpers ----------

async def forward_to_ghl(payload: dict) -> None:
    """Fire-and-forget forwarding to GoHighLevel webhook if configured."""
    webhook_url = os.environ.get("GHL_WEBHOOK_URL", "").strip()
    if not webhook_url:
        return
    try:
        async with httpx.AsyncClient(timeout=10.0) as http:
            await http.post(webhook_url, json=payload)
    except Exception as e:  # noqa: BLE001
        logging.getLogger(__name__).warning("GHL webhook forward failed: %s", e)


# ---------- Routes ----------

@api_router.get("/")
async def root():
    return {"message": "MedSpaBookings.co API is live"}


@api_router.post("/audit-requests", response_model=AuditRequestResponse, status_code=201)
async def create_audit_request(payload: AuditRequestCreate):
    record = AuditRequest(**payload.model_dump())
    doc = record.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    try:
        await db.audit_requests.insert_one(doc)
    except Exception as e:  # noqa: BLE001
        logging.getLogger(__name__).error("Failed to insert audit request: %s", e)
        raise HTTPException(status_code=500, detail="Could not save your request. Please try again.")

    # Fire-and-forget GHL webhook (non-blocking)
    asyncio.create_task(forward_to_ghl({
        "id": record.id,
        "full_name": record.full_name,
        "first_name": record.first_name,
        "last_name": record.last_name,
        "clinic_name": record.clinic_name,
        "website_url": record.website_url,
        "instagram_handle": record.instagram_handle,
        "email": record.email,
        "phone": record.phone,
        "city_state": record.city_state,
        "city": record.city,
        "state": record.state,
        "biggest_issue": record.biggest_issue,
        "estimated_monthly_leads": record.estimated_monthly_leads,
        "current_crm": record.current_crm,
        "sms_consent": record.sms_consent,
        "submitted_at": doc["created_at"],
        "source": "medspabookings.co/landing",
        "form": "Free Med Spa Growth Audit",
    }))

    # Fire-and-forget email notification via Resend (non-blocking)
    lead_for_email = {
        "id": record.id,
        "full_name": record.full_name,
        "clinic_name": record.clinic_name,
        "website_url": record.website_url,
        "instagram_handle": record.instagram_handle,
        "email": record.email,
        "phone": record.phone,
        "city_state": record.city_state,
        "biggest_issue": record.biggest_issue,
        "estimated_monthly_leads": record.estimated_monthly_leads,
        "created_at": record.created_at,
    }
    asyncio.create_task(asyncio.to_thread(send_lead_email, lead_for_email))

    logging.getLogger(__name__).info(
        "New audit request stored id=%s clinic=%s email=%s -> notify %s",
        record.id, record.clinic_name, record.email, os.environ.get("ADMIN_EMAIL", "(unset)"),
    )
    return AuditRequestResponse(id=record.id)


@api_router.get("/audit-requests", response_model=List[AuditRequest])
async def list_audit_requests(limit: int = 100, _: str = Depends(require_admin)):
    items = await db.audit_requests.find({}, {"_id": 0}).sort("created_at", -1).to_list(min(limit, 500))
    for it in items:
        if isinstance(it.get("created_at"), str):
            try:
                it["created_at"] = datetime.fromisoformat(it["created_at"])
            except Exception:  # noqa: BLE001
                pass
    return items


@api_router.get("/admin/leads")
async def admin_list_leads(limit: int = 200, _: str = Depends(require_admin)):
    items = await db.audit_requests.find({}, {"_id": 0}).sort("created_at", -1).to_list(min(limit, 1000))
    total = await db.audit_requests.count_documents({})
    return {"total": total, "items": items}


@api_router.post("/admin/login")
async def admin_login(_: str = Depends(require_admin)):
    return {"ok": True}


@api_router.post("/admin/test-email")
async def admin_test_email(_: str = Depends(require_admin)):
    """Trigger a sample lead email so the operator can verify Resend wiring + DNS."""
    sample = {
        "id": "test-" + uuid.uuid4().hex[:8],
        "full_name": "Test Lead",
        "clinic_name": "Verification Clinic",
        "website_url": "https://medspabookings.co",
        "instagram_handle": "@medspabookings",
        "email": os.environ.get("ADMIN_EMAIL", "admin@medspabookings.co"),
        "phone": "+1 (555) 010-0100",
        "city_state": "Miami, FL",
        "biggest_issue": "Missed calls",
        "estimated_monthly_leads": "50 – 100",
        "created_at": datetime.now(timezone.utc),
    }
    email_id = await asyncio.to_thread(send_lead_email, sample)
    if not email_id:
        raise HTTPException(status_code=502, detail="Email send failed — check backend logs / RESEND_API_KEY / domain verification.")
    return {"ok": True, "email_id": email_id, "to": os.environ.get("ADMIN_EMAIL")}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    rows = await db.status_checks.find({}, {"_id": 0}).sort("timestamp", -1).to_list(100)
    for r in rows:
        if isinstance(r.get('timestamp'), str):
            r['timestamp'] = datetime.fromisoformat(r['timestamp'])
    return rows


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
