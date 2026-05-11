// Anonymised testimonials — placeholder data for demo
const testimonials = [
  {
    quote:
      "Apex sorted my burst pipe on Christmas Day. Had someone out within the hour. Couldn't recommend them more highly.",
    author: "J.M., Didsbury",
  },
  {
    quote:
      "Very professional, left the place tidy, and the price matched the quote exactly. Will use again without hesitation.",
    author: "S.K., Chorlton",
  },
  {
    quote:
      "New boiler installed quickly and cleanly. They talked me through everything and gave me a clear breakdown of costs.",
    author: "R.P., Fallowfield",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[var(--color-surface)] py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
            What customers say
          </p>
          <h2 className="text-3xl font-bold text-[var(--color-text)]">
            Trusted across Manchester
          </h2>
        </div>

        <ul className="grid md:grid-cols-3 gap-6" role="list">
          {testimonials.map((t) => (
            <li key={t.author}>
              <figure className="bg-white border-l-4 border-[var(--color-primary)] rounded-r-lg p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)] h-full flex flex-col">
                <blockquote className="text-[var(--color-text)] leading-relaxed flex-1 mb-4">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm font-semibold text-[var(--color-text-muted)]">
                  — {t.author}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
