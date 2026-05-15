import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/scroll";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ISSUES = [
  "Missed calls",
  "Slow replies",
  "Instagram inquiries going cold",
  "Website leads not converting",
  "No-shows",
  "Old leads not followed up",
  "Ads not converting",
  "No CRM or tracking system",
  "Not sure yet",
];

const LEAD_VOLUMES = [
  "Less than 20",
  "20 – 50",
  "50 – 100",
  "100 – 250",
  "250+",
];

const initial = {
  full_name: "",
  clinic_name: "",
  website_url: "",
  instagram_handle: "",
  email: "",
  phone: "",
  city_state: "",
  biggest_issue: "",
  estimated_monthly_leads: "",
};

export default function AuditForm() {
  const [data, setData] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const setField = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const validate = () => {
    const required = [
      "full_name",
      "clinic_name",
      "website_url",
      "instagram_handle",
      "email",
      "phone",
      "city_state",
      "biggest_issue",
    ];
    for (const k of required) {
      if (!data[k] || !String(data[k]).trim()) return `Please fill in: ${k.replaceAll("_", " ")}`;
    }
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return "Please enter a valid email address.";
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      toast.error(err);
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...data,
        estimated_monthly_leads: data.estimated_monthly_leads || null,
      };
      const res = await axios.post(`${API}/audit-requests`, payload);
      // ============================================================
      // CONVERSION TRACKING — fires on successful submission
      // Maps to GA4 event "audit_request_submitted" and a custom
      // Meta Pixel event with the same name. Replace IDs in
      // /app/frontend/public/index.html and /app/frontend/.env to
      // start receiving events.
      // ============================================================
      trackEvent("audit_request_submitted", {
        clinic_name: data.clinic_name,
        biggest_issue: data.biggest_issue,
        request_id: res.data?.id,
      });
      setDone(true);
      toast.success("Audit request received");
    } catch (e2) {
      console.error(e2);
      const detail = e2?.response?.data?.detail;
      let msg = "Could not submit your request. Please try again in a moment.";
      if (typeof detail === "string") msg = detail;
      else if (Array.isArray(detail) && detail[0]?.msg) {
        const field = detail[0]?.loc?.slice(-1)?.[0] || "field";
        msg = `Please check your ${String(field).replaceAll("_", " ")}: ${detail[0].msg}`;
      }
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <section
        id="audit-form"
        className="msb-section bg-[#faf9f6]"
        data-testid="audit-form-section-success"
      >
        <div className="msb-container">
          <div className="max-w-2xl mx-auto msb-card p-10 md:p-14 text-center">
            <div className="inline-flex h-14 w-14 rounded-full bg-[#d4af37]/15 items-center justify-center mb-6">
              <CheckCircle2 className="h-7 w-7 text-[#b8962e]" strokeWidth={1.8} />
            </div>
            <h3 className="msb-h2 text-3xl md:text-4xl">Thank you.</h3>
            <p className="msb-body mt-5">
              Your audit request has been received. Our team will review your
              clinic’s booking flow and contact you shortly.
            </p>
            <a
              href={process.env.REACT_APP_CALENDLY_URL || "#calendar"}
              target={process.env.REACT_APP_CALENDLY_URL ? "_blank" : undefined}
              rel={process.env.REACT_APP_CALENDLY_URL ? "noopener noreferrer" : undefined}
              onClick={() => trackEvent("audit_call_booking_click", { source: "post_submit" })}
              className="btn-gold mt-8 inline-flex"
              data-testid="post-submit-book-call-cta"
            >
              Book My 15-Minute Audit
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="audit-form"
      className="msb-section bg-[#faf9f6]"
      data-testid="audit-form-section"
    >
      <div className="msb-container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="msb-eyebrow">Free 15-minute audit</div>
          <h2 className="msb-h2 mt-3">
            Want to see where your bookings are leaking?
          </h2>
          <p className="msb-body mt-5">
            Request a free 15-minute Booking Leak Audit. We’ll review your
            clinic’s website, Instagram, booking flow, and follow-up process —
            then show you where potential inquiries may be going cold.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="mt-12 max-w-3xl mx-auto msb-card p-6 md:p-10"
          data-testid="audit-form"
          noValidate
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full Name" required>
              <input
                type="text"
                value={data.full_name}
                onChange={(e) => setField("full_name", e.target.value)}
                className="msb-input"
                placeholder="Jane Doe"
                data-testid="form-full-name"
                autoComplete="name"
              />
            </Field>
            <Field label="Clinic Name" required>
              <input
                type="text"
                value={data.clinic_name}
                onChange={(e) => setField("clinic_name", e.target.value)}
                className="msb-input"
                placeholder="Glow Aesthetic Studio"
                data-testid="form-clinic-name"
              />
            </Field>
            <Field label="Website URL" required>
              <input
                type="text"
                value={data.website_url}
                onChange={(e) => setField("website_url", e.target.value)}
                className="msb-input"
                placeholder="https://yourclinic.com"
                data-testid="form-website"
                inputMode="url"
              />
            </Field>
            <Field label="Instagram Handle" required>
              <input
                type="text"
                value={data.instagram_handle}
                onChange={(e) => setField("instagram_handle", e.target.value)}
                className="msb-input"
                placeholder="@yourclinic"
                data-testid="form-instagram"
              />
            </Field>
            <Field label="Email" required>
              <input
                type="email"
                value={data.email}
                onChange={(e) => setField("email", e.target.value)}
                className="msb-input"
                placeholder="owner@yourclinic.com"
                data-testid="form-email"
                autoComplete="email"
              />
            </Field>
            <Field label="Phone Number" required>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => setField("phone", e.target.value)}
                className="msb-input"
                placeholder="(555) 123-4567"
                data-testid="form-phone"
                autoComplete="tel"
              />
            </Field>
            <Field label="City / State" required>
              <input
                type="text"
                value={data.city_state}
                onChange={(e) => setField("city_state", e.target.value)}
                className="msb-input"
                placeholder="Miami, FL"
                data-testid="form-city-state"
              />
            </Field>
            <Field label="Estimated Monthly Leads" hint="Optional">
              <Select
                value={data.estimated_monthly_leads || undefined}
                onValueChange={(v) => setField("estimated_monthly_leads", v)}
              >
                <SelectTrigger className="msb-select-trigger" data-testid="form-monthly-leads">
                  <SelectValue placeholder="Select a range" />
                </SelectTrigger>
                <SelectContent>
                  {LEAD_VOLUMES.map((v) => (
                    <SelectItem key={v} value={v} data-testid={`monthly-leads-option-${v}`}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <div className="sm:col-span-2">
              <Field label="Biggest Current Issue" required>
                <Select
                  value={data.biggest_issue || undefined}
                  onValueChange={(v) => setField("biggest_issue", v)}
                >
                  <SelectTrigger className="msb-select-trigger" data-testid="form-biggest-issue">
                    <SelectValue placeholder="Choose what hurts your bookings most" />
                  </SelectTrigger>
                  <SelectContent>
                    {ISSUES.map((v) => (
                      <SelectItem key={v} value={v} data-testid={`issue-option-${v}`}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full mt-8 disabled:opacity-60 disabled:cursor-not-allowed"
            data-testid="form-submit-button"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                Request Free Audit <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          <div className="mt-5 flex items-start gap-2 text-xs md:text-sm text-[#888]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#d4af37] mt-0.5" />
            <p className="leading-relaxed">
              No spam. No pressure. We’ll review your clinic’s booking flow and
              show where potential inquiries may be going cold.
            </p>
          </div>
        </form>
      </div>

      <style>{`
        .msb-input {
          width: 100%;
          background: #ffffff;
          border: 1px solid #e7e2d3;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 15px;
          color: #1a1a1a;
          transition: border-color .15s, box-shadow .15s;
          outline: none;
          font-family: 'DM Sans', sans-serif;
        }
        .msb-input::placeholder { color: #b3ac9b; }
        .msb-input:focus {
          border-color: #d4af37;
          box-shadow: 0 0 0 3px rgba(212,175,55,0.18);
        }
        .msb-select-trigger {
          width: 100%;
          background: #ffffff;
          border: 1px solid #e7e2d3;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 15px;
          color: #1a1a1a;
          height: 48px;
        }
        .msb-select-trigger:focus { box-shadow: 0 0 0 3px rgba(212,175,55,0.18); border-color: #d4af37; }
      `}</style>
    </section>
  );
}

const Field = ({ label, required, hint, children }) => (
  <label className="block">
    <span className="text-sm font-medium text-[#1a1a1a] flex items-center gap-2">
      {label}
      {required && <span className="text-[#d4af37]">*</span>}
      {hint && <span className="text-xs text-[#888] font-normal">({hint})</span>}
    </span>
    <div className="mt-2">{children}</div>
  </label>
);
