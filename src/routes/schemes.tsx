import { createFileRoute, Link } from "@tanstack/react-router";
import { Landmark, ArrowLeft, CheckCircle, Users, Wallet, Shield, FileText } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/schemes")({
  head: () => ({
    meta: [
      { title: "Government Schemes — KrishiMitra AI" },
      { name: "description", content: "Central and state government schemes for Indian farmers: PM-KISAN, KCC, PMFBY, Soil Health Card." },
    ],
  }),
  component: SchemesPage,
});

type Scheme = {
  key: string;
  icon: typeof Landmark;
  title: { en: string; te: string };
  tagline: { en: string; te: string };
  benefit: { en: string; te: string };
  eligibility: { en: string; te: string };
  docs: { en: string; te: string };
  color: string;
  url: string;
};

const schemes: Scheme[] = [
  {
    key: "pmkisan",
    icon: Wallet,
    title: { en: "PM-KISAN", te: "PM-KISAN" },
    tagline: { en: "Direct income support of ₹6,000 per year to farmer families.", te: "రైతు కుటుంబాలకు సంవత్సరానికి ₹6,000 నేరుగా ఆదాయ మద్దతు." },
    benefit: { en: "₹6,000/year in three ₹2,000 instalments credited directly to bank account.", te: "సంవత్సరానికి ₹6,000 — మూడు ₹2,000 వాయిదాలుగా బ్యాంక్ ఖాతాకు నేరుగా." },
    eligibility: { en: "Small & marginal farmer families with cultivable land. Land records must be up to date.", te: "సాగు చేసే భూమి ఉన్న చిన్న, అతి చిన్న రైతు కుటుంబాలు. భూమి రికార్డులు నవీకరించబడి ఉండాలి." },
    docs: { en: "Aadhaar, bank passbook, land documents.", te: "ఆధార్, బ్యాంక్ పాస్‌బుక్, భూమి పత్రాలు." },
    color: "from-primary/15 to-primary/5",
    url: "https://pmkisan.gov.in",
  },
  {
    key: "kcc",
    icon: FileText,
    title: { en: "Kisan Credit Card (KCC)", te: "కిసాన్ క్రెడిట్ కార్డ్ (KCC)" },
    tagline: { en: "Short-term credit for crops, repairs and post-harvest expenses at low interest.", te: "పంటలు, నిర్వహణ, కోత తర్వాత ఖర్చులకు తక్కువ వడ్డీతో క-short-term రుణం." },
    benefit: { en: "Crop loan up to ₹3 lakh at 7% interest (subsidised). Covers cultivation & post-harvest needs.", te: "7% వడ్డీతో ₹3 లక్షల వరకు పంట రుణం (సబ్సిడీతో). సాగు మరియు కోత తర్వాత అవసరాలకు." },
    eligibility: { en: "All farmers, tenant farmers and share croppers engaged in agriculture or allied activities.", te: "వ్యవసాయం లేదా సంబంధిత రంగాల్లో ఉన్న అన్ని రైతులు, భూమి లేని రైతులు, భాగస్వామ్య రైతులు." },
    docs: { en: "Aadhaar, land record/lease, passport photo, bank account.", te: "ఆధార్, భూమి రికార్డు/అద్దె పత్రం, పాస్‌పోర్ట్ ఫోటో, బ్యాంక్ ఖాతా." },
    color: "from-accent/20 to-accent/5",
    url: "https://www.pmkisan.gov.in",
  },
  {
    key: "pmfby",
    icon: Shield,
    title: { en: "PM Fasal Bima Yojana", te: "PM ఫసల్ బీమా యోజన" },
    tagline: { en: "Crop insurance against natural calamities, pests & diseases at subsidised premium.", te: "ప్రకృతి విపత్తులు, పురుగులు, వ్యాధుల నుండి పంట బీమా — సబ్సిడీతో." },
    benefit: { en: "Covers yield loss from natural disasters, pests and post-harvest losses. Farmers pay only 1.5%–5% premium.", te: "ప్రకృతి విపత్తులు, పురుగులు, కోత తర్వాత నష్టాల నుండి పంట నష్టాన్ని కవర్ చేస్తుంది. రైతులు కేవలం 1.5%–5% ప్రీమియం చెల్లిస్తారు." },
    eligibility: { en: "All farmers growing notified crops in notified areas can enroll through banks or CSC centres.", te: "ప్రకటించిన ప్రాంతాల్లో ప్రకటించిన పంటలు పండిస్తున్న అన్ని రైతులు — బ్యాంక్ లేదా CSC సెంటర్ ద్వారా చేరవచ్చు." },
    docs: { en: "Aadhaar, bank account, land documents, sowing certificate.", te: "ఆధార్, బ్యాంక్ ఖాతా, భూమి పత్రాలు, నాట్ల ధృవీకరణ పత్రం." },
    color: "from-earth/20 to-earth/5",
    url: "https://pmfby.gov.in",
  },
  {
    key: "soil",
    icon: CheckCircle,
    title: { en: "Soil Health Card Scheme", te: "సాయిల్ హెల్త్ కార్డ్ పథకం" },
    tagline: { en: "Free soil testing and customised fertiliser recommendations every 2 years.", te: "ఉచిత నేల పరీక్ష మరియు ప్రతి 2 సంవత్సరాలకు అనుకూల ఎరువు సిఫార్సులు." },
    benefit: { en: "Improves soil fertility, reduces fertiliser costs by 20–25% and increases yield sustainably.", te: "నేల సారాన్ని మెరుగుపరుస్తుంది, ఎరువు ఖర్చును 20–25% తగ్గిస్తుంది మరియు స్థిరమైన దిగుబడిని పెంచుతుంది." },
    eligibility: { en: "All farmers can register at Soil Health Card portal or nearest Krishi Vigyan Kendra.", te: "అన్ని రైతులు సాయిల్ హెల్త్ కార్డ్ పోర్టల్ లేదా సమీపంలోని కృషి విజ్ఞాన కేంద్రంలో నమోదు చేసుకోవచ్చు." },
    docs: { en: "Aadhaar, mobile number, land ownership proof.", te: "ఆధార్, మొబైల్ నంబర్, భూమి యజమాన్య పత్రం." },
    color: "from-primary/20 to-secondary/30",
    url: "https://soilhealth.dac.gov.in",
  },
];

