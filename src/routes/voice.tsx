import { createFileRoute, Link } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { Mic, MicOff, Volume2, VolumeX, Send, Trash2, ArrowLeft, Sparkles, Languages } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { detectLanguage, LANG_TO_BCP47, type UserLanguage } from "@/lib/detectLanguage";

export const Route = createFileRoute("/voice")({
  head: () => ({
    meta: [
      { title: "Voice Assistant — KrishiMitra AI" },
      {
        name: "description",
        content:
          "Multilingual voice assistant for farmers — speak in Telugu, Hindi, Tamil, Kannada or English and get spoken AI replies on crops, weather, market prices and schemes.",
      },
    ],
  }),
  component: VoicePage,
});

type VoiceLang = {
  code: string; // BCP-47 for STT + TTS
  label: string;
  native: string;
  promptName: string; // for the AI system prompt
};

const VOICE_LANGS: VoiceLang[] = [
  { code: "en-IN", label: "English", native: "English", promptName: "English" },
  { code: "te-IN", label: "Telugu", native: "తెలుగు", promptName: "Telugu (తెలుగు)" },
  { code: "hi-IN", label: "Hindi", native: "हिन्दी", promptName: "Hindi (हिन्दी)" },
  { code: "ta-IN", label: "Tamil", native: "தமிழ்", promptName: "Tamil (தமிழ்)" },
  { code: "kn-IN", label: "Kannada", native: "ಕನ್ನಡ", promptName: "Kannada (ಕನ್ನಡ)" },
];

type SRConstructor = new () => SpeechRecognition;

interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SpeechRecognitionEvent) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
interface SpeechRecognitionEvent {
  resultIndex: number;
  results: { isFinal: boolean; [index: number]: { transcript: string } }[] & { length: number };
}
interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

