import crypto from "crypto";

export type PaymentResult = {
  txHash: string;
  status: "confirmed" | "pending" | "failed";
  network: "arc-testnet";
  product: "circle-wallets" | "circle-gateway";
};

const CIRCLE_BASE_URL = "https://api.circle.com/v1/w3s";

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Missing ${name} in .env.local`);
  }
  return v;
}

async function getEntitySecretCiphertext(apiKey: string): Promise<string> {
  const entitySecret = requireEnv("CIRCLE_ENTITY_SECRET");

  const res = await fetch(`${CIRCLE_BASE_URL}/config/entity/publicKey`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) {
    throw new Error(`publicKey fetch failed: ${res.status} ${await res.text()}`);
  }
  const { data } = await res.json();
  const publicKey = data.publicKey as string;

  const entitySecretBuffer = Buffer.from(entitySecret, "hex");
  const encrypted = crypto.publicEncrypt(
    {
      key: publicKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    entitySecretBuffer
  );
  return encrypted.toString("base64");
}

export async function payVendor(params: {
  vendorAddress: string;
  amountUsdc: number;
}): Promise<PaymentResult> {
  const apiKey = requireEnv("CIRCLE_API_KEY");
  const walletId = requireEnv("CIRCLE_WALLET_ID");
  const tokenId = requireEnv("USDC_TOKEN_ID_ARC");

  const entitySecretCiphertext = await getEntitySecretCiphertext(apiKey);

  const res = await fetch(`${CIRCLE_BASE_URL}/developer/transactions/transfer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      idempotencyKey: crypto.randomUUID(),
      entitySecretCiphertext,
      walletId,
      tokenId,
      destinationAddress: params.vendorAddress,
      amount: [params.amountUsdc.toString()],
      feeLevel: "MEDIUM",
    }),
  });

  const body = await res.json();
  if (!res.ok) {
    throw new Error(`transfer failed: ${res.status} ${JSON.stringify(body)}`);
  }

  const tx = body.data;
  return {
    txHash: tx.txHash ?? tx.id,
    status: tx.state === "COMPLETE" ? "confirmed" : tx.state === "FAILED" ? "failed" : "pending",
    network: "arc-testnet",
    product: "circle-wallets",
  };
}

export async function getWalletBalance(walletId: string): Promise<number> {
  const apiKey = requireEnv("CIRCLE_API_KEY");

  const res = await fetch(`${CIRCLE_BASE_URL}/wallets/${walletId}/balances`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) {
    throw new Error(`balance fetch failed: ${res.status} ${await res.text()}`);
  }
  const { data } = await res.json();
  const usdc = data.tokenBalances?.find((b: any) => b.token?.symbol === "USDC");
  return usdc ? parseFloat(usdc.amount) : 0;
}

export async function routeTreasury(params: {
  fromAccount: string;
  toAccount: string;
  amountUsdc: number;
}): Promise<{ routed: boolean; reference: string }> {
  await new Promise((r) => setTimeout(r, 300));
  return { routed: true, reference: "gw_" + Math.random().toString(16).slice(2, 8) };
}

export async function bridgeUSDC(params: {
  fromChain: "ethereum" | "base" | "avalanche" | "arc";
  amountUsdc: number;
}): Promise<{ bridged: boolean; attestationId?: string }> {
  await new Promise((r) => setTimeout(r, 400));
  if (params.fromChain === "arc") return { bridged: false };
  return { bridged: true, attestationId: "att_" + Math.random().toString(16).slice(2, 10) };
}

export async function chargeNanopayment(params: {
  meter: "invoice_parsed" | "ai_decision" | "api_call";
  amountUsdc: number;
}): Promise<{ charged: boolean; runningTotal: number }> {
  await new Promise((r) => setTimeout(r, 50));
  return { charged: true, runningTotal: params.amountUsdc };
}
