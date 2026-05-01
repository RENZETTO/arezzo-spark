import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import uispLogo from "@/assets/sponsor-uisp.png";

interface Row {
  weeks: string;
  price: string;
  uisp?: string;
  early?: string;
}

export const PriceTable = ({ rows, accent }: { rows: Row[]; accent: "sky" | "energy" }) => {
  const accentBg = accent === "sky" ? "bg-sky" : "bg-energy";
  const accentText = accent === "sky" ? "text-sky" : "text-energy";
  const accentRing = accent === "sky" ? "ring-sky/40" : "ring-energy/40";
  const accentGlow =
    accent === "sky"
      ? "shadow-[0_20px_60px_-20px_hsl(211_100%_50%/0.45)]"
      : "shadow-[0_20px_60px_-20px_hsl(27_98%_54%/0.45)]";

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {rows.map((r, idx) => {
          const featured = idx === rows.length - 1;
          return (
            <motion.div
              key={r.weeks}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className={`group relative rounded-2xl overflow-hidden bg-card border-hairline cursor-default transition-premium ${
                featured ? `ring-2 ${accentRing} ${accentGlow}` : "shadow-card hover:shadow-card-hover"
              }`}
            >
              {featured && (
                <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 bg-charcoal text-sun px-2.5 py-1 rounded-full text-[10px] font-display uppercase tracking-widest">
                  <Sparkles className="w-3 h-3" /> Best
                </div>
              )}

              {/* gradient header */}
              <div
                className={`relative ${accentBg} text-white text-center py-3 font-display uppercase text-xs tracking-[0.2em] overflow-hidden`}
              >
                <span className="relative z-10">{r.weeks}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out" />
              </div>

              <div className="text-center py-5 px-4 bg-gradient-to-b from-card to-secondary/40">
                <div className="flex items-end justify-center gap-1 leading-none">
                  <span className="font-impact text-4xl sm:text-5xl text-charcoal tracking-tight">
                    {r.price}
                  </span>
                </div>

                {(r.uisp || r.early) && (
                  <div className="mt-4 flex flex-col gap-2 text-xs">
                    {r.uisp && (
                      <div className="flex items-center justify-between gap-2 bg-charcoal/[0.04] hover:bg-charcoal/[0.08] rounded-lg px-3 py-2 transition-smooth">
                        <span className="inline-flex items-center gap-2 font-bold uppercase tracking-wider text-charcoal/70">
                          <img src={uispLogo} alt="UISP Sport per Tutti" className="h-5 w-auto object-contain" loading="lazy" />
                          Soci UISP
                        </span>
                        <span className={`font-impact text-base ${accentText}`}>{r.uisp}</span>
                      </div>
                    )}
                    {r.early && (
                      <div className="flex items-center justify-between gap-2 bg-sun/25 hover:bg-sun/40 rounded-lg px-3 py-2 transition-smooth">
                        <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-charcoal/70">
                          <Sparkles className="w-3 h-3" /> Entro 20/05
                        </span>
                        <span className={`font-impact text-base ${accentText}`}>{r.early}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground mt-4 italic text-center">
        * Sconti riservati ai soci UISP e a chi si iscrive entro il 20 maggio. Non cumulabili.
      </p>
    </>
  );
};
