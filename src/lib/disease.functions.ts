import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const Input = z.object({
  imageDataUrl: z.string().min(30),
  lang: z.enum(["en", "te"]).default("en"),
});

export const analyzeDisease = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");
    const gateway = createLovableAiGatewayProvider(key);

    const langInstruction =
      data.lang === "te"
        ? "Respond entirely in simple Telugu (తెలుగు) that a rural Indian farmer can understand. Use Telugu script for all text."
        : "Respond in simple, clear English that a rural Indian farmer can understand.";

    const system = `You are an expert plant pathologist for Indian crops. Analyze the photo and identify any disease, pest damage, or nutrient deficiency. ${langInstruction}

Return STRICT JSON only (no markdown fences). Schema:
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