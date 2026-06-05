import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "te";

type Dict = Record<string, { en: string; te: string }>;

export const dict: Dict = {
  "brand": { en: "KrishiMitra AI", te: "కృషిమిత్ర AI" },
  "tagline": { en: "Smart Farming Assistant", te: "స్మార్ట్ వ్యవసాయ సహాయకుడు" },
  "nav.home": { en: "Home", te: "హోమ్" },
  "nav.disease": { en: "Disease Detection", te: "వ్యాధి గుర్తింపు" },
  "nav.chat": { en: "AI Expert", te: "AI నిపుణుడు" },
  "nav.weather": { en: "Weather", te: "వాతావరణం" },
  "nav.market": { en: "Market Prices", te: "మార్కెట్ ధరలు" },
  "nav.schemes": { en: "Schemes", te: "పథకాలు" },
  "nav.organic": { en: "Organic Tips", te: "సేంద్రీయ చిట్కాలు" },
  "nav.voice": { en: "Voice Assistant", te: "వాయిస్ సహాయకుడు" },
  "hero.title": { en: "Empowering Farmers with AI", te: "AIతో రైతులకు సాధికారత" },
  "hero.sub": {
    en: "Get crop disease detection, weather forecasts, market prices, and expert farming guidance — all in one place.",
    te: "పంట వ్యాధుల గుర్తింపు, వాతావరణ సూచనలు, మార్కెట్ ధరలు మరియు నిపుణుల వ్యవసాయ మార్గదర్శనం — అన్నీ ఒకే చోట.",
  },
  "hero.cta1": { en: "Detect Crop Disease", te: "పంట వ్యాధిని గుర్తించండి" },
  "hero.cta2": { en: "Ask AI Expert", te: "AI నిపుణుడిని అడగండి" },
  "features.title": { en: "Everything you need to farm smarter", te: "మరింత తెలివిగా సాగు చేయడానికి అవసరమైనవి అన్నీ" },
  "feat.disease": { en: "AI Crop Disease Detection", te: "AI పంట వ్యాధి గుర్తింపు" },
  "feat.disease.d": { en: "Snap a photo of your crop and get instant diagnosis with treatment.", te: "మీ పంట ఫోటో తీయండి, తక్షణ నిర్ధారణ మరియు చికిత్స పొందండి." },
  "feat.weather": { en: "Weather Forecast", te: "వాతావరణ సూచన" },
  "feat.weather.d": { en: "7-day hyper-local forecast with farming advice.", te: "వ్యవసాయ సలహాతో 7 రోజుల స్థానిక సూచన." },
  "feat.market": { en: "Market Prices", te: "మార్కెట్ ధరలు" },
  "feat.market.d": { en: "Live mandi prices for all major crops, statewise.", te: "అన్ని ప్రధాన పంటలకు రాష్ట్రాలవారీ లైవ్ మండి ధరలు." },
  "feat.schemes": { en: "Government Schemes", te: "ప్రభుత్వ పథకాలు" },
  "feat.schemes.d": { en: "Find subsidies, PM-KISAN, KCC and more.", te: "సబ్సిడీలు, PM-KISAN, KCC మరియు మరిన్నింటిని కనుగొనండి." },
  "feat.expert": { en: "AI Farming Expert", te: "AI వ్యవసాయ నిపుణుడు" },
  "feat.expert.d": { en: "Ask anything — answers in your language, 24/7.", te: "ఏదైనా అడగండి — మీ భాషలో సమాధానం, 24/7." },
  "feat.organic": { en: "Organic Farming Tips", te: "సేంద్రీయ వ్యవసాయ చిట్కాలు" },
  "feat.organic.d": { en: "Natural fertilizers, compost guides and pesticides.", te: "సహజ ఎరువులు, కంపోస్ట్ గైడ్‌లు మరియు పురుగుమందులు." },
  "feat.voice": { en: "Multilingual Voice Assistant", te: "బహుభాషా వాయిస్ సహాయకుడు" },
  "feat.voice.d": {
    en: "Speak in Telugu, Hindi, Tamil, Kannada or English — get spoken answers.",
    te: "తెలుగు, హిందీ, తమిళం, కన్నడ లేదా ఇంగ్లీష్‌లో మాట్లాడండి — మాటల్లో సమాధానాలు పొందండి.",
  },
  "voice.title": { en: "Voice Assistant", te: "వాయిస్ సహాయకుడు" },
  "voice.sub": {
    en: "Tap the mic and speak in your language. I'll listen and reply by voice.",
    te: "మైక్ నొక్కి మీ భాషలో మాట్లాడండి. నేను విని వాయిస్‌లో సమాధానం ఇస్తాను.",
  },
  "voice.tap": { en: "Tap to speak", te: "మాట్లాడటానికి నొక్కండి" },
  "voice.listening": { en: "Listening...", te: "వింటోంది..." },
  "voice.stop": { en: "Stop", te: "ఆపండి" },
  "voice.lang": { en: "Language", te: "భాష" },
  "voice.auto": { en: "Auto-detect", te: "ఆటో గుర్తింపు" },
  "voice.unsupported": {
    en: "Voice recognition is not supported in this browser. Please use Chrome on Android or desktop.",
    te: "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు మద్దతు లేదు. దయచేసి Android లేదా డెస్క్‌టాప్‌లో Chrome ఉపయోగించండి.",
  },
  "voice.permission": {
    en: "Microphone permission denied. Please allow access in your browser settings.",
    te: "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్‌లలో అనుమతించండి.",
  },
  "voice.empty": {
    en: "Try: \"What is the price of cotton today?\" or \"How to treat yellow leaves?\"",
    te: "ప్రయత్నించండి: \"ఈ రోజు పత్తి ధర ఎంత?\" లేదా \"పసుపు ఆకులను ఎలా చికిత్స చేయాలి?\"",
  },
  "voice.text": { en: "Or type instead", te: "లేదా టైప్ చేయండి" },
  "voice.history": { en: "Conversation", te: "సంభాషణ" },
  "voice.speak": { en: "Speak reply", te: "సమాధానం చదవండి" },
  "voice.muted": { en: "Mute voice", te: "వాయిస్ మ్యూట్" },
  "stats.farmers": { en: "Farmers Helped", te: "సహాయం పొందిన రైతులు" },
  "stats.diseases": { en: "Diseases Detected", te: "గుర్తించిన వ్యాధులు" },
  "stats.weather": { en: "Weather Reports", te: "వాతావరణ నివేదికలు" },
  "stats.market": { en: "Market Updates", te: "మార్కెట్ నవీకరణలు" },
  "disease.title": { en: "AI Crop Disease Detection", te: "AI పంట వ్యాధి గుర్తింపు" },
  "disease.sub": { en: "Upload a clear photo of the affected leaf or plant.", te: "ప్రభావిత ఆకు లేదా మొక్క యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి." },
  "disease.upload": { en: "Upload Image", te: "చిత్రాన్ని అప్‌లోడ్ చేయండి" },
  "disease.camera": { en: "Use Camera", te: "కెమెరా ఉపయోగించండి" },
  "disease.analyze": { en: "Analyze Disease", te: "వ్యాధిని విశ్లేషించండి" },
  "disease.analyzing": { en: "Analyzing your crop...", te: "మీ పంటను విశ్లేషిస్తోంది..." },
  "disease.name": { en: "Disease", te: "వ్యాధి" },
  "disease.confidence": { en: "Confidence", te: "విశ్వాసం" },
  "disease.symptoms": { en: "Symptoms", te: "లక్షణాలు" },
  "disease.causes": { en: "Causes", te: "కారణాలు" },
  "disease.treatment": { en: "Treatment", te: "చికిత్స" },
  "disease.prevention": { en: "Prevention", te: "నివారణ" },
  "disease.fertilizers": { en: "Recommended Fertilizers", te: "సిఫార్సు చేయబడిన ఎరువులు" },
  "disease.organic": { en: "Organic Options", te: "సేంద్రీయ ఎంపికలు" },
  "chat.title": { en: "AI Farming Expert", te: "AI వ్యవసాయ నిపుణుడు" },
  "chat.sub": { en: "Ask anything about your crops, soil, or farming.", te: "మీ పంటలు, నేల లేదా వ్యవసాయం గురించి ఏదైనా అడగండి." },
  "chat.placeholder": { en: "Type your question...", te: "మీ ప్రశ్నను టైప్ చేయండి..." },
  "chat.send": { en: "Send", te: "పంపండి" },
  "chat.clear": { en: "New chat", te: "కొత్త చాట్" },
  "chat.thinking": { en: "Thinking...", te: "ఆలోచిస్తోంది..." },
  "chat.suggest1": { en: "Why are my leaves turning yellow?", te: "నా ఆకులు ఎందుకు పసుపుగా మారుతున్నాయి?" },
  "chat.suggest2": { en: "Best crop for this season?", te: "ఈ సీజన్‌కు ఉత్తమ పంట ఏది?" },
  "chat.suggest3": { en: "How to increase yield naturally?", te: "సహజంగా దిగుబడిని ఎలా పెంచాలి?" },
  "weather.title": { en: "Weather Forecast", te: "వాతావరణ సూచన" },
  "weather.temp": { en: "Temperature", te: "ఉష్ణోగ్రత" },
  "weather.humidity": { en: "Humidity", te: "తేమ" },
  "weather.rain": { en: "Rain", te: "వర్షం" },
  "weather.wind": { en: "Wind", te: "గాలి" },
  "weather.7day": { en: "7-Day Forecast", te: "7-రోజుల సూచన" },
  "weather.advice": { en: "Farming Advice", te: "వ్యవసాయ సలహా" },
  "market.title": { en: "Market Prices", te: "మార్కెట్ ధరలు" },
  "market.search": { en: "Search crop...", te: "పంటను శోధించండి..." },
  "market.price": { en: "Price (₹/quintal)", te: "ధర (₹/క్వింటాల్)" },
  "market.trend": { en: "Trend (7 days)", te: "ధోరణి (7 రోజులు)" },
  "common.try": { en: "Try again", te: "మళ్ళీ ప్రయత్నించండి" },
  "common.back": { en: "Back to home", te: "హోమ్‌కి తిరిగి" },
  "footer.copy": { en: "Built with care for India's farmers.", te: "భారతదేశ రైతుల కోసం ప్రేమతో నిర్మించబడింది." },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: keyof typeof dict) => string };
const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k) => String(k) });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("km_lang") as Lang)) || "en";
    setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("km_lang", l);
  };

  const t = (key: keyof typeof dict) => dict[key]?.[lang] ?? String(key);
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);