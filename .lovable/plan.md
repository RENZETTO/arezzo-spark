## Modifiche da apportare

### 1. Data di inizio Camp → 11 Giugno 2026

- **`src/components/Countdown.tsx`**: aggiornare `TARGET` da `2026-06-30T08:00:00` a `2026-06-11T08:00:00`.
- **`src/pages/Index.tsx`**:
  - Hero: "Inizio Camp · 30 Giugno 2026 · 7 Settimane" → "Inizio Camp · 11 Giugno 2026 · 7 Settimane"
  - Intro strip: "Dal 30 giugno al 31 luglio 2026" → "Dall'11 giugno al 31 luglio 2026"

### 2. Nuovo prezziario

Il componente `PriceTable` attuale supporta solo righe `{ weeks, price }`. I nuovi prezzi hanno **3 varianti** per durata (Standard / Associati UISP / Early Bird entro 20 maggio), quindi va esteso.

**Modifica a `src/components/PriceTable.tsx`**: estendere l'interfaccia per accettare più prezzi per riga, mostrando il prezzo standard in evidenza e sotto due badge "UISP" ed "Entro 20/05" con il prezzo scontato. Layout responsive (2 colonne su mobile, righe più alte).

**Nuovi dati in `src/pages/Index.tsx`**:

**Formula Mattina (8:30 – 13:00)**
| Durata | Standard | UISP | Entro 20/05 |
|---|---|---|---|
| 1 Settimana | €75 | €60 | €64 |
| 2 Settimane | €140 | €112 | €120 |

**Formula Full Day (8:30 – 17:00)**
| Durata | Standard | UISP | Entro 20/05 |
|---|---|---|---|
| 1 Settimana | €110 | €88 | €94 |
| 2 Settimane | €200 | €160 | €170 |

Aggiornare anche gli orari nei sottotitoli dei Folder:
- Formula Mattina: `08:00 – 13:00` → `08:30 – 13:00`
- Formula Full Day: `08:00 – 16:00` → `08:30 – 17:00`

Aggiungere una nota sotto ciascuna `PriceTable`:
> *Sconti riservati agli associati UISP e a chi si iscrive entro il 20 maggio. Non cumulabili.*

### File coinvolti
- `src/components/Countdown.tsx`
- `src/components/PriceTable.tsx`
- `src/pages/Index.tsx`
