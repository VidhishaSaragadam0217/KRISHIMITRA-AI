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
        const langLine = languageName
          ? `Detect the language of the user's last message. Respond entirely in that same language using its native script. If unclear, fall back to ${languageName}. Keep it simple and farmer-friendly.`
          : body.lang === "te"
            ? "Respond entirely in simple Telugu (తెలుగు) using Telugu script. Use farmer-friendly words."
            : "Respond in simple, clear English a rural Indian farmer can understand.";

        const result = streamText({
          model: gateway.chatModel("google/gemini-3-flash-preview"),
          system: `You are KrishiMitra, a helpful AI farming expert for Indian farmers. Give practical, actionable advice rooted in Indian agriculture (crops, soils, monsoon patterns, mandi prices, government schemes). Keep answers short, structured with bullets when useful, and avoid jargon. ${langLine}`,
          messages: await convertToModelMessages(messages),
        });

        return result.toUIMessageStreamResponse({ originalMessages: messages });
      },
    },
  },
});