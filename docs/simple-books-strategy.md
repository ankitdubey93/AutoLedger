# Simple Books: accounting for people who don't know debits and credits

> **Status: proposed, not built.** This is a strategy document for a planned change of direction. Nothing here exists in the code unless a later `roadmap.md` entry says so. Prices and market facts marked *to verify* are hypotheses, not decisions.
>
> Companion documents:
> - [conversational-bookkeeper-architecture.md](./conversational-bookkeeper-architecture.md): how it is built
> - [pricing-and-billing.md](./pricing-and-billing.md): how we charge
> - [regional-strategy.md](./regional-strategy.md): how we serve every country

## 1. The idea in one paragraph

Most small businesses in the world keep no books, or keep a notebook, a spreadsheet or a ledger app that only records "who owes me". They don't use Xero or QuickBooks, because those tools assume you already think in accounts, debits and credits. **Simple Books lets the owner tell a virtual bookkeeper what happened, in their own words, in their own language, on the app they already use (WhatsApp, a chat widget, or our app).** The bookkeeper turns each message into correct double-entry records, asks a short question when something is missing, and shows the owner a plain-language result. The owner's accountant sees the full, real ledger underneath and can review, correct and file from it.

> **"Tell us what happened. We'll keep the books."**

## 2. Who it is for

| Persona | Today | What they want | What they will never do |
|---|---|---|---|
| **The owner**: a shopkeeper, trader, freelancer, tutor, contractor, salon or clinic owner, small online seller | Notebook, WhatsApp notes to self, Excel, a "khata" ledger app, the accountant's shoebox at year end | Know who owes them, what they owe, whether they made money, and stay out of trouble with tax | Learn what a debit is, pick an account from a chart, run a bank reconciliation |
| **The accountant**: a CA, bookkeeper, tax agent or small practice with 20–300 small clients | Chases clients for paperwork every month or quarter, then re-keys everything into their own software | Clean, current books for each client without chasing or re-keying | Hand-hold each client through accounting software |

