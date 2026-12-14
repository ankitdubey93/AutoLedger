# Regional strategy: serving every country

> **Status: proposed, not built.** What exists today: `organizations.region` with two values, `GENERIC` and `AU` (`server/src/config/regions.ts`); one jurisdiction pack, `server/src/config/taxPacks/au.ts`; a configurable fiscal-year start (`fiscal_year_start_month/day`, migration 005); multi-currency with FX; a per-line `tax_rate_bp`. Everything else here is a design.
>
> **Every tax fact in this document is marked *to verify* and must be checked against the tax authority's own pages before a pack is built.** This follows the caveat in [australia.md](./australia.md): rules from memory or search summaries are not good enough for software that prepares tax figures.
>
> Related: [simple-books-strategy.md](./simple-books-strategy.md) · [conversational-bookkeeper-architecture.md](./conversational-bookkeeper-architecture.md) · [pricing-and-billing.md](./pricing-and-billing.md)

## 1. The decision: global from day one, deeper by region over time

We do not launch in one country and wait. Any business anywhere can sign up on day one and get correct double-entry books, reports and a bookkeeper that speaks its language and currency. That is the **global core**. Where we have built a **region pack**, the same business also gets local tax codes, local invoice rules, a local chart of accounts and tax-return figures prepared for its accountant.

```
┌───────────────────────────────────────────────────────────────┐
│ Region packs (data + rules, one per country)                  │
│   IN · AE · GB · AU (exists) · NP · SA · SG · NZ · …          │
├───────────────────────────────────────────────────────────────┤
│ Global core: works in every country, no pack needed           │
│   any currency · any fiscal year · generic tax rate per line  │
│   locale formats · any chat language · owner reports          │
├───────────────────────────────────────────────────────────────┤
│ Ledger engine (exists): double-entry, immutability, FX, AR/AP │
└───────────────────────────────────────────────────────────────┘
```

This generalizes Phase 49's rule: **"Region is one column selecting a jurisdiction pack, not a module: there is one engine."** A `GENERIC` organization behaves as if no pack existed.

## 2. The global core

