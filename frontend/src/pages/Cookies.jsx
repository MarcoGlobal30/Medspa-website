import LegalLayout from "@/components/site/LegalLayout";
import Seo from "@/components/site/Seo";
import { HAS_CALENDAR_BOOKING } from "@/lib/booking";

export default function Cookies() {
  return (
    <>
      <Seo
        title="Cookie Policy — MedSpaBookings.co"
        description="How MedSpaBookings.co uses cookies and similar technologies."
        path="/cookies"
      />
      <LegalLayout title="Cookie Policy" eyebrow="Legal" lastUpdated="December 2026">
        <p>
          This Cookie Policy explains how MedSpaBookings.co ("we", "us", "our"),
          operated by MARCO GLOBAL LLC, uses cookies and similar technologies on{" "}
          <a href="https://medspabookings.co">medspabookings.co</a>. It should be
          read together with our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>

        <h2>1. What are cookies?</h2>
        <p>
          Cookies are small text files stored on your device when you visit a
          website. Similar technologies include local storage and pixels. They
          help websites function, remember preferences, and understand how
          visitors interact with content.
        </p>

        <h2>2. Cookies we use</h2>
        <p>
          We do not set analytics or advertising cookies, and this site has no
          chat widget or embedded booking calendar that would set them.
          Because of this, we do not show a cookie-consent banner.
        </p>
        {HAS_CALENDAR_BOOKING && (
          <p>
            The "Book a call" button opens Google Calendar in a separate tab.
            Google's own cookie policy applies on that page.
          </p>
        )}

        <h2>3. Third-party providers</h2>
        <p>
          The site is hosted on GitHub Pages and loads fonts from Google Fonts and one photo from Unsplash.
          These providers may process standard technical information, such as
          your IP address, to deliver the site. Each operates under its own
          privacy and cookie policies.
        </p>

        <h2>4. Browser controls</h2>
        <p>
          Most browsers let you block or delete cookies through their settings.
        </p>

        <h2>5. Updates</h2>
        <p>
          We may update this Cookie Policy from time to time, for example if we
          add analytics in the future. The "last updated" date above reflects the
          most recent revision.
        </p>

        <h2>6. Contact</h2>
        <p>
          MARCO GLOBAL LLC · MedSpaBookings.co
          <br />
          Email: <a href="mailto:hello@medspabookings.co">hello@medspabookings.co</a>
        </p>
      </LegalLayout>
    </>
  );
}
