import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Mail,
  Phone,
  Globe,
  Instagram,
  MapPin,
  MessageSquare,
  AlertTriangle,
  Sparkles,
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const STORAGE_KEY = "msb_admin_basic";

// Inject a `<meta name="robots" content="noindex,nofollow,noarchive">` while
// the admin route is mounted. This keeps the /admin page out of search
// engines even though the server-side robots.txt also disallows it.
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex,nofollow,noarchive,nosnippet";
    document.head.appendChild(meta);
    const prevTitle = document.title;
    document.title = "Admin — MedSpaBookings.co";
    return () => {
      document.head.removeChild(meta);
      document.title = prevTitle;
    };
  }, []);
}

export default function Admin() {
  useNoIndex();
  const [auth, setAuth] = useState(() => sessionStorage.getItem(STORAGE_KEY) || "");
  const [user, setUser] = useState("admin");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  if (!auth) {
    return (
      <LoginView
        user={user}
        pw={pw}
        setUser={setUser}
        setPw={setPw}
        err={err}
        onSubmit={async (e) => {
          e.preventDefault();
          setErr("");
          const token = btoa(`${user}:${pw}`);
          try {
            await axios.post(
              `${API}/admin/login`,
              {},
              { headers: { Authorization: `Basic ${token}` } }
            );
            sessionStorage.setItem(STORAGE_KEY, token);
            setAuth(token);
          } catch (e2) {
            setErr(
              e2?.response?.status === 401
                ? "Invalid username or password."
                : e2?.response?.data?.detail || "Login failed."
            );
          }
        }}
      />
    );
  }

  return (
    <Dashboard
      auth={auth}
      onLogout={() => {
        sessionStorage.removeItem(STORAGE_KEY);
        setAuth("");
      }}
    />
  );
}

function LoginView({ user, pw, setUser, setPw, err, onSubmit }) {
  return (
    <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md bg-white rounded-3xl border border-[#eedea8]/50 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] p-8 md:p-10"
        data-testid="admin-login-form"
      >
        <div className="flex items-center gap-2 mb-6">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1a1a1a]">
            <Sparkles className="h-4 w-4 text-[#d4af37]" />
          </span>
          <span className="font-[Outfit] text-lg font-semibold">
            MedSpaBookings<span className="text-[#d4af37]">.co</span>
            <span className="text-[#888] font-normal text-sm"> / admin</span>
          </span>
        </div>
        <h1 className="font-[Outfit] text-2xl font-semibold">Lead access</h1>
        <p className="text-sm text-[#888] mt-1">
          Sign in to view audit form submissions.
        </p>

        <label className="block mt-6">
          <span className="text-sm font-medium">Username</span>
          <input
            value={user}
            onChange={(e) => setUser(e.target.value)}
            className="mt-2 w-full bg-white border border-[#e7e2d3] rounded-xl px-4 py-3 focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
            data-testid="admin-username"
            autoComplete="username"
          />
        </label>
        <label className="block mt-4">
          <span className="text-sm font-medium">Password</span>
          <div className="relative mt-2">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#888]" />
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="w-full bg-white border border-[#e7e2d3] rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
              data-testid="admin-password"
              autoComplete="current-password"
            />
          </div>
        </label>

        {err && (
          <p className="mt-4 text-sm text-[#9B2226]" data-testid="admin-login-error">
            {err}
          </p>
        )}

        <button
          type="submit"
          className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#1a1a1a] text-white rounded-full py-3.5 font-medium hover:bg-black transition-colors"
          data-testid="admin-login-button"
        >
          Sign in
        </button>

        <p className="mt-6 text-xs text-[#888] leading-relaxed">
          Set credentials in <code className="bg-[#faf9f6] px-1.5 py-0.5 rounded border">ADMIN_USERNAME</code>
          {" "}and{" "}
          <code className="bg-[#faf9f6] px-1.5 py-0.5 rounded border">ADMIN_PASSWORD</code>
          {" "}in <code className="bg-[#faf9f6] px-1.5 py-0.5 rounded border">/app/backend/.env</code>.
        </p>
      </form>
    </div>
  );
}

