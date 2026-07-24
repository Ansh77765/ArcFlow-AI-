"use client";

import ReactMarkdown from "react-markdown";
import { Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatMessageProps = {
  role: "user" | "ai";
  content: string;
};

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex gap-3 mb-4 max-w-[85%]",
        isUser ? "ml-auto flex-row-reverse" : "mr-auto"
      )}
    >
      <div
        className={cn(
          "w-8 h-8 rounded-xl flex items-center justify-center shrink-0",
          isUser
            ? "bg-white/10 border border-white/10"
            : "bg-gradient-to-br from-accent-purple to-accent-blue shadow-glow"
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white/70" />
        ) : (
          <Sparkles className="w-4 h-4 text-white" />
        )}
      </div>

      <div
        className={cn(
          "rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-accent-purple/20 border border-accent-purple/30 rounded-tr-md"
            : "glass rounded-tl-md"
        )}
      >
        {!isUser && (
          <div className="text-[10px] uppercase tracking-wider text-accent-purple mb-1.5 font-medium">
            ArcFlow AI
          </div>
        )}
        {isUser ? (
          <p>{content}</p>
        ) : (
          <div className="prose prose-invert prose-sm max-w-none [&_p]:my-1 [&_ul]:my-1 [&_li]:my-0.5">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

export function ChatSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2].map((i) => (
        <div key={i} className="flex gap-3">
          <div className="w-8 h-8 rounded-xl shimmer" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-16 shimmer rounded" />
            <div className="h-16 w-full shimmer rounded-2xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
