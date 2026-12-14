# Pricing and billing

> **Status: proposed, not built.** AutoLedger has **no subscription or plan billing code** today. Stripe is used only to let an organization's customers pay its invoices (Phases 39c and 48). Every price below is a **hypothesis to validate in pilots**, not a decision. Market facts marked *to verify* must be checked against primary sources before they are relied on.
>
> Related: [simple-books-strategy.md](./simple-books-strategy.md) · [conversational-bookkeeper-architecture.md](./conversational-bookkeeper-architecture.md) · [regional-strategy.md](./regional-strategy.md). The design borrows nexus's regional price book (`nexus/docs/TIERS.md`, `nexus/docs/BILLING.md`).
>
> This document supersedes the per-app entitlement proposal in [master-plan.md §5.6](./master-plan.md) for pricing purposes.

## 1. Principles

1. **Charge per business, by recorded transactions.** The billing unit is a **recorded transaction**: an intent that reached `POSTED` (see [architecture §6](./conversational-bookkeeper-architecture.md#6-data-model-new-tables-sketch)). We do not charge per message, because a confused owner who needs three questions to record one sale should not pay three times. We do not charge per seat, because owners add a partner or staff member freely.
2. **Questions are free.** "Who owes me?" and other read-only queries don't count, within a fair-use limit.
3. **Undo refunds.** An intent undone within 7 days gives its allowance back.
4. **Running out never loses data.** When the allowance runs out, AI recording pauses and the owner is offered a top-up. The owner can still record manually in the app, and the accountant's access is never blocked.
5. **Purchasing-power prices, not converted prices.** Prices are set per price region in the local currency. They are never computed live from one USD price.
6. **Customer money never touches us.** We bill our own subscription. Payments between the business and its customers go through the business's own accounts.

## 2. Plans

| Plan | Who | Recorded transactions / month | Channels | Includes |
|---|---|---|---|---|
| **Free** | Trying it out; very small sole traders | 30 | In-app | Owner reports, 1 user, 1 linked accountant |
| **Starter** | Most micro-businesses | 300 | In-app + WhatsApp | Everything in Free, reminders and summaries on WhatsApp, 3 users, bill photos |
| **Growth** | Busier shops, small teams | 1,500 | All, incl. widget | Everything in Starter, bank statement import and matching, multi-currency, unlimited users, voice notes |
| **Accountant Partner** | Accountants, CAs, bookkeeping firms | Per client: the client's plan allowance | All | Multi-client dashboard, review queue across clients, bulk export, white-label widget, partner pricing |

**Top-ups:** packs of 100 and 500 transactions, valid for the current billing cycle only (the nexus top-up model).

**Annual billing:** 2 months free (pay for 10).

## 3. Indicative price book (to validate)

Three price regions, as in nexus. A country's region comes from the organization's billing country. All amounts are per business per month, billed monthly.

| Plan | High income (USD anchor) | Middle income (USD anchor) | Emerging (USD anchor) | Example: India (INR) | Example: Nepal (NPR) | Example: UAE (AED) |
|---|---|---|---|---|---|---|
| Free | 0 | 0 | 0 | 0 | 0 | 0 |
| Starter | $12 | $7 | $3.50 | ₹299 | रू 449 | AED 45 |
| Growth | $29 | $17 | $9 | ₹799 | रू 1,199 | AED 109 |
| Partner (per client) | $7 | $4 | $1.80 | ₹149 | रू 229 | AED 25 |
| Top-up, 100 tx | $3 | $2 | $1 | ₹79 | रू 119 | AED 11 |

**Price regions (initial assignment, to verify against World Bank income groups):**
- **High:** US, CA, UK, EU, AU, NZ, SG, Gulf states (AE, SA, QA, KW, BH, OM), JP, KR
- **Middle:** most of Latin America, MY, TH, ZA, TR, eastern Europe outside the EU
- **Emerging:** IN, NP, BD, PK, LK, ID, PH, VN, most of Africa

How the numbers were chosen (hypotheses):
- **Starter** is priced under a typical small-business accounting subscription in each market, and above "khata"-style free ledger apps.
- **Growth** is roughly half to a third of what an hour of a local bookkeeper's time costs per month.
- **Partner** is wholesale, at about 40–50% off retail. The accountant can bill the client whatever they like.

## 4. The accountant partner plan

This is how we get distribution, so its terms matter more than any retail price.

| Term | Proposal |
|---|---|
| **Who pays** | Either the accountant (wholesale, one invoice for all clients) **or** the client directly (retail), chosen per client |
| **Referral share** | When the client pays retail, the accountant receives 20% of it as a credit or payout for the first 24 months *(to validate)* |
| **Accountant's own books** | Free Growth plan for the firm itself |
| **Minimum** | None. A firm can start with one client |
| **Review queue** | Across all clients; an intent the gate flags goes to the linked accountant |
| **Policy control** | The accountant can tighten a client's auto-post policy (always confirm, lower materiality cap); the owner can't loosen it below the accountant's floor |
| **Leaving** | If a client leaves the accountant, the books stay with the client. If the accountant leaves, the client moves to retail pricing with 60 days' notice |

## 5. Unit economics

The allowance per plan has to cover the variable cost of recording a transaction, with margin.

**Cost per recorded transaction:**

```
cost_tx = (LLM calls per tx × average cost per call)           -- from ai_model_calls, priced by config/aiPricing.ts
        + (business-initiated WhatsApp templates per tx × template price for the recipient's country)
        + (voice transcription, if used)
        + (infrastructure share)
```

- **LLM:** the architecture targets 1–3 calls per recorded transaction (one extraction call, plus at most one clarification round), with a small model by default and prompt caching for the fixed system prompt and tool definitions. The real figure comes from `ai_model_calls` in pilots. Model prices are **not hard-coded in this document**; they come from `config/aiPricing.ts` at the time.
- **WhatsApp:** replies inside the 24-hour customer service window are expected to be free under Meta's current pricing; business-initiated template messages (utility/marketing) are charged per message by recipient country *(to verify against Meta's current rate card before launch)*. We design so that most messages are replies, and reminders/summaries are opt-in and counted.
- **Target gross margin:** ≥ 75% on Starter at full allowance use in the emerging region (the tightest case). If pilots show otherwise, the emerging Starter allowance is reduced before the price is raised.

**What we track from the first pilot** (extending master-plan §3 "unit economics to track"):

| Metric | Source |
|---|---|
| AI cost per recorded transaction, by plan and region | `ai_model_calls` joined to `bk_intents` |
| WhatsApp cost per active business per month | template sends logged with cost (the nexus pattern) |
| Allowance utilization distribution | `usage_counters` |
| Free → paid conversion; accountant-sourced share of paid | subscriptions + referral source |
| Churn by region and plan | subscriptions |

## 6. Collecting money

| Market | How we collect our subscription | Notes |
|---|---|---|
| **Global card payments** | A **merchant of record** (MoR, e.g. Paddle or Lemon Squeezy, *to verify current country coverage and fees*). The MoR sells on our behalf and handles VAT/GST/sales tax on our subscription in each country | Saves us from registering for tax in dozens of countries early on |
| **India** | A domestic gateway with UPI AutoPay and card e-mandates (e.g. Razorpay or Cashfree) | Recurring card payments in India are subject to RBI e-mandate rules, and UPI is the dominant rail *(to verify current rules)*; GST on our own invoice is handled by our Indian entity |
| **Nepal** | eSewa / Khalti / bank transfer, recorded manually by an admin at first (exactly the nexus G3 design) | Recurring card payments are uncommon |
| **Gulf** | MoR card checkout | VAT on our subscription handled by the MoR |
| **Anywhere the MoR can't reach** | Bank transfer, recorded manually, with a receipt we issue | Fallback only |

**Our own books:** we run our company's books on AutoLedger itself.

## 7. What has to be built

None of this exists in AutoLedger. Proposed, in the order needed:

| # | Piece | Design |
|---|---|---|
| 1 | `billing_regions` | Region code, countries, currency, display rules |
| 2 | `plans` | Plan code, allowance, feature flags (channels, users, bank import, widget, voice), `selectable` (the nexus pattern for retiring plans) |
| 3 | `plan_prices` | plan × region × currency → amount in minor units (integer, rule 3), effective-from date. Edited in an admin console, never in code |
| 4 | `subscriptions` | org, plan, region, status FSM (`TRIALING → ACTIVE → PAST_DUE → CANCELLED`, rule 10), current period, provider + provider ids, payer (`OWNER` / `ACCOUNTANT_FIRM`) |
| 5 | `usage_counters` | org × cycle → recorded transactions, top-ups, queries; incremented in the same transaction that posts the intent |
| 6 | Entitlements | One `getEntitlements(orgId)` service (cached briefly, cleared on change), checked by the bookkeeper before recording and by channel routes; a per-org admin override with an audit row (the nexus `agent_admin_overrides` pattern) |
| 7 | Provider adapters | `BillingProvider` interface: MoR checkout + webhooks, Razorpay subscriptions + webhooks, manual payment recording |
| 8 | Partner billing | Firm entity, client links, wholesale invoice per firm per month, referral credits ledger |
| 9 | Admin console | Prices, plan flags, overrides, manual payments, refunds |

**Billing is a separate concern from the business's own Stripe** (Phases 39c/48). They must never share keys, webhooks or tables (the nexus `PAYMENTS.md` rule: subscription money and client money never mix).

## 8. Open questions

1. Is a free plan needed in high-income regions, or only a 30-day trial?
2. Should WhatsApp be in Starter everywhere, or only Growth in regions where template costs are high?
3. What is the legal setup for the referral payout: credit only, or cash payout (which needs KYC and tax handling)?
4. Which MoR, given the target countries? This has to be checked against each MoR's current supported-country list.
