"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  Bot,
  CreditCard,
  BarChart3,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewKey =
  | "dashboard"
  | "invoices"
  | "assistant"
  | "payments"
  | "analytics"
  | "settings";

const NAV: { key: ViewKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "invoices", label: "Invoices", icon: FileText },
  { key: "assistant", label: "AI Assistant", icon: Bot },
  { key: "payments", label: "Payments", icon: CreditCard },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "settings", label: "Settings", icon: Settings },
];

type SidebarProps = {
  active: ViewKey;
  onChange: (view: ViewKey) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
};

export function Sidebar({ active, onChange, mobileOpen, onMobileClose }: SidebarProps) {
  const content = (
    <>
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="relative">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center shadow-glow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-accent-green rounded-full border-2 border-base" />
        </div>
        <div>
          <div className="text-base font-bold tracking-tight">ArcFlow</div>
          <div className="text-[10px] uppercase tracking-widest text-white/40">
            AI Finance
          </div>
        </div>
        {onMobileClose && (
          <button
            onClick={onMobileClose}
            className="ml-auto lg:hidden p-2 rounded-xl hover:bg-white/5 text-white/50"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => {
                onChange(item.key);
                onMobileClose?.();
              }}
              className={cn(
                "relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left",
                isActive
                  ? "text-white bg-white/[0.08]"
                  : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-glow"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-purple/20 to-accent-blue/10 border border-accent-purple/30 shadow-[0_0_20px_rgba(124,58,237,0.15)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  "relative w-4 h-4 shrink-0",
                  isActive ? "text-accent-purple" : ""
                )}
              />
              <span className="relative">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-white/10">
        <div className="glass rounded-xl p-3">
          <div className="flex items-center gap-2 text-xs text-white/60">
            <span className="w-2 h-2 rounded-full bg-accent-green shadow-[0_0_8px_#10B981]" />
            Arc testnet · connected
          </div>
          <div className="text-[11px] text-white/40 mt-1 font-mono">
            0x4F2a…9cB1
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-[260px] shrink-0 flex-col p-5 m-4 mr-0 glass rounded-3xl shadow-float">
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute left-0 top-0 bottom-0 w-[280px] flex flex-col p-5 glass border-r border-white/10"
          >
            {content}
          </motion.aside>
        </div>
      )}
    </>
  );
}
