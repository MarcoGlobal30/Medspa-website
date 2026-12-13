import LegalLayout from "@/components/site/LegalLayout";
import Seo from "@/components/site/Seo";
import { HAS_CALENDAR_BOOKING } from "@/lib/booking";

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy — MedSpaBookings.co"
        description="How MedSpaBookings.co (MARCO GLOBAL LLC) collects, uses, and protects your information when you visit our website or contact us by email or WhatsApp."
        path="/privacy"
      />
      <LegalLayout title="Privacy Policy" eyebrow="Legal" lastUpdated="December 2026">
        <p>
          MedSpaBookings.co ("we", "us", "our"), operated by MARCO GLOBAL LLC,
          respects your privacy. This Privacy Policy explains how we collect, use,
          and protect information you provide when you visit{" "}
          <a href="https://medspabookings.co">medspabookings.co</a> or contact
          us by email or WhatsApp.
        </p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>
            <strong>Direct communications:</strong> Information you send to{" "}
            <a href="mailto:hello@medspabookings.co">hello@medspabookings.co</a>{" "}
            or by WhatsApp, such as your name, email address, phone number,
            clinic name, and the content of your message.
          </li>
          <li>
            <strong>Technical data:</strong> This website is a static site. Our
            hosting provider may log standard technical information such as
            your IP address and browser type in order to deliver the site and
            keep it secure. Fonts are loaded from Google Fonts.
          </li>
        </ul>
        <p>
          This website has no contact form, no chat widget, and no embedded
          booking calendar, and it does not run analytics or advertising
          trackers.
        </p>
        {HAS_CALENDAR_BOOKING && (
          <p>
            The "Book a call" button opens a Google Calendar booking page in a
            new tab. The name, email address and time you enter there are
            processed by Google and shared with us so we can hold the call.
          </p>
        )}

        <h2>2. How we use your information</h2>
        <ul>
          <li>To respond to inquiries you send by email or WhatsApp.</li>
          <li>To arrange and follow up on a call you have asked for.</li>
          <li>To comply with applicable legal obligations.</li>
        </ul>
        <p>
          We do <strong>not</strong> sell or rent your personal information.
        </p>

        <h2>3. Opting out</h2>
        <p>
          If you no longer want to hear from us, reply to any of our emails
          saying so, or email{" "}
          <a href="mailto:hello@medspabookings.co">hello@medspabookings.co</a>,
          and we will not contact you again.
        </p>

        <h2>4. Cookies</h2>
        <p>
          We do not use analytics or advertising cookies. See our{" "}
          <a href="/cookies">Cookie Policy</a> for details.
        </p>

        <h2>5. Service providers</h2>
        <p>
          We use third parties to operate our website and communicate with you,
          including GitHub Pages (website hosting), Google Workspace (email),
          {HAS_CALENDAR_BOOKING ? " Google Calendar (call booking)," : ""} WhatsApp (messages you choose to send us),
          Google Fonts (web fonts), and Unsplash (the homepage photo). Each processes data under its own
          privacy policy.
        </p>

        <h2>6. Data retention</h2>
        <p>
          We retain inquiry information only as long as needed to provide our
          service and meet legal or business requirements. You may request
          deletion of your data at any time by emailing{" "}
          <a href="mailto:hello@medspabookings.co">hello@medspabookings.co</a>.
        </p>

        <h2>7. Your rights</h2>
        <p>
          Depending on your jurisdiction, you may have the right to access,
          correct, delete, or object to the processing of your personal data, and
          to withdraw consent. Contact us at{" "}
          <a href="mailto:hello@medspabookings.co">hello@medspabookings.co</a> to
          exercise these rights.
        </p>

        <h2>8. Updates to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The "last updated"
          date at the top of this page reflects the most recent revision.
        </p>

        <h2>9. Contact</h2>
        <p>
          MARCO GLOBAL LLC · MedSpaBookings.co
          <br />
          30 N Gould St, Ste R, Sheridan, WY 82801
          <br />
          Email: <a href="mailto:hello@medspabookings.co">hello@medspabookings.co</a>
        </p>
      </LegalLayout>
    </>
  );
}
