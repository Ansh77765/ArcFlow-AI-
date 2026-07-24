"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { company } from "@/lib/mockData";

const GREETINGS = [
  "Good morning",
  "Good afternoon",
  "Good evening",
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return GREETINGS[0];
  if (hour < 17) return GREETINGS[1];
  return GREETINGS[2];
}

export function HeroSection() {
  const [greeting, setGreeting] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setGreeting(getGreeting());
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl glass p-6 sm:p-8 mb-6"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-accent-purple/20 via-accent-blue/10 to-transparent rounded-full blur-3xl" />
      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-accent-purple text-sm font-medium mb-2">
            <Sparkles className="w-4 h-4" />
            AI Finance Employee
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            {visible ? (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {greeting},{" "}
                <span className="bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan bg-clip-text text-transparent">
                  {company.name.split(" ")[0]}
                </span>
              </motion.span>
            ) : (
              <span className="opacity-0">{greeting}</span>
            )}
          </h2>
          <p className="text-white/50 mt-2 max-w-lg text-sm sm:text-base">
            Your autonomous finance agent is monitoring cash flow, scheduling
            payments, and keeping reserves above policy limits.
          </p>
        </div>
        <div className="flex items-center gap-3 glass rounded-2xl px-4 py-3 shrink-0">
          <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse shadow-[0_0_8px_#10B981]" />
          <div>
            <div className="text-xs text-white/40">Agent status</div>
            <div className="text-sm font-semibold text-accent-green">
              Active · 4 bills tracked
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
