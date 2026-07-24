"use client";

import { useEffect, useState } from "react";
import { invoices, company } from "@/lib/mockData";

const FLOW = [
  { label: "Electricity", sub: "$100 · today", lit: true },
  { label: "AWS", sub: "$250 · tomorrow", lit: true },
  { label: "Freelancers", sub: "$2,500 · Friday", lit: false },
  { label: "Supplier ABC", sub: "$6,000 · next week", lit: false },
];

export default function OverviewPanel() {
  const [fill, setFill] = useState(0);
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setFill(34), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/balance")
      .then((r) => r.json())
      .then((data) => !cancelled && setBalance(data.balance))
      .catch(() => !cancelled && setBalance(company.balance));
    return () => {
      cancelled = true;
    };
  }, []);

  const dueThisWeek = invoices
    .filter((i) => i.status !== "settled")
    .reduce((sum, i) => sum + i.amount, 0);

  const reserveAfterPayroll = balance !== null ? balance - 2500 - 1200 : null;

  return (
    <div>
      <div className="border border-hairline bg-gradient-to-b from-panel-raised to-panel rounded-xl px-7 py-6 mb-5">
        <div className="text-[10px] uppercase tracking-widest text-paper-dim mb-4.5">
          Payment plan · this week
        </div>
        <div className="relative h-16">
          <div className="absolute top-5 left-6 right-6 h-px bg-[repeating-linear-gradient(90deg,#2A3140_0px,#2A3140_6px,transparent_6px,transparent_11px)]" />
          <div
            className="absolute top-5 left-6 h-px bg-gold transition-all duration-[1400ms] ease-out"
            style={{ width: `${fill}%` }}
          />
          <div className="relative flex justify-between px-2">
            {FLOW.map((node) => (
              <div key={node.label} className="flex flex-col items-center w-[90px]">
                <div
                  className={`w-3 h-3 rounded-full border-[1.5px] mt-3.5 z-10 transition-all ${
                    node.lit ? "bg-gold border-gold shadow-[0_0_10px_rgba(212,162,76,0.6)]" : "bg-panel border-hairline"
                  }`}
                />
                <div className="text-[11.5px] mt-3 font-medium">{node.label}</div>
                <div className="text-[10px] mt-0.5 text-paper-dim font-mono">{node.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3.5 mb-5">
        <Card
          label="Cash balance"
          value={balance !== null ? `$${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : null}
          tone="gold"
          delta="live from Circle Wallets"
        />
        <Card
          label="Due this week"
          value={`$${dueThisWeek.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
          delta="4 invoices scheduled"
        />
        <Card
          label="Reserve after payroll"
          value={reserveAfterPayroll !== null ? `$${reserveAfterPayroll.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : null}
          tone={reserveAfterPayroll !== null && reserveAfterPayroll < 5000 ? undefined : "teal"}
          delta={
            reserveAfterPayroll !== null
              ? reserveAfterPayroll >= 5000
                ? "above your $5,000 floor"
                : "below your $5,000 floor — review spend"
              : "calculating…"
          }
        />
      </div>

      <div className="bg-panel border border-hairline rounded-xl overflow-hidden mb-5">
        <div className="px-4.5 py-3.5 border-b border-hairline">
          <h3 className="font-display italic font-medium text-[15px] m-0">Upload an invoice</h3>
        </div>
        <div className="p-4.5">
          <InvoiceUploader />
        </div>
      </div>

      <div className="bg-panel border border-hairline rounded-xl overflow-hidden">
        <div className="px-4.5 py-3.5 border-b border-hairline">
          <h3 className="font-display italic font-medium text-[15px] m-0">Why this order</h3>
        </div>
        <div className="p-4.5">
          <div className="bg-panel border border-hairline border-l-2 border-l-gold rounded-md px-3.5 py-3 text-[12.5px] text-[#C8CDD6] leading-relaxed">
            Paying Supplier ABC ($6,000) next week instead of today keeps working capital available
            for Friday&apos;s freelancer payroll. Electricity and AWS clear first since they&apos;re
            small and past their grace period — delaying either risks a late fee.
          </div>
        </div>
      </div>
    </div>
  );
}

function InvoiceUploader() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  async function handleFile(file: File) {
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/invoices", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message ?? "Extraction failed");
        return;
      }
      setResult(data);
    } catch (err: any) {
      setError(err.message ?? "Network error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-hairline rounded-lg py-7 cursor-pointer hover:border-gold transition-colors">
        <input
          type="file"
          accept="image/*,application/pdf"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        <span className="text-[12.5px] text-paper-dim">
          {busy ? "Reading invoice…" : "Drop an invoice image or PDF, or click to choose"}
        </span>
        <span className="text-[10px] text-gray-600">Extracted by Claude, metered per document via Nanopayments</span>
      </label>

      {error && (
        <div className="mt-3 bg-red/10 border border-red/30 border-l-2 border-l-red rounded-md px-3.5 py-2.5 text-[12px] text-red leading-relaxed">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-3 bg-panel-raised border border-hairline rounded-md px-3.5 py-3 text-[12.5px] leading-relaxed">
          <div className="flex justify-between">
            <span className="font-medium">{result.vendor}</span>
            <span className="font-mono text-gold">${result.amount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="text-[10.5px] text-paper-dim mt-1">
            Due {result.dueDate} · {result.priority} priority · {Math.round((result.confidence ?? 0) * 100)}% confidence
          </div>
        </div>
      )}
    </div>
  );
}

function Card({ label, value, delta, tone }: { label: string; value: string | null; delta: string; tone?: "gold" | "teal" }) {
  const color = tone === "gold" ? "text-gold" : tone === "teal" ? "text-teal" : "text-red";
  return (
    <div className="bg-panel border border-hairline rounded-lg px-4.5 py-4 transition-all hover:border-hairline hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(0,0,0,0.25)]">
      <div className="text-[10px] uppercase tracking-wide text-paper-dim mb-2">{label}</div>
      {value === null ? (
        <div className="h-8 w-28 rounded bg-white/5 animate-pulse" />
      ) : (
        <div className={`font-mono text-2xl tabular ${color}`}>{value}</div>
      )}
      <div className="text-[11px] mt-1.5 text-paper-dim">{delta}</div>
    </div>
  );
}
