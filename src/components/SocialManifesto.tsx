import { motion } from "framer-motion";
import { Heart, Users, HandHeart, Accessibility, Sparkles, Globe2 } from "lucide-react";

const values = [
  {
    icon: Accessibility,
    title: "Inclusione vera",
    desc: "Nessun bambino lasciato indietro. Aperto a tutti, nessuno escluso: abilità, origine, possibilità economiche.",
    accent: "grass",
  },
  {
    icon: HandHeart,
    title: "Sport popolare",
    desc: "Un diritto, non un privilegio. Tariffe agevolate UISP e formula Early Bird per arrivare a ogni famiglia.",
    accent: "sun",
  },
  {
    icon: Users,
    title: "Comunità che cresce",
    desc: "Un Camp è una piccola società: si impara a stare insieme, rispettarsi, fare squadra anche fuori dal campo.",
    accent: "sky",
  },
  {
    icon: Heart,
    title: "Cura della persona",
    desc: "Educatori formati, attenzione ai bisogni di ognuno, ascolto attivo. La crescita parte dal benessere.",
    accent: "energy",
  },
  {
    icon: Globe2,
    title: "Territorio vivo",
    desc: "Radicati ad Arezzo, in collaborazione con UISP e partner locali. Lo sport che fa bene alla città.",
    accent: "grass",
  },
  {
    icon: Sparkles,
    title: "Esperienze che restano",
    desc: "Multisport, escursioni, tornei, amicizie vere. Un'estate che i tuoi figli ricorderanno per sempre.",
    accent: "sun",
  },
];

const accentMap: Record<string, { bg: string; text: string; ring: string; glow: string; bar: string; from: string }> = {
  grass: {
    bg: "bg-grass/10",
    text: "text-grass",
    ring: "ring-grass/25",
    glow: "group-hover:shadow-[0_24px_60px_-22px_hsl(134_61%_41%/0.55)]",
    bar: "bg-grass",
    from: "from-grass/15",
  },
  sun: {
    bg: "bg-sun/20",
    text: "text-[hsl(38_95%_42%)]",
    ring: "ring-sun/40",
    glow: "group-hover:shadow-[0_24px_60px_-22px_hsl(48_100%_50%/0.6)]",
    bar: "bg-sun",
    from: "from-sun/20",
  },
  sky: {
    bg: "bg-sky/10",
    text: "text-sky",
    ring: "ring-sky/25",
    glow: "group-hover:shadow-[0_24px_60px_-22px_hsl(211_100%_50%/0.55)]",
    bar: "bg-sky",
    from: "from-sky/15",
  },
  energy: {
    bg: "bg-energy/10",
    text: "text-energy",
    ring: "ring-energy/25",
    glow: "group-hover:shadow-[0_24px_60px_-22px_hsl(27_98%_54%/0.55)]",
    bar: "bg-energy",
    from: "from-energy/15",
  },
};

export const SocialManifesto = () => {
  return (
    <section id="manifesto-social" className="relative bg-background overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-pitch-grid opacity-50" aria-hidden />
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-grass/10 blur-3xl" aria-hidden />
      <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-sun/15 blur-3xl" aria-hidden />
      <div className="absolute -bottom-40 left-1/4 w-[420px] h-[420px] rounded-full bg-sky/10 blur-3xl" aria-hidden />

      <div className="container mx-auto px-4 py-20 sm:py-28 lg:py-32 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <span className="inline-flex items-center gap-3 font-display uppercase text-[10px] sm:text-xs tracking-[0.4em] text-grass mb-6">
            <span className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-grass" />
            Progetto sociale
            <span className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-grass" />
          </span>
          <h2 className="font-impact uppercase text-[2.5rem] sm:text-6xl lg:text-7xl text-charcoal leading-[0.92] tracking-tight">
            Più di un Camp.<br />
            <span className="bg-gradient-to-br from-grass via-[hsl(160_55%_38%)] to-sky bg-clip-text text-transparent">
              Un progetto che<br className="sm:hidden" /> crea comunità.
            </span>
          </h2>
          <p className="mt-7 text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Il <strong className="text-charcoal">Summer Camp Per Tutti</strong> nasce con una promessa semplice:
            offrire a <strong className="text-charcoal">ogni bambino e bambina</strong> di Arezzo un'estate di sport,
            inclusione e crescita — senza barriere economiche, fisiche o culturali.
          </p>
        </motion.div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {values.map((v, i) => {
            const a = accentMap[v.accent];
            const Icon = v.icon;
            return (
              <motion.article
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className={`group relative bg-white rounded-3xl p-6 sm:p-7 border-hairline shadow-card hover:shadow-card-hover transition-premium overflow-hidden ${a.glow}`}
              >
                {/* corner gradient accent */}
                <div className={`absolute -top-16 -right-16 w-44 h-44 bg-gradient-to-br ${a.from} to-transparent rounded-full blur-2xl opacity-70 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700`} />

                <div className={`relative inline-flex items-center justify-center w-14 h-14 rounded-2xl ${a.bg} ${a.text} ring-1 ${a.ring} mb-5 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 shadow-soft`}>
                  <Icon className="w-7 h-7" strokeWidth={2.2} />
                </div>

                <h3 className="relative font-display uppercase text-lg sm:text-xl text-charcoal tracking-tight leading-tight">
                  {v.title}
                </h3>
                <p className="relative mt-3 text-muted-foreground leading-relaxed text-[14.5px] sm:text-[15px]">
                  {v.desc}
                </p>

                {/* Bottom accent bar */}
                <div className={`absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full ${a.bar} transition-all duration-700 ease-out rounded-r-full`} />
              </motion.article>
            );
          })}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 sm:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 bg-charcoal text-white rounded-3xl p-7 sm:p-12 shadow-elevated relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-energy-stripes opacity-10" aria-hidden />
          <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-grass/20 blur-3xl" aria-hidden />
          <div className="absolute -bottom-32 -right-32 w-72 h-72 rounded-full bg-sun/15 blur-3xl" aria-hidden />
          {[
            { n: "100%", l: "Inclusivo" },
            { n: "7", l: "Settimane" },
            { n: "10+", l: "Sport diversi" },
            { n: "−20%", l: "Soci UISP" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="relative text-center sm:border-r sm:border-white/10 sm:last:border-r-0"
            >
              <div className="font-impact text-4xl sm:text-6xl lg:text-7xl bg-gradient-to-br from-sun to-[hsl(42_100%_55%)] bg-clip-text text-transparent leading-none drop-shadow-[0_2px_8px_rgba(255,204,0,0.2)]">
                {s.n}
              </div>
              <div className="mt-2 sm:mt-3 font-display uppercase text-[10px] sm:text-xs tracking-[0.25em] text-white/70">{s.l}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
