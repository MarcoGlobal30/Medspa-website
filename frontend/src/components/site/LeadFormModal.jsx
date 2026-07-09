import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, ArrowRight, ShieldCheck, CalendarDays } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trackEvent } from "@/lib/scroll";
import { LEAD_FORM_EVENT } from "@/lib/leadForm";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CHALLENGES = [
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
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  clinic_name: "",
  website: "",
  instagram_url: "",
  city: "",
  state: "",
  main_challenge: "",
  monthly_lead_volume: "",
  current_crm: "",
  sms_consent: false,
};

export default function LeadFormModal() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState("unknown");
  const [data, setData] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      setSource(e?.detail?.source || "unknown");
      trackEvent("lead_form_open", { source: e?.detail?.source || "unknown" });
      setOpen(true);
    };
    window.addEventListener(LEAD_FORM_EVENT, handler);
    return () => window.removeEventListener(LEAD_FORM_EVENT, handler);
  }, []);

  const setField = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const validate = () => {
    const required = [
      ["first_name", "First Name"],
      ["last_name", "Last Name"],
      ["email", "Email"],
      ["phone", "Phone"],
      ["clinic_name", "Clinic Name"],
      ["city", "City"],
      ["state", "State"],
      ["main_challenge", "Main Challenge"],
    ];
    for (const [k, label] of required) {
      if (!data[k] || !String(data[k]).trim()) return `Please fill in: ${label}`;
    }
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return "Please enter a valid email address.";
    if (!data.sms_consent) return "Please agree to receive SMS messages to continue.";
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
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        clinic_name: data.clinic_name.trim(),
        website: data.website.trim() || null,
        instagram_url: data.instagram_url.trim() || null,
        city: data.city.trim(),
        state: data.state.trim(),
        main_challenge: data.main_challenge,
        monthly_lead_volume: data.monthly_lead_volume || null,
        current_crm: data.current_crm.trim() || null,
        sms_consent: data.sms_consent,
      };
      const res = await axios.post(`${API}/audit-requests`, payload);
      trackEvent("lead_form_submitted", {
        clinic_name: data.clinic_name,
        main_challenge: data.main_challenge,
        source,
        request_id: res.data?.id,
      });
      setOpen(false);
      const fullName = `${data.first_name} ${data.last_name}`.trim();
      setData(initial);
      navigate("/thank-you", { state: { name: fullName, clinic: data.clinic_name } });
    } catch (e2) {
      console.error(e2);
      const detail = e2?.response?.data?.detail;
      let msg = "Could not submit your request. Please try again in a moment.";
      if (typeof detail === "string") msg = detail;
      else if (Array.isArray(detail) && detail[0]?.msg) {
        const field = detail[0]?.loc?.slice(-1)?.[0] || "field";
        msg = `Please check your ${String(field).replaceAll("_", " ")}.`;
      }
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-2xl w-[calc(100vw-2rem)] max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-3xl border-[#eedea8]/70 bg-[#faf9f6]"
        data-testid="lead-form-modal"
      >
        {/* Header */}
        <div className="bg-[#0f2540] text-white px-6 md:px-8 py-6 rounded-t-3xl relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] tracking-[0.16em] uppercase text-[#d4af37] font-medium">
            <CalendarDays className="h-3.5 w-3.5" />
            Free 15-minute strategy call
          </div>
          <h2 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-3 leading-tight">
            Book Your Free Strategy Call
          </h2>
          <DialogTitle className="sr-only">Book Your Free Strategy Call</DialogTitle>
          <p className="text-sm text-white/70 mt-2">
            Tell us about your clinic and we&apos;ll review where your bookings are
            leaking before we speak.
          </p>
          <DialogDescription className="sr-only">
            A short form to request your free 15-minute med spa strategy call. Twelve fields plus an SMS consent checkbox.
          </DialogDescription>
        </div>

        <form onSubmit={onSubmit} className="px-6 md:px-8 py-6" data-testid="lead-form" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="First Name" required>
              <input
                type="text"
                value={data.first_name}
                onChange={(e) => setField("first_name", e.target.value)}
                className="msb-lf-input"
                placeholder="Jane"
                data-testid="lead-first-name"
                autoComplete="given-name"
              />
            </Field>
            <Field label="Last Name" required>
              <input
                type="text"
                value={data.last_name}
                onChange={(e) => setField("last_name", e.target.value)}
                className="msb-lf-input"
                placeholder="Doe"
                data-testid="lead-last-name"
                autoComplete="family-name"
              />
            </Field>
            <Field label="Email" required>
              <input
                type="email"
                value={data.email}
                onChange={(e) => setField("email", e.target.value)}
                className="msb-lf-input"
                placeholder="owner@yourclinic.com"
                data-testid="lead-email"
                autoComplete="email"
              />
            </Field>
            <Field label="Phone" required>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => setField("phone", e.target.value)}
                className="msb-lf-input"
                placeholder="(555) 123-4567"
                data-testid="lead-phone"
                autoComplete="tel"
              />
            </Field>
          </div>

          {/* SMS consent — directly under phone for A2P compliance */}
          <label
            className="mt-4 flex items-start gap-3 rounded-2xl border border-[#e7e2d3] bg-white p-4 cursor-pointer"
            data-testid="lead-sms-consent-label"
          >
            <Checkbox
              checked={data.sms_consent}
              onCheckedChange={(v) => setField("sms_consent", v === true)}
              className="mt-0.5 data-[state=checked]:bg-[#0f2540] data-[state=checked]:border-[#0f2540]"
              data-testid="lead-sms-consent"
            />
            <span className="text-xs md:text-sm text-[#4a4a4a] leading-relaxed">
              I agree to receive SMS text messages from MedSpaBookings.co about my
              strategy call and services. Message &amp; data rates may apply.
              Message frequency varies. Reply STOP to opt out, HELP for help.
              Consent is not a condition of purchase. See our{" "}
              <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-[#0f2540]">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline text-[#0f2540]">
                Terms
              </a>
              .{" "}
              <span className="text-[#d4af37] font-medium">*</span>
            </span>
          </label>

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <Field label="Clinic Name" required>
              <input
                type="text"
                value={data.clinic_name}
                onChange={(e) => setField("clinic_name", e.target.value)}
                className="msb-lf-input"
                placeholder="Glow Aesthetic Studio"
                data-testid="lead-clinic-name"
              />
            </Field>
            <Field label="Website">
              <input
                type="text"
                value={data.website}
                onChange={(e) => setField("website", e.target.value)}
                className="msb-lf-input"
                placeholder="yourclinic.com"
                data-testid="lead-website"
              />
            </Field>
            <Field label="Instagram URL">
              <input
                type="text"
                value={data.instagram_url}
                onChange={(e) => setField("instagram_url", e.target.value)}
                className="msb-lf-input"
                placeholder="instagram.com/yourclinic"
                data-testid="lead-instagram"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="City" required>
                <input
                  type="text"
                  value={data.city}
                  onChange={(e) => setField("city", e.target.value)}
                  className="msb-lf-input"
                  placeholder="Miami"
                  data-testid="lead-city"
                />
              </Field>
              <Field label="State" required>
                <input
                  type="text"
                  value={data.state}
                  onChange={(e) => setField("state", e.target.value)}
                  className="msb-lf-input"
                  placeholder="FL"
                  data-testid="lead-state"
                />
              </Field>
            </div>
            <Field label="Main Challenge" required>
              <Select
                value={data.main_challenge}
                onValueChange={(v) => setField("main_challenge", v)}
              >
                <SelectTrigger className="msb-lf-select" data-testid="lead-main-challenge">
                  <SelectValue placeholder="What's hurting your bookings?" />
                </SelectTrigger>
                <SelectContent>
                  {CHALLENGES.map((v) => (
                    <SelectItem key={v} value={v} data-testid={`challenge-option-${v}`}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Monthly Lead Volume">
              <Select
                value={data.monthly_lead_volume}
                onValueChange={(v) => setField("monthly_lead_volume", v)}
              >
                <SelectTrigger className="msb-lf-select" data-testid="lead-monthly-volume">
                  <SelectValue placeholder="Select a range" />
                </SelectTrigger>
                <SelectContent>
                  {LEAD_VOLUMES.map((v) => (
                    <SelectItem key={v} value={v} data-testid={`volume-option-${v}`}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Current CRM / Booking System">
              <input
                type="text"
                value={data.current_crm}
                onChange={(e) => setField("current_crm", e.target.value)}
                className="msb-lf-input"
                placeholder="e.g. GoHighLevel, Vagaro, none yet"
                data-testid="lead-current-crm"
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0f2540] text-white py-4 font-medium text-base shadow-[0_10px_28px_rgba(15,37,64,0.28)] hover:bg-[#1a3357] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            data-testid="lead-form-submit"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                Book My Free Strategy Call <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          <div className="mt-4 flex items-start gap-2 text-xs text-[#888]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#d4af37] mt-0.5" />
            <p className="leading-relaxed">
              No spam. No pressure. We review your details and reply within one
              business day.
            </p>
          </div>
        </form>

        <style>{`
          .msb-lf-input {
            width: 100%;
            background: #ffffff;
            border: 1px solid #e7e2d3;
            border-radius: 12px;
            padding: 11px 13px;
            font-size: 15px;
            color: #0f2540;
            transition: border-color .15s, box-shadow .15s;
            outline: none;
            font-family: 'DM Sans', sans-serif;
          }
          .msb-lf-input::placeholder { color: #b3ac9b; }
          .msb-lf-input:focus {
            border-color: #d4af37;
            box-shadow: 0 0 0 3px rgba(212,175,55,0.18);
          }
          .msb-lf-select {
            width: 100%;
            background: #ffffff;
            border: 1px solid #e7e2d3;
            border-radius: 12px;
            padding: 11px 13px;
            font-size: 15px;
            color: #0f2540;
            height: 46px;
          }
          .msb-lf-select:focus { box-shadow: 0 0 0 3px rgba(212,175,55,0.18); border-color: #d4af37; }
        `}</style>
      </DialogContent>
    </Dialog>
  );
}

const Field = ({ label, required, children }) => (
  <label className="block">
    <span className="text-sm font-medium text-[#0f2540] flex items-center gap-1.5">
      {label}
      {required && <span className="text-[#d4af37]">*</span>}
    </span>
    <div className="mt-1.5">{children}</div>
  </label>
);
