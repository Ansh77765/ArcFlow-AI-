"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

const SUGGESTIONS = [
  "Show overdue invoices",
  "How much do we owe?",
  "Which invoices require approval?",
  "How much will remain after today's payments?",
];

export function SuggestedPrompts({
  onSelect,
}: {
  onSelect: (text: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {SUGGESTIONS.map((s) => (
        <button
          key={s}
          onClick={() => onSelect(s)}
          className="text-xs px-3 py-2 rounded-full glass hover:bg-white/[0.08] hover:border-accent-purple/30 border border-white/10 text-white/60 hover:text-white transition-all"
        >
          {s}
        </button>
      ))}
    </div>
  );
}

export function ChatInput({
  value,
  onChange,
  onSend,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex gap-3 pt-4 border-t border-white/10">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !disabled && onSend()}
        placeholder="Message ArcFlow AI…"
        disabled={disabled}
        className="flex-1 bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-accent-purple/50 glow-input transition-all disabled:opacity-50"
      />
      <Button onClick={onSend} disabled={disabled || !value.trim()} glow>
        <Send className="w-4 h-4" />
      </Button>
    </div>
  );
}
