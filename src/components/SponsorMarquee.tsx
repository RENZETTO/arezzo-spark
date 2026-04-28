const sponsors = ["McDonald's", "Conad", "GP Motors", "Ca' de Cio'", "SportXTutti"];

export const SponsorMarquee = () => {
  const items = [...sponsors, ...sponsors, ...sponsors];
  return (
    <div className="relative overflow-hidden py-8 bg-white border-y border-border">
      <div className="flex marquee gap-16 w-max">
        {items.map((s, i) => (
          <div
            key={i}
            className="font-display uppercase text-3xl sm:text-5xl tracking-tight text-charcoal/30 hover:text-charcoal transition-colors duration-500 whitespace-nowrap"
          >
            {s}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
};
