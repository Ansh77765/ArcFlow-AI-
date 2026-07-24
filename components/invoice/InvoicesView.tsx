"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { invoices as initialInvoices, Invoice } from "@/lib/mockData";
import { InvoiceUploader } from "./InvoiceUploader";
import { InvoiceCard, InvoiceCardGrid } from "./InvoiceCard";
import { InvoiceFilters, type Filters } from "./InvoiceFilters";
import { EmptyState } from "@/components/ui/EmptyState";
import { FileText } from "lucide-react";

export function InvoicesView() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [busy, setBusy] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [filters, setFilters] = useState<Filters>({
    search: "",
    status: "all",
    vendor: "all",
    sort: "due",
  });

  const vendors = useMemo(
    () => [...new Set(invoices.map((i) => i.vendor))],
    [invoices]
  );

  const filtered = useMemo(() => {
    let list = [...invoices];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter((i) => i.vendor.toLowerCase().includes(q));
    }
    if (filters.status !== "all") {
      list = list.filter((i) => i.status === filters.status);
    }
    if (filters.vendor !== "all") {
      list = list.filter((i) => i.vendor === filters.vendor);
    }

    switch (filters.sort) {
      case "amount-desc":
        list.sort((a, b) => b.amount - a.amount);
        break;
      case "amount-asc":
        list.sort((a, b) => a.amount - b.amount);
        break;
      case "vendor":
        list.sort((a, b) => a.vendor.localeCompare(b.vendor));
        break;
    }

    return list;
  }, [invoices, filters]);

  async function approve(id: string) {
    setBusy(id);
    setErrors((prev) => ({ ...prev, [id]: "" }));
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId: id }),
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

  function reject(id: string) {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  }

  return (
    <div>
      <InvoiceUploader />
      <InvoiceFilters filters={filters} onChange={setFilters} vendors={vendors} />

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No invoices found"
          description="Try adjusting your filters or upload a new invoice to get started."
        />
      ) : (
        <InvoiceCardGrid>
          {filtered.map((inv) => (
            <motion.div
              key={inv.id}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <InvoiceCard
                invoice={inv}
                onApprove={() => approve(inv.id)}
                onReject={() => reject(inv.id)}
                busy={busy === inv.id}
                error={errors[inv.id]}
              />
            </motion.div>
          ))}
        </InvoiceCardGrid>
      )}
    </div>
  );
}
