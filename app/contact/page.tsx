import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Apex Plumbing | Manchester",
  description:
    "Get in touch with Apex Plumbing Services. Call 0161 000 0000 or send an enquiry online. We respond within the hour.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-[var(--color-surface)] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-[var(--color-text)] mb-4">
            Contact us
          </h1>
          <p className="text-lg text-[var(--color-text-muted)]">
            Call, or fill in the form and we&apos;ll get back to you within the
            hour during business hours.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-text)] mb-6">
                Send an enquiry
              </h2>
              <ContactForm />
            </div>

            {/* Contact details */}
            <div className="space-y-8">
              {/* Emergency callout box */}
              <div className="bg-amber-50 border border-[var(--color-secondary)] rounded-lg p-6">
                <p className="font-semibold text-[var(--color-text)] mb-1">
                  Emergency? Call us directly
                </p>
                <a
                  href="tel:01610000000"
                  className="text-2xl font-bold text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] block mb-2"
                >
                  0161 000 0000
                </a>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Available 24 hours a day, 7 days a week for emergencies.
                </p>
              </div>

              {/* Business hours */}
              <div>
                <h3 className="font-semibold text-[var(--color-text)] mb-3">
                  Business hours
                </h3>
                <dl className="space-y-1.5 text-sm">
                  {[
                    { day: "Monday – Friday", hours: "8:00am – 6:00pm" },
                    { day: "Saturday", hours: "9:00am – 1:00pm" },
                    { day: "Sunday", hours: "Emergency callouts only" },
                    { day: "24hr emergency line", hours: "0161 000 0000" },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between gap-4">
                      <dt className="text-[var(--color-text-muted)]">{day}</dt>
                      <dd className="text-[var(--color-text)] font-medium text-right">{hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Email */}
              <div>
                <h3 className="font-semibold text-[var(--color-text)] mb-1">
                  Email
                </h3>
                <a
                  href="mailto:info@apex-plumbing.demo"
                  className="text-[var(--color-primary)] hover:underline text-sm"
                >
                  info@apex-plumbing.demo
                </a>
              </div>

              {/* Location */}
              <div>
                <h3 className="font-semibold text-[var(--color-text)] mb-2">
                  Service area
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  All Manchester postcodes (M1–M90), Salford, Stockport,
                  Trafford and surrounding areas.
                </p>

                {/* Map placeholder */}
                <div
                  className="mt-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg h-48 flex items-center justify-center text-[var(--color-text-muted)] text-sm"
                  role="img"
                  aria-label="Map placeholder — Greater Manchester service area"
                >
                  [MAP: Greater Manchester area — embed before client handoff]
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
