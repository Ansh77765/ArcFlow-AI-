"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { invoices as initialInvoices, Invoice } from "@/lib/mockData";
import { InvoiceCard, InvoiceCardGrid } from "@/components/invoice/InvoiceCard";
import { PaymentModal } from "./PaymentModal";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { CreditCard } from "lucide-react";
import { toast } from "sonner";

export function PaymentsView() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [modalInvoice, setModalInvoice] = useState<Invoice | null>(null);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const pending = invoices.filter((i) => i.status === "pending");
  const scheduled = invoices.filter((i) => i.status === "scheduled");
  const settled = invoices.filter((i) => i.status === "settled");

  async function confirmPayment() {
    if (!modalInvoice) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId: modalInvoice.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message ?? "Payment failed");
        return;
      }
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === modalInvoice.id
            ? { ...inv, status: "settled", txHash: data.txHash }
            : inv
        )
      );
      setSuccess(true);
      toast.success(`Payment of $${modalInvoice.amount} sent to ${modalInvoice.vendor}`);
    } catch (err: any) {
      setError(err.message ?? "Network error");
    } finally {
      setBusy(false);
    }
  }

  function closeModal() {
    setModalInvoice(null);
    setSuccess(false);
    setError("");
  }

  function decline(id: string) {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    toast.info("Invoice declined");
  }

  return (
    <div className="space-y-8">
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold">Pending Approval</h3>
            <p className="text-xs text-white/40">Above $500 policy threshold</p>
          </div>
          <Badge variant="warning">{pending.length} pending</Badge>
        </div>

        {pending.length === 0 ? (
          <EmptyState
            icon={CreditCard}
            title="All caught up"
            description="Nothing waiting on you. ArcFlow will surface anything above policy here."
          />
        ) : (
          <InvoiceCardGrid>
            {pending.map((inv) => (
              <motion.div
                key={inv.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <InvoiceCard
                  invoice={inv}
                  onApprove={() => setModalInvoice(inv)}
                  onReject={() => decline(inv.id)}
                />
              </motion.div>
            ))}
          </InvoiceCardGrid>
        )}
      </section>

      <section>
        <h3 className="text-base font-semibold mb-4">Scheduled</h3>
        <div className="space-y-3">
          {scheduled.map((inv) => (
            <GlassCard key={inv.id} hover className="p-4 flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">{inv.vendor}</div>
                <div className="text-xs text-white/40">
                  Auto-pay · due {inv.dueLabel.toLowerCase()}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="info">{inv.dueLabel}</Badge>
                <span className="font-mono tabular text-sm">
                  ${inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-base font-semibold mb-4">Transaction History</h3>
        <GlassCard className="divide-y divide-white/5">
          {settled.map((inv) => (
            <div
              key={inv.id}
              className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <div className="font-medium text-sm">{inv.vendor}</div>
                <div className="text-xs text-white/40">
                  Auto-paid · Circle Wallet → USDC → Arc
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="success">Confirmed</Badge>
                <span className="font-mono tabular text-sm">
                  ${inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                <span className="font-mono text-[10px] text-white/30 hidden sm:block">
                  {inv.txHash ?? "0x8a1…f30"}
                </span>
              </div>
            </div>
          ))}
        </GlassCard>
      </section>

      <PaymentModal
        invoice={modalInvoice}
        open={!!modalInvoice}
        onClose={closeModal}
        onConfirm={confirmPayment}
        busy={busy}
        success={success}
        error={error}
      />
    </div>
  );
}
