import { Link } from "react-router-dom";
import { Sparkles, ArrowLeft } from "lucide-react";
import Footer from "@/components/site/Footer";

export default function LegalLayout({ title, eyebrow, lastUpdated, children }) {
  return (
    <main className="bg-white min-h-screen flex flex-col">
      <header className="bg-[#0f2540] text-white">
        <div className="msb-container py-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5" data-testid="legal-logo-link">
            <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white">
              <Sparkles className="h-4 w-4 text-[#d4af37]" />
            </span>
            <span className="font-[Outfit] text-lg font-semibold tracking-tight">
              MedSpaBookings<span className="text-[#d4af37]">.co</span>
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white"
            data-testid="legal-back-home"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
        </div>
      </header>

      <section className="flex-1 py-16 md:py-24">
        <div className="msb-container max-w-3xl">
          {eyebrow && <div className="msb-eyebrow">{eyebrow}</div>}
          <h1 className="font-[Outfit] text-4xl md:text-5xl font-semibold tracking-tight text-[#0f2540] mt-3 leading-[1.1]">
            {title}
          </h1>
          {lastUpdated && (
            <div className="mt-3 text-sm text-[#6b6b6b]">Last updated: {lastUpdated}</div>
          )}
          <article className="prose prose-slate mt-10 max-w-none">
            {children}
          </article>
        </div>
      </section>

      <Footer />
    </main>
  );
}
