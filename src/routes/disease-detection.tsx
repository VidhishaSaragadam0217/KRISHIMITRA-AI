import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Camera, Upload, Loader2, ScanLine, AlertCircle, RefreshCw } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { analyzeDisease } from "@/lib/disease.functions";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/disease-detection")({
  head: () => ({
    meta: [
      { title: "AI Crop Disease Detection — KrishiMitra AI" },
      { name: "description", content: "Upload a photo of your crop to get instant AI diagnosis, treatment and prevention tips." },
    ],
  }),
  component: DiseasePage,
});

type Result = {
  diseaseName: string;
  confidence: number;
  summary: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  fertilizers: string[];
  organic: string[];
};

function DiseasePage() {
  const { t, lang } = useLang();
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const camRef = useRef<HTMLInputElement>(null);
  const analyze = useServerFn(analyzeDisease);

  const handleFile = (file: File) => {
    setError(null);
    setResult(null);
    const reader = new FileReader();
    reader.onload = () => setImageDataUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const onAnalyze = async () => {
    if (!imageDataUrl) return;
    setLoading(true);
    setError(null);
    try {
      const data = (await analyze({ data: { imageDataUrl, lang } })) as Result;
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to analyze image");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImageDataUrl(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
          <ScanLine className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-bold text-foreground md:text-4xl">{t("disease.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("disease.sub")}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload card */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl border-2 border-dashed border-border bg-muted/40">
            {imageDataUrl ? (
              <img src={imageDataUrl} alt="Crop preview" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-muted-foreground">
                <Upload className="h-10 w-10 opacity-50" />
                <p className="text-sm">{t("disease.sub")}</p>
              </div>
            )}
          </div>

          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
          <input ref={camRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-12" onClick={() => fileRef.current?.click()}>
              <Upload className="mr-2 h-4 w-4" /> {t("disease.upload")}
            </Button>
            <Button variant="outline" className="h-12" onClick={() => camRef.current?.click()}>
              <Camera className="mr-2 h-4 w-4" /> {t("disease.camera")}
            </Button>
          </div>

          <Button onClick={onAnalyze} disabled={!imageDataUrl || loading} className="mt-3 h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90">
            {loading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t("disease.analyzing")}</>) : (<><ScanLine className="mr-2 h-4 w-4" /> {t("disease.analyze")}</>)}
          </Button>

          {imageDataUrl && !loading && (
            <button onClick={reset} className="mt-2 inline-flex w-full items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              <RefreshCw className="h-3 w-3" /> Reset
            </button>
          )}
        </div>

        {/* Results */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          {error && (
            <div className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {!result && !error && !loading && (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center text-muted-foreground">
              <ScanLine className="mb-3 h-12 w-12 opacity-30" />
              <p className="text-sm">Results will appear here after analysis.</p>
            </div>
          )}

          {loading && (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-sm font-medium">{t("disease.analyzing")}</p>
            </div>
          )}

          {result && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="rounded-xl bg-gradient-to-br from-primary/15 to-accent/10 p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t("disease.name")}</div>
                <div className="mt-1 text-xl font-bold text-foreground">{result.diseaseName}</div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, result.confidence)}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-foreground">{Math.round(result.confidence)}%</span>
                </div>
                {result.summary && <p className="mt-3 text-sm text-foreground/80">{result.summary}</p>}
              </div>

              <ResultBlock title={t("disease.symptoms")} items={result.symptoms} tone="muted" />
              <ResultBlock title={t("disease.causes")} items={result.causes} tone="muted" />
              <ResultBlock title={t("disease.treatment")} items={result.treatment} tone="primary" />
              <ResultBlock title={t("disease.prevention")} items={result.prevention} tone="muted" />
              <ResultBlock title={t("disease.fertilizers")} items={result.fertilizers} tone="earth" />
              <ResultBlock title={t("disease.organic")} items={result.organic} tone="accent" />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultBlock({ title, items, tone }: { title: string; items?: string[]; tone: "muted" | "primary" | "accent" | "earth" }) {
  if (!items || items.length === 0) return null;
  const bg =
    tone === "primary" ? "bg-primary/5 border-primary/20" :
    tone === "accent" ? "bg-accent/10 border-accent/30" :
    tone === "earth" ? "bg-earth/10 border-earth/30" :
    "bg-muted/50 border-border";
  return (
    <div className={`rounded-xl border p-4 ${bg}`}>
      <div className="mb-2 text-sm font-bold text-foreground">{title}</div>
      <ul className="space-y-1.5 text-sm text-foreground/85">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{it}</li>
        ))}
      </ul>
    </div>
  );
}