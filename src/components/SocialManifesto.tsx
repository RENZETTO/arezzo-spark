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

const accentMap: Record<string, { bg: string; text: string; ring: string; glow: string }> = {
  grass: { bg: "bg-grass/10", text: "text-grass", ring: "ring-grass/20", glow: "shadow-[0_20px_60px_-20px_hsl(134_61%_41%/0.45)]" },
  sun: { bg: "bg-sun/15", text: "text-sun", ring: "ring-sun/30", glow: "shadow-[0_20px_60px_-20px_hsl(48_100%_50%/0.55)]" },
  sky: { bg: "bg-sky/10", text: "text-sky", ring: "ring-sky/20", glow: "shadow-[0_20px_60px_-20px_hsl(211_100%_50%/0.45)]" },
  energy: { bg: "bg-energy/10", text: "text-energy", ring: "ring-energy/20", glow: "shadow-[0_20px_60px_-20px_hsl(27_98%_54%/0.45)]" },
};

export const SocialManifesto = () => {
  return (
    <section id="manifesto-social" className="relative bg-background overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-pitch-grid opacity-60" aria-hidden />
      <div className="absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full bg-grass/10 blur-3xl" aria-hidden />
      <div className="absolute -bottom-40 -right-40 w-[480px] h-[480px] rounded-full bg-sun/15 blur-3xl" aria-hidden />

      <div className="container mx-auto px-4 py-24 sm:py-32 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 font-display uppercase text-xs tracking-[0.35em] text-grass mb-5">
            <span className="w-10 h-px bg-grass" />
            Progetto sociale
            <span className="w-10 h-px bg-grass" />
          </span>
          <h2 className="font-impact uppercase text-4xl sm:text-6xl lg:text-7xl text-charcoal leading-[0.95]">
            Più di un Camp.<br />
            <span className="bg-gradient-to-br from-grass via-[hsl(134_61%_38%)] to-[hsl(120_55%_30%)] bg-clip-text text-transparent">
              Un progetto che crea comunità.
            </span>
          </h2>
          <p className="mt-7 text-lg sm:text-xl text-muted-foreground leading-relaxed">
            Il <strong className="text-charcoal">Summer Camp Per Tutti</strong> nasce con una promessa semplice:
            offrire a <strong className="text-charcoal">ogni bambino e bambina</strong> di Arezzo un'estate di sport,
            inclusione e crescita — senza barriere economiche, fisiche o culturali.
          </p>
        </motion.div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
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
                whileHover={{ y: -6 }}
                className={`group relative bg-white rounded-3xl p-7 border-hairline shadow-card hover:shadow-card-hover transition-premium overflow-hidden ${a.glow}`}
              >
                {/* corner accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 ${a.bg} rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className={`relative inline-flex items-center justify-center w-14 h-14 rounded-2xl ${a.bg} ${a.text} ring-1 ${a.ring} mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  <Icon className="w-7 h-7" strokeWidth={2.2} />
                </div>

                <h3 className="relative font-display uppercase text-xl sm:text-2xl text-charcoal tracking-tight leading-tight">
                  {v.title}
                </h3>
                <p className="relative mt-3 text-muted-foreground leading-relaxed text-[15px]">
                  {v.desc}
                </p>

                {/* Bottom accent bar */}
                <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full ${a.text.replace('text-', 'bg-')} transition-all duration-700 ease-out`} />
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
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 bg-charcoal text-white rounded-3xl p-8 sm:p-10 shadow-elevated relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-energy-stripes opacity-10" aria-hidden />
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
              className="relative text-center border-r border-white/10 last:border-r-0 [&:nth-child(2)]:border-r-0 sm:[&:nth-child(2)]:border-r"
            >
              <div className="font-impact text-4xl sm:text-6xl text-sun leading-none">{s.n}</div>
              <div className="mt-2 font-display uppercase text-[10px] sm:text-xs tracking-[0.25em] text-white/70">{s.l}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
