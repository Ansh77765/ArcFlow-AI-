"use client";

import { motion } from "framer-motion";
import { Bot, FileUp, CreditCard, BarChart3 } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import type { ViewKey } from "@/components/layout/Sidebar";

const ACTIONS: {
  label: string;
  desc: string;
  icon: typeof Bot;
  view: ViewKey;
  color: string;
}[] = [
  {
    label: "Upload Invoice",
    desc: "Extract with AI",
    icon: FileUp,
    view: "invoices",
    color: "from-accent-purple/20 to-accent-blue/10",
  },
  {
    label: "Ask AI",
    desc: "Cash flow insights",
    icon: Bot,
    view: "assistant",
    color: "from-accent-cyan/20 to-accent-blue/10",
  },
  {
    label: "Approve Payments",
    desc: "Review pending",
    icon: CreditCard,
    view: "payments",
    color: "from-accent-green/20 to-accent-cyan/10",
  },
  {
    label: "View Analytics",
    desc: "Spending trends",
    icon: BarChart3,
    view: "analytics",
    color: "from-accent-warning/20 to-accent-purple/10",
  },
];

export function QuickActions({
  onNavigate,
}: {
  onNavigate: (view: ViewKey) => void;
}) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {ACTIONS.map((action, i) => {
        const Icon = action.icon;
        return (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate(action.view)}
            className="text-left"
          >
            <GlassCard hover className="p-4 h-full">
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 border border-white/10`}
              >
                <Icon className="w-4 h-4 text-white/80" />
              </div>
              <div className="text-sm font-semibold">{action.label}</div>
              <div className="text-xs text-white/40 mt-0.5">{action.desc}</div>
            </GlassCard>
          </motion.button>
        );
      })}
    </div>
  );
}
