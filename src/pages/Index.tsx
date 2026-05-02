import { motion } from "framer-motion";
import {
  Star, ClipboardList, Megaphone, Bus, MapPin, Instagram, Facebook,
  MessageCircle, Trophy, Sandwich, Sun, Sunrise, GraduationCap, Dumbbell,
} from "lucide-react";
import heroImg from "@/assets/hero-fields.jpg";
import teamImg from "@/assets/team-photo.jpg";
import lunchImg from "@/assets/lunch-photo.jpg";
import staffImg from "@/assets/staff-photo.jpg";
import logoImg from "@/assets/logo-summer-camp.png";
import { Countdown } from "@/components/Countdown";
import { Folder } from "@/components/Accordion";
import { PriceTable } from "@/components/PriceTable";
import { SponsorMarquee } from "@/components/SponsorMarquee";
import { StaffCarousel } from "@/components/StaffCarousel";
import { SocialManifesto } from "@/components/SocialManifesto";
import { waLink } from "@/lib/whatsapp";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Index = () => {
  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal/95" />
        {/* radial vignette */}
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--charcoal)/0.7)_100%)]" />
        {/* subtle stripe overlay */}
        <div className="absolute inset-0 bg-energy-stripes opacity-[0.07]" />

        <div className="relative z-10 container mx-auto px-4 py-24 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: -40, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 mx-auto relative"
          >
            {/* Soft dark halo behind the logo to make CAMP white pop */}
            <div className="absolute inset-0 mx-auto w-64 sm:w-80 lg:w-[420px] h-64 sm:h-80 lg:h-[420px] left-1/2 -translate-x-1/2 rounded-full bg-charcoal/50 blur-3xl scale-90" aria-hidden />
            <motion.img
              src={logoImg}
              alt="Summer Camp Per Tutti 2026"
              animate={{ y: [0, -14, 0], rotate: [0, 1.2, 0, -1.2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-64 sm:w-80 lg:w-[420px] h-auto mx-auto [filter:drop-shadow(0_12px_28px_rgba(0,0,0,0.55))_drop-shadow(0_0_24px_rgba(0,0,0,0.45))]"
            />
          </motion.div>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex justify-center mb-5"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 font-display uppercase text-[10px] sm:text-xs tracking-[0.3em] text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-sun animate-pulse" />
              Edizione 2026 · Arezzo
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-impact uppercase text-[2.75rem] sm:text-7xl lg:text-9xl leading-[0.88] max-w-5xl mx-auto tracking-tight"
          >
            <span className="block text-white/95">Il sogno inizia</span>
            <span className="block mt-2">
              <span className="inline-block bg-gradient-to-br from-sun via-[hsl(42_100%_55%)] to-[hsl(36_100%_50%)] bg-clip-text text-transparent drop-shadow-[0_6px_18px_rgba(255,204,0,0.45)] [text-shadow:0_2px_0_rgba(0,0,0,0.15)]">
                Summer Camp
              </span>
            </span>
            <span className="block text-white/95 mt-2">Per Tutti</span>
          </motion.h1>

          {/* Venue chip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal/50 backdrop-blur-md border border-white/15 text-white font-display uppercase text-xs sm:text-sm tracking-[0.2em] shadow-soft">
              <MapPin className="w-3.5 h-3.5 text-sun" />
              Ca' de Cio' <span className="text-sun">Training Center</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-7 text-base sm:text-xl text-white/85 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Un <strong className="text-sun">progetto sociale</strong> di sport popolare e inclusione.
            Aperto a <strong className="text-white">tutti i bambini e le bambine</strong> — nessuno escluso.
          </motion.p>

          {/* Social value pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
          >
            {["Inclusione", "Sport popolare", "UISP", "Per tutti"].map((t) => (
              <span key={t} className="px-3 py-1 rounded-full bg-white/8 border border-white/15 text-[10px] sm:text-xs font-display uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm">
                {t}
              </span>
            ))}
          </motion.div>

          {/* Info bar - badges grouped */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-3 py-3 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/15 shadow-soft"
          >
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white px-3.5 py-2 rounded-full font-display uppercase text-[11px] sm:text-xs tracking-[0.15em]">
              <span className="w-2 h-2 rounded-full bg-sun shadow-[0_0_12px_hsl(48_100%_50%)] animate-pulse" />
              Inizio <span className="text-sun font-bold">11 Giu 2026</span>
            </span>
            <span className="hidden sm:block w-px h-5 bg-white/20" />
            <span className="inline-flex items-center gap-2 bg-sun text-charcoal px-3.5 py-2 rounded-full font-impact uppercase text-[11px] sm:text-xs tracking-[0.15em] shadow-cta">
              <Sun className="w-3.5 h-3.5" />
              7 Settimane
            </span>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-9 bg-sun text-charcoal px-8 sm:px-12 py-5 rounded-full font-display uppercase tracking-wider text-sm sm:text-base shadow-cta hover:shadow-cta-hover hover:-translate-y-0.5 hover:scale-[1.02] active:scale-95 transition-premium"
          >
            <MessageCircle className="w-5 h-5" />
            Preiscriviti su WhatsApp
          </motion.a>
        </div>

        {/* scroll cue */}
        <motion.button
          onClick={() => {
            const el = document.getElementById("info");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Scorri verso il basso per scoprire il Camp"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          whileHover={{ y: -2 }}
          className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sun rounded-full p-2"
        >
          <span className="px-4 py-1.5 rounded-full bg-charcoal/60 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-display uppercase tracking-[0.35em] text-white group-hover:text-sun group-hover:border-sun/60 transition-colors shadow-soft">
            Scopri il Camp
          </span>
          <div className="relative w-7 h-11 rounded-full border-2 border-white/60 group-hover:border-sun transition-colors flex justify-center pt-2 bg-charcoal/30 backdrop-blur-sm">
            <motion.span
              animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="block w-1.5 h-1.5 rounded-full bg-sun shadow-[0_0_10px_hsl(48_100%_50%)]"
            />
          </div>
          <motion.svg
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            width="16"
            height="10"
            viewBox="0 0 14 8"
            className="text-white group-hover:text-sun transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
          >
            <path d="M1 1l6 6 6-6" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.button>
      </section>

      {/* SOCIAL RIBBON */}
      <div className="ribbon-social h-1.5 w-full" aria-hidden />

      {/* COUNTDOWN */}
      <Countdown />

      {/* SOCIAL MANIFESTO — Progetto sociale */}
      <SocialManifesto />

      {/* INTRO STRIP */}
      <section className="relative bg-field-stripes bg-grain overflow-hidden">
        <div className="deco-pitch-circle w-[520px] h-[520px] -right-40 -top-40 opacity-60 hidden md:block" />
        <div className="container mx-auto px-4 py-20 sm:py-28 relative">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 font-display uppercase text-xs tracking-[0.3em] text-grass">
              <span className="w-8 h-px bg-grass" /> La nostra missione
            </span>
            <h2 className="font-impact uppercase text-4xl sm:text-6xl lg:text-7xl mt-5 leading-[0.95] text-charcoal">
              7 settimane di multisport,<br />
              <span className="text-stroke-charcoal">sole e crescita.</span>
            </h2>
            <p className="mt-7 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Dall'11 giugno al 31 luglio 2026, il Ca' de Cio' Training Center di Arezzo apre le porte a tutti i bambini e le bambine
              che vogliono provare tanti sport diversi, divertirsi insieme e crescere come persone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ACCORDION HUB */}
      <section id="info" className="relative bg-pitch-grid">
        <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-12">
          <span className="font-display uppercase text-xs tracking-[0.3em] text-energy">
            Tutto quello che devi sapere
          </span>
          <h2 className="font-impact uppercase text-4xl sm:text-6xl mt-3 text-charcoal">Il Camp in dettaglio</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          <Folder
            accent="grass"
            icon={<Star className="w-5 h-5" />}
            title="Chi comanda in campo? (I Responsabili)"
            subtitle="Lo staff che fa la differenza"
            defaultOpen
          >
            <StaffCarousel />
          </Folder>

          <Folder
            accent="sky"
            icon={<Sunrise className="w-5 h-5" />}
            title="Formula Mattina"
            subtitle="08:30 – 13:00"
          >
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {["Kit di benvenuto", "Spuntino", "Multi attività sportive", "Escursione settimanale fuorisede"].map((f) => (
                <div key={f} className="flex items-center gap-2 text-charcoal">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky" /> {f}
                </div>
              ))}
            </div>
            <PriceTable
              accent="sky"
              rows={[
                { weeks: "1 Settimana", price: "€75", uisp: "€60", early: "€64" },
                { weeks: "2 Settimane", price: "€140", uisp: "€112", early: "€120" },
              ]}
            />
          </Folder>

          <Folder
            accent="energy"
            icon={<Sun className="w-5 h-5" />}
            title="Formula Full Day"
            subtitle="08:30 – 17:00 · Esperienza completa"
          >
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {[
                { i: <Sunrise className="w-4 h-4" />, t: "Kit di benvenuto" },
                { i: <Sandwich className="w-4 h-4" />, t: "Spuntino + Pranzo healthy" },
                { i: <Dumbbell className="w-4 h-4" />, t: "Multi attività sportive" },
                { i: <MapPin className="w-4 h-4" />, t: "Escursione settimanale fuorisede" },
                { i: <GraduationCap className="w-4 h-4" />, t: "Assistenza compiti" },
                { i: <Trophy className="w-4 h-4" />, t: "Tornei pomeridiani" },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-charcoal">
                  <span className="text-energy">{f.i}</span> {f.t}
                </div>
              ))}
            </div>
            <PriceTable
              accent="energy"
              rows={[
                { weeks: "1 Settimana", price: "€110", uisp: "€88", early: "€94" },
                { weeks: "2 Settimane", price: "€200", uisp: "€160", early: "€170" },
              ]}
            />
          </Folder>

          <Folder
            accent="sun"
            icon={<Bus className="w-5 h-5" />}
            title="Servizio Pulmino 🚌"
            subtitle="Punti di raccolta su richiesta"
          >
            <p className="text-muted-foreground mb-4">Punti di raccolta attivabili su richiesta in Arezzo:</p>
            <div className="flex flex-wrap gap-2">
              {["Piazza Guido Monaco", "Saione", "Giotto"].map((s) => (
                <span key={s} className="inline-flex items-center gap-2 bg-sun/30 hover:bg-sun text-charcoal px-4 py-2 rounded-full font-bold text-sm shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-premium cursor-default">
                  <MapPin className="w-3.5 h-3.5" /> {s}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4 italic">* Servizio attivato al raggiungimento del numero minimo di richieste per fermata.</p>
          </Folder>
        </div>
        </div>
      </section>

      {/* STAFF FEATURE */}
      <section className="relative bg-charcoal text-white overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[600px] overflow-hidden">
            <img src={staffImg} alt="Lo staff del Summer Camp Per Tutti al Ca' de Cio' Training Center" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16 lg:py-24">
            <span className="font-display uppercase text-xs tracking-[0.3em] text-sun">Lo staff</span>
            <h2 className="font-display uppercase text-3xl sm:text-5xl mt-4 leading-tight">
              Una squadra,<br />una sola passione.
            </h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed">
              Dietro ogni grande Camp c'è uno staff di professionisti che mette il cuore in ogni dettaglio.
              Dal campo alla cucina, dall'organizzazione alla logistica: ogni bambino e bambina è in mani sicure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Multisport", "Inclusione", "Cura", "Esperienza"].map((t) => (
                <span
                  key={t}
                  className="border border-white/20 hover:border-sun hover:text-sun px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-smooth cursor-default"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE STRIP */}
      <section className="grid md:grid-cols-2 gap-1">
        <div className="relative aspect-[4/3] overflow-hidden group">
          <img src={teamImg} alt="I ragazzi e le ragazze del Summer Camp Ca' de Cio' Training Center" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent transition-opacity duration-500 group-hover:from-charcoal/70" />
          <div className="absolute bottom-6 left-6 text-white transition-transform duration-500 group-hover:-translate-y-1">
            <p className="font-display uppercase text-2xl">Un gruppo,<br />una famiglia.</p>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden group">
          <img src={lunchImg} alt="Pranzo healthy al Camp" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent transition-opacity duration-500 group-hover:from-charcoal/70" />
          <div className="absolute bottom-6 left-6 text-white transition-transform duration-500 group-hover:-translate-y-1">
            <p className="font-display uppercase text-2xl">Nutrizione<br />di qualità.</p>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="relative bg-background py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-8">
            <span className="font-display uppercase text-xs tracking-[0.3em] text-grass">Dove ci troviamo</span>
            <h2 className="font-impact uppercase text-4xl sm:text-6xl mt-3 text-charcoal">Ca' de Cio' Training Center</h2>
            <p className="mt-3 text-muted-foreground">Arezzo · Il quartier generale del Camp Estivo</p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-card border-hairline aspect-[16/9] bg-secondary">
            <iframe
              title="Mappa Ca' de Cio' Training Center"
              src="https://www.google.com/maps?q=Ca'+de+Cio'+Arezzo&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* SPONSOR */}
      <section className="relative bg-charcoal py-20 overflow-hidden">
        <div className="absolute inset-0 bg-energy-stripes opacity-10" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 px-4 relative z-10"
        >
          <span className="font-display uppercase text-xs tracking-[0.3em] text-sun">
            I nostri partner
          </span>
          <h2 className="font-impact uppercase text-4xl sm:text-6xl mt-3 text-white">Compagni di Squadra</h2>
        </motion.div>
        <SponsorMarquee />
      </section>

      {/* TICKER TAPE */}
      <div className="ticker-tape h-3" />

      {/* MANIFESTO */}
      <section className="relative bg-grass text-white py-28 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-energy-stripes opacity-60" />
        <div className="deco-pitch-circle w-[700px] h-[700px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-white/15" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container mx-auto max-w-4xl text-center relative z-10"
        >
          <span className="font-display uppercase text-xs tracking-[0.3em] text-white/70">
            Il nostro manifesto
          </span>
          <h2 className="font-impact uppercase text-6xl sm:text-8xl lg:text-9xl mt-4 leading-[0.9] tracking-tight">
            Summer Camp<br/>Per Tutti
          </h2>
          <p className="mt-10 text-xl sm:text-2xl leading-relaxed font-medium">
            Perché lo sport popolare è un diritto di ogni bambino e bambina.
            <span className="block mt-3 text-white/85">Integrazione, rispetto e passione al Ca' de Cio' Training Center.</span>
          </p>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal text-white py-16 px-4 pb-32 md:pb-16">
        <div className="container mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <img
              src={logoImg}
              alt="Summer Camp Per Tutti 2026"
              className="h-20 w-auto mb-3 drop-shadow-[0_8px_24px_rgba(255,204,0,0.25)] hover:scale-105 transition-premium"
            />
            <p className="text-sm text-white/60 mt-2">Summer Camp 2026 · Ca' de Cio' Training Center</p>
          </div>
          <div>
            <p className="font-display uppercase text-xs tracking-widest text-white/50 mb-3">Dove siamo</p>
            <p className="flex items-start gap-2 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 text-sun shrink-0" />
              Ca' de Cio' Training Center<br />Arezzo, Italia
            </p>
          </div>
          <div>
            <p className="font-display uppercase text-xs tracking-widest text-white/50 mb-3">Seguici</p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/10 hover:bg-sun hover:text-charcoal hover:-translate-y-0.5 hover:shadow-cta flex items-center justify-center transition-premium">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 hover:bg-sun hover:text-charcoal hover:-translate-y-0.5 hover:shadow-cta flex items-center justify-center transition-premium">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 rounded-full bg-white/10 hover:bg-sun hover:text-charcoal hover:-translate-y-0.5 hover:shadow-cta flex items-center justify-center transition-premium">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-12 pt-8 border-t border-white/10 text-xs text-white/40 text-center">
          © 2026 SportXTutti @ Ca' de Cio' · Tutti i diritti riservati
        </div>
      </footer>

      {/* STICKY MOBILE CTA */}
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden fixed bottom-4 left-4 right-4 z-50 bg-sun text-charcoal py-4 rounded-full font-display uppercase tracking-wider text-sm shadow-cta active:scale-95 transition-premium flex items-center justify-center gap-2"
      >
        <MessageCircle className="w-4 h-4" /> Chatta con Meri e Andrea
      </a>
    </main>
  );
};

export default Index;
