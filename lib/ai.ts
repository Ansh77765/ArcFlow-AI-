import { Invoice, policy, company, invoices as allInvoices } from "./mockData";

export type PaymentPlanStep = {
  invoiceId: string;
  vendor: string;
  amount: number;
  when: string;
  reason: string;
};

export function planPayments(
  invoices: Invoice[],
  balance: number = company.balance
): PaymentPlanStep[] {
  const sorted = [...invoices].sort((a, b) => a.amount - b.amount);
  return sorted.map((inv) => ({
    invoiceId: inv.id,
    vendor: inv.vendor,
    amount: inv.amount,
    when: inv.dueLabel,
    reason:
      inv.amount > policy.requireApprovalAbove
        ? `Held for approval — above the $${policy.requireApprovalAbove} policy threshold.`
        : `Auto-approved — under the $${policy.autoApproveUnder} policy threshold, paid on schedule.`,
  }));
}

const SYSTEM_PROMPT = `You are ArcFlow, an AI assistant that manages accounts payable for ${company.name}.
You have tools to look up the company's live invoice list, cash balance, and spending policy. Always call a tool before answering questions about money, invoices, or vendors — never guess numbers.
Policy: auto-approve under $${policy.autoApproveUnder}, hold for human approval above $${policy.requireApprovalAbove}, never let the balance drop below the $${policy.reserveFloor} reserve floor, max daily spend $${policy.maxDailySpend}.
Keep answers short and concrete. You cannot execute a payment yourself — payments are approved by a human in the Payments panel.`;

const TOOLS = [
  {
    name: "get_invoices",
    description: "Get the current list of invoices, their status, amount, vendor, and due date.",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "get_balance",
    description: "Get the company's current USDC wallet balance.",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "get_policy",
    description: "Get the company's payment policy thresholds.",
    input_schema: { type: "object", properties: {} },
  },
];

function runTool(name: string): unknown {
  switch (name) {
    case "get_invoices":
      return allInvoices;
    case "get_balance":
      return { balance: company.balance, currency: "USDC" };
    case "get_policy":
      return policy;
    default:
      return { error: `unknown tool ${name}` };
  }
}

export type ChatMessage = { role: "user" | "assistant"; content: string };

export async function answerQuestion(history: ChatMessage[]): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("Missing ANTHROPIC_API_KEY in .env.local");
  }

  let messages: any[] = history.map((m) => ({ role: m.role, content: m.content }));

  for (let turn = 0; turn < 5; turn++) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 512,
        system: SYSTEM_PROMPT,
        tools: TOOLS,
        messages,
      }),
    });

    if (!res.ok) {
      throw new Error(`chat request failed: ${res.status} ${await res.text()}`);
    }

    const data = await res.json();
    const toolUses = data.content.filter((b: any) => b.type === "tool_use");

    if (toolUses.length === 0) {
      return data.content
        .filter((b: any) => b.type === "text")
        .map((b: any) => b.text)
        .join("\n");
    }

    messages.push({ role: "assistant", content: data.content });
    messages.push({
      role: "user",
      content: toolUses.map((t: any) => ({
        type: "tool_result",
        tool_use_id: t.id,
        content: JSON.stringify(runTool(t.name)),
      })),
    });
  }

  return "I wasn't able to finish that — try asking again.";
}
