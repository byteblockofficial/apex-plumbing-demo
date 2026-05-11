import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plumbing Services Manchester | Apex Plumbing",
  description:
    "Full plumbing services: repairs, boilers, 24hr emergencies, bathrooms and leak detection in Manchester.",
};

const services = [
  {
    title: "General Plumbing Repairs",
    description:
      "Dripping taps, leaking pipes, toilet cisterns, radiator valves — we fix any plumbing problem, large or small. Fixed competitive pricing with no call-out surprises.",
    details: ["Tap washer and cartridge replacement", "Pipe repairs and lagging", "Toilet cistern and valve repairs", "Radiator bleeding and valve replacement", "Stopcock replacement"],
  },
  {
    title: "Boiler Servicing and Installation",
    description:
      "Annual boiler services keep your heating efficient and your warranty valid. We install all leading boiler brands and are fully Gas Safe registered.",
    details: ["Annual boiler service (all makes and models)", "New boiler installation and commissioning", "Boiler repairs and fault diagnosis", "Pressure and thermostat checks", "Gas Safe certificate on completion"],
  },
  {
    title: "24-Hour Emergency Callouts",
    description:
      "Plumbing emergencies don't wait for business hours. Call our 24-hour line and we'll be with you as quickly as possible — usually within the hour across Manchester.",
    details: ["Burst and frozen pipes", "No hot water or heating", "Boiler breakdowns", "Leak containment and repair", "Sewage and drain blockages"],
    emergency: true,
  },
  {
    title: "Bathroom Fitting and Renovation",
    description:
      "From a simple suite swap to a complete bathroom design and installation. We manage the full project from strip-out to final seal.",
    details: ["Bath and shower installation", "WC and basin fitting", "Tiling and waterproofing", "Full bathroom strip-out and refurbishment", "Wet room conversions"],
  },
  {
    title: "Leak Detection and Repair",
    description:
      "We use non-invasive methods to pinpoint leaks without unnecessary damage to your property. Once found, we fix it properly — not just temporarily.",
    details: ["Acoustic leak detection", "Thermal imaging surveys (subcontracted)", "Mains water pipe repair", "Underground leak investigation", "Insurance report preparation"],
  },
];

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-[var(--color-surface)] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-[var(--color-text)] mb-4">
            Our services
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl">
            All plumbing covered — from a dripping tap to a full bathroom renovation.
            Gas Safe registered. Serving all of Greater Manchester.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="space-y-10" role="list">
            {services.map((service) => (
              <li
                key={service.title}
                className={`border rounded-lg p-8 ${
                  service.emergency
                    ? "border-[var(--color-secondary)] bg-amber-50"
                    : "border-[var(--color-border)] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                }`}
              >
                <div className="flex items-start gap-3 mb-4">
                  {service.emergency && (
                    <span className="inline-block bg-[var(--color-secondary)] text-[#1a1a1a] text-xs font-semibold px-2 py-1 rounded shrink-0 mt-0.5">
                      24hr
                    </span>
                  )}
                  <h2 className="text-xl font-bold text-[var(--color-text)]">
                    {service.title}
                  </h2>
                </div>
                <p className="text-[var(--color-text-muted)] leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="grid sm:grid-cols-2 gap-2" role="list">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]"
                    >
                      <span className="text-[var(--color-primary)] font-bold" aria-hidden="true">✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>
                {service.emergency && (
                  <div className="mt-6">
                    <a
                      href="tel:01610000000"
                      className="inline-flex items-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-[#1a1a1a] font-semibold py-3 px-6 rounded-md transition-colors"
                    >
                      Call 0161 000 0000 — 24hrs
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-surface)] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[var(--color-text)] mb-4">
            Not sure what you need?
          </h2>
          <p className="text-[var(--color-text-muted)] mb-8">
            Give us a call or send a message — we&apos;ll help you figure out the right solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:01610000000"
              className="inline-flex items-center justify-center bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-[#1a1a1a] font-semibold py-3.5 px-7 rounded-md min-h-[48px] transition-colors"
            >
              Call 0161 000 0000
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold py-3.5 px-7 rounded-md min-h-[48px] transition-colors"
            >
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
