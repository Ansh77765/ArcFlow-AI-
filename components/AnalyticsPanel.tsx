"use client";

import { useEffect, useState } from "react";
import { monthlySpend, vendorBreakdown } from "@/lib/mockData";

export default function AnalyticsPanel() {
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGrown(true), 100);
    return () => clearTimeout(t);
  }, []);

  const maxSpend = Math.max(...monthlySpend.map((m) => m.value));
  const maxVendor = Math.max(...vendorBreakdown.map((v) => v.amount));

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-panel border border-hairline rounded-xl overflow-hidden">
          <div className="px-4.5 py-3.5 border-b border-hairline">
            <h3 className="font-display italic font-medium text-[15px] m-0">Monthly spend</h3>
          </div>
          <div className="p-4.5">
            <div className="flex items-end gap-2.5 h-40 pt-2.5">
              {monthlySpend.map((m) => (
                <div key={m.month} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full rounded-t-[3px] bg-gradient-to-b from-gold to-gold-dim transition-all duration-1000 ease-out"
                    style={{ height: grown ? `${(m.value / maxSpend) * 100}%` : "0%" }}
                  />
                  <div className="text-[10px] text-paper-dim mt-2 font-mono">{m.month}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-panel border border-hairline rounded-xl overflow-hidden">
          <div className="px-4.5 py-3.5 border-b border-hairline">
            <h3 className="font-display italic font-medium text-[15px] m-0">Vendor breakdown</h3>
          </div>
          <div className="px-4.5 py-4">
            {vendorBreakdown.map((v) => (
              <div key={v.name} className="flex items-center gap-3 py-2.5 text-[12.5px]">
                <div className="w-[120px] shrink-0">{v.name}</div>
                <div className="flex-1 h-[5px] bg-panel-raised rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal rounded-full transition-all duration-1000 ease-out"
                    style={{ width: grown ? `${(v.amount / maxVendor) * 100}%` : "0%" }}
                  />
                </div>
                <div className="w-[70px] text-right font-mono text-paper-dim tabular shrink-0">
                  ${v.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-panel border border-hairline rounded-xl overflow-hidden mt-5">
        <div className="px-4.5 py-3.5 border-b border-hairline">
          <h3 className="font-display italic font-medium text-[15px] m-0">Payment history</h3>
        </div>
        {[
          { n: "01", vendor: "Supplier ABC", date: "Jul 21", amount: "6,000.00" },
          { n: "02", vendor: "Payroll — Freelancers", date: "Jul 18", amount: "2,500.00" },
          { n: "03", vendor: "AWS", date: "Jul 15", amount: "250.00" },
        ].map((r) => (
          <div key={r.n} className="grid grid-cols-[26px_1.6fr_1fr_1.3fr] items-center px-4.5 py-3 border-b border-hairline last:border-b-0 text-[13px]">
            <span className="font-mono text-[10px] text-gray-600">{r.n}</span>
            <div className="font-medium">{r.vendor}</div>
            <div className="text-[10.5px] text-paper-dim">{r.date}</div>
            <div className="text-right pr-2.5 font-mono tabular">{r.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
