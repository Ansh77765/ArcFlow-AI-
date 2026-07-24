"use client";

import { useEffect, useState } from "react";
import { company } from "@/lib/mockData";

const TITLES: Record<string, { title: string; sub: string }> = {
  overview: { title: "Overview", sub: `Friday, July 24 · ${company.name}` },
  assistant: { title: "AI Assistant", sub: "Ask about cash flow, vendors, or upcoming payments" },
  payments: { title: "Payments", sub: "2 pending approval · 1 scheduled · 1 settled today" },
  analytics: { title: "Analytics", sub: "Spending trends and vendor breakdown, last 6 months" },
};

export default function TopBar({ view }: { view: string }) {
  const meta = TITLES[view] ?? TITLES.overview;
  const [balance, setBalance] = useState<number | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/balance")
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setBalance(data.balance);
        setLive(Boolean(data.live));
      })
      .catch(() => {
        if (cancelled) return;
        setBalance(company.balance);
        setLive(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex items-center justify-between px-7 py-4.5 border-b border-hairline">
      <div>
        <h1 className="font-display text-xl font-medium m-0">{meta.title}</h1>
        <div className="text-[11px] text-paper-dim mt-0.5">{meta.sub}</div>
      </div>
      <div className="flex items-center gap-2.5 bg-panel-raised border border-hairline px-3.5 py-2 rounded-lg">
        <div>
          <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wide text-paper-dim">
            Balance
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                live ? "bg-teal shadow-[0_0_5px_#4FB0A5]" : "bg-gray-600"
              }`}
              title={live ? "Live from Circle" : "Cached value"}
            />
          </div>
          {balance === null ? (
            <div className="h-[19px] w-24 mt-1 rounded bg-white/5 animate-pulse" />
          ) : (
            <div className="font-mono text-[15px] text-gold tabular">
              {balance.toLocaleString(undefined, { minimumFractionDigits: 2 })} USDC
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
