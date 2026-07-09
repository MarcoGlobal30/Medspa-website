"""Resend transactional email — new lead notification for MedSpaBookings.co."""
from __future__ import annotations

import os
import html as html_module
import logging
from datetime import datetime
from typing import Optional

import resend

logger = logging.getLogger(__name__)


def _format_value(v: Optional[str]) -> str:
    if v is None or str(v).strip() == "":
        return "—"
    return html_module.escape(str(v))


def _format_when(dt: datetime) -> str:
    # Friendly UTC timestamp; admin can convert to local time.
    return dt.strftime("%a %b %d, %Y · %I:%M %p UTC")


def render_lead_email(lead: dict) -> tuple[str, str, str]:
    """Return (subject, html, plain_text) for a new audit-form submission."""
    first_name = lead.get("first_name") or ""
    last_name = lead.get("last_name") or ""
    full_name = f"{first_name} {last_name}".strip() or "Lead"
    clinic_name = _format_value(lead.get("clinic_name"))
    email = _format_value(lead.get("email"))
    phone = _format_value(lead.get("phone"))
    website = _format_value(lead.get("website"))
    instagram = _format_value(lead.get("instagram_url"))
    city = lead.get("city") or ""
    state = lead.get("state") or ""
    city_state = ", ".join([p for p in [city, state] if p]) or None
    location = _format_value(city_state)
    main_challenge = _format_value(lead.get("main_challenge"))
    monthly_leads = _format_value(lead.get("monthly_lead_volume"))
    current_crm = _format_value(lead.get("current_crm"))
    sms_consent = "Yes — opted in to SMS" if lead.get("sms_consent") else "No"
    full_name_safe = _format_value(full_name)
    submitted_at = lead.get("created_at")
    when_str = (
        _format_when(submitted_at)
        if isinstance(submitted_at, datetime)
        else _format_value(submitted_at)
    )

    subject = f"New strategy call request — {lead.get('clinic_name') or 'Med Spa'} ({full_name})"

    def row(label: str, value: str) -> str:
        return (
            f'<tr>'
            f'<td style="padding:10px 16px;border-bottom:1px solid #eedea8;'
            f'font-family:Arial,sans-serif;font-size:13px;color:#888888;'
            f'text-transform:uppercase;letter-spacing:0.06em;width:38%;">{label}</td>'
            f'<td style="padding:10px 16px;border-bottom:1px solid #eedea8;'
            f'font-family:Arial,sans-serif;font-size:15px;color:#1a1a1a;">{value}</td>'
            f'</tr>'
        )

    html = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>{html_module.escape(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#faf9f6;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#faf9f6;padding:32px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #eedea8;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="background:#1a1a1a;padding:24px 28px;color:#ffffff;">
              <div style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#d4af37;font-weight:600;">New Lead</div>
              <div style="font-size:22px;font-weight:600;margin-top:4px;">MedSpaBookings.co</div>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 8px 28px;">
              <div style="font-size:18px;font-weight:600;color:#1a1a1a;">{full_name_safe} · {clinic_name}</div>
              <div style="font-size:13px;color:#888888;margin-top:4px;">Submitted {when_str}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 12px 24px 12px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
                {row("First Name", _format_value(first_name))}
                {row("Last Name", _format_value(last_name))}
                {row("Clinic", clinic_name)}
                {row("Email", email)}
                {row("Phone", phone)}
                {row("SMS Consent", sms_consent)}
                {row("Website", website)}
                {row("Instagram", instagram)}
                {row("City / State", location)}
                {row("Main Challenge", main_challenge)}
                {row("Monthly Lead Volume", monthly_leads)}
                {row("Current CRM / Booking", current_crm)}
                {row("Submitted", when_str)}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 24px 28px;">
              <a href="mailto:{email}" style="display:inline-block;background:#1a1a1a;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:600;font-size:14px;">Reply to {full_name_safe}</a>
              &nbsp;
              <a href="tel:{phone}" style="display:inline-block;background:#d4af37;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:600;font-size:14px;">Call {phone}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px;background:#faf9f6;border-top:1px solid #eedea8;font-size:12px;color:#888888;">
              This lead was captured by your MedSpaBookings.co strategy-call form. The visitor's email is set as Reply-To, so just hit reply.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""

    plain = (
        f"New strategy call request — MedSpaBookings.co\n"
        f"{'-' * 48}\n"
        f"First Name:          {first_name or '—'}\n"
        f"Last Name:           {last_name or '—'}\n"
        f"Clinic:              {lead.get('clinic_name') or '—'}\n"
        f"Email:               {lead.get('email') or '—'}\n"
        f"Phone:               {lead.get('phone') or '—'}\n"
        f"SMS Consent:         {'Yes' if lead.get('sms_consent') else 'No'}\n"
        f"Website:             {lead.get('website') or '—'}\n"
        f"Instagram:           {lead.get('instagram_url') or '—'}\n"
        f"City / State:        {city_state or '—'}\n"
        f"Main Challenge:      {lead.get('main_challenge') or '—'}\n"
        f"Monthly Lead Volume: {lead.get('monthly_lead_volume') or '—'}\n"
        f"Current CRM/Booking: {lead.get('current_crm') or '—'}\n"
        f"Submitted:           {when_str}\n"
    )
    return subject, html, plain


def _resolve_from() -> str:
    name = os.environ.get("RESEND_FROM_NAME", "MedSpaBookings Leads").strip()
    addr = os.environ.get("RESEND_FROM_EMAIL", "").strip()
    if not addr:
        addr = os.environ.get("RESEND_FALLBACK_FROM", "onboarding@resend.dev").strip()
    return f"{name} <{addr}>"


def send_lead_email(lead: dict) -> Optional[str]:
    """Send the new-lead email synchronously. Returns Resend email id or None.

    Call this from FastAPI inside `asyncio.to_thread(...)` to keep the event loop free.
    """
    api_key = os.environ.get("RESEND_API_KEY", "").strip()
    if not api_key:
        logger.info("RESEND_API_KEY not set; skipping email send for lead id=%s", lead.get("id"))
        return None

    resend.api_key = api_key

    to_email = os.environ.get("ADMIN_EMAIL", "admin@medspabookings.co").strip()
    reply_to = (lead.get("email") or "").strip() or None

    subject, html, text = render_lead_email(lead)

    params = {
        "from": _resolve_from(),
        "to": [to_email],
        "subject": subject,
        "html": html,
        "text": text,
    }
    if reply_to:
        # Resend accepts a string or list for reply_to
        params["reply_to"] = reply_to

    def _send(p):
        return resend.Emails.send(p)

    try:
        result = _send(params)
        email_id = result.get("id") if isinstance(result, dict) else None
        logger.info("Lead email sent to %s id=%s", to_email, email_id)
        return email_id
    except Exception as e:  # noqa: BLE001
        msg = str(e)
        # Common Resend errors include:
        # - "The from address is not verified" / "domain is not verified"
        # - "Validation error"
        # If domain not verified, fall back to the Resend onboarding sender once.
        needs_fallback = any(
            s in msg.lower()
            for s in ["not verified", "domain", "from address", "you can only send"]
        )
        fallback = os.environ.get("RESEND_FALLBACK_FROM", "onboarding@resend.dev").strip()
        if needs_fallback and fallback and params["from"] != fallback:
            logger.warning(
                "Resend rejected sender %s (%s). Retrying with fallback %s.",
                params["from"], msg, fallback,
            )
            params["from"] = f"MedSpaBookings Leads <{fallback}>"
            try:
                result = _send(params)
                email_id = result.get("id") if isinstance(result, dict) else None
                logger.info("Lead email sent via fallback sender id=%s", email_id)
                return email_id
            except Exception as e2:  # noqa: BLE001
                logger.error("Resend fallback also failed: %s", e2)
                return None
        logger.error("Resend send failed: %s", msg)
        return None
