import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Apex Plumbing | Manchester Plumbers",
  description:
    "Family-run plumbing business serving all of Greater Manchester for over 15 years. Gas Safe registered, fully insured.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-[var(--color-surface)] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-[var(--color-text)] mb-4">
            About Apex Plumbing
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl">
            Serving Manchester homes and businesses for over 15 years.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-text)] mb-5">
                Our story
              </h2>
              <div className="prose prose-slate max-w-none text-[var(--color-text-muted)] space-y-4 leading-relaxed">
                <p>
                  Apex Plumbing Services was founded in 2009 by a qualified
                  plumber who wanted to offer Manchester residents a reliable,
                  honest alternative to the big national companies. Starting
                  as a one-man band, the business grew through word of mouth —
                  the only kind of marketing that actually works in a trade.
                </p>
                <p>
                  Today, we cover all of Greater Manchester with a small team
                  of Gas Safe registered engineers. Every job, big or small,
                  gets the same commitment: we show up on time, we do what we
                  say, and we leave the place tidy.
                </p>
                <p>
                  We don&apos;t use call centres or subcontractors. When you
                  call Apex Plumbing, you speak to a plumber.
                </p>
              </div>
            </div>

            {/* Image placeholder */}
            <div
              className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg h-72 flex items-center justify-center text-[var(--color-text-muted)] text-sm"
              role="img"
              aria-label="Placeholder: owner photo"
            >
              [IMAGE: owner with tools — to be supplied by client]
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="bg-[var(--color-surface)] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-text)] mb-8">
            Accreditations
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {[
              {
                title: "Gas Safe Registered",
                detail: "Registration no. 000000 (placeholder — client to update)",
              },
              {
                title: "Fully Insured",
                detail: "Public liability and employer's liability insurance in place.",
              },
              {
                title: "City & Guilds Qualified",
                detail: "All engineers hold relevant City & Guilds qualifications.",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="bg-white border border-[var(--color-border)] rounded-lg p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              >
                <h3 className="font-semibold text-[var(--color-text)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Area served */}
      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-text)] mb-4">
            Area served
          </h2>
          <p className="text-[var(--color-text-muted)] mb-6 max-w-2xl">
            We cover all Greater Manchester postcodes. If you&apos;re not sure
            whether we cover your area, give us a call — we&apos;re usually
            closer than you think.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Manchester City Centre", "Didsbury", "Chorlton", "Fallowfield",
              "Salford", "Stretford", "Trafford", "Stockport", "Wythenshawe",
              "Levenshulme", "Hulme", "Moss Side", "Withington",
              "And all M postcodes",
            ].map((area) => (
              <span
                key={area}
                className="bg-[var(--color-surface)] text-[var(--color-text)] text-sm px-3 py-1.5 rounded-full border border-[var(--color-border)]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
