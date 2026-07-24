import { NextRequest, NextResponse } from "next/server";
import { payVendor, routeTreasury, chargeNanopayment } from "@/lib/circle";
import { invoices, policy } from "@/lib/mockData";

export async function GET() {
  return NextResponse.json({ invoices, policy });
}

export async function POST(req: NextRequest) {
  const { invoiceId, vendorAddress } = await req.json();
  const invoice = invoices.find((i) => i.id === invoiceId);
  if (!invoice) {
    return NextResponse.json({ error: "invoice not found" }, { status: 404 });
  }

  await routeTreasury({
    fromAccount: "operating",
    toAccount: "payouts",
    amountUsdc: invoice.amount,
  });

  let result;
  try {
    result = await payVendor({
      vendorAddress: vendorAddress ?? (invoice as any).vendorAddress ?? "",
      amountUsdc: invoice.amount,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "payment_failed", message: err.message ?? String(err) },
      { status: 502 }
    );
  }

  await chargeNanopayment({ meter: "ai_decision", amountUsdc: 0.001 });

  return NextResponse.json({ invoiceId, ...result });
}
