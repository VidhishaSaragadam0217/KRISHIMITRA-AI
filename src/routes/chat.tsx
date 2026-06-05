import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, Sparkles, Trash2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { detectLanguage, type UserLanguage } from "@/lib/detectLanguage";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputTextarea, PromptInputSubmit, PromptInputFooter } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Farming Expert — KrishiMitra AI" },
      { name: "description", content: "Ask the KrishiMitra AI farming expert anything about your crops, in Telugu or English." },
    ],
  }),
  component: ChatPage,
});

function ChatPage() {
  const { t, lang } = useLang();
  const [input, setInput] = useState("");
  const taRef = useRef<HTMLTextAreaElement | null>(null);
  const [userLanguage, setUserLanguage] = useState<UserLanguage>(
    lang === "te" ? "Telugu" : "English",
  );
  const [lastUserInput, setLastUserInput] = useState("");

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { lang, userLanguage },
      }),
    [lang, userLanguage],
  );

  const { messages, sendMessage, status, setMessages } = useChat({ id: "krishimitra-chat", transport });

  useEffect(() => {
    taRef.current?.focus();
  }, [status]);

  const isBusy = status === "submitted" || status === "streaming";

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    const detected = detectLanguage(trimmed);
    setUserLanguage(detected);
    setLastUserInput(trimmed);
    console.log("[chat] userInput =", trimmed);
    console.log("[chat] detectedLanguage =", detected);
    console.log("[chat] aiRequestLanguage =", detected);
    void sendMessage({ text: trimmed });
    setInput("");
  };

  const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
  const lastAssistantText = lastAssistant
    ? lastAssistant.parts.map((p) => (p.type === "text" ? p.text : "")).join("")
    : "";
  const responseLang = lastAssistantText ? detectLanguage(lastAssistantText) : "—";
  useEffect(() => {
    if (lastAssistantText && !isBusy) {
      console.log("[chat] aiResponse =", lastAssistantText);
      console.log("[chat] aiResponseLanguage =", responseLang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastAssistantText, isBusy]);

  const suggestions = [t("chat.suggest1"), t("chat.suggest2"), t("chat.suggest3")];

  return (
    <div className="mx-auto flex h-[calc(100vh-9rem)] max-w-3xl flex-col px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{t("chat.title")}</h1>
            <p className="text-xs text-muted-foreground">{t("chat.sub")}</p>
          </div>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setMessages([])} className="text-muted-foreground">
            <Trash2 className="mr-1.5 h-3.5 w-3.5" /> {t("chat.clear")}
          </Button>
        )}
      </div>

      <div className="relative flex-1 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <Conversation className="h-full">
          <ConversationContent>
            {messages.length === 0 ? (
              <ConversationEmptyState
                icon={<Sparkles className="h-7 w-7 text-primary" />}
                title={t("chat.title")}
                description={t("chat.sub")}
              >
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary hover:bg-primary/5"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </ConversationEmptyState>
            ) : (
              <>
                {messages.map((m) => {
                  const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
                  if (m.role === "user") {
                    return (
                      <Message key={m.id} from="user">
                        <MessageContent className="group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                          {text}
                        </MessageContent>
                      </Message>
                    );
                  }
                  return (
                    <Message key={m.id} from="assistant">
                      <MessageContent className="px-0">
                        <MessageResponse>{text || " "}</MessageResponse>
                      </MessageContent>
                    </Message>
                  );
                })}
                {status === "submitted" && (
                  <Message from="assistant">
                    <MessageContent className="px-0">
                      <Shimmer>{t("chat.thinking")}</Shimmer>
                    </MessageContent>
                  </Message>
                )}
              </>
            )}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
      </div>

      <PromptInput
        onSubmit={(msg) => {
          send(msg.text ?? input);
        }}
        className="mt-3"
      >
        <PromptInputTextarea
          ref={taRef}
          value={input}
          placeholder={t("chat.placeholder")}
          onChange={(e) => setInput(e.target.value)}
        />
        <PromptInputFooter className="justify-end">
          <PromptInputSubmit status={status} disabled={!input.trim() || isBusy} />
        </PromptInputFooter>
      </PromptInput>

      <div className="mt-3 rounded-xl border border-dashed border-border bg-muted/40 p-3 text-xs text-muted-foreground">
        <div className="mb-1 font-semibold text-foreground">Debug</div>
        <div><span className="font-medium">User Input:</span> {lastUserInput || "—"}</div>
        <div><span className="font-medium">Detected Language:</span> {userLanguage}</div>
        <div><span className="font-medium">AI Request Language:</span> {userLanguage}</div>
        <div><span className="font-medium">AI Response Language:</span> {responseLang}</div>
        <div className="mt-1 max-h-24 overflow-auto whitespace-pre-wrap">
          <span className="font-medium">AI Response:</span> {lastAssistantText || "—"}
        </div>
      </div>
    </div>
  );
}