function Dashboard({ auth, onLogout }) {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setErr("");
    try {
      const res = await axios.get(`${API}/admin/leads?limit=500`, {
        headers: { Authorization: `Basic ${auth}` },
      });
      setRows(res.data.items || []);
      setTotal(res.data.total || 0);
    } catch (e) {
      if (e?.response?.status === 401) {
        sessionStorage.removeItem(STORAGE_KEY);
        window.location.reload();
        return;
      }
      setErr(e?.response?.data?.detail || "Could not load leads.");
    } finally {
      setLoading(false);
    }
  }, [auth]);

  useEffect(() => {
    load();
  }, [load]);

  const exportCsv = () => {
    if (!rows.length) return;
    const cols = [
      "created_at",
      "first_name",
      "last_name",
      "email",
      "phone",
      "sms_consent",
      "clinic_name",
      "website",
      "instagram_url",
      "city",
      "state",
      "main_challenge",
      "monthly_lead_volume",
      "current_crm",
    ];
    const esc = (v) => {
      const s = v == null ? "" : String(v);
      return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
    };
    const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join(
      "\n"
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medspabookings-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      {/* Top bar */}
      <header className="bg-white border-b border-[#eedea8]/50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1a1a1a]">
              <Sparkles className="h-4 w-4 text-[#d4af37]" />
            </span>
            <span className="font-[Outfit] text-base md:text-lg font-semibold">
              MedSpaBookings<span className="text-[#d4af37]">.co</span>
              <span className="text-[#888] font-normal text-sm"> / leads</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={load}
              className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-full border border-[#e7e2d3] hover:bg-[#faf9f6]"
              data-testid="admin-refresh"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
            </button>
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-full bg-[#d4af37] text-white hover:bg-[#b8962e]"
              data-testid="admin-export-csv"
              disabled={!rows.length}
            >
              <Download className="h-4 w-4" /> Export CSV
            </button>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-full border border-[#e7e2d3] hover:bg-[#faf9f6]"
              data-testid="admin-logout"
            >
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-[#888] font-medium">
              Audit form submissions
            </div>
            <h1 className="font-[Outfit] text-3xl md:text-4xl font-semibold mt-1">
              {total} {total === 1 ? "lead" : "leads"} captured
            </h1>
          </div>

          <div className="text-xs md:text-sm bg-white border border-[#eedea8] rounded-2xl px-4 py-3 flex items-start gap-2 max-w-lg">
            <AlertTriangle className="h-4 w-4 mt-0.5 text-[#d4af37] shrink-0" />
            <p className="text-[#4a4a4a] leading-relaxed">
              Email notifications are wired via <strong>Resend</strong> and
              fire to{" "}
              <code className="bg-[#faf9f6] px-1 py-0.5 rounded text-[#1a1a1a]">
                admin@medspabookings.co
              </code>{" "}
              on every submission. If emails don't arrive yet, verify your
              sending domain at{" "}
              <a
                href="https://resend.com/domains"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a1a1a] underline hover:text-[#d4af37]"
              >
                resend.com/domains
              </a>
              .
            </p>
          </div>
        </div>

        {err && (
          <div className="mt-6 p-4 bg-white border border-[#9B2226]/20 rounded-2xl text-[#9B2226] text-sm">
            {err}
          </div>
        )}

        <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {rows.map((r) => (
            <LeadCard key={r.id} row={r} />
          ))}
          {!loading && rows.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3 bg-white border border-[#eedea8]/50 rounded-3xl p-10 text-center text-[#888]">
              No submissions yet. Once clinics request an audit, their leads
              will appear here.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function LeadCard({ row }) {
  const when = row.created_at ? new Date(row.created_at) : null;
  const fullName = `${row.first_name || ""} ${row.last_name || ""}`.trim() || "—";
  const cityState = [row.city, row.state].filter(Boolean).join(", ");
  const website = row.website;
  return (
    <article
      className="bg-white border border-[#eedea8]/50 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
      data-testid="admin-lead-card"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-[Outfit] text-lg font-semibold text-[#1a1a1a]">
            {fullName}
          </div>
          <div className="text-sm text-[#4a4a4a] mt-0.5">{row.clinic_name}</div>
        </div>
        {row.main_challenge && (
          <span className="shrink-0 text-[11px] uppercase tracking-wider bg-[#faf9f6] border border-[#eedea8] text-[#1a1a1a] px-2 py-1 rounded-full">
            {row.main_challenge}
          </span>
        )}
      </div>

      <div className="mt-5 space-y-2 text-sm">
        <Row icon={<Mail className="h-4 w-4" />} value={row.email} href={`mailto:${row.email}`} />
        <Row icon={<Phone className="h-4 w-4" />} value={row.phone} href={`tel:${row.phone}`} />
        {cityState && <Row icon={<MapPin className="h-4 w-4" />} value={cityState} />}
        {website && (
          <Row
            icon={<Globe className="h-4 w-4" />}
            value={website}
            href={website.startsWith("http") ? website : `https://${website}`}
            external
          />
        )}
        <Row icon={<Instagram className="h-4 w-4" />} value={row.instagram_url} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${
            row.sms_consent
              ? "bg-[#0f2540] text-white border-[#0f2540]"
              : "bg-[#faf9f6] text-[#9B2226] border-[#9B2226]/20"
          }`}
          data-testid="admin-lead-sms-consent"
        >
          <MessageSquare className="h-3 w-3" />
          SMS: {row.sms_consent ? "Opted in" : "No consent"}
        </span>
        {row.current_crm && (
          <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-[#faf9f6] border border-[#eedea8] text-[#4a4a4a]">
            CRM: {row.current_crm}
          </span>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-[#eedea8]/50 flex items-center justify-between text-xs text-[#888]">
        <span>
          Monthly leads:{" "}
          <span className="text-[#1a1a1a] font-medium">
            {row.monthly_lead_volume || "—"}
          </span>
        </span>
        <span>{when ? when.toLocaleString() : ""}</span>
      </div>
    </article>
  );
}

function Row({ icon, value, href, external }) {
  if (!value) return null;
  const el = href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="text-[#1a1a1a] hover:text-[#d4af37] break-all"
    >
      {value}
    </a>
  ) : (
    <span className="text-[#1a1a1a] break-all">{value}</span>
  );
  return (
    <div className="flex items-start gap-2 text-[#4a4a4a]">
      <span className="mt-0.5 text-[#d4af37]">{icon}</span>
      {el}
    </div>
  );
}
