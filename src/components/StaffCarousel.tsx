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

const accentGlow: Record<string, string> = {
  grass: "shadow-[0_30px_80px_-20px_hsl(134_61%_41%/0.5)]",
  energy: "shadow-[0_30px_80px_-20px_hsl(27_98%_54%/0.5)]",
  sky: "shadow-[0_30px_80px_-20px_hsl(211_100%_50%/0.5)]",
  sun: "shadow-[0_30px_80px_-20px_hsl(48_100%_50%/0.55)]",
};

export const StaffCarousel = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % members.length);
    }, 4500);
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
      <div
        className={`relative overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal transition-shadow duration-700 ${accentGlow[m.accent]}`}
      >
        <div className="grid sm:grid-cols-2 min-h-[340px] sm:min-h-[380px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${index}`}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-square sm:aspect-auto overflow-hidden"
            >
              <img
                src={m.img}
                alt={m.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-charcoal" />
              {/* corner number */}
              <div className="absolute top-4 left-4 font-impact text-white/30 text-6xl leading-none">
                0{index + 1}
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`txt-${index}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center p-6 sm:p-10 text-white"
            >
              <span
                className={`inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full text-[10px] font-display uppercase tracking-[0.2em] ${accentMap[m.accent]}`}
              >
                {m.role}
              </span>
              <h4 className="font-impact uppercase text-3xl sm:text-5xl mt-4 leading-[0.95] tracking-tight">
                {m.name}
              </h4>
              <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-md">
                {m.detail}
              </p>
              <div className="mt-7 flex items-center gap-2">
                {members.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Vai a ${members[i].name}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === index ? "w-10 bg-sun" : "w-2 bg-white/25 hover:bg-white/50"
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
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-sun hover:text-charcoal text-white backdrop-blur-md flex items-center justify-center transition-premium hover:scale-110"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Successivo"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-sun hover:text-charcoal text-white backdrop-blur-md flex items-center justify-center transition-premium hover:scale-110"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
