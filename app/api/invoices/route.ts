import { NextRequest, NextResponse } from "next/server";
import { chargeNanopayment } from "@/lib/circle";

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "config_missing", message: "Missing ANTHROPIC_API_KEY in .env.local" },
      { status: 502 }
    );
  }

  const form = await req.formData();
  const file = form.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "file is required" }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const base64 = bytes.toString("base64");
  const mediaType = file.type || "image/png";

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 400,
      messages: [
        {
          role: "user",
          content: [
            mediaType === "application/pdf"
              ? { type: "document", source: { type: "base64", media_type: mediaType, data: base64 } }
              : { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
            {
              type: "text",
              text: "Extract vendor name, total amount due, due date (YYYY-MM-DD), and currency from this invoice. Respond with ONLY a JSON object: {\"vendor\": string, \"amount\": number, \"currency\": string, \"dueDate\": string, \"priority\": \"normal\"|\"urgent\", \"confidence\": number between 0 and 1}. No other text.",
            },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "extraction_failed", message: `${res.status} ${await res.text()}` },
      { status: 502 }
    );
  }

  const data = await res.json();
  const raw = data.content.find((b: any) => b.type === "text")?.text ?? "{}";

  let parsed;
  try {
    parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
  } catch {
    return NextResponse.json(
      { error: "parse_failed", message: "Model did not return valid JSON" },
      { status: 502 }
    );
  }

  await chargeNanopayment({ meter: "invoice_parsed", amountUsdc: 0.001 });

  return NextResponse.json(parsed);
}
