import LegalLayout from "@/components/site/LegalLayout";
import Seo from "@/components/site/Seo";

export default function Cookies() {
  return (
    <>
      <Seo
        title="Cookie Policy — MedSpaBookings.co"
        description="How MedSpaBookings.co uses cookies and similar technologies, including analytics, session insights, and the GoHighLevel / LeadConnector chat widget."
        path="/cookies"
      />
      <LegalLayout title="Cookie Policy" eyebrow="Legal" lastUpdated="February 2026">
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
          website. Similar technologies include local storage, pixels, and
          session-recording scripts. They help websites function, remember
          preferences, and understand how visitors interact with content.
        </p>

        <h2>2. Types of cookies we use</h2>
        <ul>
          <li>
            <strong>Strictly necessary:</strong> Required for the site to load
            and function (e.g., remembering your cookie-consent choice). These
            are always active and cannot be switched off.
          </li>
          <li>
            <strong>Analytics &amp; performance:</strong> When you accept, we use
            PostHog (product analytics and session insights) and — if enabled —
            Google Analytics 4 and the Meta Pixel to measure page views, CTA
            clicks, and booking conversions. These do not load until you accept.
          </li>
          <li>
            <strong>Third-party (chat &amp; booking):</strong> The GoHighLevel /
            LeadConnector chat widget and booking calendar may set their own
            cookies to operate the chat session and appointment scheduling. See
            LeadConnector / HighLevel's own cookie and privacy notices.
          </li>
        </ul>

        <h2>3. Managing your consent</h2>
        <p>
          When you first visit, a banner lets you <strong>Accept</strong> or{" "}
          <strong>Decline</strong> non-essential cookies. If you decline,
          analytics and session insights are turned off. You can change your
          choice at any time by clearing this site's cookies and local storage in
          your browser, then reloading the page to show the banner again.
        </p>

        <h2>4. Browser controls</h2>
        <p>
          Most browsers let you block or delete cookies through their settings.
          Blocking strictly necessary cookies may affect how the site works.
        </p>

        <h2>5. Third-party providers</h2>
        <p>
          We rely on trusted third parties whose technologies may set cookies,
          including PostHog (analytics), GoHighLevel / LeadConnector (chat, CRM,
          and booking), and — when activated — Google and Meta (analytics and
          advertising measurement). Each operates under its own privacy and
          cookie policies.
        </p>

        <h2>6. Updates</h2>
        <p>
          We may update this Cookie Policy from time to time. The "last updated"
          date above reflects the most recent revision.
        </p>

        <h2>7. Contact</h2>
        <p>
          MARCO GLOBAL LLC · MedSpaBookings.co
          <br />
          Email: <a href="mailto:admin@medspabookings.co">admin@medspabookings.co</a>
          <br />
          Phone: +1 662 344 5067
        </p>
      </LegalLayout>
    </>
  );
}
