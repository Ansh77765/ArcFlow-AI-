"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { Invoice } from "@/lib/mockData";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";

type PaymentModalProps = {
  invoice: Invoice | null;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  busy: boolean;
  success: boolean;
  error?: string;
};

export function PaymentModal({
  invoice,
  open,
  onClose,
  onConfirm,
  busy,
  success,
  error,
}: PaymentModalProps) {
  if (!open || !invoice) return null;

  const steps = [
    { label: "Policy check", done: true },
    { label: "Reserve validation", done: !busy || success },
    { label: "Circle transfer", done: success },
    { label: "Arc settlement", done: success },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={!busy ? onClose : undefined}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md glass rounded-3xl p-6 shadow-glow"
        >
          {!busy && !success && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-xl hover:bg-white/5 text-white/40"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {success ? (
            <div className="text-center py-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-green/20 flex items-center justify-center"
              >
                <CheckCircle2 className="w-8 h-8 text-accent-green" />
              </motion.div>
              <h3 className="text-xl font-bold mb-2">Payment Sent</h3>
              <p className="text-sm text-white/50 mb-6">
                ${invoice.amount.toLocaleString()} USDC to {invoice.vendor}
              </p>
              <Button onClick={onClose} className="w-full">
                Done
              </Button>
            </div>
          ) : (
            <>
              <h3 className="text-lg font-bold mb-1">Approve Payment</h3>
              <p className="text-sm text-white/40 mb-6">
                Review and confirm this transaction
              </p>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-6">
                <Avatar name={invoice.vendor} />
                <div className="flex-1">
                  <div className="font-semibold">{invoice.vendor}</div>
                  <div className="text-xs text-white/40">
                    Due {invoice.dueLabel.toLowerCase()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold tabular">
                    ${invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </div>
                  <div className="text-[10px] text-white/40">USDC</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {steps.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        step.done
                          ? "bg-accent-green/20 text-accent-green"
                          : busy && i === steps.findIndex((s) => !s.done)
                            ? "bg-accent-purple/20"
                            : "bg-white/5 text-white/30"
                      }`}
                    >
                      {busy && i === steps.findIndex((s) => !s.done) ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : step.done ? (
                        "✓"
                      ) : (
                        i + 1
                      )}
                    </div>
                    <span
                      className={`text-sm ${
                        step.done ? "text-white/80" : "text-white/40"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>

              {error && (
                <div className="mb-4 text-xs text-accent-red bg-accent-red/10 rounded-xl px-3 py-2">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={onClose}
                  disabled={busy}
                >
                  Cancel
                </Button>
                <Button className="flex-1" onClick={onConfirm} loading={busy} glow>
                  Confirm & Pay
                </Button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
