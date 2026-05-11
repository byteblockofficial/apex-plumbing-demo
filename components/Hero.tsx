import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[var(--color-surface)] py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block bg-[var(--color-secondary)] text-[#1a1a1a] text-sm font-semibold px-3 py-1 rounded-full mb-5">
              24-hour emergency service available
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] leading-tight mb-5">
              Manchester&apos;s trusted{" "}
              <span className="text-[var(--color-primary)]">plumbers</span>
            </h1>
            <p className="text-lg text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-lg">
              From a dripping tap to a full bathroom renovation — Apex Plumbing
              Services has been keeping Manchester homes running for over 15
              years. Gas Safe registered. Fully insured.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:01610000000"
                className="inline-flex items-center justify-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-[#1a1a1a] font-semibold py-3.5 px-7 rounded-md min-h-[48px] transition-colors"
              >
                <PhoneIcon />
                Call 0161 000 0000
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold py-3.5 px-7 rounded-md min-h-[48px] transition-colors"
              >
                Get a free quote
              </Link>
            </div>
            <p className="mt-4 text-sm text-[var(--color-text-muted)]">
              ★★★★★ 4.7 stars — 23 Google reviews
            </p>
          </div>

          {/* Visual placeholder */}
          <div
            className="hidden lg:flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="w-80 h-80 rounded-2xl bg-[var(--color-primary)] bg-opacity-10 border-2 border-[var(--color-primary)] border-opacity-20 flex flex-col items-center justify-center gap-4 text-[var(--color-primary)]">
              <PlumbingIcon />
              <p className="font-semibold text-sm text-[var(--color-text-muted)]">
                [Image: plumber at work]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.47 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function PlumbingIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect x="15" y="30" width="12" height="35" rx="2" fill="currentColor" opacity="0.6" />
      <rect x="27" y="38" width="20" height="8" rx="2" fill="currentColor" opacity="0.6" />
      <rect x="47" y="30" width="18" height="12" rx="2" fill="currentColor" opacity="0.4" />
      <circle cx="21" cy="22" r="8" stroke="currentColor" strokeWidth="3" opacity="0.7" />
      <rect x="18" y="12" width="6" height="4" rx="1" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
