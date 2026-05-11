const stats = [
  { value: "4.7★", label: "Google rating" },
  { value: "23", label: "Reviews" },
  { value: "15+", label: "Years trading" },
  { value: "All M postcodes", label: "Area covered" },
];

const badges = ["Gas Safe Registered", "Fully Insured", "City & Guilds Qualified"];

export default function TrustBar() {
  return (
    <section
      className="bg-[var(--color-primary)] py-10"
      aria-label="Trust signals"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <ul
          className="flex flex-wrap justify-center gap-8 mb-6"
          role="list"
          aria-label="Business statistics"
        >
          {stats.map((stat) => (
            <li key={stat.label} className="text-center text-white">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-white/80">{stat.label}</p>
            </li>
          ))}
        </ul>

        {/* Badges */}
        <ul
          className="flex flex-wrap justify-center gap-3"
          role="list"
          aria-label="Accreditations"
        >
          {badges.map((badge) => (
            <li
              key={badge}
              className="bg-white/10 text-white text-sm font-medium px-4 py-1.5 rounded-full"
            >
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
