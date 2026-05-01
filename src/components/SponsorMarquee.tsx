import mcdonaldsLogo from "@/assets/sponsor-mcdonalds.png";
import conadLogo from "@/assets/sponsor-conad.png";
import gpLogo from "@/assets/sponsor-gp.png";
import uispLogo from "@/assets/sponsor-uisp.png";

const sponsors = [
  { name: "McDonald's", logo: mcdonaldsLogo },
  { name: "Conad", logo: conadLogo },
  { name: "GP Motors / Rent / Auto", logo: gpLogo },
  { name: "UISP Sport per Tutti", logo: uispLogo },
];

export const SponsorMarquee = () => {
  const items = [...sponsors, ...sponsors, ...sponsors];
  return (
    <div className="relative overflow-hidden py-10 bg-charcoal text-white border-y border-white/10">
      <div className="flex marquee gap-16 sm:gap-24 w-max items-center">
        {items.map((s, i) => (
          <div
            key={i}
            className="group flex items-center justify-center h-20 sm:h-24 px-4 shrink-0"
            title={s.name}
          >
            <img
              src={s.logo}
              alt={s.name}
              loading="lazy"
              className="h-full w-auto max-w-[180px] sm:max-w-[220px] object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105 [filter:drop-shadow(0_6px_18px_rgba(0,0,0,0.4))]"
            />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-charcoal to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-charcoal to-transparent" />
    </div>
  );
};
