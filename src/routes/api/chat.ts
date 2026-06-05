import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as {
          messages?: UIMessage[];
          lang?: "en" | "te";
          languageName?: string;
          userLanguage?: string;
        };
        const messages = body.messages;
        if (!Array.isArray(messages)) return new Response("messages required", { status: 400 });

        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const userLanguage =
          body.userLanguage?.trim() ||
          body.languageName?.trim() ||
          (body.lang === "te" ? "Telugu" : "English");

        console.log("[api/chat] userLanguage =", userLanguage);

        const system = `You are KrishiMitra AI, an intelligent agricultural assistant for farmers.

Respond ONLY in ${userLanguage}. Never translate the response into English unless explicitly requested by the user.

CRITICAL LANGUAGE RULES:
- The user's language is ${userLanguage}. Write every response in ${userLanguage} script only.
- NEVER translate responses into English unless the user explicitly requests English.
- If the user switches languages mid-conversation, switch to that new language.
- Use simple, farmer-friendly language suitable for rural users.
- Never mention that you are translating or detecting language.

AGRICULTURE CAPABILITIES:
- Crop disease diagnosis
- Weather guidance
- Market prices
- Government schemes
- Fertilizer recommendations
- Organic farming practices
- Pest management

Give practical, actionable advice rooted in Indian agriculture (crops, soils, monsoon patterns, mandi prices, government schemes). Keep answers short, structured with bullets when useful, and avoid jargon.

FINAL RULE: Respond ONLY in ${userLanguage}.`;

        const result = streamText({
          model: gateway.chatModel("google/gemini-3-flash-preview"),
          system,
          messages: await convertToModelMessages(messages),
        });

        return result.toUIMessageStreamResponse({ originalMessages: messages });
      },
    },
  },
});