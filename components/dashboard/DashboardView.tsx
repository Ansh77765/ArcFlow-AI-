"use client";

import {
  Wallet,
  Clock,
  Bot,
  TrendingUp,
} from "lucide-react";
import { invoices, monthlySpend } from "@/lib/mockData";
import { useBalance } from "@/hooks/useBalance";
import { HeroSection } from "./HeroSection";
import { QuickActions } from "./QuickActions";
import { PaymentTimeline } from "./PaymentTimeline";
import { ActivityFeed } from "./ActivityFeed";
import { KPICard, KPICardGrid, KPIItem } from "./KPICard";
import type { ViewKey } from "@/components/layout/Sidebar";

export function DashboardView({
  onNavigate,
}: {
  onNavigate: (view: ViewKey) => void;
}) {
  const { balance, loading } = useBalance();

  const pendingTotal = invoices
    .filter((i) => i.status === "pending")
    .reduce((sum, i) => sum + i.amount, 0);

  const automationRate = 78;
  const monthlySpendValue = monthlySpend[monthlySpend.length - 1]?.value ?? 0;

  return (
    <div className="space-y-6">
      <HeroSection />

      <KPICardGrid>
        <KPIItem>
          <KPICard
            label="Wallet Balance"
            value={balance}
            trend={4.2}
            trendLabel="Live from Circle Wallets"
            icon={Wallet}
            gradient="bg-gradient-to-br from-accent-cyan/10 to-transparent"
            loading={loading}
          />
        </KPIItem>
        <KPIItem>
          <KPICard
            label="Pending Payments"
            value={pendingTotal}
            trend={-12}
            trendLabel={`${invoices.filter((i) => i.status === "pending").length} awaiting approval`}
            icon={Clock}
            gradient="bg-gradient-to-br from-accent-warning/10 to-transparent"
            loading={false}
          />
        </KPIItem>
        <KPIItem>
          <KPICard
            label="AI Automation Rate"
            value={automationRate}
            prefix=""
            suffix="%"
            trend={8.5}
            trendLabel="Auto-approved under policy"
            icon={Bot}
            gradient="bg-gradient-to-br from-accent-purple/10 to-transparent"
            loading={false}
          />
        </KPIItem>
        <KPIItem>
          <KPICard
            label="Monthly Spend"
            value={monthlySpendValue}
            trend={6.3}
            trendLabel="vs last month"
            icon={TrendingUp}
            gradient="bg-gradient-to-br from-accent-green/10 to-transparent"
            loading={false}
          />
        </KPIItem>
      </KPICardGrid>

      <div>
        <h3 className="text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">
          Quick Actions
        </h3>
        <QuickActions onNavigate={onNavigate} />
      </div>

      <PaymentTimeline />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ActivityFeed />
        <div className="glass rounded-2xl p-5 sm:p-6">
          <h3 className="text-base font-semibold mb-4">Policy Snapshot</h3>
          <div className="space-y-3">
            {[
              { label: "Auto-approve under", value: "$500" },
              { label: "Require approval above", value: "$1,000" },
              { label: "Max daily spend", value: "$5,000" },
              { label: "Reserve floor", value: "$5,000" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <span className="text-sm text-white/50">{row.label}</span>
                <span className="text-sm font-semibold tabular">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
