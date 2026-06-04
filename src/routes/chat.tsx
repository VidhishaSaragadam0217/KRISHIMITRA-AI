import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, Sparkles, Trash2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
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

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { lang },
      }),
    [lang],
  );

  const { messages, sendMessage, status, setMessages } = useChat({ id: "krishimitra-chat", transport });

  useEffect(() => {
    taRef.current?.focus();
  }, [status]);

  const isBusy = status === "submitted" || status === "streaming";

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    void sendMessage({ text: trimmed });
    setInput("");
  };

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
                        <MessageContent className="bg-primary text-primary-foreground">
                          {text}
                        </MessageContent>
                      </Message>
                    );
                  }
                  return (
                    <Message key={m.id} from="assistant">
                      <MessageContent variant="flat" className="px-0">
                        <MessageResponse>{text || " "}</MessageResponse>
                      </MessageContent>
                    </Message>
                  );
                })}
                {status === "submitted" && (
                  <Message from="assistant">
                    <MessageContent variant="flat" className="px-0">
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
        onSubmit={(e) => {
          // PromptInput sends submit payload via callback; intercept native to also handle
          e?.preventDefault?.();
          send(input);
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
    </div>
  );
}