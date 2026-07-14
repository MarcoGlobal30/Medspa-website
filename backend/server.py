"""
MedSpaBookings.co API.

Architecture note (Feb 2026):
GoHighLevel is the single source of truth for website leads. Leads are captured
by the GoHighLevel booking calendar and the LeadConnector chat widget on the
frontend — NOT by this backend. The previous custom lead form, MongoDB lead
storage, Resend email notifications, and /admin dashboard have been removed.

This service now only exposes a lightweight health endpoint. MongoDB remains
configured for future use but stores no website leads.
"""
from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection (retained for future use; not used for website leads).
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="MedSpaBookings.co API")
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "MedSpaBookings.co API is live"}


@api_router.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "medspabookings-api",
        "lead_source_of_truth": "gohighlevel",
        "time": datetime.now(timezone.utc).isoformat(),
    }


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
