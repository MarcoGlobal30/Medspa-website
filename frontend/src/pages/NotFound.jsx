import { Link } from "react-router-dom";
import { Home, CalendarDays } from "lucide-react";
import Seo from "@/components/site/Seo";
import { openBooking } from "@/lib/booking";
import { trackEvent } from "@/lib/scroll";

export default function NotFound() {
  const onBook = () => {
    trackEvent("cta_click", { source: "404", label: "Book Free Strategy Call", target: "booking_calendar" });
    openBooking("404");
  };
  return (
    <>
      <Seo
        title="Page not found — MedSpaBookings.co"
        description="The page you're looking for doesn't exist."
        path="/404"
        noindex
      />
      <main
        className="min-h-screen bg-[#0f2540] text-white flex items-center justify-center px-6"
        data-testid="not-found-page"
      >
        <div className="max-w-lg text-center">
          <div className="font-[Outfit] text-7xl md:text-8xl font-bold text-[#d4af37]">404</div>
          <h1 className="font-[Outfit] text-2xl md:text-3xl font-semibold mt-4">
            This page took an unscheduled break.
          </h1>
          <p className="mt-4 text-white/70 leading-relaxed">
            The page you're looking for doesn't exist or has moved. Let's get you
            back to filling your calendar.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0f2540] px-6 py-3.5 font-medium hover:bg-white/90 transition-colors"
              data-testid="notfound-home"
            >
              <Home className="h-4 w-4" />
              Back to home
            </Link>
            <button
              type="button"
              onClick={onBook}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] text-white px-6 py-3.5 font-medium hover:bg-[#b8962e] transition-colors"
              data-testid="notfound-book"
            >
              <CalendarDays className="h-4 w-4" />
              Book Free Strategy Call
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
