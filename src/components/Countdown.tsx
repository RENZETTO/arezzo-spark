import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TARGET = new Date("2026-06-11T08:30:00").getTime();

const calc = () => {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
};

const Cell = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center min-w-[58px] sm:min-w-[80px]">
    <span className="font-mono-digit text-2xl sm:text-4xl font-extrabold text-charcoal leading-none">
      {String(value).padStart(2, "0")}
    </span>
    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-charcoal/70 mt-1">
      {label}
    </span>
  </div>
);

const Sep = () => (
  <span className="font-mono-digit text-2xl sm:text-4xl font-extrabold text-charcoal/40">:</span>
);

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
      className="bg-sun text-charcoal border-y-2 border-charcoal/10"
    >
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
        <p className="font-display uppercase text-xs sm:text-base tracking-wider text-center">
          ⏳ Il fischio d'inizio è vicino
        </p>
        <div className="flex items-center gap-2 sm:gap-3">
          <Cell value={t.d} label="Giorni" />
          <Sep />
          <Cell value={t.h} label="Ore" />
          <Sep />
          <Cell value={t.m} label="Min" />
          <Sep />
          <Cell value={t.s} label="Sec" />
        </div>
      </div>
    </motion.div>
  );
};
