import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TARGET = new Date("2026-06-15T08:30:00").getTime();

const calc = () => {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
};

const Cell = ({ value, label }: { value: number; label: string }) => {
  const display = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[64px] sm:w-[88px] h-[68px] sm:h-[92px] rounded-xl bg-charcoal text-sun overflow-hidden shadow-elevated ring-1 ring-charcoal/40">
        <div className="absolute inset-x-0 top-1/2 h-px bg-charcoal/60 z-10" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            initial={{ y: "-60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "60%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center font-impact text-3xl sm:text-5xl tabular-nums tracking-tight"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[10px] sm:text-xs font-display uppercase tracking-[0.18em] text-charcoal/80 mt-2">
        {label}
      </span>
    </div>
  );
};

export const Countdown = () => {
  const [t, setT] = useState(calc());
  useEffect(() => {
    const i = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative bg-gradient-to-r from-sun via-[hsl(46_100%_55%)] to-sun text-charcoal border-y-2 border-charcoal/15 overflow-hidden"
    >
      <div className="absolute inset-0 bg-energy-stripes opacity-40" />
      <div className="container mx-auto px-4 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 relative z-10">
        <div className="text-center sm:text-left">
          <p className="font-display uppercase text-[10px] sm:text-xs tracking-[0.3em] text-charcoal/70">
            Il fischio d'inizio
          </p>
          <p className="font-impact uppercase text-lg sm:text-2xl leading-tight">
            È sempre più vicino
          </p>
        </div>
        <div className="flex items-end gap-2 sm:gap-3">
          <Cell value={t.d} label="Giorni" />
          <Cell value={t.h} label="Ore" />
          <Cell value={t.m} label="Min" />
          <Cell value={t.s} label="Sec" />
        </div>
      </div>
    </motion.div>
  );
};
