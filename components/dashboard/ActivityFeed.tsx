"use client";

import { motion } from "framer-motion";
import {
  Upload,
  CreditCard,
  Bot,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const ACTIVITIES = [
  {
    icon: Upload,
    title: "Invoice uploaded",
    desc: "DesignWorks Studio · $1,150",
    time: "2m ago",
    color: "text-accent-purple",
  },
  {
    icon: CheckCircle2,
    title: "Payment approved",
    desc: "City Power & Electric · $100",
    time: "15m ago",
    color: "text-accent-green",
  },
  {
    icon: Bot,
    title: "AI suggestion",
    desc: "Delay Supplier ABC to preserve payroll reserve",
    time: "1h ago",
    color: "text-accent-cyan",
  },
  {
    icon: Clock,
    title: "Payment scheduled",
    desc: "AWS · $250 · tomorrow",
    time: "2h ago",
    color: "text-accent-blue",
  },
  {
    icon: XCircle,
    title: "Invoice declined",
    desc: "Duplicate submission removed",
    time: "3h ago",
    color: "text-accent-red",
  },
  {
    icon: CreditCard,
    title: "Pending approval",
    desc: "Supplier ABC · $2,000 awaiting review",
    time: "4h ago",
    color: "text-accent-warning",
  },
];

export function ActivityFeed() {
  return (
    <GlassCard className="p-5 sm:p-6">
      <h3 className="text-base font-semibold mb-4">Recent Activity</h3>
      <div className="space-y-1">
        {ACTIVITIES.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors"
            >
              <div
                className={`w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0 ${item.color}`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{item.title}</div>
                <div className="text-xs text-white/40 truncate">{item.desc}</div>
              </div>
              <span className="text-[10px] text-white/30 shrink-0">
                {item.time}
              </span>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
