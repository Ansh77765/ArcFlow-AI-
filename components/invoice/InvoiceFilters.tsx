"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Filters = {
  search: string;
  status: string;
  vendor: string;
  sort: string;
};

export function InvoiceFilters({
  filters,
  onChange,
  vendors,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  vendors: string[];
}) {
  return (
    <div className="glass rounded-2xl p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search invoices…"
            className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none focus:border-accent-purple/50 glow-input"
          />
        </div>

        <Select
          value={filters.status}
          onChange={(v) => onChange({ ...filters, status: v })}
          options={[
            { value: "all", label: "All statuses" },
            { value: "pending", label: "Pending" },
            { value: "scheduled", label: "Scheduled" },
            { value: "settled", label: "Settled" },
          ]}
        />

        <Select
          value={filters.vendor}
          onChange={(v) => onChange({ ...filters, vendor: v })}
          options={[
            { value: "all", label: "All vendors" },
            ...vendors.map((v) => ({ value: v, label: v })),
          ]}
        />

        <Select
          value={filters.sort}
          onChange={(v) => onChange({ ...filters, sort: v })}
          options={[
            { value: "due", label: "Sort by due date" },
            { value: "amount-desc", label: "Amount: high to low" },
            { value: "amount-asc", label: "Amount: low to high" },
            { value: "vendor", label: "Vendor name" },
          ]}
        />
      </div>
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative min-w-[160px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full appearance-none bg-white/[0.04] border border-white/10 rounded-xl px-4 py-2.5 pr-10 text-sm outline-none",
          "focus:border-accent-purple/50 cursor-pointer"
        )}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-base">
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
    </div>
  );
}

export type { Filters };
