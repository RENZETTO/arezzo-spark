import { useState, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

type Accent = "grass" | "sky" | "energy" | "sun";

const accentMap: Record<Accent, { border: string; bg: string; text: string; chip: string }> = {
  grass:  { border: "border-grass",  bg: "bg-grass",   text: "text-grass",  chip: "bg-grass/10 text-grass" },
  sky:    { border: "border-sky",    bg: "bg-sky",     text: "text-sky",    chip: "bg-sky/10 text-sky" },
  energy: { border: "border-energy", bg: "bg-energy",  text: "text-energy", chip: "bg-energy/10 text-energy" },
  sun:    { border: "border-sun",    bg: "bg-sun",     text: "text-charcoal", chip: "bg-sun/30 text-charcoal" },
};

interface FolderProps {
  accent: Accent;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export const Folder = ({ accent, icon, title, subtitle, children, defaultOpen }: FolderProps) => {
  const [open, setOpen] = useState(!!defaultOpen);
  const a = accentMap[accent];

  return (
    <div
      className={`group border-l-4 ${a.border} bg-white border-hairline shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-premium rounded-r-2xl rounded-l-sm overflow-hidden`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-4 px-5 sm:px-7 py-5 text-left transition-smooth hover:bg-secondary/40"
        aria-expanded={open}
      >
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${a.chip} shrink-0 ring-hairline transition-smooth group-hover:scale-105`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display uppercase text-base sm:text-xl text-charcoal leading-tight">{title}</h3>
          {subtitle && <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <ChevronDown className={`w-5 h-5 ${a.text}`} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-7 pb-7 pt-1">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
