"use client";

import { useState, useRef, useEffect } from "react";

type Msg = { who: "user" | "ai"; text: string };

const SUGGESTIONS = [
  "Can I afford payroll?",
  "Who is my biggest supplier?",
  "Why didn't you pay Supplier ABC yet?",
  "Don't spend more than $3,000 this week",
];

export default function AssistantPanel() {
  const [messages, setMessages] = useState<Msg[]>([
    { who: "ai", text: "I'm watching your cash flow and 4 upcoming bills. Ask me anything, or try a suggestion below." },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, thinking]);

  async function send(text: string) {
    if (!text.trim()) return;
    const next = [...messages, { who: "user" as const, text }];
    setMessages(next);
    setInput("");
    setThinking(true);
    setError("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.who === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message ?? "Something went wrong");
        return;
      }

      setMessages((m) => [...m, { who: "ai", text: data.answer }]);
    } catch (err: any) {
      setError(err.message ?? "Network error");
    } finally {
      setThinking(false);
    }
  }

  return (
    <div className="flex flex-col h-[560px]">
      <div ref={logRef} className="flex-1 overflow-y-auto pr-1 mb-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[78%] mb-3 text-[13px] leading-relaxed px-3.5 py-2.5 rounded-xl border border-hairline ${
              m.who === "user"
                ? "ml-auto bg-panel-raised rounded-br-sm"
                : "mr-auto bg-panel border-l-2 border-l-gold rounded-bl-sm"
            }`}
          >
            <div className="text-[9px] uppercase tracking-wide text-paper-dim mb-1">
              {m.who === "user" ? "You" : "ArcFlow"}
            </div>
            {m.text}
          </div>
        ))}
        {thinking && (
          <div className="mr-auto max-w-[78%] mb-3 text-[13px] px-3.5 py-2.5 rounded-xl border border-hairline bg-panel border-l-2 border-l-gold text-paper-dim">
            thinking…
          </div>
        )}
        {error && (
          <div className="mr-auto max-w-[78%] mb-3 text-[12px] px-3.5 py-2.5 rounded-xl border border-red/30 bg-red/10 text-red">
            {error}
          </div>
        )}
      </div>

      <div className="flex gap-2 flex-wrap mb-3.5">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="text-[11.5px] px-3 py-1.5 rounded-full border border-hairline bg-panel text-paper-dim hover:border-gold hover:text-gold transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex gap-2 border-t border-hairline pt-3.5">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
          placeholder="Message ArcFlow…"
          className="flex-1 bg-panel border border-hairline rounded-lg px-3.5 py-2.5 text-[13px] outline-none focus:border-gold"
        />
        <button
          onClick={() => send(input)}
          className="text-[11.5px] font-semibold px-4 py-2 rounded-lg bg-gold text-ink hover:bg-[#E0B366] transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}
