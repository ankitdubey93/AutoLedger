# The conversational bookkeeper: architecture

> **Status: proposed, not built.** This is the target design for the [Simple Books](./simple-books-strategy.md) direction. No table, route or file named here as "new" exists yet. Paths named as "exists" were checked against the repository on 2026-12-14.
>
> **This design needs one rule change before it is built.** Hard rule 14 (CLAUDE.md) allows an LLM only in the capture module. The bookkeeper needs that ruling widened to a second module, which is what master-plan decision D3 ("Autopilot") already proposes ([master-plan.md §6](./master-plan.md#6-the-ai-in-the-loop-layer)). Every other hard rule applies unchanged.

## 1. Where it lives: AutoLedger, not nexus

**Decision: build the bookkeeper as a new module of AutoLedger. Copy and adapt nexus's channel, widget and billing patterns. Do not build accounting inside nexus, and do not merge the two repositories.**

| Question | AutoLedger | nexus | So |
|---|---|---|---|
| Where is the hard, defensible part (the ledger)? | DB-trigger-enforced double-entry, immutable posted rows, integer cents, FX, period lock, AR/AP, bank matching, reports, AU tax pack; 113 migrations | None. Its `main` branch holds an **abandoned accounting pivot** that nexus's own CLAUDE.md forbids merging from | The ledger must stay where it is |
| What shape is the AI? | Bill inbox: extract → confidence → auto-post or review, behind a provider abstraction, with every call metered | Regex router → RAG → booking state machine; **no LLM tool calling**; Gemini only | Bookkeeping is "extract structured facts, then write"; that is the capture shape, not the RAG shape |
| Stack | Raw `pg`, home-built auth and RBAC, React 19, bullmq | Supabase (RLS, Realtime), Express 5, React 18, pg-boss | Merging would cost months for no user-visible gain |
| Messaging channels | None | WhatsApp Cloud API adapter (built, offline-tested), embeddable widget, region/price-book design | **Reuse these as patterns** |

### What we take from nexus (copy and adapt, not shared code)

| nexus source (exists) | What it gives us | AutoLedger destination (new) |
|---|---|---|
| `apps/api/src/lib/channels/whatsapp/` (`parse.ts`, `signature.ts`, `window.ts`, `sender.ts`, `format.ts`, `process.ts`) | Webhook parsing, `X-Hub-Signature-256` check, 24-hour service window, outbound sends, message formatting | `server/src/services/bookkeeper/channels/whatsapp/` |
| `apps/api/scripts/wa-dev.ts` | Local WhatsApp simulator, so development needs no Meta account | `server/src/scripts/waDev.ts` |
| `apps/api/src/lib/conversation/handle-inbound.ts` | One channel-agnostic entry point for every inbound message | `bookkeeper/handleInbound.ts` |
| `apps/api/src/routes/embed.ts`, `lib/embed-script.ts`, `packages/chat-widget` | ES5 loader script → iframe → SSE chat, `postMessage` to the host page | `/embed/:widgetId/widget.js` route + a `client/src/bookkeeper/widget/` entry |
| `docs/TIERS.md`, `docs/BILLING.md`, `lib/billing/regions.ts` | Purchasing-power price regions, plan × region price book, manual payment recording | [pricing-and-billing.md](./pricing-and-billing.md) |
| `docs/GLOBAL.md` | Country, IANA time zone, ISO-4217 currency, locale on every tenant | [regional-strategy.md](./regional-strategy.md) |

**Later option, not v1:** if both products need WhatsApp on one Meta Business account, extract a small shared "channel gateway" service that owns the phone numbers and webhooks and forwards normalized messages to whichever product owns the conversation. Until then each product keeps its own copy.

## 2. Module shape

A fourth module alongside accounting, capture and inventory, following [architecture.md](./architecture.md):

| | Value |
|---|---|
| Code folders | `server/src/{routes,controllers,services}/bookkeeper/`, `client/src/**/bookkeeper/` |
| API | `/api/v1/bookkeeper/*`, plus public webhook routes `/webhooks/whatsapp` and `/embed/*` |
| Tables | Prefixed `bk_` |
| Provenance tag | `bookkeeper`, added to `config/modules.ts` |
| Permissions | New keys such as `bookkeeper.chat`, `bookkeeper.review`, `bookkeeper.channels.manage` in `config/permissions.ts` |
| GL effects | **Only** through accounting's own services (`invoiceService`, `billService`, `paymentService`, `manualJournalService`, …) on the same transaction client, per rule 16 |

The bookkeeper owns conversations and intents. It never owns ledger rows.

## 3. The pipeline

It follows the master plan's seven-step Autopilot contract. The bookkeeper is the first agent built on it.

```
 WhatsApp ─┐
 Widget ───┼─► channel adapter ─► handleInbound ─► conversation state
 In-app ───┘     (verify, parse,     (identity →        (open intent,
                  normalize)          user + org)         slots so far)
                                                              │
                                                              ▼
   ┌───────────── 2 GATHER: read-only tools ◄──── LLM with tool calling
   │   findContact, listAccounts, getBalance,      (modelClient.ts,
   │   openItems, recentSimilarTransactions          PII-redacted input)
   │                                                          │
   │                                         3 PROPOSE: zod-validated Intent
   │                                                          │
   │                                         4 VERIFY: deterministic posting rule
   │                                            builds documents/lines; checks
   │                                            balance, period open, party,
   │                                            tax code, materiality cap
   │                                                          │
   │                                         5 GATE: confidence × amount × policy
   │                                    ┌──────────┬──────────┴──────────┐
   │                                 auto-post  confirm card      review queue
   │                                    │      (owner taps ✓)    (accountant)
   │                                    ▼            ▼                  ▼
   └────────────────────────── 6 APPLY: accounting services, actor = agent:bookkeeper
                                                              │
                                         7 EXPLAIN: plain-language reply to owner;
                                            intent, evidence, cost stored on bk_intents
```

### The one rule that makes it safe

**The model extracts what happened. It never decides debits and credits.** Its only write-shaped output is an `Intent`: a zod-validated object with a `kind` from a closed list and typed slots. A deterministic posting rule in code (§4) turns the intent into documents. The same intent always produces the same entries, so we can test every rule exhaustively without a model.

### Intent schema (sketch)

```ts
const Intent = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('SALE'), party: PartyRef.optional(), amountCents: z.bigint(),
             currency: z.string().length(3), settlement: z.enum(['PAID_NOW', 'ON_CREDIT']),
             paidVia: MoneyAccountRef.optional(), dueDate: IsoDate.optional(),
             taxTreatment: TaxHint.optional(), lines: z.array(LineHint).optional(),
             occurredOn: IsoDate, memo: z.string().max(200).optional() }),
  z.object({ kind: z.literal('EXPENSE'), category: ExpenseCategoryHint, amountCents: z.bigint(), … }),
  // …one member per row of the intent catalogue
]);
```

`amountCents` is parsed by code from the model's string amount, using the organization's locale ("4,500", "4.500", "45k", "1.2 lakh", "٤٥٠٠"). The model is never trusted to do arithmetic.

## 4. Intent catalogue and posting rules

The table is a design and is checked by a test before it is built. Account names are **system-account roles** (Phase 46a) or org-chosen accounts, never hard-coded numbers.

| Intent | Owner says (example) | Required slots | Creates (through) | Ledger effect |
|---|---|---|---|---|
| `SALE` paid now | "sold tea 500 cash" | amount, money account | Invoice issued + payment received at once (`invoiceService`, `paymentService`) | Dr Cash/Bank 500 · Cr Sales 500 (+ tax line where applicable) |
| `SALE` on credit | "sold 3 bags to Ravi 4500, pays Friday" | party, amount, due date (default from payment terms) | Invoice issued | Dr AR 4,500 · Cr Sales 4,500 |
| `RECEIPT` | "Ravi paid 2000 UPI" | party, amount, money account | Payment allocated to oldest open invoice(s) | Dr Bank 2,000 · Cr AR 2,000 |
| `PURCHASE` paid now | "bought stock 8000 from Sharma, paid bank" | amount, money account; party optional | Bill approved + payment | Dr Purchases/Inventory 8,000 · Cr Bank 8,000 |
| `PURCHASE` on credit | "Sharma sent stock 8000, pay next month" | party, amount, due date | Bill approved | Dr Purchases 8,000 · Cr AP 8,000 |
| `PAYMENT` | "paid Sharma 5000" | party, amount, money account | Payment allocated to oldest open bill(s) | Dr AP 5,000 · Cr Bank 5,000 |
| `EXPENSE` | "electricity 2300 from bank" | category, amount, money account | Bill + payment, or bank-line journal if matched to an imported line | Dr Electricity 2,300 · Cr Bank 2,300 |
| `OWNER_IN` | "put 50,000 of my own money in" | amount, money account | Manual journal | Dr Bank 50,000 · Cr Owner's capital 50,000 |
| `OWNER_OUT` | "took 3000 for home" | amount, money account | Manual journal | Dr Owner's drawings 3,000 · Cr Cash 3,000 |
| `LOAN_IN` | "took 1 lakh loan from HDFC" | lender, amount, money account | Manual journal | Dr Bank 100,000 · Cr Loan payable 100,000 |
| `LOAN_REPAY` | "paid EMI 5000, 800 interest" | lender, principal, interest, money account | Manual journal | Dr Loan payable 4,200 · Dr Interest expense 800 · Cr Bank 5,000 |
| `TRANSFER` | "deposited 10,000 cash in bank" | from, to, amount | Manual journal (bank kinds allowed by a dedicated transfer path, see note) | Dr Bank 10,000 · Cr Cash 10,000 |
| `REFUND_OUT` | "refunded Ravi 500" | party, amount, original sale (optional) | Credit note + refund payment | Dr Sales returns 500 · Cr Bank 500 (via AR) |
| `REFUND_IN` | "Sharma refunded 300" | party, amount | Debit note + receipt | Dr Bank 300 · Cr Purchases 300 (via AP) |
| `QUERY` | "how much does Ravi owe me?" | party | Nothing: read-only | — |
| `UNDO` | "undo that" / "that was wrong" | target intent | Void/reverse of the documents the target created | The exact reversal |

Notes:
- **Manual journals currently refuse bank and credit-card accounts** (Phase 44). `OWNER_IN/OUT`, `LOAN_*` and `TRANSFER` therefore need a dedicated, narrow posting path in accounting (a "money movement" service) rather than loosening that rule. This is the one new accounting service the bookkeeper needs. It is a design task for M2.
- **Tax** is applied by the region pack's rules, not the model (§8 and [regional-strategy.md](./regional-strategy.md)). The model only passes a hint ("incl. GST", "no VAT"), which the pack validates.
- **Inventory items** in a sale or purchase are matched to Products & Services when the owner names them. If there is no confident match, the line posts as a non-inventory line and the accountant can reclassify it.
- **Verification by test:** every row above gets a table-driven test that runs the posting rule on a fixture intent and asserts that debits equal credits, plus the trial-balance effect.

### Clarifying questions

When a required slot is missing, the bot asks **one** short question with tappable answers instead of guessing:

| Missing | Question |
|---|---|
| Paid now or later? | "Did Ravi pay now, or will he pay later?" [Paid now] [Later] |
| Money account | "Cash or bank?" [Cash] [HDFC Bank] [UPI wallet] |
| Unknown party | "Ravi is new. Add him as a customer?" [Yes] [No, it's Ravi Kumar] |
| Expense category | "What was it for?" [Rent] [Fuel] [Supplies] [Other…] |
| Ambiguous date | "Today, 14 Dec?" [Yes] [Pick date] |

## 5. Trust model

| Mechanism | Rule |
|---|---|
| **Gate** | `auto-post` only if: confidence ≥ the org's threshold, amount ≤ the org's materiality cap, party is known, intent kind is on the org's auto list, and the period is open. Otherwise a **confirm card** goes to the owner. If the owner edits more than the amount, or the intent is unusual (first loan, refund over cap), it goes to the **accountant review queue** as well. |
| **Defaults** | New organizations start with **confirm every transaction**; auto-post is opt-in per intent kind. This is the same as capture's auto-post, which is off by default (Phase 19). |
| **Undo** | "Undo" within the conversation voids or reverses the documents the intent created. Nothing is ever edited in place (rule 6). |
| **Accountant review queue** | Reuses the capture review-queue pattern: a list of `bk_intents` in `NEEDS_REVIEW`, with the original message, the proposed entries and one-click approve / edit / reject. |
| **Audit** | Every write carries `actor = agent:bookkeeper`, `on_behalf_of = user`. The intent row links message → intent → documents → journal entries. Model calls are metered in `ai_model_calls` (exists, `server/src/services/aiUsageService.ts`). |
| **Kill switch** | Per organization, and globally by env flag. With it off, chat still answers queries but records nothing. |
| **Evals** | A golden set of narrated messages per language, each with an expected intent, gates CI as master-plan §6 describes. The metric that matters most is **false auto-post rate**. |

## 6. Data model (new tables, sketch)

All carry `org_id` with an FK and index (rules 1 and 8), and all are in one module (prefix `bk_`).

| Table | Purpose | Key columns |
|---|---|---|
| `bk_channels` | A connected channel for an organization | `kind` (`IN_APP`/`WHATSAPP`/`WIDGET`), provider ids (WhatsApp phone-number id), encrypted secrets, `status` |
| `bk_identities` | Who is talking: phone number or widget session → user → organization | `channel_id`, `external_id` (E.164 phone), `user_id`, `verified_at` |
| `bk_conversations` | A thread per identity per channel | `identity_id`, `last_inbound_at` (WhatsApp 24h window), `state` JSONB (open intent, filled slots) |
| `bk_messages` | Every inbound and outbound message, insert-only | `conversation_id`, `direction`, `body_redacted`, `provider_message_id` (unique, for idempotency), `billed` |
| `bk_intents` | One proposed transaction | `conversation_id`, `kind`, `payload` JSONB (the validated intent), `confidence`, `status` (FSM: `DRAFT → CONFIRMING → POSTED / NEEDS_REVIEW / REJECTED / UNDONE`), `source_message_ids`, resulting `source_type`/`source_id` list, `ai_model_call_ids` |
| `bk_settings` | Per-org policy | auto-post kinds, confidence threshold, materiality cap, default money account, language |

`bk_intents.status` lives in one FSM transition table (rule 10). A posted intent is immutable. Undo creates a new intent of kind `UNDO`.

## 7. Channels

### In-app (M1)
A chat panel in the existing client, with an SSE stream from `POST /api/v1/bookkeeper/messages`. It is authenticated by the existing session, so identity is trivial.

### WhatsApp (M3)
- **Provider:** Meta WhatsApp Cloud API directly; no BSP to start. Webhook `POST /webhooks/whatsapp`, verified with `X-Hub-Signature-256` (pattern from nexus `signature.ts`).
- **Number model:** **one shared number for the product** to start. A business owner links their phone by entering a one-time code shown in the app. That gives a verified `bk_identities` row; several phones can link to one organization (owner, partner, staff with a role).
- **Users with several organizations** pick one with "switch to <org name>". The current organization is shown in every confirmation.
- **24-hour window:** replies inside it are free-form. Anything we start (payment reminders to the owner, daily summary, "you have 3 items to review") uses **pre-approved templates**, costed per country (see [pricing-and-billing.md](./pricing-and-billing.md#5-unit-economics)).
- **Voice notes (M5):** transcribe, then the same pipeline. Photos of bills go to the existing capture pipeline (`captureFile`), and the extracted bill comes back as a confirm card.
- **Sending reminders to the owner's customers** from the business's own WhatsApp number is **out of scope for v1**. That would need each business to connect its own WhatsApp Business number (embedded signup), which is a later step.

### Widget (M4)
An embed script (`/embed/:widgetId/widget.js`) injects a launcher and an iframe, as in nexus. Two uses:
1. **Accountant's site or client portal:** the client signs in through a magic link, and then it is the same chat as in-app.
2. **Inside a partner product** (for example nexus's merchant dashboard later), using a signed short-lived token issued by the partner's backend.

## 8. Language and region handling

- **Input:** any language the model handles: English, Hinglish, Hindi, Nepali, Arabic, Bahasa, Spanish, and others. The system prompt receives the org's locale, currency, fiscal calendar and region pack vocabulary (e.g. "GST", "VAT", "UPI", "Mada").
- **Normalization in code, not the model:** amounts (lakh/crore, Arabic-Indic digits, `k`, decimal comma), dates (relative "yesterday", "last Friday" against the org's time zone; Bikram Sambat dates converted for Nepal), and currency (defaults to base currency; a named foreign currency uses the existing FX engine).
- **Output:** the reply is in the language the owner wrote in, numbers are formatted by the org's locale, and accounting terms are never shown to the owner.
- **Tax:** decided by the org's region pack. A `GENERIC` org gets the line-level `tax_rate_bp` from the org's defaults or the product's default. See [regional-strategy.md](./regional-strategy.md).

## 9. Security and privacy

| Concern | Design |
|---|---|
| PII sent to the model | Messages pass through redaction (exists, `server/src/services/redactionService.ts`) before any provider call: phone numbers, emails, account numbers and tax IDs are replaced with tokens and restored in code. Party names are sent, because matching needs them. |
| Webhook authenticity | HMAC signature on WhatsApp, `timingSafeEqual`; secret path segments are redacted from the access log (pattern from Phase 43d). |
| Idempotency | Provider message id is unique on `bk_messages`, so a WhatsApp retry never records twice. |
| Account takeover through a phone number | Linking needs an in-app code. A SIM change or number reassignment is mitigated by re-verifying after N days of silence and by materiality caps. |
| Tenancy | Identity → org is resolved server-side from `bk_identities`, never from message content. A cross-tenant isolation test ships with the module (rule 15). |
| Data residency | See [regional-strategy.md §6](./regional-strategy.md#6-data-protection-and-residency). The model provider and region are chosen per deployment. |

## 10. Cost

Every model call is metered in `ai_model_calls`. Expected shape: one call per message (tool calling + intent), plus at most one clarifying round, so 1–3 calls per recorded transaction. A smaller model handles intent extraction and a larger one is used only for ambiguous or multi-line messages, configured in `config/constants.ts` like capture's models. Price lookups use `config/aiPricing.ts`. Unit economics are in [pricing-and-billing.md](./pricing-and-billing.md#5-unit-economics).

## 11. Build order (proposed milestones)

| Milestone | Scope | Exit test |
|---|---|---|
| **M0** | Amend rule 14 (Decision D3); intent schema; posting rules as pure functions with table-driven tests; eval set v1 (≈300 messages, 3 languages) | Every catalogue row balances; eval intent accuracy measured |
| **M1** | In-app chat; `SALE`, `RECEIPT`, `EXPENSE`, `PAYMENT`, `QUERY`, `UNDO`; confirm-every-transaction; `bk_*` tables | A pilot owner records a week of real transactions with no accountant edits on > 85% |
| **M2** | Full catalogue incl. the money-movement service; accountant review queue; auto-post policy; accountant multi-client view | Accountant reviews a client month in < 15 minutes |
| **M3** | WhatsApp (shared number, phone linking, templates, simulator) | Same pilot on WhatsApp only, no app opened |
| **M4** | Embeddable widget (accountant site / client portal) | One accountant firm embeds it for its clients |
| **M5** | Voice notes; bill photos through capture; daily/weekly summary templates | Voice-note accuracy equals text accuracy on the eval set |

Subscription billing ([pricing-and-billing.md](./pricing-and-billing.md#7-what-has-to-be-built)) runs in parallel with M2–M3. It is needed before the first paid pilot, not before M1.
