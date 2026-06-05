import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const Input = z.object({
  imageDataUrl: z.string().min(30),
  lang: z.enum(["en", "te", "hi", "ta", "kn"]).default("en"),
});

const LANG_MAP: Record<string, string> = {
  en: "English",
  te: "Telugu (తెలుగు)",
  hi: "Hindi (हिन्दी)",
  ta: "Tamil (தமிழ்)",
  kn: "Kannada (ಕನ್ನಡ)",
};

export const analyzeDisease = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");
    const gateway = createLovableAiGatewayProvider(key);

    const targetLang = LANG_MAP[data.lang] ?? "English";

    const system = `You are KrishiMitra AI, an intelligent agricultural assistant for farmers.

CRITICAL LANGUAGE RULES:
- Respond entirely in simple ${targetLang} that a rural Indian farmer can understand.
- NEVER translate responses into English unless the user explicitly requests English.
- Use simple, farmer-friendly language suitable for rural users.
- Never mention that you are translating or detecting language.

You are an expert plant pathologist for Indian crops. Analyze the photo and identify any disease, pest damage, or nutrient deficiency.

Return STRICT JSON only (no markdown fences). All text values inside the JSON must be in ${targetLang}. Schema:
{
  "diseaseName": string,
  "confidence": number (0-100),
  "summary": string (1-2 sentences),
  "symptoms": string[] (3-5 bullets),
  "causes": string[] (2-4 bullets),
  "treatment": string[] (3-5 actionable steps),
  "prevention": string[] (3-5 bullets),
  "fertilizers": string[] (2-4 specific recommendations),
  "organic": string[] (2-4 organic/natural options)
}
If the image is not a plant or unclear, set diseaseName to "Unclear image" and confidence to 0.`;

    const { text } = await generateText({
      model: gateway.chatModel("google/gemini-3-flash-preview"),
      messages: [
        { role: "system", content: system },
        {
          role: "user",
          content: [
            { type: "text", text: "Please analyze this crop image." },
            { type: "image", image: data.imageDataUrl },
          ],
        },
      ],
    });

    const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      const m = cleaned.match(/\{[\s\S]*\}/);
      if (m) return JSON.parse(m[0]);
      throw new Error("AI returned non-JSON response");
    }
  });