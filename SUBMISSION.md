# Submission — Stablecoin Commerce Stack Challenge

Fill in the bracketed fields before submitting.

## Title
ArcFlow AI — The AI Finance Employee

## Short description
An AI agent that manages a company's finances autonomously on Arc: reading
invoices, deciding when and how much to pay, optimizing cash flow against
owner-set guardrails, and executing USDC settlement through Circle Wallets
and Gateway — with every autonomous decision metered and explained.

## Track
**Best Agentic Economy Experience on Arc**

This fits directly: an AI agent researches (reads invoices), decides
(plans payments against policy), and executes (settles USDC on Arc) on a
business's behalf, with sub-cent Nanopayments metering the agent's own
decisions — the "pay-per-inference agent" pattern the track calls out.

## Circle Developer Account email
[your-email@example.com] — https://console.circle.com/signup

## Circle products used on Arc
- [x] USDC — settlement asset for every vendor payment
- [x] Circle Wallets — key management and transfer execution (`lib/circle.ts` → `payVendor`, `getWalletBalance`)
- [x] Circle Gateway — treasury routing between accounts before settlement (`lib/circle.ts` → `routeTreasury`)
- [x] CCTP / Bridge Kit — cross-chain USDC intake when a vendor's wallet is on another chain (`lib/circle.ts` → `bridgeUSDC`)
- [ ] USYC — not used (gated; conceptual fit noted below)
- [ ] StableFX — not used (gated; conceptual fit noted below)
- [x] Nanopayments — meters each AI decision (invoice parsed, plan generated) as a sub-cent fee (`lib/circle.ts` → `chargeNanopayment`)

Note on gated tools: USYC would let ArcFlow sweep idle reserve above the
policy floor into a yield-bearing position between payment runs — flagged
in code as a future extension, not implemented since it requires Enterprise
approval. Not requested for this submission window per the rules allowing
conceptual-level mention without penalty.

## Functional MVP
- Frontend: `components/` — Overview, AI Assistant, Payments, Analytics panels (Next.js + Tailwind)
- Backend: `app/api/chat`, `app/api/payments`, `app/api/invoices` (Next.js API routes)
- Architecture diagram: see `ARCHITECTURE.md`
- Run locally: `npm install && npm run dev` (see `README.md`)

## Video demonstration
[link to be added]
Suggested script (see "Demo script" in `README.md`): upload an invoice →
AI proposes a payment plan with reasoning → approve a pending payment →
show it settle via Circle Wallets on Arc with a tx hash → show Nanopayment
metering and the on-chain policy contract.

## GitHub / code repository
[link to be added — push this project and update this line]
Setup and Circle integration steps are in `README.md`; env vars are in
`.env.example`.

## Demo application URL
[link to be added once deployed, e.g. Vercel]

---

## Circle Product Feedback

**Why we chose these products for this use case**
USDC and Circle Wallets were the obvious settlement layer for an agent
that needs to move money on a business's behalf without the business
managing keys directly. Gateway made sense once we had more than one
account bucket (operating vs. reserve) to route between. Nanopayments
fit unusually well for an *agentic* use case specifically — it's the only
Circle product in the stack that meters the AI's own work rather than the
business's outgoing payments, which is what let us frame the agent as
having its own real-time operating cost instead of a flat subscription.

**What worked well during development**
The wallet/transfer model maps cleanly onto "vendor gets paid" without
extra translation layers — designing the payment approval UI around it
was straightforward. CCTP's burn-and-mint mental model was easy to reason
about once the network mismatch case (vendor on another chain) was framed
as "bridge in, then settle locally on Arc."

**What could be improved**
Nanopayments' correct fit for *agent-metered* costs (vs. traditional
per-transaction fees) wasn't obvious from the initial product naming —
some worked examples specific to "AI pays for its own inference" would
have shortened the design process. Sandbox docs for Gateway were sparser
than for Wallets, which made routing-between-accounts harder to prototype
with confidence before wiring real credentials.

**Recommendations**
A single combined "agent starter kit" doc that shows Wallets + Gateway +
Nanopayments wired together for one end-to-end agentic flow (rather than
three separate product docs) would meaningfully speed up teams building
in this track specifically.