function SchemesPage() {
  const { t, lang } = useLang();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
          <Landmark className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            {lang === "te" ? "ప్రభుత్వ పథకాలు" : "Government Schemes"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {lang === "te" ? "రైతుల కోసం కేంద్ర ప్రభుత్వ పథకాలు" : "Central government schemes for farmers"}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {schemes.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.key}
              className={`flex h-full flex-col rounded-2xl border border-border bg-gradient-to-br ${s.color} p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]`}
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">{s.title[lang]}</h2>
                  <p className="text-xs text-muted-foreground">{s.tagline[lang]}</p>
                </div>
              </div>

              <div className="flex-1 space-y-3 text-sm text-foreground/90">
                <div>
                  <div className="mb-1 flex items-center gap-1.5 font-semibold text-primary">
                    <Wallet className="h-3.5 w-3.5" />
                    {lang === "te" ? "ప్రయోజనం" : "Benefit"}
                  </div>
                  <p className="text-muted-foreground">{s.benefit[lang]}</p>
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-1.5 font-semibold text-primary">
                    <Users className="h-3.5 w-3.5" />
                    {lang === "te" ? "అర్హత" : "Eligibility"}
                  </div>
                  <p className="text-muted-foreground">{s.eligibility[lang]}</p>
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-1.5 font-semibold text-primary">
                    <FileText className="h-3.5 w-3.5" />
                    {lang === "te" ? "అవసరమైన పత్రాలు" : "Documents Needed"}
                  </div>
                  <p className="text-muted-foreground">{s.docs[lang]}</p>
                </div>
              </div>

              <div className="mt-5">
                <a href={s.url} target="_blank" rel="noreferrer">
                  <Button className="w-full">
                    {lang === "te" ? "అప్లై చేయండి" : "Apply Now"}
                  </Button>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <Button asChild variant="outline" className="gap-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            {t("common.back")}
          </Link>
        </Button>
      </div>
    </div>
  );
}
