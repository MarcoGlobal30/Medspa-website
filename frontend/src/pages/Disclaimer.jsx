import LegalLayout from "@/components/site/LegalLayout";
import Seo from "@/components/site/Seo";

export default function Disclaimer() {
  return (
    <>
      <Seo
        title="Disclaimer — MedSpaBookings.co"
        description="MedSpaBookings.co is not a medical provider. We provide marketing, automation, CRM, and appointment-support services for clinics."
        path="/disclaimer"
      />
      <LegalLayout title="Disclaimer" eyebrow="Legal" lastUpdated="February 2026">
      <p>
        <strong>
          This site is not a medical provider. We provide marketing,
          automation, CRM, and appointment-support services for clinics.
        </strong>
      </p>

      <h2>No medical advice</h2>
      <p>
        Nothing on this website constitutes medical advice, diagnosis, or
        treatment. We do not advise patients on aesthetic, cosmetic, or
        wellness procedures. Always seek the guidance of a licensed medical
        professional for any health-related decisions.
      </p>

      <h2>No income or booking guarantees</h2>
      <p>
        MedSpa Bookings does not promise specific numbers of appointments,
        revenue, or growth. Marketing and automation outcomes depend on many
        variables outside our control (traffic, offer, market, clinic
        operations, follow-through, and external conditions).
      </p>

      <h2>No fake testimonials or case studies</h2>
      <p>
        We do not publish fabricated testimonials, fake screenshots, or copied
        case studies. Where we eventually publish client outcomes, they will be
        sourced and described accurately.
      </p>

      <h2>Compliance</h2>
      <p>
        Clinics using messaging systems built or supported by MedSpa Bookings
        are responsible for obtaining proper patient consent, providing
        opt-out options, and complying with applicable laws (e.g., TCPA, A2P
        10DLC, HIPAA where applicable, and state regulations).
      </p>

      <h2>External links</h2>
      <p>
        Our site may link to or embed third-party services (e.g.,
        GoHighLevel / LeadConnector, Instagram, Resend). We are not responsible
        for the content, availability, or policies of those external services.
      </p>

      <h2>Contact</h2>
      <p>
        For any questions about this disclaimer, email{" "}
        <a href="mailto:admin@medspabookings.co">admin@medspabookings.co</a>.
      </p>
    </LegalLayout>
    </>
  );
}
