import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, ShieldCheck, ArrowRight } from "lucide-react";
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

const PROBLEMS = [
  "Missed Instagram / website enquiries",
  "Slow follow-up after enquiries",
  "No automated nurture system",
  "Weak booking conversion",
  "No proper CRM pipeline",
  "Money lost from unconverted leads",
  "No-shows and reschedules",
  "Other / not sure yet",
];

const LEAD_VOLUMES = [
  "Less than 20 / month",
  "20 – 50 / month",
  "50 – 100 / month",
  "100 – 250 / month",
  "250+ / month",
];

const initial = {
  full_name: "",
  clinic_name: "",
  email: "",
  phone: "",
  website_url: "",
  city_state: "",
  estimated_monthly_leads: "",
  biggest_issue: "",
};

export default function AuditForm() {
  const navigate = useNavigate();
  const [data, setData] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const setField = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const validate = () => {
    const required = [
      ["full_name", "Full Name"],
      ["clinic_name", "Clinic Name"],
      ["email", "Email"],
      ["phone", "Phone"],
      ["website_url", "Website / Instagram"],
      ["city_state", "City / State"],
      ["estimated_monthly_leads", "Monthly Lead Volume"],
      ["biggest_issue", "Biggest Booking Problem"],
    ];
    for (const [k, label] of required) {
      if (!data[k] || !String(data[k]).trim()) return `Please fill in: ${label}`;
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
        full_name: data.full_name,
        clinic_name: data.clinic_name,
        email: data.email,
        phone: data.phone,
        website_url: data.website_url,
        instagram_handle: null,
        city_state: data.city_state,
        biggest_issue: data.biggest_issue,
        estimated_monthly_leads: data.estimated_monthly_leads,
      };
      const res = await axios.post(`${API}/audit-requests`, payload);
      trackEvent("audit_request_submitted", {
        clinic_name: data.clinic_name,
        biggest_issue: data.biggest_issue,
        request_id: res.data?.id,
      });
      toast.success("Audit request received");
      navigate("/thank-you", { state: { name: data.full_name, clinic: data.clinic_name } });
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

  return (
    <section id="audit-form" className="msb-section bg-[#faf9f6]" data-testid="audit-form-section">
      <div className="msb-container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="msb-eyebrow">Booking enquiry form</div>
          <h2 className="msb-h2 mt-3 text-[#0f2540]">
            Prefer to send your clinic details?
          </h2>
          <p className="msb-body mt-5">
            Use the form below and we'll review your booking flow before the
            call. Submissions are reviewed by our team within one business day.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="mt-12 max-w-3xl mx-auto msb-card p-6 md:p-10"
          data-testid="audit-form"
          noValidate
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" required>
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
            <Field label="Phone" required>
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
            <Field label="Website / Instagram" required>
              <input
                type="text"
                value={data.website_url}
                onChange={(e) => setField("website_url", e.target.value)}
                className="msb-input"
                placeholder="yourclinic.com or @yourclinic"
                data-testid="form-website"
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
            <Field label="Monthly Lead Volume" required>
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
            <Field label="Biggest Booking Problem" required>
              <Select
                value={data.biggest_issue || undefined}
                onValueChange={(v) => setField("biggest_issue", v)}
              >
                <SelectTrigger className="msb-select-trigger" data-testid="form-biggest-issue">
                  <SelectValue placeholder="What's hurting your bookings?" />
                </SelectTrigger>
                <SelectContent>
                  {PROBLEMS.map((v) => (
                    <SelectItem key={v} value={v} data-testid={`issue-option-${v}`}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0f2540] text-white py-4 font-medium text-base shadow-[0_10px_28px_rgba(15,37,64,0.28)] hover:bg-[#1a3357] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            data-testid="form-submit-button"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                Send My Booking Enquiry <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          <div className="mt-5 flex items-start gap-2 text-xs md:text-sm text-[#888]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#d4af37] mt-0.5" />
            <p className="leading-relaxed">
              No spam. No pressure. We review your details and reply within one
              business day.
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
          color: #0f2540;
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
          color: #0f2540;
          height: 48px;
        }
        .msb-select-trigger:focus { box-shadow: 0 0 0 3px rgba(212,175,55,0.18); border-color: #d4af37; }
      `}</style>
    </section>
  );
}

const Field = ({ label, required, children }) => (
  <label className="block">
    <span className="text-sm font-medium text-[#0f2540] flex items-center gap-2">
      {label}
      {required && <span className="text-[#d4af37]">*</span>}
    </span>
    <div className="mt-2">{children}</div>
  </label>
);
