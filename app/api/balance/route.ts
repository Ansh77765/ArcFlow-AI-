import { NextResponse } from "next/server";
import { getWalletBalance } from "@/lib/circle";
import { company } from "@/lib/mockData";

export async function GET() {
  const walletId = process.env.CIRCLE_WALLET_ID;
  if (!walletId) {
    return NextResponse.json(
      { error: "config_missing", message: "Missing CIRCLE_WALLET_ID in .env.local", balance: company.balance, live: false },
      { status: 200 }
    );
  }

  try {
    const balance = await getWalletBalance(walletId);
    return NextResponse.json({ balance, live: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: "balance_failed", message: err.message ?? String(err), balance: company.balance, live: false },
      { status: 200 }
    );
  }
}
