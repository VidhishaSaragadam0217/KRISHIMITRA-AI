import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TrendingUp, TrendingDown, Search } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/market")({
  head: () => ({
    meta: [
      { title: "Market Prices — KrishiMitra AI" },
      { name: "description", content: "Daily mandi prices for major Indian crops across states." },
    ],
  }),
  component: MarketPage,
});

type Trend = number[];
type Row = { name: { en: string; te: string }; price: number; change: number; unit: string; state: string; trend: Trend; emoji: string };

const rows: Row[] = [
  { name: { en: "Rice", te: "వరి" }, price: 2450, change: 2.4, unit: "₹/q", state: "Telangana", emoji: "🌾", trend: [2380, 2400, 2410, 2395, 2420, 2440, 2450] },
  { name: { en: "Wheat", te: "గోధుమ" }, price: 2280, change: -1.1, unit: "₹/q", state: "Punjab", emoji: "🌾", trend: [2310, 2305, 2300, 2295, 2290, 2285, 2280] },
  { name: { en: "Cotton", te: "పత్తి" }, price: 7150, change: 3.2, unit: "₹/q", state: "Gujarat", emoji: "🪴", trend: [6900, 6950, 7000, 7050, 7080, 7120, 7150] },
  { name: { en: "Maize", te: "మొక్కజొన్న" }, price: 2120, change: 0.8, unit: "₹/q", state: "Karnataka", emoji: "🌽", trend: [2080, 2090, 2095, 2100, 2110, 2115, 2120] },
  { name: { en: "Tomato", te: "టమోటా" }, price: 1850, change: -5.4, unit: "₹/q", state: "Andhra Pradesh", emoji: "🍅", trend: [2100, 2050, 2000, 1950, 1900, 1880, 1850] },
  { name: { en: "Onion", te: "ఉల్లిపాయ" }, price: 2680, change: 4.7, unit: "₹/q", state: "Maharashtra", emoji: "🧅", trend: [2400, 2450, 2500, 2550, 2600, 2650, 2680] },
  { name: { en: "Potato", te: "బంగాళదుంప" }, price: 1620, change: 1.5, unit: "₹/q", state: "Uttar Pradesh", emoji: "🥔", trend: [1580, 1590, 1595, 1600, 1610, 1615, 1620] },
];

function MarketPage() {
  const { t, lang } = useLang();
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () => rows.filter((r) => r.name.en.toLowerCase().includes(q.toLowerCase()) || r.name.te.includes(q)),
    [q],
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
          <TrendingUp className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">{t("market.title")}</h1>
          <p className="text-sm text-muted-foreground">{lang === "te" ? "నేటి మండి ధరలు" : "Today's mandi prices"}</p>
        </div>
      </div>

      <div className="relative mb-5">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("market.search")} className="h-12 pl-10 text-base" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((r) => {
          const up = r.change >= 0;
          return (
            <div key={r.name.en} className="rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:shadow-md">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl">{r.emoji}</div>
                  <div>
                    <div className="text-base font-bold text-foreground">{r.name[lang]}</div>
                    <div className="text-xs text-muted-foreground">{r.state}</div>
                  </div>
                </div>
                <div className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${up ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
                  {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {up ? "+" : ""}{r.change}%
                </div>
              </div>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <div className="text-2xl font-extrabold text-foreground">₹{r.price.toLocaleString("en-IN")}</div>
                  <div className="text-[11px] text-muted-foreground">{r.unit}</div>
                </div>
                <Sparkline data={r.trend} up={up} />
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            {lang === "te" ? "ఫలితాలు లేవు" : "No results"}
          </div>
        )}
      </div>
    </div>
  );
}

function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 100;
  const h = 36;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline
        fill="none"
        stroke={up ? "oklch(0.5 0.14 145)" : "oklch(0.6 0.22 27)"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}