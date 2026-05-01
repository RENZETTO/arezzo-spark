const sponsors = ["McDonald's", "Conad", "GP Motors", "Ca' de Cio'", "SportXTutti"];

export const SponsorMarquee = () => {
  const items = [...sponsors, ...sponsors, ...sponsors];
  return (
    <div className="relative overflow-hidden py-10 bg-charcoal text-white border-y border-white/10">
      <div className="flex marquee gap-16 w-max">
        {items.map((s, i) => (
          <div
            key={i}
            className="font-impact uppercase text-3xl sm:text-5xl tracking-tight text-white/30 hover:text-sun transition-colors duration-500 whitespace-nowrap"
          >
            {s}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-charcoal to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-charcoal to-transparent" />
    </div>
  );
};
