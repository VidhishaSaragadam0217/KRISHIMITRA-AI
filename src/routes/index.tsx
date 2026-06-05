import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Sprout, CloudSun, TrendingUp, Landmark, Bot, Leaf, ScanLine, MessageCircle, ArrowRight, Mic,
} from "lucide-react";
import heroImg from "@/assets/hero-farmer.jpg";
import { useLang, dict } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KrishiMitra AI — Smart Farming Assistant for Indian Farmers" },
      { name: "description", content: "Detect crop diseases with AI, get weather forecasts, market prices, government schemes and farming advice in Telugu and English." },
      { property: "og:title", content: "KrishiMitra AI" },
      { property: "og:description", content: "AI-powered farming assistant for India." },
    ],
  }),
  component: Index,
});

type DictKey = keyof typeof dict;

function Index() {
  const { t } = useLang();

  const features: Array<{ icon: typeof Sprout; titleKey: DictKey; descKey: DictKey; to?: string; tone: string }> = [
    { icon: ScanLine, titleKey: "feat.disease", descKey: "feat.disease.d", to: "/disease-detection", tone: "from-primary/15 to-primary/5" },
    { icon: CloudSun, titleKey: "feat.weather", descKey: "feat.weather.d", to: "/weather", tone: "from-accent/20 to-accent/5" },
    { icon: TrendingUp, titleKey: "feat.market", descKey: "feat.market.d", to: "/market", tone: "from-earth/20 to-earth/5" },
    { icon: Bot, titleKey: "feat.expert", descKey: "feat.expert.d", to: "/chat", tone: "from-primary/15 to-primary/5" },
    { icon: Mic, titleKey: "feat.voice", descKey: "feat.voice.d", to: "/voice", tone: "from-accent/25 to-primary/10" },
    { icon: Landmark, titleKey: "feat.schemes", descKey: "feat.schemes.d", to: "/schemes", tone: "from-secondary to-secondary/40" },
    { icon: Leaf, titleKey: "feat.organic", descKey: "feat.organic.d", to: "/organic", tone: "from-primary/20 to-secondary/30" },
  ];

  const stats: Array<{ value: string; labelKey: DictKey }> = [
    { value: "50K+", labelKey: "stats.farmers" },
    { value: "1.2L+", labelKey: "stats.diseases" },
    { value: "8.6L+", labelKey: "stats.weather" },
    { value: "24K+", labelKey: "stats.market" },
  ];

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,oklch(1_0_0/0.2),transparent_60%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-primary-foreground">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Sprout className="h-3.5 w-3.5" /> {t("tagline")}
            </div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{t("hero.title")}</h1>
            <p className="mt-4 max-w-xl text-base text-primary-foreground/90 md:text-lg">{t("hero.sub")}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
                <Link to="/disease-detection"><ScanLine className="mr-2 h-5 w-5" /> {t("hero.cta1")}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 border-white/40 bg-white/10 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground">
                <Link to="/chat"><MessageCircle className="mr-2 h-5 w-5" /> {t("hero.cta2")}</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-white/10 blur-2xl" />
            <img src={heroImg} alt="Indian farmer using KrishiMitra AI in a rice field" width={1536} height={1024} className="relative w-full rounded-3xl object-cover shadow-2xl ring-1 ring-white/20" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm md:grid-cols-4 md:p-7">
          {stats.map((s) => (
            <div key={s.value} className="text-center">
              <div className="text-2xl font-extrabold text-primary md:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground md:text-sm">{t(s.labelKey)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold text-foreground md:text-4xl">{t("features.title")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            const inner = (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`group relative h-full rounded-2xl border border-border bg-gradient-to-br ${f.tone} p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]`}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{t(f.titleKey)}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{t(f.descKey)}</p>
                {f.to && (
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                )}
              </motion.div>
            );
            return f.to ? (
              <Link key={String(f.titleKey)} to={f.to} className="block">{inner}</Link>
            ) : (
              <div key={String(f.titleKey)}>{inner}</div>
            );
          })}
        </div>
      </section>
    </div>
  );
}