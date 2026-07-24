"use client";

import { motion } from "framer-motion";
import { Eye, Check, X } from "lucide-react";
import { Invoice } from "@/lib/mockData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const statusVariant: Record<
  Invoice["status"],
  "warning" | "info" | "success"
> = {
  pending: "warning",
  scheduled: "info",
  settled: "success",
};

export function InvoiceCard({
  invoice,
  onApprove,
  onReject,
  onView,
  busy,
  error,
}: {
  invoice: Invoice;
  onApprove?: () => void;
  onReject?: () => void;
  onView?: () => void;
  busy?: boolean;
  error?: string;
}) {
  const priority = invoice.amount >= 2000 ? "high" : invoice.amount >= 1000 ? "medium" : "low";
  const priorityVariant =
    priority === "high" ? "danger" : priority === "medium" ? "warning" : "default";

  return (
    <GlassCard className="p-5 group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <Avatar name={invoice.vendor} />
            <div>
              <h4 className="font-semibold text-sm sm:text-base">{invoice.vendor}</h4>
              <p className="text-xs text-white/40 mt-0.5">
                Due {invoice.dueLabel.toLowerCase()}
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-lg sm:text-xl font-bold tabular">
              ${invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider">
              USDC
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant={statusVariant[invoice.status]}>{invoice.status}</Badge>
          <Badge variant={priorityVariant as "default"}>{priority} priority</Badge>
          {invoice.txHash && (
            <Badge variant="info">{invoice.txHash.slice(0, 10)}…</Badge>
          )}
        </div>

        {invoice.reason && (
          <p className="text-xs text-white/50 leading-relaxed mb-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            {invoice.reason}
          </p>
        )}

        {error && (
          <div className="mb-4 text-xs text-accent-red bg-accent-red/10 border border-accent-red/20 rounded-xl px-3 py-2">
            {error}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {onView && (
            <Button variant="secondary" size="sm" onClick={onView}>
              <Eye className="w-3.5 h-3.5" />
              View
            </Button>
          )}
          {invoice.status === "pending" && onReject && (
            <Button variant="danger" size="sm" onClick={onReject} disabled={busy}>
              <X className="w-3.5 h-3.5" />
              Reject
            </Button>
          )}
          {invoice.status === "pending" && onApprove && (
            <Button size="sm" onClick={onApprove} loading={busy} glow>
              <Check className="w-3.5 h-3.5" />
              Approve
            </Button>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

export function InvoiceCardGrid({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.06 } },
      }}
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
    >
      {children}
    </motion.div>
  );
}
