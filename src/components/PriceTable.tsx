interface Row { weeks: string; price: string; }

export const PriceTable = ({ rows, accent }: { rows: Row[]; accent: "sky" | "energy" }) => {
  const accentBg = accent === "sky" ? "bg-sky" : "bg-energy";
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
      {rows.map((r) => (
        <div
          key={r.weeks}
          className="border-hairline rounded-2xl overflow-hidden bg-white shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-premium cursor-default"
        >
          <div className={`${accentBg} text-white text-center py-2 font-display uppercase text-xs tracking-wider`}>
            {r.weeks}
          </div>
          <div className="text-center py-4">
            <span className="font-display text-2xl sm:text-3xl text-charcoal">{r.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
