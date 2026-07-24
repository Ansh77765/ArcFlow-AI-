"use client";

import { useState } from "react";
import { invoices as initialInvoices, Invoice } from "@/lib/mockData";

export default function PaymentsPanel() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [busy, setBusy] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const pending = invoices.filter((i) => i.status === "pending");
  const scheduled = invoices.filter((i) => i.status === "scheduled");
  const settled = invoices.filter((i) => i.status === "settled");

  async function approve(id: string, vendorAddress?: string) {
    setBusy(id);
    setErrors((prev) => ({ ...prev, [id]: "" }));
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId: id, vendorAddress }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrors((prev) => ({ ...prev, [id]: data.message ?? "Payment failed" }));
        return;
      }

      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === id ? { ...inv, status: "settled", txHash: data.txHash } : inv
        )
      );
    } catch (err: any) {
      setErrors((prev) => ({ ...prev, [id]: err.message ?? "Network error" }));
    } finally {
      setBusy(null);
    }
  }

  function decline(id: string) {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  }

  return (
    <div>
      <Panel title="Pending approval" note="above $500 policy threshold">
        {pending.length === 0 ? (
          <div className="p-8 text-center text-[12.5px] text-paper-dim">
            Nothing waiting on you. ArcFlow will surface anything above policy here.
          </div>
        ) : (
          pending.map((inv) => (
            <div
              key={inv.id}
              className="flex flex-col gap-3 px-4.5 py-4 border-b border-hairline last:border-b-0"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-panel-raised border border-hairline flex items-center justify-center text-[11px] font-mono text-paper-dim shrink-0">
                    {inv.vendor.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-medium text-[13.5px]">{inv.vendor}</div>
                    <div className="text-[10.5px] text-paper-dim mt-0.5">
                      Due {inv.dueLabel.toLowerCase()}
                    </div>
                  </div>
                </div>

                <div className="text-right font-mono tabular shrink-0">
                  <div className="text-[15px] text-paper">
                    {inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </div>
                  <div className="text-[10px] text-paper-dim">USDC</div>
                </div>
              </div>

              {inv.reason && (
                <div className="bg-panel-raised border border-hairline border-l-2 border-l-gold rounded-md px-3.5 py-2.5 text-[12px] text-[#C8CDD6] leading-relaxed">
                  {inv.reason}
                </div>
              )}

              {errors[inv.id] && (
                <div className="flex items-start gap-2 bg-red/10 border border-red/30 border-l-2 border-l-red rounded-md px-3.5 py-2.5 text-[12px] text-red leading-relaxed">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="12" cy="16" r="1" fill="currentColor" />
                  </svg>
                  <span>{errors[inv.id]}</span>
                </div>
              )}

              <div className="flex gap-1.5 justify-end">
                <button
                  onClick={() => decline(inv.id)}
                  disabled={busy === inv.id}
                  className="text-[11.5px] px-3.5 py-1.5 rounded-md border border-hairline bg-panel-raised text-paper-dim hover:border-gold hover:text-gold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Decline
                </button>
                <button
                  onClick={() => approve(inv.id)}
                  disabled={busy === inv.id}
                  className="flex items-center gap-2 text-[11.5px] font-semibold px-3.5 py-1.5 rounded-md bg-gold text-ink hover:bg-[#E0B366] active:scale-[0.97] transition-all disabled:opacity-60 disabled:active:scale-100"
                >
                  {busy === inv.id && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="animate-spin"
                    >
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  )}
                  {busy === inv.id ? "Paying" : "Approve & pay"}
                </button>
              </div>
            </div>
          ))
        )}
      </Panel>

      <Panel title="Scheduled">
        {scheduled.map((inv, idx) => (
          <Row key={inv.id} n={idx + 4} vendor={inv.vendor} sub={`Auto-pay · due ${inv.dueLabel.toLowerCase()}`}>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-paper-dim border border-hairline">
              {inv.dueLabel}
            </span>
            <span className="font-mono tabular">{inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </Row>
        ))}
      </Panel>

      <Panel title="Settled">
        {settled.map((inv, idx) => (
          <Row key={inv.id} n={idx + 8} vendor={inv.vendor} sub="Auto-paid · Circle Wallet → USDC → Arc">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal/10 text-teal border border-teal/30">
              Confirmed
            </span>
            <span className="font-mono tabular">{inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <span className="font-mono text-[10.5px] text-paper-dim">{inv.txHash ?? "tx 0x8a1…f30"}</span>
          </Row>
        ))}
      </Panel>
    </div>
  );
}

function Panel({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="bg-panel border border-hairline rounded-xl overflow-hidden mb-5">
      <div className="px-4.5 py-3.5 border-b border-hairline flex justify-between items-center">
        <h3 className="font-display italic font-medium text-[15px] m-0">{title}</h3>
        {note && <span className="text-[11px] text-paper-dim">{note}</span>}
      </div>
      {children}
    </div>
  );
}

function Row({ n, vendor, sub, children }: { n: number; vendor: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[26px_1.6fr_1fr_0.9fr_1.3fr] items-center px-4.5 py-3 border-b border-hairline last:border-b-0 text-[13px] gap-1">
      <span className="font-mono text-[10px] text-gray-600">0{n}</span>
      <div>
        <div className="font-medium">{vendor}</div>
        <div className="text-[10.5px] text-paper-dim mt-0.5">{sub}</div>
      </div>
      {children}
    </div>
  );
}
