import LegalLayout from "@/components/site/LegalLayout";
import Seo from "@/components/site/Seo";

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service — MedSpaBookings.co"
        description="The terms governing your use of MedSpaBookings.co, operated by MARCO GLOBAL LLC."
        path="/terms"
      />
      <LegalLayout title="Terms of Service" eyebrow="Legal" lastUpdated="December 2026">
      <p>
        These Terms of Service ("Terms") govern your use of the
        MedSpaBookings website at{" "}
        <a href="https://medspabookings.co">medspabookings.co</a> and
        any related services. By accessing the site or contacting us by email,
        you agree to be bound by these Terms.
      </p>

      <h2>1. Services</h2>
      <p>
        MedSpaBookings, operated by MARCO GLOBAL LLC, sets up AI receptionist
        and related booking-system services for U.S. med spas and aesthetic
        clinics. We are not a
        medical provider and do not offer clinical advice or treatment.
      </p>

      <h2>2. No guarantees</h2>
      <p>
        We do not guarantee a specific number of bookings, revenue, or
        clinical outcomes. Outcomes depend on factors outside our control,
        such as call volume and how your clinic follows up on booking
        requests.
      </p>

      <h2>3. Engagement scope</h2>
      <p>
        The exact scope of any engagement (deliverables, timeline, pricing,
        access requirements) is defined on a call with you and confirmed
        in writing before work begins.
      </p>

      <h2>4. Acceptable use</h2>
      <p>
        You agree not to use the site or any information on it to harm, harass,
        defraud, or violate the rights of any person; to interfere with the
        site's operation; or to violate any applicable law.
      </p>

      <h2>5. Intellectual property</h2>
      <p>
        All content on this website — copy, branding, design, code, and
        graphics — is owned by MedSpaBookings.co / MARCO GLOBAL LLC or licensed for
        our use. You may not copy, redistribute, or use it for derivative
        products without written permission.
      </p>

      <h2>6. Third-party services</h2>
      <p>
        We rely on third-party providers (e.g., hosting, email, telephony, and
        voice AI providers) to deliver parts of our service. Their availability and
        behavior are beyond our direct control.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, MedSpaBookings is not liable
        for any indirect, incidental, special, consequential, or punitive
        damages, including lost profits, arising from your use of the site or
        services.
      </p>

      <h2>8. Changes</h2>
      <p>
        We may update these Terms at any time. Continued use of the site after
        changes are posted constitutes acceptance.
      </p>

      <h2>9. Governing law</h2>
      <p>
        These Terms are governed by the laws of the United States. Any
        disputes will be resolved in the appropriate courts of the operator's
        jurisdiction.
      </p>

      <h2>10. Contact</h2>
      <p>
        Email: <a href="mailto:hello@medspabookings.co">hello@medspabookings.co</a>
      </p>
    </LegalLayout>
    </>
  );
}
