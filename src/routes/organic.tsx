import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Leaf, ArrowLeft, Droplets, Recycle, Bug, Worm, RotateCcw,
  Sprout, Sun, Shovel, FlaskConical, ArrowRight,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/organic")({
  head: () => ({
    meta: [
      { title: "Organic Farming Tips — KrishiMitra AI" },
      { name: "description", content: "Step-by-step organic farming guides: compost, vermicompost, natural pesticides, crop rotation and sustainable practices." },
    ],
  }),
  component: OrganicPage,
});

type Tip = {
  key: string;
  icon: typeof Leaf;
  title: { en: string; te: string };
  desc: { en: string; te: string };
  steps: { en: string[]; te: string[] };
  color: string;
};

const tips: Tip[] = [
  {
    key: "fertilizers",
    icon: FlaskConical,
    title: { en: "Organic Fertilizers", te: "సేంద్రీయ ఎరువులు" },
    desc: {
      en: "Use farmyard manure, green manure and bio-fertilizers to enrich soil naturally without chemicals.",
      te: "రసాయనాలు లేకుండా నేలను సహజంగా సమృద్ధిగా చేయడానికి పశువుల ఎరువు, పచ్చి ఎరువు మరియు బయో-ఎరువులను ఉపయోగించండి.",
    },
    steps: {
      en: [
        "Collect cow dung and crop residue.",
        "Mix with water and let it ferment for 15 days.",
        "Dilute 1:10 and spray or apply at root zone.",
        "Repeat every 3 weeks during the growing season.",
      ],
      te: [
        "గోమూత్రం మరియు పంట అవశేషాలను సేకరించండి.",
        "నీటితో కలిపి 15 రోజులు నాపండి.",
        "1:10 ని అయస్కాంతం చేసి వేరు మండలంలో పూయండి.",
        "పెరుగుదల కాలంలో ప్రతి 3 వారాలకు పునరావృతం చేయండి.",
      ],
    },
    color: "from-primary/15 to-primary/5",
  },
  {
    key: "compost",
    icon: Recycle,
    title: { en: "Compost Preparation", te: "కంపోస్ట్ తయారీ" },
    desc: {
      en: "Turn farm waste into nutrient-rich compost using simple pit or heap methods.",
      te: "సాధారణ గుంత లేదా కుప్ప పద్ధతులను ఉపయోగించి పంట వ్యర్థాలను పోషకాలు నిండిన కంపోస్ట్‌గా మార్చండి.",
    },
    steps: {
      en: [
        "Dig a 1m x 1m x 1m pit or make a heap.",
        "Layer dry leaves, green waste and cow dung.",
        "Sprinkle water to keep moist but not soggy.",
        "Turn the pile every 7–10 days for aeration.",
        "Ready in 6–8 weeks when dark and crumbly.",
      ],
      te: [
        "1మీ x 1మీ x 1మీ గుంత తవ్వండి లేదా కుప్ప వేయండి.",
        "ఎండిన ఆకులు, పచ్చని వ్యర్థాలు మరియు పశువుల ఎరువును పొరలుగా వేయండి.",
        "తడిగా ఉంచడానికి నీరు చల్లండి, కానీ నీటితో నిండకుండా చూసుకోండి.",
        "గాలి ఆడేందుకు ప్రతి 7–10 రోజులకు కుప్పను తిప్పండి.",
        "నల్లగా, మెత్తగా మారినప్పుడు 6–8 వారాల్లో సిద్ధం.",
      ],
    },
    color: "from-accent/20 to-accent/5",
  },
  {
    key: "pesticides",
    icon: Bug,
    title: { en: "Natural Pesticides", te: "సహజ పురుగుమందులు" },
    desc: {
      en: "Prepare effective sprays from neem, garlic and chilli to control pests without chemicals.",
      te: "రసాయనాలు లేకుండా పురుగులను నియంత్రించడానికి వేప, వెల్లుల్లి మరియు మిరపకాయలతో ప్రభావవంతమైన స్ప్రేలు తయారు చేయండి.",
    },
    steps: {
      en: [
        "Grind 500g neem leaves and 100g garlic.",
        "Soak overnight in 5 litres of water.",
        "Strain and add 20g natural soap as a sticker.",
        "Spray early morning or evening on affected plants.",
        "Repeat every 5–7 days for best results.",
      ],
      te: [
        "500గ్రాముల వేప ఆకులు, 100గ్రాముల వెల్లుల్లిని గ్రైండ్ చేయండి.",
        "5 లీటర్ల నీటిలో రాత్రంతా నానబెట్టండి.",
        "వడగట్టి, 20గ్రాముల సహజ సబ్బు జత చేయండి.",
        "ప్రభావిత మొక్కలపై ఉదయం లేదా సాయంత్రం స్ప్రే చేయండి.",
        "మంచి ఫలితాల కోసం ప్రతి 5–7 రోజులకు పునరావృతం చేయండి.",
      ],
    },
    color: "from-earth/20 to-earth/5",
  },
  {
    key: "vermi",
    icon: Worm,
    title: { en: "Vermicomposting", te: "వర్మికంపోస్టింగ్" },
    desc: {
      en: "Use earthworms to convert organic waste into fine, odourless compost rich in nutrients.",
      te: "పోషకాలు నిండిన, మంచి వాసన లేని మెత్తని కంపోస్ట్‌గా మార్చడానికి భూమి పురుగులను ఉపయోగించండి.",
    },
    steps: {
      en: [
        "Prepare a shallow cement or brick bed (3ft x 6ft).",
        "Fill with moist cow dung and dried leaves bedding.",
        "Release 1kg earthworms (Eisenia fetida) evenly.",
        "Cover with wet jute bags and keep in shade.",
        "Harvest compost in 45–60 days and sieve.",
      ],
      te: [
        "అధికంగా ఉండే సిమెంట్ లేదా ఇటుక పడక (3అడుగుల x 6అడుగుల) తయారు చేయండి.",
        "తడి పశువుల ఎరువు, ఎండిన ఆకులతో పడక నింపండి.",
        "1కిలో భూమి పురుగులను (Eisenia fetida) సమానంగా వదలండి.",
        "తడి గోనె సంచులతో కప్పి నీడలో ఉంచండి.",
        "45–60 రోజుల్లో కంపోస్ట్‌ను సేకరించి జల్లించండి.",
      ],
    },
    color: "from-primary/20 to-secondary/30",
  },
  {
    key: "rotation",
    icon: RotateCcw,
    title: { en: "Crop Rotation Techniques", te: "పంట మార్పిడి పద్ధతులు" },
    desc: {
      en: "Rotate cereals, legumes and vegetables to maintain soil health and break pest cycles.",
      te: "నేల ఆరోగ్యాన్ని కాపాడుకోవడానికి మరియు పురుగు చక్రాలను బద్దలు కొట్టడానికి ధాన్యాలు, పప్పుదినుసులు మరియు కూరగాయలను మార్చండి.",
    },
    steps: {
      en: [
        "Year 1: Cereal (rice/wheat) to use up nitrogen.",
        "Year 2: Legume (pulses/green gram) to fix nitrogen.",
        "Year 3: Vegetable (tomato/onion) for income.",
        "Year 4: Fallow or green manure to restore soil.",
        "Keep records and adjust based on soil tests.",
      ],
      te: [
        "సంవత్సరం 1: నైట్రోజన్ వినియోగించడానికి ధాన్యం (వరి/గోధుమ).",
        "సంవత్సరం 2: నైట్రోజన్ పరిమాణం కోసం పప్పు (పప్పు/పెసర).",
        "సంవత్సరం 3: ఆదాయం కోసం కూరగాయ (టమోటా/ఉల్లిపాయ).",
        "సంవత్సరం 4: నేలను పునరుద్ధరించడానికి పచ్చి ఎరువు లేదా విశ్రాంతి.",
        "రికార్డులు ఉంచుకోండి మరియు నేల పరీక్షల ఆధారంగా సర్దుబాటు చేయండి.",
      ],
    },
    color: "from-secondary to-secondary/40",
  },
  {
    key: "sustainable",
    icon: Sprout,
    title: { en: "Sustainable Farming", te: "స్థిరమైన వ్యవసాయం" },
    desc: {
      en: "Combine water conservation, intercropping and mulching for long-term farm productivity.",
      te: "దీర్ఘకాలిక పంట ఉత్పాదకత కోసం నీటి సంరక్షణ, మిశ్రమ సాగు మరియు మల్చింగ్‌లను కలపండి.",
    },
    steps: {
      en: [
        "Install drip irrigation to save 40–50% water.",
        "Practice intercropping (cotton + pigeon pea) for shade and income.",
        "Apply straw mulch to reduce evaporation and weeds.",
        "Use pheromone traps to monitor pest levels.",
        "Maintain a farm diary to track inputs and outputs.",
      ],
      te: [
        "40–50% నీటి ఆదా కోసం డ్రిప్ ఇరిగేషన్ అమర్చండి.",
        "నీడ మరియు ఆదాయం కోసం మిశ్రమ సాగు (పత్తి + కంది).",
        "ఆవిరి భావం మరియు కలుపు మొక్కలను తగ్గించడానికి పచ్చి గడ్డి మల్చింగ్ వేయండి.",
        "పురుగు స్థాయులను పర్యవేక్షించడానికి ఫెరొమోన్ తొట్టెలను ఉపయోగించండి.",
        "ఇన్‌పుట్‌లు మరియు ఔట్‌పుట్‌లను ట్రాక్ చేయడానికి రైతు డైరీని నిర్వహించండి.",
      ],
    },
    color: "from-accent/15 to-primary/5",
  },
];

