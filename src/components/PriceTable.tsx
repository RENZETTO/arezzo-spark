interface Row {
  weeks: string;
  price: string;
  uisp?: string;
  early?: string;
}

export const PriceTable = ({ rows, accent }: { rows: Row[]; accent: "sky" | "energy" }) => {
  const accentBg = accent === "sky" ? "bg-sky" : "bg-energy";
  const accentText = accent === "sky" ? "text-sky" : "text-energy";
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
        {rows.map((r) => (
          <div
            key={r.weeks}
            className="border-hairline rounded-2xl overflow-hidden bg-white shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-premium cursor-default"
          >
            <div className={`${accentBg} text-white text-center py-2 font-display uppercase text-xs tracking-wider`}>
              {r.weeks}
            </div>
            <div className="text-center py-4 px-3">
              <span className="font-display text-2xl sm:text-3xl text-charcoal">{r.price}</span>
              {(r.uisp || r.early) && (
                <div className="mt-3 flex flex-col gap-1.5 text-xs">
                  {r.uisp && (
                    <div className="flex items-center justify-between gap-2 bg-secondary/60 rounded-lg px-3 py-1.5">
                      <span className="font-bold uppercase tracking-wider text-charcoal/70">Soci UISP</span>
                      <span className={`font-display ${accentText}`}>{r.uisp}</span>
                    </div>
                  )}
                  {r.early && (
                    <div className="flex items-center justify-between gap-2 bg-sun/30 rounded-lg px-3 py-1.5">
                      <span className="font-bold uppercase tracking-wider text-charcoal/70">Entro 20/05</span>
                      <span className={`font-display ${accentText}`}>{r.early}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-3 italic text-center">
        * Sconti riservati ai soci UISP e a chi si iscrive entro il 20 maggio. Non cumulabili.
      </p>
    </>
  );
};
