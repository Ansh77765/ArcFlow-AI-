"use client";

import { Shield, Wallet, Bell, Sliders } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { company, policy } from "@/lib/mockData";

export function SettingsView() {
  return (
    <div className="space-y-6 max-w-3xl">
      <GlassCard className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-accent-purple" />
          </div>
          <div>
            <h3 className="font-semibold">Wallet Configuration</h3>
            <p className="text-xs text-white/40">Circle Wallet on Arc testnet</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-white/5">
            <span className="text-sm text-white/50">Company</span>
            <span className="text-sm font-medium">{company.name}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-white/5">
            <span className="text-sm text-white/50">Wallet address</span>
            <span className="text-sm font-mono text-accent-cyan">{company.wallet}</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-sm text-white/50">Network</span>
            <Badge variant="success">Arc Testnet</Badge>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-accent-blue" />
          </div>
          <div>
            <h3 className="font-semibold">Payment Policy</h3>
            <p className="text-xs text-white/40">Automated approval rules</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Auto-approve under", value: `$${policy.autoApproveUnder}` },
            { label: "Require approval above", value: `$${policy.requireApprovalAbove}` },
            { label: "Max daily spend", value: `$${policy.maxDailySpend.toLocaleString()}` },
            { label: "Reserve floor", value: `$${policy.reserveFloor.toLocaleString()}` },
          ].map((item) => (
            <div key={item.label} className="glass rounded-xl p-4">
              <div className="text-xs text-white/40 mb-1">{item.label}</div>
              <div className="text-lg font-bold tabular">{item.value}</div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sliders className="w-5 h-5 text-white/50" />
          <h3 className="font-semibold">Notifications</h3>
        </div>
        <div className="space-y-3">
          {[
            "Payment approvals required",
            "Low reserve warnings",
            "Invoice extraction complete",
            "Weekly cash flow summary",
          ].map((n) => (
            <label
              key={n}
              className="flex items-center justify-between py-2 cursor-pointer"
            >
              <span className="text-sm text-white/60">{n}</span>
              <div className="w-10 h-6 rounded-full bg-accent-purple/30 relative">
                <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-accent-purple shadow-glow" />
              </div>
            </label>
          ))}
        </div>
      </GlassCard>

      <div className="flex items-center gap-2 text-xs text-white/30">
        <Bell className="w-3 h-3" />
        Settings are read-only in demo mode
      </div>
    </div>
  );
}
