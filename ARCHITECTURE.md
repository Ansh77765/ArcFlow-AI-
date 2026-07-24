# ArcFlow AI — Architecture

Track: **Best Agentic Economy Experience on Arc**

## System diagram

```mermaid
flowchart TB
    subgraph Input
        A[Business owner uploads<br/>invoices, bills, payroll sheet]
    end

    subgraph Frontend["Frontend — Next.js + React + Tailwind"]
        B[Overview panel<br/>cash position + AI plan]
        C[AI Assistant panel<br/>chat interface]
        D[Payments panel<br/>approve / decline]
        E[Analytics panel<br/>spend + vendor trends]
    end

    subgraph Backend["Backend — Next.js API routes"]
        F["/api/invoices<br/>OCR / extraction"]
        G["/api/chat<br/>reasoning engine"]
        H["/api/payments<br/>approval + execution"]
    end

    subgraph AI["AI Reasoning Layer (lib/ai.ts)"]
        I[Payment planner<br/>orders invoices vs. policy]
        J[Q&A engine<br/>cash flow reasoning]
    end

    subgraph Guardrails["Policy Guardrails"]
        K[Off-chain policy<br/>lib/mockData.ts]
        L["On-chain policy<br/>contracts/ArcFlowPolicy.sol"]
    end

    subgraph Circle["Circle Products on Arc"]
        M[USDC<br/>settlement asset]
        N[Circle Wallets<br/>key mgmt, transfer]
        O[Circle Gateway<br/>treasury routing]
        P[CCTP / Bridge Kit<br/>cross-chain USDC in]
        Q[Nanopayments<br/>per-decision AI fee]
    end

    R[(Arc L1<br/>deterministic finality)]

    A --> F --> I
    B & C & D & E <--> F & G & H
    G --> J
    H --> I
    I --> K
    I -.enforced by.-> L
    H --> N
    N --> M
    O --> N
    P --> M
    H -. meters .-> Q
    N --> R
    L --> R
    M --> R
```

## Flow: invoice to settlement

1. **Upload** — a PDF/image invoice is posted to `/api/invoices`. In production this calls a vision/OCR model to extract vendor, amount, due date, and priority; the mock returns the same shape so the frontend is unaffected once wired up.
2. **Plan** — `lib/ai.ts`'s `planPayments()` orders due invoices against the company's policy (auto-approve threshold, reserve floor, max daily spend), stored in `lib/mockData.ts` and mirrored on-chain in `contracts/ArcFlowPolicy.sol`.
3. **Approve** — items under the auto-approve threshold execute immediately; items above it surface in the Payments panel with the AI's stated reason, and only proceed on explicit approval.
4. **Settle** — `/api/payments` calls `lib/circle.ts`, which wraps **Circle Wallets** for the transfer, **USDC** as the settlement asset, **Circle Gateway** for treasury routing between accounts, and **CCTP/Bridge Kit** when a vendor's wallet lives on another chain. Every transfer settles on **Arc** with deterministic finality.
5. **Meter** — each autonomous AI decision (invoice parsed, payment plan generated) is metered through **Nanopayments** as a sub-cent processing fee — this is the "agent pays for its own inference" pattern the track calls out.
6. **Record** — a successful transfer is written to `ArcFlowPolicy.sol`'s on-chain history, so every AI-initiated payment is auditable independent of the app's own database.

## Why Arc specifically

- **Predictable, dollar-denominated fees** — the AI's cost-aware reasoning (e.g. "hold this payment to protect reserve") depends on fee costs not swinging the calculus.
- **Deterministic finality** — the agent can tell the owner a payment is settled, not just broadcast, immediately after execution.
- **Programmable logic** — `ArcFlowPolicy.sol` enforces the spending guardrails at the contract level, not just in the app, so the AI can't exceed policy even if the frontend is bypassed.
