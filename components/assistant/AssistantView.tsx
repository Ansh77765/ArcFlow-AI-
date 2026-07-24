"use client";

import { useState, useRef, useEffect } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChatMessage } from "./ChatMessage";
import { ChatInput, SuggestedPrompts } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";

type Msg = { role: "user" | "ai"; content: string };

export function AssistantView() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      content:
        "I'm monitoring your cash flow and upcoming bills. Ask me anything about payments, vendors, or reserves — or try a suggestion below.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  async function send(text: string) {
    if (!text.trim()) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setThinking(true);
    setError("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message ?? "Something went wrong");
        return;
      }
      setMessages((m) => [...m, { role: "ai", content: data.answer }]);
    } catch (err: any) {
      setError(err.message ?? "Network error");
    } finally {
      setThinking(false);
    }
  }

  return (
    <GlassCard className="flex flex-col h-[calc(100vh-220px)] min-h-[500px] p-4 sm:p-6">
      <div ref={logRef} className="flex-1 overflow-y-auto pr-1 mb-2">
        {messages.map((m, i) => (
          <ChatMessage key={i} role={m.role} content={m.content} />
        ))}
        {thinking && (
          <div className="flex gap-3 mb-4 mr-auto max-w-[85%]">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
              <span className="text-white text-xs">AI</span>
            </div>
            <div className="glass rounded-2xl rounded-tl-md px-4 py-2">
              <TypingIndicator />
            </div>
          </div>
        )}
        {error && (
          <div className="text-sm text-accent-red bg-accent-red/10 border border-accent-red/20 rounded-xl px-4 py-3 mb-4">
            {error}
          </div>
        )}
      </div>

      <SuggestedPrompts onSelect={send} />
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={() => send(input)}
        disabled={thinking}
      />
    </GlassCard>
  );
}
