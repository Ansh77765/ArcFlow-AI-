"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const FLOW = [
  { label: "Electricity", sub: "$100 · today", lit: true },
  { label: "AWS", sub: "$250 · tomorrow", lit: true },
  { label: "Freelancers", sub: "$2,500 · Friday", lit: false },
  { label: "Supplier ABC", sub: "$6,000 · next week", lit: false },
];

export function PaymentTimeline() {
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setFill(34), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <GlassCard className="p-5 sm:p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold">Payment Plan</h3>
          <p className="text-xs text-white/40 mt-0.5">This week&apos;s cash flow</p>
        </div>
        <span className="text-xs text-accent-purple font-medium px-3 py-1 rounded-full bg-accent-purple/10 border border-accent-purple/20">
          AI Optimized
        </span>
      </div>

      <div className="relative h-20">
        <div className="absolute top-6 left-4 right-4 h-px bg-white/10" />
        <motion.div
          className="absolute top-6 left-4 h-px bg-gradient-to-r from-accent-purple to-accent-cyan"
          initial={{ width: 0 }}
          animate={{ width: `${fill}%` }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="relative flex justify-between px-1">
          {FLOW.map((node, i) => (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex flex-col items-center w-[72px] sm:w-[90px]"
            >
              <div
                className={`w-3 h-3 rounded-full border-2 mt-4 z-10 transition-all ${
                  node.lit
                    ? "bg-accent-purple border-accent-purple shadow-[0_0_12px_rgba(124,58,237,0.6)]"
                    : "bg-base border-white/20"
                }`}
              />
              <div className="text-[11px] sm:text-xs mt-3 font-medium text-center">
                {node.label}
              </div>
              <div className="text-[10px] mt-0.5 text-white/40 font-mono text-center">
                {node.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] border-l-2 border-l-accent-purple">
        <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
          Paying Supplier ABC ($6,000) next week instead of today keeps working
          capital available for Friday&apos;s freelancer payroll. Electricity and
          AWS clear first since they&apos;re small and past their grace period.
        </p>
      </div>
    </GlassCard>
  );
}
