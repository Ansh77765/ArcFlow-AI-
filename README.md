# ArcFlow AI — The AI Finance Employee

Built for the **Stablecoin Commerce Stack Challenge** (Ignyte × Circle × Arc)
— **Best Agentic Economy Experience on Arc** track.

> For educational and testnet demo purposes only.

An AI agent that manages a company's finances autonomously: reading invoices,
deciding when to pay, optimizing cash flow, and executing USDC payments on
Arc through Circle's wallet infrastructure.

This repo is a runnable hackathon scaffold. The UI, mock data, and API
routes work out of the box with `npm install && npm run dev` — no API
keys required. Every place that needs a real integration (LLM, Circle,
smart contract) is clearly marked with a comment showing exactly what to
swap in. See `ARCHITECTURE.md` for the system diagram and `SUBMISSION.md`
for the filled-in submission checklist, including required Circle Product
Feedback.

## Circle products used on Arc

| Product | Where it's used |
|---|---|
| **USDC** | Settlement asset for every vendor payment |
| **Circle Wallets** | Key management + transfer execution — `lib/circle.ts` (`payVendor`, `getWalletBalance`) |
| **Circle Gateway** | Treasury routing between operating/payout accounts — `lib/circle.ts` (`routeTreasury`), called from `app/api/payments` |
| **CCTP / Bridge Kit** | Cross-chain USDC intake when a vendor's wallet is on another chain — `lib/circle.ts` (`bridgeUSDC`) |
| **Nanopayments** | Meters each autonomous AI decision (invoice parsed, payment executed) as a sub-cent fee — `lib/circle.ts` (`chargeNanopayment`), called from `app/api/invoices` and `app/api/payments` |

USYC and StableFX (gated/enterprise) are noted as a conceptual extension
in `SUBMISSION.md` rather than implemented, per the rules allowing
architecture-level mention without penalty if access isn't granted.

## Stack

- **Frontend:** Next.js 14 (App Router) + React + Tailwind CSS
- **Backend:** Next.js API routes (`app/api/*`) — mockable, swappable for Node/Express
- **AI:** `lib/ai.ts` — mocked reasoning, structured for an LLM with tool-calling
- **Payments:** `lib/circle.ts` — mocked Circle Wallets / Gateway / CCTP calls
- **Smart contract:** `contracts/ArcFlowPolicy.sol` — on-chain spending guardrails
- **Data:** `lib/mockData.ts` — swap for PostgreSQL/Supabase in production

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in Circle credentials to go live (optional for demo)
npm run dev
```

The app runs fully mocked with no `.env.local` needed. To integrate real
Circle credentials: create a Developer Account at
https://console.circle.com/signup, generate a sandbox API key and wallet
set, fill in `.env.local`, then replace the function bodies in
`lib/circle.ts` with real `fetch()` calls (each one documents the exact
endpoint to call).

Open http://localhost:3000. The dashboard has four panels:

- **Overview** — cash position and the AI's payment plan for the week, with its reasoning
- **AI Assistant** — chat with ArcFlow about cash flow, vendors, and spending rules
- **Payments** — approve or decline anything above your policy threshold; auto-approved items settle on their own
- **Analytics** — monthly spend trend and vendor breakdown

## Wiring up the real integrations

| File | What it does now | What to change |
|---|---|---|
| `lib/ai.ts` | Canned responses + rule-based payment ordering | Call an LLM (OpenAI/Anthropic) with tool access to `lib/circle.ts` and your invoice store |
| `lib/circle.ts` | Returns fake tx hashes after a delay | Call Circle's `/v1/w3s/developer/transactions/transfer` with a real API key and wallet ID |
| `app/api/invoices/route.ts` | Returns one fake extracted invoice | Send the uploaded PDF to an OCR/vision model and parse vendor/amount/due date |
| `contracts/ArcFlowPolicy.sol` | Unaudited scaffold for on-chain guardrails | Add access control hardening, deploy to Arc testnet, wire `recordPayment` into the payment flow |
| `lib/mockData.ts` | In-memory invoice list | Replace with PostgreSQL/Supabase queries |

## Guardrails (policy)

Defined in `lib/mockData.ts` and mirrored on-chain in `ArcFlowPolicy.sol`:

- Auto-approve under **$500**
- Require manual approval above **$1,000**
- Max daily spend: **$5,000**
- Reserve floor: **$5,000** (ArcFlow won't recommend a payment that would breach this)

The AI explains every decision against these rules rather than acting as a black box — see the "Why this order" reasoning on the Overview panel.

## Project structure

```
app/
  page.tsx              — entry point, renders <Dashboard />
  api/chat/route.ts      — POST { message } -> AI answer
  api/payments/route.ts  — GET invoices, POST { invoiceId } -> execute payment
  api/invoices/route.ts  — POST file -> extracted invoice fields
components/
  Dashboard.tsx          — layout + view state
  Sidebar.tsx, TopBar.tsx
  OverviewPanel.tsx, PaymentsPanel.tsx, AssistantPanel.tsx, AnalyticsPanel.tsx
lib/
  mockData.ts            — invoices, policy, company state
  ai.ts                  — payment planning + chat reasoning
  circle.ts              — Circle Wallets/Gateway/CCTP wrapper
contracts/
  ArcFlowPolicy.sol       — on-chain spending guardrails
ARCHITECTURE.md           — system diagram (required for submission)
SUBMISSION.md             — filled submission checklist + Circle Product Feedback
.env.example              — Circle/Arc credentials template
```

## Demo script (3–4 min)

1. Open the Overview panel — show the week's payment plan and ask "why this order" is explained inline.
2. Switch to AI Assistant, ask "Can I afford payroll?" and "Why didn't you pay Supplier ABC yet?"
3. Go to Payments, approve the pending Supplier ABC invoice — it moves to Settled with a tx hash.
4. Show Analytics for the monthly trend and vendor breakdown.
