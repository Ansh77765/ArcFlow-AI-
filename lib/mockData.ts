// lib/mockData.ts
// In a real deployment, invoices come from OCR/parsing (see app/api/invoices)
// and balances come from a Circle Wallet balance query.

export type Invoice = {
  id: string;
  vendor: string;
  amount: number;
  dueLabel: string;
  status: "pending" | "scheduled" | "settled";
  urgent?: boolean;
  reason?: string;
  txHash?: string;
};

export const company = {
  name: "Acme Studio LLC",
  wallet: "0x4F2a...9cB1",
  balance: 12000.0,
};

export const policy = {
  autoApproveUnder: 500,
  requireApprovalAbove: 1000,
  maxDailySpend: 5000,
  reserveFloor: 5000,
};

export const invoices: Invoice[] = [
  {
    id: "inv_001",
    vendor: "City Power & Electric",
    amount: 100,
    dueLabel: "Today",
    status: "settled",
    txHash: "0x8a1f4c...f30e",
  },
  {
    id: "inv_002",
    vendor: "AWS",
    amount: 250,
    dueLabel: "Tomorrow",
    status: "scheduled",
  },
  {
    id: "inv_003",
    vendor: "Freelancers (3)",
    amount: 2500,
    dueLabel: "Friday",
    status: "scheduled",
  },
  {
    id: "inv_004",
    vendor: "Supplier ABC",
    amount: 2000,
    dueLabel: "Tomorrow",
    status: "pending",
    reason:
      "Keeps payment on time and avoids a late fee while preserving payroll reserve.",
  },
  {
    id: "inv_005",
    vendor: "DesignWorks Studio",
    amount: 1150,
    dueLabel: "In 3 days",
    status: "pending",
    reason:
      "No urgency flag on this invoice — safe to hold for approval without risking a penalty.",
  },
];

export const monthlySpend = [
  { month: "Feb", value: 6200 },
  { month: "Mar", value: 7400 },
  { month: "Apr", value: 5800 },
  { month: "May", value: 9000 },
  { month: "Jun", value: 7000 },
  { month: "Jul", value: 9450 },
];

export const vendorBreakdown = [
  { name: "Supplier ABC", amount: 6000 },
  { name: "Payroll", amount: 2500 },
  { name: "DesignWorks", amount: 1150 },
  { name: "AWS", amount: 250 },
  { name: "City Power", amount: 100 },
];
