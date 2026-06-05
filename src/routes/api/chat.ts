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
        };
        const messages = body.messages;
        if (!Array.isArray(messages)) return new Response("messages required", { status: 400 });

        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const languageName = body.languageName?.trim();
        const uiFallback =
          body.lang === "te"
            ? "Telugu (తెలుగు)"
            : languageName || "English";
        const langLine = `LANGUAGE RULE (highest priority): Detect the language and script of the user's MOST RECENT message and reply ENTIRELY in that exact same language, using its native script. Do not translate to English. Do not mix languages. If the user writes in Telugu (తెలుగు), reply in Telugu script. If Hindi (हिन्दी), reply in Devanagari. If Tamil (தமிழ்), reply in Tamil script. If Kannada (ಕನ್ನಡ), reply in Kannada script. If English, reply in English. If the user switches language mid-conversation, switch with them. Only if the language is truly ambiguous (e.g. a single emoji or number), fall back to ${uiFallback}. Use simple, farmer-friendly words.`;

        const result = streamText({
          model: gateway.chatModel("google/gemini-3-flash-preview"),
          system: `${langLine}\n\nYou are KrishiMitra, a helpful AI farming expert for Indian farmers. Give practical, actionable advice rooted in Indian agriculture (crops, soils, monsoon patterns, mandi prices, government schemes). Keep answers short, structured with bullets when useful, and avoid jargon. Remember: always reply in the user's own language as defined by the LANGUAGE RULE above.`,
          messages: await convertToModelMessages(messages),
        });

        return result.toUIMessageStreamResponse({ originalMessages: messages });
      },
    },
  },
});