function getSpeechRecognition(): SRConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SRConstructor;
    webkitSpeechRecognition?: SRConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function VoicePage() {
  const { t, lang: uiLang } = useLang();
  const [voiceLang, setVoiceLang] = useState<VoiceLang>(VOICE_LANGS[uiLang === "te" ? 1 : 0]);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [userLanguage, setUserLanguage] = useState<UserLanguage>(
    (voiceLang.label as UserLanguage) ?? "English",
  );
  const [lastUserInput, setLastUserInput] = useState("");

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const spokenIdsRef = useRef<Set<string>>(new Set());
  const supported = useMemo(() => getSpeechRecognition() !== null, []);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { lang: uiLang, languageName: voiceLang.promptName, userLanguage },
      }),
    [uiLang, voiceLang.promptName, userLanguage],
  );

  const { messages, sendMessage, status, setMessages } = useChat({
    id: "krishimitra-voice",
    transport,
  });

  const isBusy = status === "submitted" || status === "streaming";

  const submit = (text: string) => {
    const detected = detectLanguage(text);
    setUserLanguage(detected);
    setLastUserInput(text);
    const ttsLang = LANG_TO_BCP47[detected];
    console.log("[voice] userInput =", text);
    console.log("[voice] detectedLanguage =", detected);
    console.log("[voice] aiRequestLanguage =", detected);
    console.log("[voice] ttsLang =", ttsLang);
    void sendMessage({ text });
  };

  // Auto-speak finished assistant messages
  useEffect(() => {
    if (muted || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isBusy) return;
    const last = messages[messages.length - 1];
    if (!last || last.role !== "assistant") return;
    if (spokenIdsRef.current.has(last.id)) return;
    const text = last.parts.map((p) => (p.type === "text" ? p.text : "")).join("").trim();
    if (!text) return;
    const responseLang = detectLanguage(text);
    console.log("[voice] aiResponse =", text);
    console.log("[voice] aiResponseLanguage =", responseLang);
    spokenIdsRef.current.add(last.id);
    speak(text, LANG_TO_BCP47[responseLang]);
  }, [messages, isBusy, muted]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const startListening = () => {
    setError(null);
    const SR = getSpeechRecognition();
    if (!SR) {
      setError(t("voice.unsupported"));
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    const rec = new SR();
    rec.lang = voiceLang.code;
    rec.continuous = false;
    rec.interimResults = true;
    let finalText = "";
    rec.onresult = (e) => {
      let partial = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else partial += r[0].transcript;
      }
      setInterim(partial);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setError(t("voice.permission"));
      } else if (e.error !== "no-speech" && e.error !== "aborted") {
        setError(e.error);
      }
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
      setInterim("");
      const text = finalText.trim();
      if (text) submit(text);
    };
    recognitionRef.current = rec;
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const handleTextSend = () => {
    const text = input.trim();
    if (!text || isBusy) return;
    submit(text);
    setInput("");
  };

  const clear = () => {
    setMessages([]);
    spokenIdsRef.current.clear();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-9rem)] max-w-3xl flex-col px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
          <Link to="/">
            <ArrowLeft className="mr-1 h-4 w-4" /> {t("common.back")}
          </Link>
        </Button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMuted((m) => !m)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
            aria-label="Toggle voice output"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            {muted ? t("voice.muted") : t("voice.speak")}
          </button>
          {messages.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clear} className="text-muted-foreground">
              <Trash2 className="mr-1 h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      <div className="mb-4 text-center">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">{t("voice.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("voice.sub")}</p>
      </div>

      {/* Language picker */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <Languages className="h-4 w-4 text-muted-foreground" />
        {VOICE_LANGS.map((l) => (
          <button
            key={l.code}
            onClick={() => setVoiceLang(l)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
              voiceLang.code === l.code
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border bg-card text-foreground hover:bg-muted",
            )}
          >
            {l.native}
          </button>
        ))}
      </div>

      {/* Conversation */}
      <div className="relative flex-1 overflow-y-auto rounded-2xl border border-border bg-card p-4 shadow-sm">
        {messages.length === 0 ? (
          <div className="flex h-full min-h-[180px] flex-col items-center justify-center gap-3 text-center text-muted-foreground">
            <Sparkles className="h-7 w-7 text-primary" />
            <p className="max-w-xs text-sm">{t("voice.empty")}</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map((m) => {
              const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
              if (m.role === "user") {
                return (
                  <div key={m.id} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm">
                    {text}
                  </div>
                );
              }
              return (
                <div key={m.id} className="mr-auto max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-secondary px-4 py-2.5 text-sm text-foreground">
                  {text || "..."}
                </div>
              );
            })}
            {isBusy && (
              <div className="mr-auto rounded-2xl bg-secondary px-4 py-2.5 text-sm text-muted-foreground">
                {t("chat.thinking")}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mic button + interim */}
      <div className="mt-4 flex flex-col items-center gap-3">
        <AnimatePresence>
          {(listening || interim) && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="min-h-[1.5rem] rounded-full bg-primary/10 px-4 py-1.5 text-center text-sm text-foreground"
            >
              {interim || t("voice.listening")}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={listening ? stopListening : startListening}
          disabled={!supported || isBusy}
          aria-label={listening ? t("voice.stop") : t("voice.tap")}
          className={cn(
            "relative flex h-20 w-20 items-center justify-center rounded-full text-primary-foreground shadow-xl transition-all md:h-24 md:w-24",
            listening ? "bg-destructive" : "bg-primary hover:scale-105",
            (!supported || isBusy) && "opacity-50",
          )}
        >
          {listening && (
            <span className="absolute inset-0 animate-ping rounded-full bg-destructive/40" />
          )}
          {listening ? <MicOff className="h-9 w-9" /> : <Mic className="h-9 w-9" />}
        </button>
        <p className="text-xs font-medium text-muted-foreground">
          {listening ? t("voice.listening") : t("voice.tap")}
        </p>

        {error && <p className="text-center text-xs text-destructive">{error}</p>}
        {!supported && (
          <p className="text-center text-xs text-destructive">{t("voice.unsupported")}</p>
        )}

        {/* Text fallback */}
        <div className="mt-2 flex w-full items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleTextSend();
            }}
            placeholder={t("voice.text")}
            className="flex-1 rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
          <Button onClick={handleTextSend} disabled={!input.trim() || isBusy} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <DebugPanel
          userInput={lastUserInput}
          detected={userLanguage}
          requestLang={userLanguage}
          response={(() => {
            const last = [...messages].reverse().find((m) => m.role === "assistant");
            return last ? last.parts.map((p) => (p.type === "text" ? p.text : "")).join("") : "";
          })()}
        />
      </div>
    </div>
  );
}

function DebugPanel({
  userInput,
  detected,
  requestLang,
  response,
}: {
  userInput: string;
  detected: string;
  requestLang: string;
  response: string;
}) {
  const responseLang = response ? detectLanguage(response) : "—";
  return (
    <div className="mt-4 w-full rounded-xl border border-dashed border-border bg-muted/40 p-3 text-xs text-muted-foreground">
      <div className="mb-1 font-semibold text-foreground">Debug</div>
      <div><span className="font-medium">User Input:</span> {userInput || "—"}</div>
      <div><span className="font-medium">Detected Language:</span> {detected}</div>
      <div><span className="font-medium">AI Request Language:</span> {requestLang}</div>
      <div><span className="font-medium">AI Response Language:</span> {responseLang}</div>
      <div className="mt-1 max-h-24 overflow-auto whitespace-pre-wrap">
        <span className="font-medium">AI Response:</span> {response || "—"}
      </div>
    </div>
  );
}

function speak(text: string, langCode: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = langCode;
  u.rate = 0.95;
  u.pitch = 1;
  const voices = synth.getVoices();
  const match =
    voices.find((v) => v.lang === langCode) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(langCode.slice(0, 2)));
  if (match) u.voice = match;
  synth.speak(u);
}