import { createFileRoute } from "@tanstack/react-router";
import { CloudSun, Droplets, Wind, CloudRain, Thermometer, Sprout, Sun, Cloud, CloudDrizzle } from "lucide-react";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/weather")({
  head: () => ({
    meta: [
      { title: "Weather Forecast — KrishiMitra AI" },
      { name: "description", content: "7-day weather forecast with farming recommendations for Indian farmers." },
    ],
  }),
  component: WeatherPage,
});

const forecast = [
  { day: { en: "Today", te: "నేడు" }, icon: Sun, temp: 32, rain: 5, cond: { en: "Sunny", te: "ఎండగా" } },
  { day: { en: "Tue", te: "మంగళ" }, icon: Sun, temp: 34, rain: 10, cond: { en: "Mostly Sunny", te: "ఎక్కువగా ఎండ" } },
  { day: { en: "Wed", te: "బుధ" }, icon: Cloud, temp: 31, rain: 30, cond: { en: "Cloudy", te: "మేఘావృతం" } },
  { day: { en: "Thu", te: "గురు" }, icon: CloudDrizzle, temp: 28, rain: 70, cond: { en: "Light Rain", te: "తేలికపాటి వర్షం" } },
  { day: { en: "Fri", te: "శుక్ర" }, icon: CloudRain, temp: 27, rain: 85, cond: { en: "Rain", te: "వర్షం" } },
  { day: { en: "Sat", te: "శని" }, icon: Cloud, temp: 29, rain: 40, cond: { en: "Cloudy", te: "మేఘావృతం" } },
  { day: { en: "Sun", te: "ఆది" }, icon: Sun, temp: 31, rain: 15, cond: { en: "Sunny", te: "ఎండ" } },
];

function WeatherPage() {
  const { t, lang } = useLang();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
          <CloudSun className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">{t("weather.title")}</h1>
          <p className="text-sm text-muted-foreground">{lang === "te" ? "హైదరాబాద్, తెలంగాణ" : "Hyderabad, Telangana"}</p>
        </div>
      </div>

      <div className="rounded-3xl p-6 text-primary-foreground shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-hero)" }}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-6xl font-extrabold leading-none md:text-7xl">32°</div>
            <div className="mt-1 text-sm opacity-90">{lang === "te" ? "ఎండగా · అనుభూతి 35°" : "Sunny · Feels like 35°"}</div>
          </div>
          <Sun className="h-24 w-24 opacity-90" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat icon={Thermometer} label={t("weather.temp")} value="32°C" />
          <Stat icon={Droplets} label={t("weather.humidity")} value="68%" />
          <Stat icon={CloudRain} label={t("weather.rain")} value="15%" />
          <Stat icon={Wind} label={t("weather.wind")} value="12 km/h" />
        </div>
      </div>

      <h2 className="mb-3 mt-8 text-xl font-bold text-foreground">{t("weather.7day")}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {forecast.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={i} className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
              <div className="text-xs font-semibold uppercase text-muted-foreground">{f.day[lang]}</div>
              <Icon className="mx-auto my-2 h-8 w-8 text-primary" />
              <div className="text-lg font-bold text-foreground">{f.temp}°</div>
              <div className="text-xs text-muted-foreground">{f.cond[lang]}</div>
              <div className="mt-1 text-xs text-primary">{f.rain}% 💧</div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <div className="mb-2 flex items-center gap-2">
          <Sprout className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-foreground">{t("weather.advice")}</h3>
        </div>
        <ul className="space-y-2 text-sm text-foreground/85">
          <li>• {lang === "te" ? "గురువారం వర్షం అంచనా — నేడు లేదా రేపు పురుగుమందులు పిచికారీ చేయండి." : "Rain expected Thursday — spray pesticides today or tomorrow."}</li>
          <li>• {lang === "te" ? "శుక్రవారం నీటిపారుదలను నివారించండి — తగినంత వర్షపాతం అంచనా." : "Skip irrigation on Friday — adequate rainfall expected."}</li>
          <li>• {lang === "te" ? "ఆదివారం పంట కోతకు అనువైనది." : "Sunday is suitable for crop harvesting."}</li>
        </ul>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Thermometer; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/15 p-3 backdrop-blur">
      <div className="flex items-center gap-1.5 text-xs opacity-90"><Icon className="h-3.5 w-3.5" /> {label}</div>
      <div className="mt-1 text-lg font-bold">{value}</div>
    </div>
  );
}