import Link from "next/link";

const services = [
  {
    icon: "🔧",
    title: "General Repairs",
    description: "Taps, pipes, toilets, radiators — any repair large or small.",
  },
  {
    icon: "🔥",
    title: "Boiler Servicing",
    description: "Annual servicing and new boiler installations. All makes and models. Gas Safe registered.",
  },
  {
    icon: "🚨",
    title: "24hr Emergency",
    description: "Burst pipes, no hot water, gas leaks — available around the clock.",
  },
  {
    icon: "🛁",
    title: "Bathroom Fitting",
    description: "Full design and installation from strip-out to final tile.",
  },
  {
    icon: "💧",
    title: "Leak Detection",
    description: "Non-invasive leak detection. We find the problem fast and fix it right.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
            What we do
          </p>
          <h2 className="text-3xl font-bold text-[var(--color-text)] mb-4">
            Our services
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-xl mx-auto">
            From a quick repair to a full bathroom renovation — we cover it all
            across Greater Manchester.
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {services.map((service) => (
            <li key={service.title}>
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_12px_rgba(26,95,168,0.12)] transition-shadow h-full flex flex-col">
                <span className="text-3xl mb-4 block" aria-hidden="true">
                  {service.icon}
                </span>
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">
                  {service.title}
                </h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold py-3 px-7 rounded-md hover:bg-[var(--color-surface)] transition-colors"
          >
            See all services →
          </Link>
        </div>
      </div>
    </section>
  );
}
