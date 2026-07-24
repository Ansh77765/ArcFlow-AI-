"use client";

import dynamic from "next/dynamic";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { monthlySpend, vendorBreakdown } from "@/lib/mockData";
import { GlassCard } from "@/components/ui/GlassCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";

const SpendingChart = dynamic(
  () => import("./SpendingChart").then((m) => m.SpendingChart),
  { loading: () => <SkeletonCard />, ssr: false }
);

const VendorChart = dynamic(
  () => import("./VendorChart").then((m) => m.VendorChart),
  { loading: () => <SkeletonCard />, ssr: false }
);

const CashFlowChart = dynamic(
  () => import("./CashFlowChart").then((m) => m.CashFlowChart),
  { loading: () => <SkeletonCard />, ssr: false }
);

const ApprovalRateChart = dynamic(
  () => import("./ApprovalRateChart").then((m) => m.ApprovalRateChart),
  { loading: () => <SkeletonCard />, ssr: false }
);

const PAYMENT_HISTORY = [
  { vendor: "Supplier ABC", date: "Jul 21", amount: 6000 },
  { vendor: "Payroll — Freelancers", date: "Jul 18", amount: 2500 },
  { vendor: "AWS", date: "Jul 15", amount: 250 },
  { vendor: "City Power", date: "Jul 12", amount: 100 },
];

export function AnalyticsView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-5 sm:p-6">
          <h3 className="text-base font-semibold mb-4">Monthly Spending</h3>
          <SpendingChart data={monthlySpend} />
        </GlassCard>

        <GlassCard className="p-5 sm:p-6">
          <h3 className="text-base font-semibold mb-4">Vendor Distribution</h3>
          <VendorChart data={vendorBreakdown} />
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-5 sm:p-6">
          <h3 className="text-base font-semibold mb-4">Cash Flow</h3>
          <CashFlowChart />
        </GlassCard>

        <GlassCard className="p-5 sm:p-6">
          <h3 className="text-base font-semibold mb-4">Approval Rate</h3>
          <ApprovalRateChart />
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <GlassCard className="p-5 sm:p-6">
          <h3 className="text-base font-semibold mb-4">Payment History</h3>
          <div className="space-y-1">
            {PAYMENT_HISTORY.map((row, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-colors"
              >
                <div>
                  <div className="text-sm font-medium">{row.vendor}</div>
                  <div className="text-xs text-white/40">{row.date}</div>
                </div>
                <span className="font-mono tabular text-sm">
                  ${row.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <ActivityFeed />
      </div>
    </div>
  );
}
