import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import riccardoImg from "@/assets/staff-riccardo.jpg";
import andreaImg from "@/assets/staff-andrea.jpg";
import meriImg from "@/assets/staff-meri.jpg";
import marcoImg from "@/assets/staff-marco.jpg";

type Member = {
  name: string;
  role: string;
  detail: string;
  img: string;
  accent: string;
};

const members: Member[] = [
  {
    name: "Riccardo Daniele",
    role: "Responsabile Organizzativo",
    detail: "The vision & organizzazione. Coordina ogni aspetto del Camp.",
    img: riccardoImg,
    accent: "grass",
  },
  {
    name: "Andrea Tuzzi",
    role: "Responsabile Tecnico",
    detail: "The soul of training. Eccellenza multisport e formazione.",
    img: andreaImg,
    accent: "energy",
  },
  {
    name: "Meri Mantovani",
    role: "Responsabile Logistica",
    detail: "Hospitality, nutrition & logistica. Cura ogni dettaglio.",
    img: meriImg,
    accent: "sky",
  },
  {
    name: "Marco Squarcialupi",
    role: "Staff",
    detail: "Energia, supporto e cura sul campo ogni giorno.",
    img: marcoImg,
    accent: "sun",
  },
];

const accentMap: Record<string, string> = {
  grass: "bg-grass text-white",
  energy: "bg-energy text-white",
  sky: "bg-sky text-white",
  sun: "bg-sun text-charcoal",
};

export const StaffCarousel = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % members.length);
    }, 4000);
    return () => clearInterval(t);
  }, [paused]);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + members.length) % members.length);

  const m = members[index];

  return (
    <div
      className="mt-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-secondary/60 shadow-card">
        <div className="grid sm:grid-cols-2 min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${index}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-square sm:aspect-auto overflow-hidden"
            >
              <img
                src={m.img}
                alt={m.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-secondary/40" />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`txt-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col justify-center p-6 sm:p-8"
            >
              <span
                className={`inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full text-[10px] font-display uppercase tracking-widest ${accentMap[m.accent]}`}
              >
                {m.role}
              </span>
              <h4 className="font-impact uppercase text-3xl sm:text-4xl mt-4 text-charcoal leading-tight">
                {m.name}
              </h4>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {m.detail}
              </p>
              <div className="mt-6 flex items-center gap-2">
                {members.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Vai a ${members[i].name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index ? "w-8 bg-charcoal" : "w-2 bg-charcoal/25"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={() => go(-1)}
          aria-label="Precedente"
          className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-charcoal flex items-center justify-center shadow-card transition-premium hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Successivo"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-charcoal flex items-center justify-center shadow-card transition-premium hover:scale-105"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
