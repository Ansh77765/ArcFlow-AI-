"use client";

import { motion } from "framer-motion";
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

type KPICardProps = {
  label: string;
  value: number | null;
  prefix?: string;
  suffix?: string;
  trend?: number;
  trendLabel?: string;
  icon: LucideIcon;
  gradient: string;
  loading?: boolean;
};

export function KPICard({
  label,
  value,
  prefix = "$",
  suffix = "",
  trend,
  trendLabel,
  icon: Icon,
  gradient,
  loading,
}: KPICardProps) {
  const trendUp = trend !== undefined && trend >= 0;

  return (
    <GlassCard className="p-5 sm:p-6 relative overflow-hidden group">
      <div
        className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          gradient
        )}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-white/70" />
          </div>
          {trend !== undefined && (
            <div
              className={cn(
                "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg",
                trendUp
                  ? "text-accent-green bg-accent-green/10"
                  : "text-accent-red bg-accent-red/10"
              )}
            >
              {trendUp ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {Math.abs(trend)}%
            </div>
          )}
        </div>

        <p className="text-xs uppercase tracking-wider text-white/40 mb-2">
          {label}
        </p>

        {loading || value === null ? (
          <Skeleton className="h-9 w-32 mb-2" />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl sm:text-3xl font-bold tracking-tight"
          >
            <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
          </motion.div>
        )}

        {trendLabel && (
          <p className="text-xs text-white/40 mt-2">{trendLabel}</p>
        )}
      </div>
    </GlassCard>
  );
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function KPICardGrid({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {children}
    </motion.div>
  );
}

export function KPIItem({ children }: { children: React.ReactNode }) {
  return <motion.div variants={item}>{children}</motion.div>;
}