function OrganicPage() {
  const { lang } = useLang();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
          <Leaf className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            {lang === "te" ? "సేంద్రీయ వ్యవసాయ చిట్కాలు" : "Organic Farming Tips"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {lang === "te" ? "సహజ పద్ధతులతో స్థిరమైన పంట ఉత్పాదకత" : "Sustainable crop productivity with natural methods"}
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {tips.map((tip) => {
          const Icon = tip.icon;
          return (
            <div
              key={tip.key}
              className={`rounded-2xl border border-border bg-gradient-to-br ${tip.color} p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]`}
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-foreground">{tip.title[lang]}</h2>
              </div>

              <p className="mb-4 text-sm text-muted-foreground">{tip.desc[lang]}</p>

              <div className="rounded-xl bg-card p-4 shadow-sm">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary">
                  <Sun className="h-3.5 w-3.5" />
                  {lang === "te" ? "దశలవారీ గైడ్" : "Step-by-Step Guide"}
                </div>
                <ol className="space-y-2">
                  {tip.steps[lang].map((step, i) => (
                    <li key={i} className="flex gap-2 text-sm text-foreground/90">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
          <Shovel className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-foreground">
          {lang === "te" ? "రైతు మార్గదర్శకం" : "Farmer Handbook"}
        </h3>
        <p className="mx-auto mt-1 max-w-lg text-sm text-muted-foreground">
          {lang === "te"
            ? "మీరు ఇంకా సేంద్రీయ వ్యవసాయం గురించి అడగాలనుకుంటే, మా AI నిపుణుడిని సంప్రదించండి."
            : "Want to know more about organic farming? Ask our AI Expert for personalised advice."}
        </p>
        <div className="mt-4">
          <Button asChild>
            <Link to="/chat">
              {lang === "te" ? "AI నిపుణుడిని అడగండి" : "Ask AI Expert"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Button asChild variant="outline" className="gap-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            {lang === "en" ? "Back to home" : "హోమ్‌కి తిరిగి"}
          </Link>
        </Button>
      </div>
    </div>
  );
}