| Capability | Status | Work needed |
|---|---|---|
| Any base currency, foreign-currency documents, realized/unrealized FX | Exists (Phase 8) | FX rate feed for currencies the current source lacks *(to verify coverage)* |
| Fiscal year starting any month | Exists (day ≤ 28) | **Non-Gregorian fiscal years** (Nepal's Bikram Sambat year, §4) need explicit per-year period dates instead of a fixed month/day |
| Generic tax: a rate per line, inclusive or exclusive | Rate exists (`tax_rate_bp`); inclusive mode exists only for AU (`tax_mode`, migration 107) | Make inclusive/exclusive available to `GENERIC` orgs too, since most micro-businesses quote tax-inclusive prices |
| Locale formats | Partly (DD/MM/YYYY for AU) | Per-org locale: number grouping (lakh/crore `12,34,567`), decimal comma, Arabic-Indic digits, right-to-left layout for Arabic |
| Chat language | New (bookkeeper) | Reply in the language written; locale-aware amount and date parsing in code ([architecture §8](./conversational-bookkeeper-architecture.md#8-language-and-region-handling)) |
| Generic chart of accounts | Exists (one default chart) | A **micro-business chart**: fewer accounts, plain names ("Money in bank", "Money in hand", "People who owe us"), mapped to the same five types (rule 12) |
| Tax IDs | AU only (ABN) | A generic "tax number" field with optional per-pack validation |
| Owner reports | Exist as reports | Plain-language views ([strategy §3](./simple-books-strategy.md#3-what-the-owner-experiences)) |

## 3. What a region pack contains

A pack is a code module plus seed data, following `taxPacks/au.ts`. Rules are code so they are tested; rates and thresholds carry **effective-from dates** so a change in the law is a new row, not an edit.

| Component | Example (India) | Example (UAE) |
|---|---|---|
| Country defaults | INR, 1 April year start, `Asia/Kolkata`, `en-IN` / `hi-IN` | AED, 1 January, `Asia/Dubai`, `en-AE` / `ar-AE` |
| Chart of accounts template | Micro-business chart + GST input/output ledgers (CGST/SGST/IGST) | Chart + VAT input/output |
| Tax codes and rules | GST slabs, intra- vs inter-state split, composition scheme, exempt/nil | Standard 5%, zero-rated, exempt, out of scope, reverse charge |
| Tax ID validation | GSTIN (15 characters, checksum), PAN | TRN (15 digits) |
| Invoice legal requirements | "Tax invoice" fields, HSN/SAC codes, place of supply | "Tax invoice" fields, TRN of supplier |
| Prepared returns (figures, not filing) | GSTR-1 / GSTR-3B figures | VAT return boxes |
| E-invoicing hook | IRN/QR via the invoice registration portal, above a turnover threshold | National e-invoicing programme (phased) |
| Bookkeeper vocabulary | "GST", "bill", "UPI", "lakh", Hinglish examples in the eval set | "VAT", "TRN", Arabic examples |
| WhatsApp templates | English + Hindi | English + Arabic |
| Price region | Emerging | High |

**All facts in this table are *to verify*.**

## 4. Rollout tiers

| Tier | Countries | What the business gets | When |
|---|---|---|---|
| **0: Global** | Every country | Global core: books, owner reports, accountant view, any language, tax as a simple rate | Day one (M1) |
| **1: First packs** | **India** (GST), **UAE** (VAT + corporate tax), **UK** (VAT, Making Tax Digital), **Australia** (exists; needs source check and agent review) | Local tax codes, chart, invoice rules, prepared return figures | One pack at a time from M2 onwards, in pilot-demand order |
| **2: Next** | Nepal (VAT), Saudi Arabia (VAT + e-invoicing), Singapore (GST), New Zealand (GST), Malaysia, Philippines, Kenya, Nigeria | Same | After Tier 1, driven by accountant partners |
| **3: Partner-led** | United States (state sales tax), EU-wide VAT edge cases | Integrate a sales-tax engine rather than build one | Only on clear demand |

**How we choose the next pack:** paid accountant partners waiting in that country, then WhatsApp penetration, then tax complexity (where complexity makes a pack worth paying for), then build cost.

### Country notes (all *to verify*)

| Country | Key facts for the pack | Special handling |
|---|---|---|
| **India** | GST with CGST/SGST/IGST split by place of supply; composition scheme for small taxpayers; e-invoicing above a turnover threshold; TDS on some payments; FY April–March | Lakh/crore formatting; Hinglish and Hindi input; UPI as a money account kind |
| **UAE** | VAT 5%; corporate tax (9% above a threshold) for financial years from mid-2023, with small-business relief; e-invoicing being phased in | Arabic and RTL; many businesses are new to bookkeeping since corporate tax arrived; multi-currency (USD, INR) is common |
| **UK** | VAT 20% standard with reduced/zero rates; Making Tax Digital for VAT; MTD for Income Tax phased in for sole traders above income thresholds | Submission needs HMRC-recognized software: v1 prepares figures; filing via MTD API is a later, separately approved step |
| **Australia** | GST 10%; BAS; already built in Phase 49 | Needs the verification listed in [australia.md](./australia.md) before real use |
| **Nepal** | VAT 13%; PAN/VAT number; fiscal year runs Shrawan–Asar in the Bikram Sambat calendar (roughly mid-July to mid-July) | **BS calendar:** dates shown and parsed in BS, stored in Gregorian; fiscal periods generated from a BS↔AD table, not a fixed month/day |
| **Saudi Arabia** | VAT 15%; ZATCA e-invoicing (FATOORAH) mandatory in phases | E-invoicing integration is a prerequisite, not an add-on |
| **Singapore / NZ** | GST 9% / 15% | Simple packs; good English-language pilots |

## 5. Compliance posture

1. **We prepare; the accountant files.** v1 never lodges or files a return with any tax authority. We produce the figures, the working papers and the drill-down to source documents, as the AU pack does for the BAS ("AutoLedger prepares a BAS; it does not lodge one").
2. **Not tax advice.** The bookkeeper explains what it recorded in plain language and can say "this usually has GST". It never tells the owner what they owe as advice. Every prepared return shows "review with your accountant".
3. **Verify before shipping a pack.** Every pack ships only after (a) its rules are checked against the authority's own published guidance, with links recorded in the pack's doc, and (b) a qualified local accountant has reviewed the code mapping and a hand-worked answer key (the Phase 49i pattern).
4. **Filing integrations are separate, later decisions**, one per country (MTD, GST portal through a GSP, ZATCA). Each brings certification, liability and support obligations.
5. **E-invoicing** where it is mandatory (KSA; India above a threshold; UAE as phased) is a prerequisite for selling to affected businesses in that country, not an optional feature.

## 6. Data protection and residency

| Jurisdiction | Law (*to verify current status*) | Design response |
|---|---|---|
| India | Digital Personal Data Protection Act 2023 and its rules | Consent at sign-up, data-principal rights (export, delete), breach notice process; check for cross-border transfer restrictions |
| UAE | Federal PDPL; free-zone regimes (DIFC, ADGM) | Processing records; residency for specific sectors |
| UK / EU | UK GDPR / GDPR | DPA with sub-processors (model provider, WhatsApp, MoR); SCCs for transfers |
| Saudi Arabia | PDPL | Possible localization requirements; check before launch |
| Australia | Privacy Act 1988 | APP compliance |

**Hosting model:**
- **Start:** one deployment in one region, with model and messaging providers under DPAs. Choose the region by where the first paid pilots are.
- **Then:** a **cell per region** (e.g. India, EU/UK, Gulf). Each cell is a full AutoLedger deployment with its own Postgres; an organization is pinned to one cell at sign-up by its country, and a small global directory routes logins to the right cell. This keeps rule 1 (org_id scoping) unchanged inside each cell.
- **Always:** PII redaction before any model call (`redactionService.ts`); messages stored redacted; retention settings per org.

## 7. Go-to-market by region

| Region | Channel reality (*to verify*) | Accountant ecosystem | How we pay/collect | Price region |
|---|---|---|---|---|
| India | WhatsApp near-universal among small businesses | CAs and tax practitioners; GST compliance drives monthly contact | UPI AutoPay / Razorpay | Emerging |
| Nepal | WhatsApp and Viber common | Auditors and tax consultants | eSewa / Khalti, manual | Emerging |
| UAE / Gulf | WhatsApp dominant for business | Many new bookkeeping firms since corporate tax | MoR card | High |
| UK / EU | WhatsApp common; email still primary for business | Bookkeepers and practices on Xero/QuickBooks | MoR card | High |
| Australia | WhatsApp less dominant; SMS and email | BAS agents and tax agents | MoR card | High |
| SEA / Africa / LatAm | WhatsApp dominant in many markets | Varies | MoR + local rails | Middle / emerging |

## 8. What has to be built (outside the bookkeeper itself)

| # | Piece | Note |
|---|---|---|
| 1 | `organizations.country` (ISO-3166), separate from `region` (the pack) | A country without a pack maps to `GENERIC` |
| 2 | Per-org locale (number, date, digit system, direction) | Client formatting + bookkeeper parsing |
| 3 | Non-Gregorian fiscal periods | Explicit period table per year; BS↔AD conversion table for Nepal |
| 4 | Micro-business chart template + per-pack chart templates | Seeded at setup; plain-language names |
| 5 | Tax-inclusive mode for `GENERIC` | Generalize AU's `tax_mode` |
| 6 | Pack interface | Extract the common shape from `taxPacks/au.ts` (codes, validation, return builder, invoice rules, vocabulary) before writing a second pack |
| 7 | First Tier 1 pack | Chosen by pilot demand (§4) |
