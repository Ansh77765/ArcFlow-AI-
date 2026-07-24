"use client";

import { Bell, Menu, Search, Wallet } from "lucide-react";
import { useBalance } from "@/hooks/useBalance";
import { Avatar } from "@/components/ui/Avatar";
import { company } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import type { ViewKey } from "./Sidebar";

const TITLES: Record<ViewKey, { title: string; sub: string }> = {
  dashboard: { title: "Dashboard", sub: `Welcome back · ${company.name}` },
  invoices: { title: "Invoices", sub: "Manage and upload vendor invoices" },
  assistant: { title: "AI Assistant", sub: "Ask about cash flow, vendors, or payments" },
  payments: { title: "Payments", sub: "Approve, schedule, and track transactions" },
  analytics: { title: "Analytics", sub: "Spending trends and vendor breakdown" },
  settings: { title: "Settings", sub: "Policy rules and wallet configuration" },
};

export function TopNav({
  view,
  onMenuClick,
}: {
  view: ViewKey;
  onMenuClick: () => void;
}) {
  const meta = TITLES[view];
  const { balance, live, loading } = useBalance();

  return (
    <header className="sticky top-0 z-40 mx-4 mt-4 mb-2">
      <div className="glass rounded-2xl px-4 sm:px-6 py-3 flex items-center gap-4 shadow-float">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-white/5 text-white/60"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex-1 min-w-0">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight truncate">
            {meta.title}
          </h1>
          <p className="text-xs text-white/40 truncate hidden sm:block">
            {meta.sub}
          </p>
        </div>

        <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              placeholder="Search invoices, vendors…"
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white/80 placeholder:text-white/30 outline-none focus:border-accent-purple/50 glow-input transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-2 glass rounded-xl px-3 py-2">
            <Wallet className="w-4 h-4 text-accent-cyan" />
            <div>
              <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider text-white/40">
                Balance
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    live
                      ? "bg-accent-green shadow-[0_0_6px_#10B981]"
                      : "bg-white/30"
                  )}
                />
              </div>
              {loading ? (
                <div className="h-4 w-20 shimmer rounded mt-0.5" />
              ) : (
                <div className="text-sm font-semibold tabular text-accent-cyan">
                  {balance?.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}{" "}
                  <span className="text-white/40 text-xs">USDC</span>
                </div>
              )}
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full bg-accent-purple/10 text-accent-purple border border-accent-purple/30">
            Arc
          </span>

          <button
            className="relative p-2.5 rounded-xl hover:bg-white/5 text-white/50 hover:text-white transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent-red rounded-full" />
          </button>

          <Avatar name="Acme Studio" size="sm" />
        </div>
      </div>
    </header>
  );
}
