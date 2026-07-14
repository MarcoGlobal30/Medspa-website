import LegalLayout from "@/components/site/LegalLayout";
import Seo from "@/components/site/Seo";

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy — MedSpaBookings.co"
        description="How MedSpaBookings.co (MARCO GLOBAL LLC) collects, uses, and protects your information across our booking calendar, chat widget, analytics, and email/SMS communications."
        path="/privacy"
      />
      <LegalLayout title="Privacy Policy" eyebrow="Legal" lastUpdated="February 2026">
        <p>
          MedSpaBookings.co ("we", "us", "our"), operated by MARCO GLOBAL LLC,
          respects your privacy. This Privacy Policy explains how we collect, use,
          and protect information you provide when you visit{" "}
          <a href="https://medspabookings.co">medspabookings.co</a>, book a call
          through our scheduling calendar, or message us through our website chat.
        </p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>
            <strong>Booking calendar data:</strong> When you book our Free Med Spa
            Growth Audit through our GoHighLevel / LeadConnector calendar, you
            provide details such as your name, email, phone number, and any
            information you enter on the booking form (including your SMS consent
            selection).
          </li>
          <li>
            <strong>Website chat data:</strong> When you use our LeadConnector chat
            widget, we collect the contact details and messages you submit so we
            can respond and follow up.
          </li>
          <li>
            <strong>Direct communications:</strong> Information you send to{" "}
            <a href="mailto:admin@medspabookings.co">admin@medspabookings.co</a>,
            via our phone line, WhatsApp, or social channels.
          </li>
          <li>
            <strong>Analytics &amp; usage data:</strong> With your cookie consent,
            we collect page views, device/browser type, approximate location,
            CTA/booking interactions, and session insights (via PostHog, and — if
            enabled — Google Analytics 4 and the Meta Pixel).
          </li>
        </ul>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To schedule, confirm, and follow up on your strategy call / audit.</li>
          <li>To respond to enquiries you send via chat, email, phone, or social.</li>
          <li>
            <strong>Email communications:</strong> to send appointment
            confirmations, reminders, and relevant follow-ups about your booking.
          </li>
          <li>
            <strong>SMS communications (only if you opt in):</strong> to send
            appointment and follow-up text messages. Message &amp; data rates may
            apply, and message frequency may vary. You can reply <strong>STOP</strong>{" "}
            at any time to unsubscribe, or <strong>HELP</strong> for assistance.
            SMS consent is <strong>not a condition of purchase</strong>, and we do
            not sell or share your SMS opt-in data with third parties for their own
            marketing.
          </li>
          <li>To measure and improve our website, offers, and campaigns.</li>
          <li>To comply with applicable legal obligations.</li>
        </ul>
        <p>
          We do <strong>not</strong> sell or rent your personal information.
        </p>

        <h2>3. Where your data goes (GoHighLevel / LeadConnector)</h2>
        <p>
          Our booking calendar and website chat are powered by{" "}
          <strong>GoHighLevel / LeadConnector</strong>, which acts as our CRM and
          is the primary system of record for enquiries. When you book a call or
          chat with us, your details are stored and processed in GoHighLevel to
          manage your contact record, appointment, and follow-up communications,
          under GoHighLevel/HighLevel's own privacy terms.
        </p>

        <h2>4. Consent &amp; opt-out</h2>
        <ul>
          <li>
            <strong>SMS:</strong> collected via an explicit, unchecked opt-in on
            the booking form. Reply STOP to unsubscribe at any time.
          </li>
          <li>
            <strong>Email:</strong> you may unsubscribe from non-transactional
            emails using the link in any message, or by emailing us.
          </li>
          <li>
            <strong>Cookies/analytics:</strong> managed through our cookie-consent
            banner — see our <a href="/cookies">Cookie Policy</a>. Analytics do not
            run until you accept.
          </li>
        </ul>

        <h2>5. Cookies and analytics</h2>
        <p>
          We use cookies and similar technologies for essential site function and,
          with your consent, for analytics and session insights. Full details are
          in our <a href="/cookies">Cookie Policy</a>. You can accept or decline
          non-essential cookies via the banner or your browser settings.
        </p>

        <h2>6. Service providers</h2>
        <p>
          We use trusted third parties to operate our website and communicate with
          you, including GoHighLevel / LeadConnector (CRM, booking calendar, chat,
          email, and SMS), PostHog (analytics), and — when activated — Google
          Analytics 4 and the Meta Pixel. Each processes data under its own privacy
          policy.
        </p>

        <h2>7. Data retention</h2>
        <p>
          We retain enquiry and booking information only as long as needed to
          provide our service and meet legal or business requirements. You may
          request deletion of your data at any time by emailing{" "}
          <a href="mailto:admin@medspabookings.co">admin@medspabookings.co</a>.
        </p>

        <h2>8. Your rights</h2>
        <p>
          Depending on your jurisdiction, you may have the right to access,
          correct, delete, or object to the processing of your personal data, and
          to withdraw consent. Contact us at{" "}
          <a href="mailto:admin@medspabookings.co">admin@medspabookings.co</a> to
          exercise these rights.
        </p>

        <h2>9. Updates to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The "last updated"
          date at the top of this page reflects the most recent revision.
        </p>

        <h2>10. Contact</h2>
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