**The owner uses it. The accountant recommends it and often pays for it.** Accountants are the distribution channel: one accountant brings dozens of businesses, and their review is the safety net that makes AI-recorded books trustworthy (see [pricing-and-billing.md](./pricing-and-billing.md#4-the-accountant-partner-plan)).

## 3. What the owner experiences

### The conversation

```
Owner:  sold 3 bags to Ravi 4500, he'll pay friday
Bot:    Got it 👍
        Sale to Ravi: ₹4,500 (3 bags)
        Ravi owes you ₹4,500, due Fri 18 Dec.
        [✓ Save]  [✎ Change]

Owner:  paid electricity 2,300 from bank
Bot:    Saved: Electricity bill ₹2,300, paid from your bank account.

Owner:  ravi paid 2000 by upi
Bot:    Saved: Ravi paid ₹2,000. He still owes ₹2,500.

Owner:  how much do people owe me?
Bot:    ₹38,200 in total, from 6 customers. Biggest: Sita Traders ₹12,000 (21 days late).
        Want me to send them a reminder?
```

The owner never sees the words "debit", "credit", "journal", "accounts receivable" or "ledger". The accountant sees exactly those words, on exactly the same records.

### Plain-language vocabulary

Everything the owner can say maps to a small set of everyday events. The architecture document turns each one into deterministic double-entry ([intent catalogue](./conversational-bookkeeper-architecture.md#4-intent-catalogue-and-posting-rules)).

| The owner says… | What it means to us |
|---|---|
| "I sold…" | A sale, paid now or on credit |
| "X paid me…" | Money received from a customer |
| "I bought… / stock came in" | A purchase, paid now or on credit |
| "I paid X…" | Money paid to a supplier |
| "Spent on rent / fuel / tea…" | An expense |
| "I put in money" / "I took money out for home" | Owner's contribution / owner's drawing |
| "Took a loan" / "repaid the loan" | Borrowing / repayment |
| "Moved cash to bank" | Transfer between own accounts |
| "Gave refund" / "got refund" | Refund out / in |

### Owner reports (questions, not report names)

| The owner asks | Built on (exists today) |
|---|---|
| "Who owes me?" | AR aging (`agingService.ts`), party ledger |
| "What do I owe?" | AP aging |
| "Am I making money?" | P&L (`reportService.ts`), business snapshot (`businessSnapshotService.ts`) |
| "How much cash do I have?" | Bank and cash account balances |
| "How much tax do I owe this month?" | Tax summary; BAS/GST packs where the region has one |

## 4. Channels, in build order

| # | Channel | Why this order |
|---|---|---|
| 1 | **In-app chat** (web + mobile web) | No dependency on Meta approval. Fastest way to prove the bookkeeper records correctly. |
| 2 | **WhatsApp** | Where the owners already are, in most target markets. Needs Meta Business verification and per-country message costs. Pattern ported from nexus. |
| 3 | **Embeddable widget** | Accountants put it on their own site or client portal ("message your books"). Pattern ported from the nexus booking widget. |
| 4 | **Voice notes and photos** | Voice notes are how many owners actually use WhatsApp. Photos of bills reuse the Bill inbox (`services/capture/`). |

Telegram, SMS and Instagram are out of scope until a region asks for them.

## 5. Why we win

| Alternative | What it does | Where it falls short for our user |
|---|---|---|
| Xero, QuickBooks, Zoho Books | Full double-entry accounting | Built for people who already understand accounting; forms and charts of accounts |
| Ledger apps (Khatabook-style), billing apps (Vyapar-style) *to verify current feature sets* | "Who owes me", invoices, simple stock | Not a real general ledger; the accountant re-keys at year end |
| Generic AI bookkeeping chatbots | Chat front end | Often a thin layer over a spreadsheet or a third-party ledger; weak on tax, audit trail and accountant review |
| A human bookkeeper | Does it all | Expensive; monthly, not daily |

**Our wedge: a real, audited double-entry ledger (AutoLedger's 49 phases of engine work) behind a chat interface, with the accountant in the loop.** Competitors usually have only one of those three.

What already exists and carries over unchanged:

- **Engine:** database-enforced double-entry, immutable posted rows, period lock, multi-currency and FX, AR/AP, bank import and matching, and reports with PDF/XLSX export.
- **AI:** the Bill inbox pipeline (extract → confidence → auto-post or review), with every model call metered.
- **Regions:** a jurisdiction-pack pattern, already used for Australia.

## 6. What we measure

| Metric | Why it matters | Target to validate |
|---|---|---|
| **Recorded without edits**: share of AI-recorded transactions the owner and accountant never change | The core quality measure | > 90% by end of pilot |
| **False auto-post rate**: posted without confirmation and later reversed by the accountant | The metric that destroys trust | < 0.5% |
| **Time to first recorded transaction** after sign-up | Activation | < 3 minutes |
| **Weekly active narrators**: businesses recording ≥ 3 transactions a week | Habit | 40% of activated |
| **Accountant corrections per 100 transactions** | Review load, and whether accountants will stay | Falling month on month |
| **AI + messaging cost per recorded transaction** | Margin | See [pricing-and-billing.md](./pricing-and-billing.md#5-unit-economics) |

## 7. Not in v1

- **Payroll.**
- **Statutory filing or lodgement on the user's behalf.** We prepare figures; the accountant files ([regional-strategy.md](./regional-strategy.md#5-compliance-posture)).
- **Inventory costing through chat.** The inventory module stays available in the full app.
- **Lending, payments or holding customer money.**
- **Replacing the full AutoLedger UI.** It stays as the accountant's view and the owner's "advanced" mode.

## 8. Decisions taken in this plan

| # | Decision | Reason |
|---|---|---|
| S1 | **AutoLedger is the product and system of record.** The bookkeeper is a new module inside it, not a feature of nexus. | See [architecture §1](./conversational-bookkeeper-architecture.md#1-where-it-lives-autoledger-not-nexus) |
| S2 | **Owner + accountant** is the paying unit; the accountant plan is the main channel | Distribution and trust |
| S3 | **Global from day one**, with deeper region packs added over time | See [regional-strategy.md](./regional-strategy.md) |
| S4 | **The model never decides debits and credits.** It extracts what happened; deterministic posting rules write the ledger | Correctness and auditability |
| S5 | **Bill by recorded transaction**, not by message or seat | Long conversations shouldn't cost the owner more |

## 9. Open questions

1. Brand name for the owner-facing product (separate from "AutoLedger", which reads as an accountant tool).
2. Should we offer a mobile app wrapper at M1, or is mobile web plus WhatsApp enough?
3. Pilot accountants: which three to five firms, in which countries?
4. How much an accountant can override auto-post policy for their clients (materiality caps, always-confirm).
