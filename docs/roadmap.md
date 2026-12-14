# Build Roadmap & App Map

AutoLedger is **one product** — a full-suite accounting and bookkeeping application — with three modules: accounting, capture (the bill inbox) and inventory. It was built as a suite of separately chosen apps (LedgerCore, AP-Flow, StockLedger); [Phase 33](#phase-33-as-delivered) merged them. Phases 0–1 built the platform every module shares — identity, tenancy, RBAC. Phase entries below keep the app names they were delivered under; that is history, not the current structure.

Phases are sequential. Where a **Gate** is listed, do not start the gated work first — ask before reordering.

| Phase | Scope | Gate |
|---|---|---|
| **0 ✅ done** | Scaffold — see [Phase 0, as delivered](#phase-0-as-delivered) below | Blocks everything |
| **1 ✅ done** | Identity + tenancy — see [Phase 1, as delivered](#phase-1-as-delivered) below | Blocks everything below |
| **2 ✅ done** | Platform: app registry, chooser, app-scoped routing — see [Phase 2, as delivered](#phase-2-as-delivered) below | Blocks 3+ |
| **3 ✅ done** | LedgerCore — GL core — see [Phase 3, as delivered](#phase-3-as-delivered) below | Blocks 4+ |
| **4 ✅ done** | LedgerCore — live statements: P&L, balance sheet, fiscal periods with close/lock — see [Phase 4, as delivered](#phase-4-as-delivered) below | Needs 3 |
| **5 ✅ done** | Shared — CDC audit trail: `audit_logs` JSONB table, `OLD`/`NEW` snapshot triggers on every financial table across every app, actor + IP captured via `SET LOCAL`, plus the `verify:integrity` checker — see [Phase 5, as delivered](#phase-5-as-delivered) below | Blocked compliance claims until delivered |
| **6 ✅ done** | LedgerCore — bank reconciliation: CSV ingestion, the 40/30/30 confidence engine, ≥85 auto-reconcile, interactive approval queue — see [Phase 6, as delivered](#phase-6-as-delivered) below | Needs 4 |
| **7 ✅ done** | Shared — background jobs: `bullmq` + `ioredis`, Redis healthcheck, worker process, retry/DLQ policy, **plus financial-event webhooks** — see [Phase 7, as delivered](#phase-7-as-delivered) below | Blocks 10, 17 (also blocked two now-retired phases — see [Phase 29](#phase-29-as-delivered)) |
| **8 ✅ done** | LedgerCore — multi-currency FX engine: `fx_rates` table, realized FX gain/loss on settlement, period-end unrealized revaluation — see [Phase 8, as delivered](#phase-8-as-delivered) below | Needs 3, 7 |
| **9 ✅ done** | Platform — onboarding & data migration: resumable, skippable onboarding state per app, plus LedgerCore's way in for a business moving off another system — chart-of-accounts import and opening-balance import — see [Phase 9, as delivered](#phase-9-as-delivered) below | Needs 4 |
| **9.5 ✅ done** | Platform — the Document Vault: `/api/v1/documents`, org-scoped hash-named file storage, cross-app attachment links. A half-step — see [Phase 9.5, as delivered](#phase-95-as-delivered) below | Needs 2 · blocks 10 |
| **10 ✅ done** | AP-Flow — capture & extraction: local OCR with bounding boxes, **PII pixel masking**, Claude Vision → structured JSON with per-field confidence. Produces a draft; posts nothing. Upload and storage now come from 9.5 — see [Phase 10, as delivered](#phase-10-as-delivered) below | Needs 7, 9.5 |
| **11 ✅ done** | AP-Flow — mapping, review & posting: vendor→COA classification from history, tax split into `1180`, FX at invoice date, review-queue UI, one-click post into LedgerCore with document-hash stamping — see [Phase 11, as delivered](#phase-11-as-delivered) below | Needs 5, 8, 10 |
| **12 — removed** | **Phase 12** — FP&A Engine, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29](#phase-29-as-delivered) below. | — |
| **13 — removed** | **Phase 13** — ForecasterPro, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29](#phase-29-as-delivered) below. | — |
| **14 — removed** | **Phase 14** — UnitEcon, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29](#phase-29-as-delivered) below. | — |
| **15 — removed** | **Phase 15** — BoardDeck Automator, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29](#phase-29-as-delivered) below. | — |
| **16 — removed** | **Phase 16** — TaxGuard AI, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29](#phase-29-as-delivered) below. | — |
| **17** | LedgerCore — QuickBooks Online sync: OAuth 2.0, per-org token storage, journal entry push. **Deferred from 9 on 2026-09-10** — not dropped, see [Phase renumbering — 2026-09-10](#phase-renumbering--2026-09-10) | Needs 7 |
| **18 — removed** | **Phase 18** — the sandbox dataset, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29](#phase-29-as-delivered) below. | — |
| **29 ✅ done** | Platform — retire five apps: TaxGuard AI, FP&A Engine, UnitEcon, BoardDeck Automator and ForecasterPro (Phases 12–16) plus the Phase 18 sandbox dataset removed from the suite; LedgerCore, AP-Flow and StockLedger remain — see [Phase 29, as delivered](#phase-29-as-delivered) below | Needs nothing — a deletion phase |
| **19 ✅ done** | AP-Flow — automated intake: a second extraction/classification provider (Gemini, alongside Claude), posting rewritten onto a real LedgerCore bill, a confidence-gated auto-post, and direct upload from AP-Flow's own page — see [Phase 19, as delivered](#phase-19-as-delivered) below. **Google Drive folder intake, part of this phase's original scope, was deferred** — not dropped, delivered in Phase 19.2 below | Needs 7, 8, 9.5, 10, 11 |
| **19.1 ✅ done** | Platform — AI token/cost metering: a platform-level `ai_model_calls` table records every AP-Flow model call's tokens, latency and cost (when the model carries a verified price); per-document and per-organization usage visible over `GET /api/v1/ai-usage` — see [Phase 19.1, as delivered](#phase-191-as-delivered) below | Needs 7, 10, 19 |
| **19.2 ✅ done** | AP-Flow — Google Drive folder intake: per-org OAuth 2.0 + PKCE Drive connection, polled every 5 minutes, files imported once each through the same pipeline direct upload uses — the item Phase 19 deferred — see [Phase 19.2, as delivered](#phase-192-as-delivered) below. **Superseded by Phase 19.3 below** |
| **19.3 ✅ done** | Platform — Drive folder intake promoted off AP-Flow: service-account authentication (no consent screen, no refresh-token expiry) alongside the retained OAuth path, many folders per org each purposed `VENDOR_BILL` or `BANK_STATEMENT` and routed to AP-Flow or LedgerCore through a rule-16 dispatcher, a ~60-second poll with a real incremental cursor — see [Phase 19.3, as delivered](#phase-193-as-delivered) below | Needs 6, 7, 9.5, 10, 11, 19, 19.2 |
| **19.4 ✅ done** | AP-Flow — duplicate-content capture: a repeat capture of identical bytes (a renamed re-upload, or two Drive files with the same content) now lands as a visible, reviewable `DUPLICATE` row instead of being silently absorbed into the original registration — see [Phase 19.4, as delivered](#phase-194-as-delivered) below | Needs 10, 19, 19.3 |
| **24 ✅ done** | LedgerCore — payment terms, item catalogue, party import: a selectable, org-owned payment-terms catalogue that derives an invoice/bill due date instead of one typed by hand; a product/service catalogue lines can be picked from; the staged migration importer (Phase 9b) extended with `CUSTOMERS`/`VENDORS` kinds — see [Phase 24, as delivered](#phase-24-as-delivered) below | Needs 3.8, 3.9, 9b |
| **25 ✅ done** | LedgerCore — customer & vendor accounts: a per-party subsidiary ledger under the AR/AP control accounts (no GL account per party), open items, and a rule refusing manual/bank-line journals to a control account — see [Phase 25, as delivered](#phase-25-as-delivered) below | Needs 3.8, 3.9, 6.1, 8 |
| **26 ✅ done** | LedgerCore — credit notes (AR) and debit notes (AP): correcting documents that reference their original, auto-apply to it, can leave unapplied credit as a negative open item, and settle documents alongside payments; a fourth, "returns & adjustments" month in `walkthrough/` — see [Phase 26, as delivered](#phase-26-as-delivered) below | Needs 3.8, 3.9, 4, 6, 8, 25 |
| **27 ✅ done** | Platform — choosing apps: a newly registered organization picks the apps it uses on a post-sign-up picker; the chooser shows only those; Account → Apps adds or removes them (dependency-checked via `requires` in the registry); Account shows account-created, organization-created and joined dates — see [Phase 27, as delivered](#phase-27-as-delivered) below | Needs 1, 2, 9a |
| **28 ✅ done** | StockLedger — a new, eighth app for inventory & warehousing: industry starting catalogues, custom item/serial attributes, configurable item codes, QR labels, perpetual moving-average/specific-identification valuation — see [Phase 28, as delivered](#phase-28-as-delivered) below | Needs 1, 2, 9a |
| **30 ✅ done** | LedgerCore + platform — organization profile (address, contact, logo), a template-based invoice document renderer shared by the real invoice page and a new split-pane editor, and three more LedgerCore settings tabs (Financial, Chart of accounts, Conversion balances) over existing endpoints — see [Phase 30, as delivered](#phase-30-as-delivered) below | Needs 1, 3.5, 3.8, 4, 9, 9.5 |
| **31 ✅ done** | Client-only — a workspace UI/UX redesign: a design-token rewrite and a three-way light/dark/system theme, collapsible sidebars with a mobile drawer, a redesigned top bar (app switcher, search, theme toggle, user menu), a footer, a `⌘K` command palette, a shared `Menu`/`TabBar`/`PageHeader`/`StatTile`/`EmptyState` component library, and a dashboard/settings visual pass — see [Phase 31, as delivered](#phase-31-as-delivered) below | Needs 2, 27, 28, 30 |
| **32 ✅ step 1 done** | LedgerCore + StockLedger — one product master and perpetual inventory that posts to the GL: LedgerCore's `items` becomes **Products & Services** (`SERVICE` / `NON_INVENTORY` created in LedgerCore; `INVENTORY` created in StockLedger, which creates the linked product); a bill line for an inventory product receives stock, an invoice line issues it and posts cost of sales, voids reverse both, manual stock movements post journals, and a sixth integrity check reconciles stock to the GL — see [Phase 32, as delivered](#phase-32-as-delivered) below | Needs 24, 28, 31 |
| **33 ✅ done** | Platform, all modules — **one product**: LedgerCore, AP-Flow and StockLedger merged into AutoLedger. One shell, sidebar, dashboard, setup wizard (inventory an optional last step) and settings hub; the app chooser, `/welcome` picker, app switcher and per-org app selection removed; flat client routes with permanent `/app/<slug>/…` redirects (printed QR labels); API collapsed to `/api/v1/*`, `/api/v1/inventory/*`, `/api/v1/capture/*`; code folders `accounting/`, `capture/`, `inventory/`; frozen provenance tags in `config/modules.ts`; migration `073` — see [Phase 33, as delivered](#phase-33-as-delivered) below | Needs 32 |
| **34 ✅ done** | Accounting — automation rules: **bank rules** (a saved pattern settles a matching bank line by posting a journal entry, on import or on demand, deterministic matching, a document suggestion always wins) and **recurring documents** (an invoice, bill or manual journal entry becomes a template a background sweep turns into the next occurrence exactly once per due date, with optional auto-reverse for a recurring journal); migrations `074`, `075` — see [Phase 34, as delivered](#phase-34-as-delivered) below | Needs 6.1, 7, 3.8, 3.9, 25 |
| **35a ✅ done** | Accounting + inventory — inventory ties out to the general ledger: every inventory account becomes a real control account (Σ stock movements = Σ GL lines, integrity check #7), a value-only `RECLASS_OUT`/`RECLASS_IN` movement pair moves an item's value between GL accounts whenever its mapping changes, `GET /inventory/valuation` + `POST /reconcile/true-up`/`reconcile/reclass`/`items/link-all`, a settings UI for the four inventory posting accounts, and manual receipts/issues gain a `purpose`/`expenseAccountId` so a count gain or a consumption issue posts to the right account; migration `076` — see [Phase 35a, as delivered](#phase-35a-as-delivered) below | Needs 25, 32, 5 |
| **36 ✅ done** | Accounting — CSV import throughout: one importer registry with column mapping, templates and a step wizard (36a), products and tracked items with opening stock (36b), manual journals (36c), invoices and bills with draft/post and conversion mode (36d); migration `078` — see [Phase 36a, as delivered](#phase-36a-as-delivered) and the steps after it | Needs 9b, 24, 32 |
| **37 ✅ done** | Platform — several organizations per user: add an organization (its own setup wizard), switch from a top-bar menu, login opens the last-used one, leave; invitations by email + role through a copyable link (accepting needs the link and the matching signed-in email), registering from an invite, member role changes and removal with an "at least one OWNER" invariant; migration `079` — see [Phase 37, as delivered](#phase-37-as-delivered) below | Needs 1, 3.5, 33 |
| **38a ✅ done** | Platform — user settings vs organization settings: `/account` becomes user-only (profile, change password, sessions with sign-out-others, your organizations), organization profile and members move under `/settings`; session id across rotation and revocation tombstones; migrations `080`, `081` — see [Phase 38a, as delivered](#phase-38a-as-delivered) below. 38b (email via Brevo) and 38c (custom roles and permissions) follow | Needs 37 |
| **38b ✅ done** | Platform — real email through Brevo (free, `fetch`, no SDK) via a transactional outbox drained by the worker: invitations, password reset, email verification, change of sign-in email, organization sender name and reply-to, and per-user notification preferences (bill awaiting approval, invitation accepted); Mailpit for local inboxes; migration `082` — see [Phase 38b, as delivered](#phase-38b-as-delivered) below | Needs 7, 37, 38a |
| **38c ✅ done** | Platform, all modules — custom roles: a ~60-key `area.action` permission catalogue with tiers from which the four built-in roles are derived; every authenticated route gated by `requirePermission`/`allowAnyMember` (proven route-for-route equivalent for built-ins), resolved from the database per request; org-defined roles with a checkbox editor; no-escalation rules; permission-aware navigation; migration `083` — see [Phase 38c, as delivered](#phase-38c-as-delivered) below | Needs 37, 38a |
| **49 ✅ done** | The Australian edition: region, GST codes, BAS, tax invoices, ABN, ABA, TPAR — [australia.md](australia.md). Slices 49a–49i, one commit each; see [Phase 49, as delivered](#phase-49-as-delivered) | Needs 45, 46a, 48 |
| **47 ✅ done** | Accounting — business snapshot: `GET /reports/business-snapshot` (performance, position, seven integer-bp ratios against the prior period, AR/AP aging, 12-month trend; CSV/XLSX/PDF export), a Recharts report page and four dashboard health tiles, and an optional `accounts.balance_sheet_class` override (migration `104`). Phases 39–46 have their own "as delivered" sections below. |

### Proposed, not built: Simple Books (2026-12-14)

A proposed change of direction: accounting for owners who don't know debits and credits, recorded by a chat bookkeeper (in-app, WhatsApp, embeddable widget), with their accountant reviewing. **Nothing below is built, approved or numbered.** A phase number is assigned only when work starts. Strategy: [simple-books-strategy.md](simple-books-strategy.md) · architecture: [conversational-bookkeeper-architecture.md](conversational-bookkeeper-architecture.md) · pricing: [pricing-and-billing.md](pricing-and-billing.md) · regions: [regional-strategy.md](regional-strategy.md).

| Milestone | Scope | Gate |
|---|---|---|
| **M0** | Amend hard rule 14 for a second LLM module (master-plan D3); intent schema; posting rules as pure, table-tested functions; eval set v1 | Owner sign-off on the rule 14 change |
| **M1** | Bookkeeper module, in-app chat: sale, receipt, expense, payment, query, undo; confirm every transaction | Needs M0 |
| **M2** | Full intent catalogue incl. a money-movement service; accountant review queue; auto-post policy; subscription billing in parallel | Needs M1 |
| **M3** | WhatsApp channel (pattern ported from nexus) | Needs M2; Meta business verification |
| **M4** | Embeddable widget | Needs M2 |
| **M5** | Voice notes; bill photos through capture; summaries | Needs M3 |

**Phase 18 is numbered after 17 but applied before it** — 17 stays deferred; migration numbers and phase numbers both simply follow build order from here, not a fixed sequence decided in advance. This is the first phase of the suite's second stage — showcase, integrate, guide, automate — laid out in full in the strategic plan that opened it. Phase 19 delivered the AP-Flow slice of that plan's "multi-provider AI layer" theme; Phase 19.1 (AI usage metering), 19.2 (Google Drive intake), 19.3 (that intake promoted to the platform) and 19.4 (duplicate-content capture, a bug found through 19.3's own real-world use) delivered the rest of the "automations" theme's AP-Flow slice, as half-steps rather than a renumbering. Phases 20–23 (a verification sweep, app enablement and cross-app connections, an in-app help center, and the remainder of the automations theme beyond AP-Flow) **keep their reserved names and stay unstarted** — Phase 24 is a direct feature request (payment terms, an item catalogue, a party importer, UI corrections), outside that strategic sequence, and takes the next free number rather than colliding with 20–23, the same reasoning that let Phase 18 jump ahead of 17.

**Integration tests are not a phase.** They start in Phase 1 and grow with every module — see [testing.md](testing.md).

Three surviving apps have a spec detailed enough to warrant its own file: [accounting.md](accounting.md) (Phases 3–4, 6, 8, 9b, 17), [capture.md](capture.md) (Phases 10–11), and [inventory.md](inventory.md) (Phase 28). Each carries the full feature scope, a checkbox ladder, and per-phase acceptance criteria. This table stays the index; those files hold the detail. Five further spec files — `fpa-engine.md`, `forecaster.md`, `unitecon.md`, `boarddeck.md`, `taxguard.md` — were deleted in Phase 29 along with the apps they described; see [Phase 29, as delivered](#phase-29-as-delivered).

---

## Phase 0, as delivered

The stack boots and browser → Express → PostgreSQL is connected. No business functionality exists.

**Landed:**

- `server/` — Express 5 + TypeScript, layer-first (`controllers/`, `services/`, `routes/`, `middleware/`, `db/`, `config/`, `utils/`, `__tests__/`)
- Strict TS config, plus `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax` and friends that `strict` does not include. `tsconfig.json` type-checks; `tsconfig.build.json` emits
- `pg` Pool singleton with an idle-client `error` listener
- Fail-fast environment parsing that reports every missing variable at once
- `errorHandler` + `notFoundHandler`; `ApiError` as the one client-visible error type
- `GET /api/v1/health` — a real `SELECT 1`, `200`/`503`
- Graceful shutdown on `SIGTERM`/`SIGINT`: stop accepting, evict idle keep-alive sockets, drain, `pool.end()`, forced exit after 10s
- `client/` — React 19 + Vite 8, typed API layer in `src/services/fetchServices.ts`, a status page proving the three tiers
- Vitest with `globals: true`; 4 tests passing (3 unit on app wiring, 1 integration against real Postgres)
- `docker-compose.yml` reduced to `postgres` + `redis`; `JWT_SECRET` deleted
- Strays removed: root `package.json`, `_metadata.json`

**Deliberately changed from the original Phase 0 scope:**

| Planned | Actual | Why |
|---|---|---|
| `server/Dockerfile`, `client/Dockerfile`, `entrypoint.sh` | Not built. Docker runs Postgres + Redis only; app processes run on the host | Dev-loop speed and native file watching. See [development.md](development.md#why-not-full-docker). Containerising the app belongs with deployment, where a multi-stage production image — not a dev image with a source mount — is the real requirement |
| `entrypoint.sh` runs migrations + full test suite before boot | Not simulated | Its real home is CI, which is not set up yet. Tests are run manually with `npm test` |
| `git init` + first commit | Already a git repo with history | Done before Phase 0 started; the reset predates it |

**Also not built, and not owed until later:** `react-router-dom` (Phase 1, with the second page), `utils/money.ts` (Phase 3, with the first money column), `types/express.d.ts` and `req.user` (Phase 1), the migration runner and `npm run migrate` / `db:reset` (Phase 1).

---

## Phase 1, as delivered

You can register, sign in, stay signed in across reloads, switch organizations, and see a dashboard of real data. The tenancy boundary is enforced and tested.

**Landed:**

- Migration runner (`db/migrate.ts`) — sorted application, per-file transaction, `schema_migrations` ledger, session-level advisory lock, filename/gap validation, and a **SHA-256 checksum guard that refuses to run when an applied migration has been edited**. Plus `db/reset.ts`, `npm run migrate`, `npm run db:reset`
- `001_organizations_and_users.sql` — `organizations`, `users`, `organization_members`, `refresh_tokens`, the shared `set_updated_at()` trigger, `UNIQUE (LOWER(email))`, role and currency CHECKs, FK indexes
- `authService` (all SQL) — register in one transaction with `ON CONFLICT` slug allocation, login with a dummy-hash timing equaliser, refresh rotation via `DELETE … RETURNING` with reuse detection and family invalidation, switch-org, logout
- `middleware/auth.ts` (token-only, no DB round trip) and `middleware/rbac.ts` (`requireRole`)
- `utils/jwt.ts`, `utils/cookies.ts`, `utils/validate.ts` (hand-rolled, no zod), `utils/requireUser.ts`, `types/express.d.ts`
- `/api/v1/auth` (6 routes) and `/api/v1/organizations` (2 routes) — see [api.md](api.md)
- Client: `react-router-dom`, `AuthContext` (three-state machine), `OrgContext`, `ProtectedRoute`, `AppLayout` + `OrgSwitcher`, login/register/dashboard/404 pages, single-flight `fetchWithAutoRefresh`
- **91 server tests** (up from 4) including the cross-tenant isolation suite, and **12 client tests** — the client had no runner before this phase

**Deliberately changed from the original Phase 1 scope:**

| Planned | Actual | Why |
|---|---|---|
| `GET /auth/refresh` | `POST /auth/refresh` | Rotation is state-changing, and `SameSite=Lax` still sends cookies on a top-level cross-site navigation — a `GET` would be a logout-CSRF hole |
| `register` seeds the chart of accounts | Deferred to Phase 3 (was Phase 2 before the platform layer was inserted) | `accounts` belongs to LedgerCore, not the platform. LedgerCore's first phase inherits a backfill obligation |
| `refresh_tokens.token` | `refresh_tokens.token_hash` | A dump of the table must not yield usable sessions |
| — | Added `GET /organizations/members` | Phase 1 otherwise has no org-scoped table, so the mandatory cross-tenant isolation test would have had nothing to test and `rbac.ts` nothing to guard |

**Known gaps, deliberate:** no email verification (columns exist, nothing writes them); a revoked membership stays effective for up to 15 minutes, which is the trade the short access-token TTL buys ([architecture.md](architecture.md)).

---

## Phase 2, as delivered

AutoLedger's post-login landing page is now an app chooser, not a single dashboard. `AppLayout` was renamed `PlatformLayout` and now hosts two things: the chooser at `/`, and a per-app shell (`AppShell`) mounted at `/app/:appSlug`. The old dashboard content (identity, organization, membership, session) moved to `/account` — it is suite-level, not app-level, and does not belong on either the chooser or inside an app.

**Landed:**

- `server/src/config/apps.ts` — the static app registry, `as const satisfies readonly AppDefinition[]`, one entry per app in the [App map](#app-map) below
- `GET /api/v1/apps` — authenticated, not role-gated; returns the registry as-is (no per-org entitlement yet)
- Client: `apps/registry.ts` (slug → element, for route wiring only — display data comes from the API), `useActiveApp` hook, `AppChooserPage` at `/`, `AppShell` at `/app/:appSlug`, `AccountPage` at `/account` (renamed from `DashboardPage`)
- Nothing under any app slug has features yet. `AppShell` renders a header and an empty outlet for `ledger-core` (the only `'building'` app); every other slug redirects back to `/`

**Deliberately changed from the original module-based roadmap:**

The roadmap through Phase 15 used to describe one ERP with modules (inventory, procurement, MRP, payroll, QMS, CRM, EAM) all posting into a shared GL. That plan is replaced by the [App map](#app-map) below — seven separate portfolio applications, each demonstrating a different accounting or engineering skill, sharing one identity/tenancy platform and (for LedgerCore specifically) one GL. See [Dropped from scope](#dropped-from-scope).

**LLM integration is no longer out of scope.** The previous ruling ("Do not add an LLM dependency, API key, or provider SDK without an explicit decision recorded here first") is reversed by this entry: TaxGuard AI (Phase 13 at the time, **now Phase 16**) requires RAG over `pgvector` and an LLM/embeddings SDK. The decision is recorded here, as that ruling required. It was widened to a second app on 2026-09-01 — see [Phase renumbering](#phase-renumbering--2026-09-01).

**No migration in this phase.** The app registry is a static code list, not a database table — there is no per-org entitlement to persist yet. If entitlement becomes real (e.g. a paid tier that unlocks specific apps), it becomes a migration then, not now.

---

## Phase 3, as delivered

LedgerCore has a general ledger. You can see a seeded chart of accounts, post a balanced journal entry, reverse it, and read a trial balance that proves the books balance — and an unbalanced entry cannot be written by *anything*, including raw SQL.

**Landed:**

- `002_ledger-core_accounts.sql` — `accounts` with a self-referencing `parent_id` (the chart is a tree), `is_postable` separating header rollups from leaves, `UNIQUE (org_id, code)`
- `003_ledger-core_backfill_chart.sql` — the default chart for every organization that had none, paying the backfill debt Phases 1–2 accrued
- `004_ledger-core_journals.sql` — `journal_entries` and `ledger_lines`, plus **five triggers**: two `DEFERRABLE INITIALLY DEFERRED` constraint triggers enforcing the balance invariant at `COMMIT`, a `BEFORE INSERT` guard rejecting postings to header accounts or to another tenant's account, and two `BEFORE UPDATE OR DELETE` triggers making posted rows immutable with SQLSTATE `0A000`
- The **44-account default chart** (34 postable leaves, 10 headers), seeded inside `register`'s existing transaction and including the tax and FX accounts Phases 8 and 11 will need — so neither inherits a backfill of its own
- `utils/money.ts` — the branded `Cents` type with a checked constructor, and the `pg` `BIGINT`-string parser. `as Cents` appears in that file and nowhere else
- `zod` adopted for LedgerCore, with a new `src/schemas/` layer and `utils/parseBody.ts` bridging zod errors to `ApiError(400)`. Phase 1's hand-rolled `utils/validate.ts` still serves `/auth` — an addition, not a rewrite
- `/api/v1` — accounts (4 routes), journals (4, including `POST /:id/reverse`), reports (trial balance). See [api.md](api.md)
- `express-rate-limit` on `/auth/login` and `/auth/register` — **debt carried since Phase 1, now paid**
- Client: Tailwind v4 + `lucide-react`, and LedgerCore's first three pages under `Pages/`
- **191 server tests** (up from 95) and **27 client tests** (up from 15), including `__tests__/accounting/ledgerConstraints.test.ts`, which bypasses the service entirely and asserts the *database* rejects unbalanced and mutated rows

**Deliberately changed from the original Phase 3 scope:**

| Planned | Actual | Why |
|---|---|---|
| `journal_entries.updated_at` | Dropped | The row is immutable, so the column could only ever equal `created_at`. Dead scaffolding implying a capability the table does not have |
| `journal_entries.org_id ON DELETE CASCADE` | `ON DELETE RESTRICT` | You cannot delete an organization that has posted journals. Correct accounting, and the only way cascade and the immutability trigger can coexist — a cascade would abort inside the trigger instead of failing cleanly at the parent |
| Currency columns in Phase 8 with the FX engine | Written from Phase 3 | The *engine* can wait; the *columns* cannot. Once a line exists without its native amount and rate, that information is unrecoverable |
| One trigger enforcing the balance | Two | A trigger on `ledger_lines` never fires for an entry with **no** lines, and "debits equal credits" is vacuously true of nothing. A second deferred trigger on `journal_entries` closes it |
| `MIGRATION_FILENAME` regex unchanged | Widened to allow `-` | `/^(\d{3})_[a-z0-9_]+\.sql$/` rejected `002_ledger-core_accounts.sql` — the app-tagged convention [schema.md](schema.md) mandates. Found before writing any migration |
| `pg` default `DATE` parsing | Global type parser returning a string | `pg` parses `DATE` at local midnight; `.toISOString()` then shifted every accounting date back a day at UTC+05:30. A `DATE` is a calendar fact, not an instant |

**Known gaps, deliberate:** the trial balance is the only report — P&L and balance sheet are Phase 4, along with fiscal periods, so nothing yet prevents posting into a closed month. Rate limiting is per-IP only, which a distributed attacker defeats; per-account tracking needs a shared store, which Redis (available since Phase 7) could back, but the limiter has not been rewired to use it — see [Phase 7, as delivered](#phase-7-as-delivered)'s "Deliberately not built" for why. The FX columns exist but every line is written at rate 1 in the org's base currency until Phase 8. `created_by` is recorded on every entry but there was no audit trail yet at this point in the build — that gap is closed by [Phase 5, as delivered](#phase-5-as-delivered), below.

---

## Phase 3.5, as delivered

LedgerCore has a front door. A user who registers and picks LedgerCore for the first time is walked through a one-time onboarding wizard — workspace name, legal name, industry, base currency, fiscal year start, books start date, an optional cash account — and lands on a dashboard instead of a bare chart of accounts. The chart-of-accounts/journals/trial-balance tab strip is replaced by a sidebar with room for Reports and Settings.

**This is a half-step, not a renumbering.** It slots between the delivered Phase 3 and the unstarted Phase 4, and it changes no phase number anywhere in this document. Phase 4 is unaffected and unstarted: **no `fiscal_periods` table, no period close/lock, no posting-into-a-closed-period guard, no P&L, no balance sheet exist after this phase.** This phase stores a fiscal-year *setting*, consumed by report queries in application code — it creates no period rows and enforces no lock.

**Landed:**

- `005_ledger-core_settings.sql` — `ledger_settings` (one row per organization, keyed by `org_id`), and a composite `UNIQUE (org_id, id)` on `accounts` so `ledger_settings.cash_account_id` carries a **composite FK** `(org_id, cash_account_id) → accounts (org_id, id)` — a cross-tenant cash account is rejected by the database, not only by a service check. See [study/postgresql/composite-foreign-keys-for-tenancy.md](../study/postgresql/composite-foreign-keys-for-tenancy.md)
- `settingsService` — `getSettings` (a missing row means "not onboarded," never a 404), `completeOnboarding` (one transaction, idempotent — resubmitting overwrites rather than erroring), `updateSettings` (refuses to write until onboarding has completed once)
- `organizationService.updateOrganization` — new, takes an optional transaction client so `completeOnboarding` can write the organization's name and base currency in the same transaction as its LedgerCore settings
- **The base-currency lock**: changing `baseCurrency` once any `ledger_lines` row exists is rejected with `422` — those rows are immutable and stamped with their currency at write time, so a retroactive change would silently invalidate every posted line
- `dashboardService.dashboardSummary` — position (assets/liabilities/equity/cash/`currentEarningsCents`/`equationHolds`), year-to-date and month-to-date performance, a 6-point gap-filled trend, recent entries, and the integrity check, aggregated from raw `ledger_lines` on every request via `FILTER`-clause aggregates and a `generate_series` scaffold — see [study/postgresql/aggregating-a-ledger.md](../study/postgresql/aggregating-a-ledger.md). **No summary table**, same rule as the trial balance
- `/api/v1/settings` (3 routes) and `GET /api/v1/reports/dashboard`; `PATCH /api/v1/organizations` (new, platform-layer — organization name and base currency are platform fields, not LedgerCore ones)
- Client: `LedgerCoreSidebar`, `LedgerSettingsContext`, an onboarding wizard (`OnboardingPage`, 3 steps, discriminated-union step state), `DashboardPage` with a hand-rolled inline-SVG `TrendChart` (no charting library — rule 14), `SettingsPage`, and `ReportsPage` (trial balance live, P&L/balance sheet honestly marked "Phase 4," not linked to a stub)
- **230 server tests** (up from 191) and **41 client tests** (up from 27), including both modules' cross-tenant isolation suites

**Deliberately changed from the original plan:**

| Planned | Actual | Why |
|---|---|---|
| `ON DELETE SET NULL` on the composite cash-account FK | `ON DELETE RESTRICT` | A composite FK's `SET NULL` nulls every column in the key, including `org_id` — this table's `NOT NULL` primary key. `RESTRICT` never fires in practice since `accounts` rows are never deleted |
| Onboarding fields on `ledger_settings` | `organizationName`/`baseCurrency` stay on `organizations`, edited via `PATCH /organizations` | Both are platform fields per the platform/app split ([architecture.md](architecture.md#product-structure)); the wizard still collects them in one UI, but `completeOnboarding` writes them through `organizationService` on the same transaction client |

**Known gaps, deliberate:** the dashboard's `position` is not the Phase 4 balance sheet — `equationHolds` checks `assets = liabilities + equity + currentEarningsCents` rather than exposing a true balance sheet, because current-period earnings have to be folded in by hand until Phase 4's live statements land. The cash tile is `null` until an organization configures a cash account; nothing infers one by account code. Base currency can only ever be locked, never unlocked — there is no path back to "no postings yet."

**UX revision, 2026-09-03:** the suite header no longer wraps an app; `AppShell` became `AppFrame` + `AppTopBar`, the LedgerCore sidebar became a grouped full-height rail, the dashboard's position figures became links into a client-side `?type=` trial-balance filter, and the trend chart gained a hover readout. **No phase renumbering; Phase 4 remains unstarted.** See [architecture.md § Current](architecture.md#current-verified-2026-09-04-after-phase-6) for the file-level delta.

---

## Phase 3.6, as delivered

A second half-step, like 3.5. It slots between the delivered Phase 3.5 and the unstarted Phase 4, and changes no phase number anywhere in this document. **No migration** — the journal register, the account ledger, and the chart-wide balance rollup are all served by tables and indexes Phase 3 already built.

**Landed:** `GET /journals` gains server-side filters (`from`/`to`/`accountId`/`sourceType`/`q`) with a shared count/page predicate builder and a stable pagination tiebreaker; each entry now carries the posting user's name/email, a `reversedByEntryId` pointer, and both totals. `GET /accounts/:id/ledger` — a postable account's opening balance, running-balance transaction history (a window function over the full filtered set, correct across pages), period totals, and closing balance; header accounts are refused with `422`. `GET /accounts/balances` — own and subtree-rollup balance per account via a descendant-walking recursive CTE. Client: the former single journal-entry page split into a register, a posting page, and a detail page; a new account-ledger page; balances and ledger links added to the chart of accounts. Full detail and acceptance criteria: [ledger-core.md § Phase 3.6](accounting.md#phase-36--journal-register--account-ledger).

**Known gaps, deliberate:** no sequential entry number — the register shows the first 8 characters of the entry's uuid. A header account's balance rolls up but its transaction list does not; there is no rolled-up ledger view for a header. No CSV/PDF export.

---

## Phase 3.7, as delivered

A third half-step, client-only. **No migration, no new server route, no new dependency** — every endpoint this phase's UI calls already existed after Phase 3.6.

**Landed:** the journal register (`JournalsPage`) gains a per-row Actions column — View, Duplicate, Reverse — replacing the date cell's link; Reverse is offered only on an entry that is neither a reversal nor already reversed, mirroring `JournalDetailPage`'s existing `canReverse` rule exactly, since the two surfaces must agree about which entries are correctable. There is still no edit and never will be — rule 6 and migration 004's `BEFORE UPDATE OR DELETE` trigger both forbid it — so Duplicate is the substitute: it opens the post form at `journals/new?copyFrom=<id>`, which seeds the date, description and lines from the copied entry once (an effect with a `seeded` latch, not a live binding — see [study/react/routing-nested-and-dynamic-segments.md § one-shot seed](../study/react/routing-nested-and-dynamic-segments.md#a-query-parameter-as-a-one-shot-seed-not-a-source-of-truth)) and then lets the form behave exactly as if typed from blank. The trial balance's account name and the account ledger's Reference cell are both now links — into that account's ledger, and into the journal entry a line was posted in, respectively — closing the navigation loop chart → ledger → entry → account. The chart of accounts gained a create form (`NewAccountForm`, a new component) reachable from a header button and, when the chart is empty, a dedicated "Create the first account" prompt; it posts to the already-existing `POST /accounts` and the chart refetches on success rather than splicing the new account into local tree state.

**Deliberately not built:** client-side role gating on any of the above. Every action is shown to every member; the server's `requireRole` is the only enforcement, and a `403` renders inline. Adding gating later means threading `OrgProvider` through several presently-provider-free test files — a deferred cost, not an oversight.

**Tests:** 13 cases added to `ledgerCoreJournals.test.tsx` (register actions, `?copyFrom=` seeding), 1 to `ledgerCoreAccountLedger.test.tsx`, a new `ledgerCoreTrialBalance.test.tsx` (2 cases), and 5 to `ledgerCoreAccounts.test.tsx` — 79 client tests total. Server suite unchanged at 280, confirming no server code moved.

---

## Phase 3.8, as delivered

A fourth half-step, following the 3.5/3.6/3.7 lineage. **Renumbers nothing** — Phase 4 (live statements, fiscal periods, the AR/AP subledger *report*) remains entirely unstarted after this phase. Two pieces of scope, planned and delivered together: the navigation/confirmation fixes the 3.5–3.7 UI had been missing, and LedgerCore's first accounts-receivable source document, sales invoicing.

**Navigation & confirmation (client-only):** reversing a journal entry — from the register or the detail page — now opens a `ConfirmDialog` (a hand-rolled `role="dialog"` component, not `window.confirm`, which is untestable in jsdom and blocks the event loop) before the API call fires; the same dialog gates issuing and voiding an invoice. Every drill-down page (`JournalDetailPage`, `NewJournalEntryPage`, `AccountLedgerPage`, `InvoiceDetailPage`, `NewInvoicePage`) gained a `BackLink` as its first element. A journal line's account **name**, not only its code, now links into that account's ledger. The chart of accounts' header rows are collapsible (`ChevronDown` toggle, `aria-expanded`), starting fully expanded.

**Migrations `006`–`010`:** `006` adds `organizations.tax_number`/`business_number` (platform fields, edited via the existing `PATCH /organizations`). `007` adds `ledger_invoice_settings` (numbering, defaults, branding — no seed row, same "absence means unconfigured" posture as `ledger_settings`). `008` adds `customers`. `009` adds `invoices`/`invoice_lines` plus two immutability triggers — one absolute (`invoice_lines`, once its parent leaves `DRAFT`), one with a single carve-out (`invoices`' `ISSUED -> VOID` transition, verified by a `to_jsonb` row-diff so only `status`/`voided_at`/`void_journal_entry_id` may move). `010` is a same-phase guardrail-review follow-up adding the `(org_id, invoice_id)` scope index `invoice_lines` was missing. Full detail: [schema.md § Phase 3.8](schema.md#phase-38--navigation-fixes--sales-invoicing-ledgercore--applied).

**`journalService` gained `createEntryOnClient`/`reverseEntryOnClient`** — the same posting and reversal logic as `createEntry`/`reverseEntry`, minus the `BEGIN`/`COMMIT`/`ROLLBACK`, taking the caller's own transaction client. This is what lets `invoiceService.issueInvoice`/`voidInvoice` post a real journal entry inside the *invoice's* transaction rather than a separate one — a document and its GL posting commit together or not at all (rule 5). `invoiceService` never writes `journal_entries`/`ledger_lines` directly.

**`utils/money.ts` gained `scaleCents`** — money × a rational factor (basis points, thousandths), exact `BigInt` arithmetic, half-up rounding — the only new money-arithmetic path this phase introduces. Line tax is computed per line and summed into the header, never computed once on a pre-summed subtotal, so a mixed-tax-rate invoice stays correct.

**`/api/v1/customers`** (4 routes), **`/api/v1/invoices`** (7 routes, including `POST /:id/issue` and `POST /:id/void`), **`/api/v1/settings/invoicing`** (2 routes). Full detail: [api.md](api.md). An invoice is a sales document, always in the organization's base currency (a different currency needs the Phase 8 FX engine); issuing allocates a number via a locked counter row (see [study/postgresql/gapless-numbering-and-counters.md](../study/postgresql/gapless-numbering-and-counters.md)) and posts one balanced entry — debit the receivable account, credit each distinct revenue account for its net, credit the tax account for the tax total if any. `PATCH`/`DELETE` on an invoice are legal only on a `DRAFT` (nothing posted yet); an `ISSUED` invoice's only correction is `POST /:id/void`, mirroring `POST /journals/:id/reverse`.

**Client:** a `Create` menu (`+`) in the LedgerCore rail, jumping to a new invoice/journal entry/customer/account. `InvoicesPage` (register), `NewInvoicePage` (draft create/edit, one page for both), `InvoiceDetailPage` (a printable document — `@media print` hides chrome — honoring the invoice settings' disclosure and branding choices), `CustomersPage`, `InvoiceSettingsPage`, and a two-tab `SettingsTabs` strip shared between `SettingsPage` (organization) and `InvoiceSettingsPage` (invoicing).

**Tests:** **340 server tests** (up from 280) across `organizations.test.ts`, `invoiceSettings.test.ts`, `customers.test.ts`, `invoices.test.ts`, and `invoiceConstraints.test.ts` (the raw-SQL, bypass-the-service suite proving the immutability triggers hold independently, mirroring `ledgerConstraints.test.ts`) — each module carrying its own cross-tenant isolation cases. **94 client tests** (up from 84).

**Deliberately not built:** a `PAID` status or any cash-receipt/payment document — an issued invoice's receivable never clears except by voiding, and the UI says so explicitly. No AR aging, no AR subledger report, no PDF export, no multi-currency invoices, no fiscal-period posting lock, no audit trail (that was Phase 5, delivered since — see [Phase 5, as delivered](#phase-5-as-delivered)). None of these are silently implied by anything shipped in this phase.

---

## Phase 3.9, as delivered

A fifth half-step, following the 3.5/3.6/3.7/3.8 lineage. **Renumbers nothing.** This phase closes the gap Phase 3.8 opened deliberately: accounts payable (vendors, bills, approval), and the settlement mechanism — payments — that both invoices and bills needed. It also pays off the "AR/AP subledgers" line item the roadmap table assigned to Phase 4; **Phase 4's remaining scope is P&L, balance sheet, and fiscal periods with close/lock, nothing else.**

**Migrations `011`–`014`:** `011` adds `vendors` (the AP mirror of `customers`, plus a `payment_terms` field). `012` adds three nullable AP posting-account columns to `ledger_settings` (`payable_account_id`, `tax_input_account_id`, `default_expense_account_id`), each a composite FK to `accounts`, no backfill needed. `013` adds `bills`/`bill_lines` plus two immutability triggers — the AP mirror of `009`, with one structural difference: bills have **four** lifecycle states (`DRAFT`/`AWAITING_APPROVAL`/`POSTED`/`VOID`), not three, because entering a bill and approving it for posting are deliberately separate acts of trust (`ACCOUNTANT` can enter and submit; only `OWNER`/`ADMIN` can approve). `014` adds `payments`/`payment_allocations` plus a **pair** of deferred constraint triggers — one mirroring `journal_entries`' parent-completeness check (a payment's allocations must exist and sum to its amount), one enforcing a genuinely new kind of invariant: allocations against one document, summed across every payment ever made against it — not just the current transaction's — must never exceed that document's total. Full detail: [schema.md § Phase 3.9](schema.md#phase-39--accounts-payable--payments-ledgercore--applied).

**Settlement is derived, never stored.** Neither `invoices` nor `bills` gained a `PAID` status or a stored paid-amount column — `allocatedCents`/`amountDueCents`/`settlementStatus` are computed on every read from `payment_allocations`, filtered to `POSTED` payments, the same no-summary-table discipline the trial balance and dashboard already follow. Voiding a payment un-settles its documents with **zero** additional writes: the allocation rows are immutable and simply stop counting once their payment leaves `POSTED`. See [study/architecture/derived-vs-stored-state.md](../study/architecture/derived-vs-stored-state.md).

**`journalService.createEntryOnClient`/`reverseEntryOnClient`** (from Phase 3.8) are reused, unchanged, by `billService.approveBill`/`voidBill` and `paymentService.createPayment`/`voidPayment` — a bill's approval posting, a payment's posting, and a void's reversal all commit inside the document's own transaction. Neither `billService` nor `paymentService` writes `journal_entries`/`ledger_lines` directly.

**`/api/v1/vendors`** (4 routes), **`/api/v1/bills`** (8 routes, including `POST /:id/submit`, `POST /:id/approve` — `OWNER`/`ADMIN` only — and `POST /:id/void`), **`/api/v1/payments`** (4 routes — no `PATCH`, a payment is born posted), **`GET /api/v1/reports/ar-aging`** / **`ap-aging`** (5 aging buckets, per-counterparty rows, and a `reconciles` check — the subledger total against the receivable/payable control account's GL balance, integer equality). Full detail: [api.md](api.md). `GET /reports/dashboard` gained `receivables`/`payables` blocks: outstanding/overdue totals, draft counts, and (for payables) the `awaitingReviewCount`/`awaitingReviewCents` bill-approval queue.

**Client:** `VendorsPage`, `BillsPage` (a seven-tab register — All/Draft/To review/Awaiting payment/Overdue/Paid/Void, mapped directly onto server-side `status`/`settlement` query params), `NewBillPage` (serves new/edit/duplicate via `?copyFrom=`), `BillDetailPage` (Submit/Approve/Record payment/Void, Approve gated to `OWNER`/`ADMIN` client-side too), `PaymentDialog` (shared by `InvoiceDetailPage` and `BillDetailPage`, defaults the amount to what's still due and caps it client-side), `PaymentsPage`. `InvoicesPage`/`InvoiceDetailPage` gained the same settlement figures, tab strip, and a `PaymentDialog` invocation. `DashboardPage` gained two panels ("Invoices owed to you", "Bills you need to pay") with a hand-rolled `BarChart` (five bars, aging buckets) — a second, separate component from `TrendChart`, not a generalization of it.

**Tests:** **442 server tests** (up from 340) — `vendors.test.ts`, `bills.test.ts`, `billConstraints.test.ts` (the raw-SQL trigger proof, including the `AWAITING_APPROVAL`-editable case), `payments.test.ts`, `paymentConstraints.test.ts` (proving both deferred triggers fire at `COMMIT`, not `INSERT`), `aging.test.ts` (boundary-exact bucket assignment plus `reconciles === true` for both AR and AP) — each carrying its own cross-tenant isolation cases. **107 client tests** (up from 94).

**Deliberately not built:** an expense-claim / employee-reimbursement document — there is no such thing in AutoLedger, by design; the bill-approval queue ("To review" / "Bills to review") is *not* that, it is unapproved vendor bills. No credit notes, no vendor credits, no partial void — a wrongly-priced posted document can only be voided in full and re-entered. *(Credit notes and vendor credits — debit notes — since delivered in [Phase 26](#phase-26-as-delivered); partial void remains unbuilt.)* No PDF export, no multi-currency invoices or bills (needs the Phase 8 FX engine), no fiscal-period posting lock, no audit trail (Phase 5, delivered since — see [Phase 5, as delivered](#phase-5-as-delivered)). Overdue/aging comparisons use UTC calendar dates, ignoring `ledger_settings.timezone`, matching every other date-bounded report in this codebase — an organization far from UTC can see a document flip to overdue up to a day early or late.

---

## Phase 4, as delivered

The last piece of "LedgerCore GL completion" as the phase table originally scoped it — 3.9 paid off the AR/AP subledger line item early, so this phase is narrower than its original box: fiscal periods with close/lock, a database-enforced posting guard, and the two remaining live statements, P&L and the balance sheet.

**Migrations `015`–`016`:** `015` adds `fiscal_periods` and the project's first `CREATE EXTENSION` (`btree_gist`) — required to mix a plain-equality tenant column into a GIST exclusion constraint alongside a `daterange` overlap operator. `ex_fiscal_periods_no_overlap` (`EXCLUDE USING GIST (org_id WITH =, daterange(starts_on, ends_on, '[]') WITH &&)`) makes two overlapping periods in one organization physically impossible to insert, race-free — closing the exact "check, then write" race a service-level pre-check alone would have. `016` adds `assert_period_open()`, a plain `BEFORE INSERT` trigger (not deferred) on both `journal_entries` and `ledger_lines`, rejecting any posting dated inside a `CLOSED` or `LOCKED` period. See [study/postgresql/exclusion-constraints-and-gist.md](../study/postgresql/exclusion-constraints-and-gist.md).

**The close/lock lifecycle is a three-value FSM** (`FISCAL_PERIOD_TRANSITIONS`): `OPEN -> CLOSED`, `CLOSED -> OPEN | LOCKED`, `LOCKED -> ` nothing. `LOCKED` is the first genuinely terminal state anywhere in the codebase's FSMs — `VOID` on invoices/bills is also a dead end, but for the opposite reason (the correction already happened); `LOCKED` is a dead end because the entire point of locking is the promise that nothing will ever happen to the period again. Locking must pass through `CLOSED` first — there is no `OPEN -> LOCKED` edge — so the FSM itself enforces that a period was reviewed before it becomes permanent. See [study/architecture/document-lifecycle-fsm.md § A genuinely terminal state](../study/architecture/document-lifecycle-fsm.md).

**The posting guard is checked twice, like the balance invariant.** `journalService.createEntryOnClient` (the single write path every document — manual journals, invoice issuance, bill approval, payments — posts through) calls `fiscalPeriodService.assertPeriodOpenOnClient` before writing; `reverseEntryOnClient` writes `journal_entries`/`ledger_lines` directly rather than delegating to `createEntryOnClient`, so it carries its own call to the same guard. Migration 016's trigger is the independent, second layer — the service being correct is not the reason a closed month stays closed. A date covered by no period at all is treated as open: an organization that has never generated periods keeps posting without any change in behavior.

**`reportService.profitAndLoss`/`balanceSheet`**, both aggregated from raw `ledger_lines` on every request — no summary table, the same discipline the trial balance and dashboard already follow. The P&L splits Revenue and Expense by type-aware sign (never a raw `debit − credit`, which would show revenue as negative) and by code prefix for COGS (the `5xxx` range — not a sixth account type, rule 12 stays exactly five). The balance sheet's `equity.retainedEarningsCents`/`currentEarningsCents` are **derived**, computed as `SUM(revenue) − SUM(expense)` split at the fiscal year boundary, never read from a posted account `3200` — LedgerCore posts no year-end closing entry, so there is nothing else they could be derived from. See [study/postgresql/aggregating-a-ledger.md § Deriving a P&L and a balance sheet from raw lines](../study/postgresql/aggregating-a-ledger.md).

**`/api/v1/fiscal-periods`** (6 routes: list, get, generate, close, reopen, lock — `lock` is `OWNER`-only, the rest `OWNER`/`ADMIN`, reading open to any member) and **`GET /reports/profit-and-loss`** / **`GET /reports/balance-sheet`** (2 routes, any member). Full detail: [api.md](api.md). Client: `FiscalPeriodsPage` (a register with per-status actions and a `ConfirmDialog` gating only `Lock`, the one irreversible action — `Close`/`Reopen` act immediately, both being reversible), `ProfitAndLossPage`, `BalanceSheetPage` (both linking postable account names into their ledgers, mirroring the trial balance); `ReportsPage`'s two disabled "Phase 4" placeholder cards are now real links.

**Tests: 490 server tests** (up from 442) — `fiscalPeriods.test.ts`, `fiscalPeriodConstraints.test.ts` (the raw-SQL proof that the exclusion constraint and CHECKs hold independently of the service), `periodLock.test.ts` (the posting guard, exercised through manual journals, reversals, and invoice issuance alike, plus the trigger-path proof bypassing the service), `statements.test.ts` (a non-trivial fixture proving `Assets = Liabilities + Equity` by integer equality, an `information_schema` assertion that no summary table exists anywhere, and a cross-check that the P&L's net income for a fiscal year equals the balance sheet's current-period earnings at that year's end) — each carrying its own cross-tenant isolation case. **120 client tests** (up from 107).

**Deliberately not built:** no year-end closing journal entry — retained earnings stays derived indefinitely unless one is added later, and an organization that manually posts its own closing entry into `3200` will see that year's earnings counted twice, a stated and accepted gap rather than a guarded one. Quarterly or 4-4-5 fiscal calendars — `fiscal_periods.period_number` is capped at 12 monthly periods by CHECK. No per-period P&L drilldown, no PDF export, no audit trail (Phase 5, delivered since — see [Phase 5, as delivered](#phase-5-as-delivered), immediately below). Period boundaries and every date comparison here use UTC calendar dates, ignoring `ledger_settings.timezone`, matching aging and every other date-bounded report in this codebase.

---

## Phase 5, as delivered

Shared infrastructure, not a LedgerCore-only phase — the trail spans every app via `app_slug`, and closes the compliance gap every prior phase entry has flagged: **"no audit trail yet, no compliance claim should be made before it lands."** It has landed.

**Migrations `017`–`018`, platform-level (no app-slug tag).** `017` creates `audit_logs` — a `BIGINT GENERATED ALWAYS AS IDENTITY` primary key rather than this schema's usual UUID (a log's defining property is arrival order, which a UUID carries none of), `txid` (`pg_current_xact_id()`) grouping every row one transaction wrote, `org_id`/`app_slug`/`table_name`/`row_id`/`operation`/`old_row`/`new_row`/`changed_keys`/`actor_user_id`/`client_ip`/`created_at` — plus `audit_row_change()` (the generic `to_jsonb(NEW)`/`to_jsonb(OLD)` capture trigger, one function shared by every audited table) and `reject_audit_log_mutation()` (the same `0A000` immutability treatment `journal_entries` already has). `018` attaches `audit_row_change()` as an `AFTER INSERT OR UPDATE OR DELETE` trigger to 16 tables — every LedgerCore financial table plus `organizations`/`organization_members`. Deliberately not audited: `users`/`refresh_tokens` (a password hash or session credential has no business inside a JSONB snapshot) and `schema_migrations`.

**`org_id`, `row_id`, and `actor_user_id` carry no `REFERENCES`** — the one deliberate, documented exception to guardrails rule 8 anywhere in this schema. An audit row has to outlive the organization, row, and user it describes; a cascading or restricting FK would either destroy the very history it should preserve, or make deletion of an audited row's parent permanently impossible. See [study/architecture/append-only-audit-trails.md](../study/architecture/append-only-audit-trails.md).

**The actor and client IP reach a trigger that cannot see `req` via `AsyncLocalStorage` and a transaction-local session variable.** `middleware/requestContext.ts`'s `attachRequestContext` opens a per-request context — mounted first in `app.ts`, before `cors` — and `middleware/auth.ts`'s `authenticate` fills in `userId`/`orgId` on it once the access token verifies. `db/transaction.ts`'s new `beginTransaction`/`withTransaction` publish that context into PostgreSQL immediately after every `BEGIN`, via `set_config('app.current_user_id', ..., is_local := true)` — the *function* form, not `SET LOCAL`, because only the function form accepts its value as a genuine bind parameter (guardrails rule 4). `is_local := true` is what makes this safe on a connection pool: the setting is discarded at `COMMIT`/`ROLLBACK`, so it can never leak from one pooled request into the next. See [study/node-express/async-local-storage-request-context.md](../study/node-express/async-local-storage-request-context.md) and [study/postgresql/audit-triggers-and-session-variables.md](../study/postgresql/audit-triggers-and-session-variables.md).

**Every write transaction in the codebase was touched to make this possible, not just LedgerCore's.** The 20 pre-existing `client.query('BEGIN')` call sites, across `authService`, `organizationService`, and ten `ledger-core` services, became `beginTransaction(client)`. The 10 single-statement writes that previously ran directly on `pool` (`accountService`/`customerService`/`vendorService`'s `create`/`update`, `invoiceSettingsService.updateInvoiceSettings`, `settingsService.updateSettings`, `invoiceService.deleteInvoice`, `billService.deleteBill`, `organizationService.updateOrganization`'s default path) now run inside `withTransaction(...)` — every write, not only the ones that already happened to transact, now has a transaction for the audit context to attach to.

**`/api/v1/audit-logs`** (2 routes: list, get-one — both `OWNER`/`ADMIN` only, deliberately narrower than `/reports`/`/fiscal-periods`, since the trail records what an `ACCOUNTANT` did and the bookkeeper doesn't hold the key to their own log). Mounted platform-level, not under `/ledger-core` — `app_slug` on each row carries the app namespace instead (guardrails rule 16). The list omits `oldRow`/`newRow`; the detail route returns both, plus `changedKeys` for an UPDATE. A non-numeric or cross-tenant `id` returns `404`, never `400`/`403`. Full detail: [api.md](api.md). Client: `AuditLogPage` — filterable by app/table/operation, click-to-expand before/after diff, reached from LedgerCore's rail (the natural home until a second app ships a UI, since the trail itself is platform-wide).

**`npm run verify:integrity`** — `db/integrity.ts` (pure, importable) + `scripts/verifyIntegrity.ts` (the CLI tail, split out specifically so importing the checker from a test never exits the test process). Three checks, each unscoped by `org_id` on purpose — the single other sanctioned exception to rule 1 in the codebase, isolated in `src/db/` so nothing request-serving can import it by accident: total debits equal total credits across the whole database; every journal entry balances on its own (`GROUP BY` + `HAVING`, not `WHERE`); no `ledger_lines` row is orphaned or claims the wrong `org_id` (a `LEFT JOIN`/`IS NULL` anti-join, not `NOT IN`, which has a NULL-handling trap). `server/src/__tests__/integrity.test.ts` proves the checker **can fail** — the roadmap's own stated requirement — by disabling every user trigger on `journal_entries`/`ledger_lines` (`ALTER TABLE ... DISABLE TRIGGER USER`), inserting the exact broken rows the schema normally prevents, and re-enabling in a `finally`. See [study/postgresql/integrity-checking-a-ledger.md](../study/postgresql/integrity-checking-a-ledger.md).

**Tests: 519 server tests** (up from 490) — `integrity.test.ts` (4 cases, including the two that manufacture broken data), `platform/auditTrail.test.ts` (10 — capture correctness, org scoping, the `users`/`refresh_tokens` exclusion, the immutability guard, cross-tenant isolation), `platform/auditActor.test.ts` (6 — actor/IP attribution end-to-end through HTTP, a multi-table transaction sharing one `txid`, a null actor for a request-less write, and the pooled-connection non-leak case), `platform/auditLogs.test.ts` (9 — filtering, role gating, cross-tenant isolation on both the list and the detail route). **125 client tests** (up from 120) — `ledgerCoreAuditLog.test.tsx`.

**Deliberately not built:** retention or partitioning on `audit_logs` — a stated, accepted cost, not an oversight: registering an organization now writes roughly 46 audit rows via the default-chart seed, and a 20-line journal entry writes 21. No hash-chaining or other tamper-evidence beyond the immutability trigger — a table-owner-privileged actor can still `ALTER TABLE ... DISABLE TRIGGER` first, exactly as the checker's own test does; this trail is a strong guarantee against application-level tampering, not an absolute one, and no compliance claim should overstate that. No scheduled/continuous integrity check — `verify:integrity` runs on demand until Phase 7's background jobs exist. **Every prior phase's "no audit trail (Phase 5)" caveat elsewhere in this document, in `ledger-core.md`, and in `CLAUDE.md` has been corrected with a pointer to this section** — the historical claim ("this phase didn't build it") stays accurate; only the implication that it's still true today has been removed.

---

## Phase renumbering — 2026-09-01

LedgerCore and AP-Flow were specified in full before Phase 3 started, and both turned out to be roughly three times the scope the table allotted them. Bank reconciliation, the confidence-matching engine, the integrity checker, DB-level balance triggers, sub-account hierarchies, financial webhooks, document storage, and PII redaction as shared infrastructure appeared nowhere in the previous table. Rather than let two phases silently swell, LedgerCore was given a contiguous block (3–9, with shared infrastructure landing where LedgerCore first needs it) and AP-Flow was split in two (10–11). Everything downstream shifted.

Phase numbers are cited in [development.md](development.md)'s dependency policy and in [study/README.md](../study/README.md)'s coverage tracker, so the mapping is recorded rather than left to be inferred:

| Was | Is now | Note |
|---|---|---|
| 4 — LedgerCore GL completion | 4 | Narrowed to live statements + fiscal periods; AR/AP subledgers stay |
| 6 — background jobs | 7 | Also absorbs financial-event webhooks, which need a queue by rule 5 |
| 7 — FX + QuickBooks | 8 and 9 | Split; two unrelated bodies of work sharing one number |
| 8 — AP-Flow | 10 and 11 | Split at the posting boundary: extraction produces a draft, mapping posts it |
| 9 — FP&A Engine | 12 | |
| 10 — ForecasterPro | 13 | |
| 11 — UnitEcon | 14 | |
| 12 — BoardDeck Automator | 15 | |
| 13 — TaxGuard AI | 16 | |

Phase 5 (CDC audit trail) keeps its number. Phases 0–3 are unaffected.

**Two settled rulings are amended by this entry.** Both were written down as decided, so both are reversed in the open rather than quietly:

1. **The LLM carve-out widens to a second app.** The [Phase 2](#phase-2-as-delivered) entry reversed the blanket "no LLM dependency" ban *for TaxGuard AI specifically*. AP-Flow's multimodal document extraction (Phase 10) needs a vision model, so the carve-out now covers two apps and `@anthropic-ai/sdk` becomes a Phase 10 dependency. Rule 14 in [CLAUDE.md](../CLAUDE.md) and [guardrails.md](guardrails.md) is corrected to match. The rule itself is unchanged: no dependency before the phase that needs it, and no LLM SDK outside the phases named here.
2. **PII redaction is no longer TaxGuard-owned.** It is listed in the app table as a TaxGuard AI skill. Two apps now consume it, so it becomes shared infrastructure — `services/redactionService.ts` at the services-layer root, unprefixed, the same status as `authService`. This does not violate rule 16: it reads no app's tables, and it is a pure text/image transform.

---

## Phase 6, as delivered

Closes LedgerCore's last GL-completion gap — reconciling the ledger against a real bank statement, with confidence-scored matching so most lines never need a human decision.

**Migration `019`, LedgerCore-tagged.** Three tables: `bank_statement_imports` (one row per uploaded CSV — file name, delimiter, date format, row/imported/duplicate counts, and an optional stated closing balance), `bank_transactions` (one row per parsed line, `amount_cents` **signed** — positive is money in, negative out, unlike a `ledger_lines` row which always has exactly one side populated — and a `UNIQUE (org_id, dedupe_hash)` constraint that makes re-importing a statement idempotent), and `bank_match_suggestions` (up to 5 scored candidates per unmatched line, deleted and regenerated wholesale on every rescore, deliberately **not** audited since it's disposable derived data). `bank_transactions` gets the same `to_jsonb` row-diff immutability carve-out `payments` (014) has — only its match state may change, `DELETE` always rejected — because a bank line is a record of fact from a downloaded statement. See [study/postgresql/idempotent-ingestion-and-dedupe-hashes.md](../study/postgresql/idempotent-ingestion-and-dedupe-hashes.md).

**Nothing new was installed.** The CSV parser (`utils/csv.ts`, a hand-written two-pass state machine — quoted commas, embedded newlines, doubled-quote escaping, BOM stripping, delimiter sniffing outside quotes), the flexible date parser (`utils/dateParse.ts`, `ISO`/`DMY`/`MDY` plus month-name forms), the untrusted-text money parser (`utils/money.ts`'s new `parseMoneyText`, asymmetric dot/comma separator resolution, accounting parentheses and `CR`/`DR` notation, no intermediate float), and the Levenshtein distance implementation (`utils/levenshtein.ts`, a rolling-array `O(min(m,n))`-space DP) are all hand-written, exactly as this phase's roadmap entry always specified. A CSV statement arrives as a JSON string field, not a multipart upload — file storage stays a later phase's problem (Phase 10 when this was written; reassigned to [Phase 9.5](#phase-95-as-delivered) on 2026-09-10, delivered 2026-09-10) — capped by `MAX_CSV_CHARS` (900,000 characters) comfortably under the 1MB JSON body limit.

**The 40/30/30 confidence engine** (`utils/matchScore.ts`) scores each unmatched line against open invoices (positive amounts) or bills (negative amounts) dated within ±30 days: 40 points for an exact integer-cent amount match, up to 30 for date proximity (stepped down by whole days apart, not continuous decay), up to 30 for counterparty text similarity (the document's number or the counterparty's name found in — or Levenshtein-similar to — the bank memo). A hand-tuned noise floor (0.5 similarity) keeps coincidental letter overlap between unrelated strings from reading as real evidence; `AUTO_MATCH_THRESHOLD` (85) is set high on purpose, since a false auto-match posts a real payment against the wrong document while a missed suggestion just costs one extra click. Every score is stored with its full breakdown (`{ amount, date, counterparty }`, each with `points`/`maxPoints`/a human-readable `reason`), so a suggestion is explainable on screen, never a bare number. See [study/architecture/fuzzy-matching-and-confidence-scoring.md](../study/architecture/fuzzy-matching-and-confidence-scoring.md).

**Matching posts through the existing payment path, never a direct GL write.** `paymentService.createPayment`/`voidPayment` were split into `createPaymentOnClient`/`voidPaymentOnClient` (the transaction-taking half) plus a thin wrapper that owns the connection — mirroring the split `journalService.createEntryOnClient` already had — so `bankMatchService.matchTransaction` can post a payment and update the bank line's status inside one transaction, and `unmatchTransaction` can void that payment and revert the line inside another. `BANK_TRANSACTION_TRANSITIONS` (`UNMATCHED -> MATCHED | IGNORED`, `MATCHED -> UNMATCHED`, `IGNORED -> UNMATCHED`) is the first FSM in this codebase where a non-terminal reverse edge carries a GL side effect rather than touching only its own row — and since `/unmatch` and `/unignore` both legally land on `UNMATCHED` by the shared table alone, `unmatchTransaction` layers its own narrower `status === 'MATCHED'` check on top of the FSM check rather than in place of it. A bank line settles **at most one document**, in full or in part — never a batch of several. See [study/architecture/document-lifecycle-fsm.md § A reversible state whose reverse edge carries a GL side effect](../study/architecture/document-lifecycle-fsm.md).

**`/api/v1/bank-imports`** (3 routes: list, get-one, import) and **`/api/v1/bank-transactions`** (7 routes: list, get-one, rescore, match, unmatch, ignore, unignore) — every mutation gated `OWNER`/`ADMIN`/`ACCOUNTANT`, the same set `/payments` uses, since matching and unmatching each post or void a real journal entry. **`GET /reports/bank-reconciliation`** compares a bank account's posted GL balance against its imported statement lines, both computed independently and compared by integer equality — but unlike `/ar-aging`/`/ap-aging`'s `reconciles`, a `false` result here is a **completeness** claim about the imported statement history, not a **correctness** claim about the books: the two sides describe different realities (this system's own postings vs. a CSV a human chose to upload), so the far more common cause of disagreement is a missing import, not a bug. See [study/postgresql/subledger-reconciliation-and-aging.md § Bank reconciliation](../study/postgresql/subledger-reconciliation-and-aging.md). Full detail: [api.md](api.md). Client: `BankImportPage` (the CSV's text goes straight into the JSON body, read via `FileReader`, never a multipart upload), `BankTransactionsPage` (the approval queue — status tabs, inline suggestion cards with `MatchScoreBadge` and the three-reason breakdown, one-click Accept at or above the threshold, `ConfirmDialog`-gated Match below it and Unmatch always), `BankReconciliationPage`; a new "Banking" sidebar group.

**Tests: 645 server tests** (up from 519) — `csv.test.ts` (14), `dateParse.test.ts` (19), `levenshtein.test.ts` (13), `matchScore.test.ts` (10), 17 new cases in `money.test.ts` for `parseMoneyText`, `bankConstraints.test.ts` (13, raw-SQL proof of the dedupe/immutability/FK constraints, including the cross-tenant dedupe-scoping case), `bankImports.test.ts` (12, including the roadmap's own acceptance criterion as a named test — `'the same statement imported twice yields one set of rows'` — and two cross-tenant cases), `bankMatching.test.ts` (18, including a deterministic 100-line fixture proving **zero false auto-reconciles above the threshold** — the roadmap's other acceptance criterion — plus the closed-period interaction and two cross-tenant cases), `bankReconciliation.test.ts` (8, including a cross-tenant case). **139 client tests** (up from 125) — `ledgerCoreBankImport.test.tsx`, `ledgerCoreBankTransactions.test.tsx`, `ledgerCoreBankReconciliation.test.tsx`. `npm run verify:integrity` passes after the full suite runs, confirming the matching engine posted only balanced entries throughout.

**Deliberately not built:** a bank line settling more than one document, or several lines settling one, in a single match. Bank feeds, Open Banking, OFX/QIF/MT940 — CSV only. Multi-currency statements. Posting a journal entry directly from an unmatched line for bank fees or interest — `IGNORE` covers that case for now. No new dependency of any kind — the CSV parser, date parser, money-text parser, and Levenshtein distance are all hand-written, exactly as this phase's roadmap entry specified from the start.

---

## Phase 7, as delivered

Shared infrastructure, not owned by any one app: a real background-job system on Redis, and the first consumer of it — outbound financial-event webhooks, built on a transactional outbox so a notification can never be lost to a crash between commit and send.

**Two new dependencies, exactly as scheduled since Phase 0.** `bullmq` (^6.3.4) and `ioredis` (^6.0.0) — nothing else. `REDIS_HOST`/`REDIS_PORT`/`REDIS_DB` join `server/.env`, all optional with defaults matching `docker-compose.yml`; the Redis container (provisioned since Phase 0, unused until now) gains a healthcheck. `npm run worker` (`tsx watch src/worker.ts` in dev, `worker:start` against the built output) starts a second process — its own event loop, its own `pg` pool, its own crash domain — consuming three queues (`integrity-check`, `outbox-drain`, `webhook-deliver`) plus a fourth, `dead-letter`, that nothing consumes by design: it exists to accumulate visibly rather than requiring an operator to know to look inside a queue's own failed set. Retry policy is 5 attempts with exponential backoff from 1s outside tests; a job that exhausts its retries is enqueued to `dead-letter` by the worker's own `'failed'` listener, not by BullMQ itself. See [study/architecture/background-jobs-and-queues.md](../study/architecture/background-jobs-and-queues.md).

**The transactional outbox closes the gap guardrails rule 5 has named since Phase 0** — no post-`COMMIT` follow-up work in the same function, which an HTTP call to a webhook receiver structurally cannot honor if made inside the transaction (it would hold a database connection open across a network round trip) or after it (a crash in the gap loses the notification with no durable record it was ever supposed to happen). Migration `020`, platform-tagged: `outbox_events` (written on the *caller's own transaction client* — `outboxService.emitEvent(client, ...)`, never `pool` — so the event commits or rolls back atomically with the financial fact it describes), `webhook_endpoints` (a tenant's registered receivers, `secret` stored in plaintext because the server must reproduce the exact HMAC key on every send — never selected into any API response), and `webhook_deliveries` (one row per event per subscribed endpoint, tracking every attempt). A repeatable job drains the outbox every 5 seconds: `FOR UPDATE SKIP LOCKED` claims a batch of unpublished events (the same primitive, at larger scale, `refresh_tokens` rotation uses at the single-row scale — see [study/postgresql/transactions-isolation-pooling.md](../study/postgresql/transactions-isolation-pooling.md)), fans each out to its org's active subscribed endpoints as `PENDING` deliveries (`UNIQUE (event_id, endpoint_id)` + `ON CONFLICT DO NOTHING` makes the fan-out itself idempotent), and a second pass in the same drain re-enqueues any `PENDING` delivery whose Redis job looks lost — the compensation for the unavoidable gap between committing the delivery row and successfully calling `queue.add()`. This is honest **at-least-once** delivery, not exactly-once: a receiver is expected to dedupe on `deliveryId`. Full mechanism: [study/architecture/transactional-outbox.md](../study/architecture/transactional-outbox.md).

**Five events, chosen to be testable end to end rather than exhaustive:** `invoice.issued`, `bill.approved`, `payment.recorded` (emitted from `paymentService.createPaymentOnClient` specifically — not the thin `createPayment` wrapper — so a payment born from a bank match, Phase 6's `bankMatchService.matchTransaction`, fires the identical event a manually-posted payment does), `fiscal_period.closed` (on `CLOSED` only, never on `LOCKED` or on reopen), and `bank.large_unmatched` (a new `ledger_settings.unmatched_alert_threshold_cents` column, migration `021`, `DEFAULT 0` meaning disabled for every organization including ones that predate the migration; a signed bank-line `amount_cents` compared by `Math.abs` against the threshold, so a large outflow alerts exactly as a large inflow does). There is deliberately no `payment.voided` event and no endpoint-level custom-event support — inventing either was judged a later phase's call, not this one's.

**HMAC-SHA256 signing, and a write-time SSRF guard on every endpoint URL.** Every delivery carries `X-AutoLedger-Signature: sha256=<hex>`, computed over `${timestamp}.${rawBody}` — folding the timestamp into the signed material gives replay protection for free, since a captured request can't be replayed with a fresh timestamp without knowing the secret. `assertDeliverableUrl` rejects `localhost`/`*.internal`, every private/reserved IPv4 range including the cloud metadata address `169.254.169.254`, embedded credentials, and non-`https` outside development; `redirect: 'manual'` on every outbound `fetch` stops a receiver's own redirect from silently reaching a private address the guard would have rejected as the original URL. DNS rebinding — a hostname re-pointed to a private IP *after* the write-time check — is a recorded, accepted gap: closing it needs a resolve-then-connect-to-the-resolved-IP flow Node's built-in `fetch` doesn't expose a hook for. See [study/security-auth/webhook-signing-and-ssrf.md](../study/security-auth/webhook-signing-and-ssrf.md).

**`/api/v1/webhooks`** (6 routes: list, create, get-one, update, `OWNER`-only delete, `OWNER`-only rotate-secret) and **`/api/v1/webhook-deliveries`** (3 routes: list, get-one, retry) — both platform-level, not namespaced under `/ledger-core`, mirroring `/audit-logs` (guardrails rule 16: an app-owned event still lands in shared, platform-owned machinery). The secret is present in exactly two responses, `create` and `rotate-secret`, and never elsewhere — a page reload loses it by design, which the client's `WebhooksPage` states in a dismissible one-time panel. `POST /:id/retry` is legal only from `FAILED` (`409` from `PENDING` or `DELIVERED`) and returns `202`, since the send is accepted for processing, not performed synchronously. Full detail: [api.md](api.md). Client: `WebhooksPage` (endpoint CRUD, the secret-reveal panel, `ConfirmDialog`-gated rotate and delete), `WebhookDeliveriesPage` (server-side-filtered delivery log, expand-to-payload, Retry gated to `FAILED` rows), a new "Automation" sidebar group.

**Phase 5's own recorded debt is paid here too:** `verify:integrity`'s three whole-database checks now also run automatically once a day via the worker's job scheduler, not only on demand — see [Phase 5, as delivered](#phase-5-as-delivered) above.

**Tests: 717 server tests** (up from 645) — `platform/queue.test.ts` (job processing, retry-then-dead-letter, jobId dedup), `platform/webhookEndpoints.test.ts` (31, including the URL-guard and signature unit cases and the mandatory cross-tenant suite), `platform/outboxDrain.test.ts` (8, including the transaction-rollback-leaves-no-row proof and a cross-org fan-out isolation case), `platform/webhookDelivery.test.ts` (17, `fetch` stubbed at the boundary per [testing.md](testing.md), including the signature-verification and no-secret-in-body assertions, plus one case against the real worker wiring proving exhausted retries mark a delivery `FAILED` and dead-letter the job), `ledger-core/outboxEmission.test.ts` (11, one case per event type plus the rollback-emits-nothing proof for a locked-period invoice issue), plus updates to `health.test.ts` for the new `redis` block. **144 client tests** (up from 139) — `ledgerCoreWebhooks.test.tsx`, `ledgerCoreWebhookDeliveries.test.tsx`. The integration suite now requires `docker compose up -d redis` in addition to `postgres`; `globalSetup` flushes Redis database index 1 (never index 0) before the run, mirroring the existing `autodb_test`-not-`autodb` discipline.

**Deliberately not built:** Redis-backed per-account rate limiting — `constants.ts` has said "arrives with Redis in Phase 7" since Phase 3, and that specific claim is now corrected: it needs `rate-limit-redis`, which is not an approved Phase 7 dependency, so the login/register limiter stays per-IP. `POST /webhooks/:id/test` (a one-off send would bypass the outbox and be a second, untested delivery path). A `payment.voided` event, or any event type beyond the five named above. Per-endpoint retry-policy overrides. Retention or partitioning on `webhook_deliveries` — the same accepted, stated cost `audit_logs` carries since Phase 5. Full DNS-rebinding closure on the webhook URL guard (see above).

---

## Phase 8, as delivered

LedgerCore's last GL-completion phase: the multi-currency FX engine the schema has been carrying columns for since Phase 3 (`ledger_lines.currency_code`/`fx_rate`/`base_debit_cents`/`base_credit_cents`, written at rate 1 for every row until now). Five migrations, `022`–`026`, zero new dependencies.

**`022_ledger-core_fx_rates.sql` — exchange rates, org-scoped.** `fx_rates` keyed by `(org_id, from_code, to_code, rate_date)`, resolved as **the latest rate on or before** a date, never an exact match — a rate feed has weekend and holiday gaps. A rate row means "one unit of `from_code` buys `rate` units of `to_code`," always recorded foreign → base, so converting a native amount to base currency is always a multiplication, never an inversion. **Deliberately changed from the original Phase 8+ sketch in [schema.md](schema.md):** the sketch called for one global table with no `org_id`, reasoning an exchange rate is "a fact about the world." The phase as built makes it org-scoped instead — there is no external rate-feed integration (no approved outbound-API dependency, no key management), so a rate is reference data an organization enters for itself, and rule 1's "every query is scoped by `org_id`" is honored rather than carved out a second time. `rate` is `NUMERIC(18,8)` and stays a `string` end to end — on the wire and in TypeScript — converted through exactly one chokepoint, `utils/fxRate.ts`'s `rateNumerator`, never a bare `Number(rate) * cents`. See [study/postgresql/multi-currency-and-functional-currency.md](../study/postgresql/multi-currency-and-functional-currency.md).

**`023_ledger-core_base_currency_balance.sql` — base currency is what balances.** Redefines migration 004's `assert_journal_entry_balanced()` via `CREATE OR REPLACE FUNCTION` — `004` itself is not edited and its checksum is unchanged, since a `CONSTRAINT TRIGGER` resolves its function body by name at fire time, not at trigger-creation time. The native-currency sum check now fires only when an entry's lines share one `currency_code`; the base-currency sum check is now unconditional, on every entry, always — the invariant that actually protects the books once a second currency exists. A new CHECK, `chk_ledger_lines_base_matches_rate`, proves every line's `base = round(native × rate)` independently of the entry-level trigger, valid against the whole pre-existing table with **zero backfill**, since every row was already at rate 1.

**`024`/`025` — foreign-currency invoices, bills, and payments.** Each gains `fx_rate` and `base_*_cents` columns, resolved on every draft save (so a draft always shows an honest base-currency total) and **frozen** again at issue/approve/post, re-resolved for the actual posting date rather than trusted from an earlier save. `paymentService.createPaymentOnClient`'s realized-FX settlement is one computation — `imbalance = Σ(base debits) − Σ(base credits)` over a cash line at the settlement-date rate and one control line per allocation at *that allocation's own document's* frozen rate — with no direction-specific sign branch: the same subtraction produces a receivable-settled-high gain (credit `4910`) and a payable-settled-high loss (debit `6810`), because the RECEIVE/PAY asymmetry is already baked into which side of the ledger the lines were built on. One control line per allocation, not one blended line per payment, is what keeps a multi-document payment satisfying the per-line rate CHECK when its documents were frozen at different rates. `payment_allocations.base_amount_cents` is this codebase's one deliberate stored-not-derived exception — pinned at write time from two independently-frozen facts so the subledger ties to the GL to the cent, permanently, rather than depending on a conversion function never changing behavior. `trg_allocations_currency` enforces, independently of the service, that a payment may only settle documents in its own currency. See [study/architecture/realized-and-unrealized-fx.md](../study/architecture/realized-and-unrealized-fx.md) and [study/architecture/derived-vs-stored-state.md](../study/architecture/derived-vs-stored-state.md).

**`026_ledger-core_fx_revaluations.sql` — period-end unrealized revaluation.** `fx_revaluations`/`fx_revaluation_lines` — **deliberately no status column and no FSM**, unlike every other lifecycle table in this schema: a revaluation posts once and stays posted; a wrong one is corrected by the next period's revaluation, never edited or voided. `fxRevaluationService.runRevaluation` restates every open foreign-currency invoice/bill at the as-of rate through a **single** `6820 Unrealized FX Gain/Loss` account (unlike the realized `4910`/`6810` pair — one continuous economic estimate, not two kinds of event), using the identical imbalance-as-plug technique, and immediately posts a **second** entry reversing it, dated the calendar day after `asOfDate` — so a later realized settlement always compares against a document's original frozen rate, never a revalued carrying amount. `GET /reports/fx-exposure` runs the identical computation read-only, backing a preview the client shows before `POST /fx-revaluations` commits anything.

**`/api/v1/fx-rates`** (4 routes: list, `/latest`, upsert — overwrites on a repeat `(fromCode, toCode, rateDate)`, `OWNER`/`ADMIN`/`ACCOUNTANT` — and `OWNER`/`ADMIN`-only delete) and **`/fx-revaluations`** (3 routes: list, get-one, `OWNER`/`ADMIN`-only post — narrower than every other write route except `/fiscal-periods/:id/lock`, since a revaluation posts to the GL on someone's behalf). `GET /reports/fx-exposure` and both aging reports (`/ar-aging`/`/ap-aging`) now report in base currency, matching every other statement — for an organization with no foreign-currency documents this is numerically identical to the pre-Phase-8 figures. Full detail: [api.md](api.md).

**Bank reconciliation stays base-currency-only — a Phase 6 limit this phase does not lift.** A foreign-currency document is never offered as a match candidate, and a manually-chosen one is refused with `422`; multi-currency bank statements remain out of scope.

**Client:** `FxRatesPage` (delete gated by `ConfirmDialog`), `FxExposurePage` (post gated by `ConfirmDialog` — the one irreversible action on the page, matching `FiscalPeriodsPage`'s Lock), `FxRevaluationsPage`, a currency selector on `NewInvoicePage`/`NewBillPage` with a live resolved-rate and base-total preview (a `422` from the rate lookup renders inline with a link to Currency → Rates, never a silent fallback to rate 1), `PaymentDialog` showing the settlement-date rate and an estimated realized gain/loss, a new Currency sidebar group (Rates, Exposure, Revaluations).

**Tests: 776 server tests** (up from 717) — `fxRate.test.ts` (unit, the `rateNumerator`/`convertToBase` arithmetic), `ledger-core/fxRates.test.ts`, `fxLedgerConstraints.test.ts` (raw-SQL proof that base-currency balancing holds independently of `journalService`), `fxDocuments.test.ts`, `fxRealized.test.ts` (including the named test reproducing [docs/accounting.md § 3](accounting.md#3-realized-fx--the-worked-example)'s worked example to the paisa — the phase's stated acceptance criterion — and its payable mirror case), `fxPaymentConstraints.test.ts`, `fxRevaluation.test.ts` (including the next-day-reversal proof and a case proving the balance sheet still balances after a revaluation) — each carrying its own cross-tenant isolation case. **150 client tests** (up from 144).

**Deliberately not built:** an external rate-feed integration — rates are entered by hand or imported as a batch (`fx_rates.source` distinguishes them), but nothing calls out to a live provider; `source = 'IMPORT'` exists so a later phase can add one without a schema change. FX on bank matching (see above). A currency on an *account* itself — a cash account's balance is reported in base currency even though it may have received lines in several currencies over its life; forcing one currency per account was rejected as out of scope. Consolidation-style translation of a whole subsidiary's trial balance — this phase revalues open AR/AP balances, not a full set of books. A settings-page UI for the three FX posting accounts (`realizedFxGainAccountId`/`realizedFxLossAccountId`/`unrealizedFxAccountId`) — exposed through `GET`/`PATCH /settings` same as every other setting, but with no dedicated form control yet, matching the existing gap around `unmatchedAlertThresholdCents` since Phase 7.

---

## Phase renumbering — 2026-09-10

Two capabilities that were never given a phase turned out to be prerequisites rather than nice-to-haves, and both are **platform** work rather than any one app's:

1. **Onboarding is all-or-nothing and unresumable.** After `register`, a user lands on the app chooser with no suite-level orientation. Picking LedgerCore hard-redirects to a wizard that cannot be skipped and holds its state in local component state — close the tab at step 2 and you start over. Nothing records that onboarding was ever begun.
2. **There is no way in for an existing business.** LedgerCore assumes an organization starts from zero on `books_start_date`. A business moving off QuickBooks, Xero or Tally arrives with a chart of accounts and a trial balance, and no route accepts either. `register` seeds a fixed default chart and that is the only chart obtainable without creating accounts one at a time.
3. **No file has ever been stored.** Phase 6 deliberately dodged this — a bank CSV arrives as a JSON string under `MAX_CSV_CHARS`, with a comment in three places deferring storage to Phase 10. But documents are a *suite* concern: LedgerCore wants a PDF on an invoice, AP-Flow wants the source image, BoardDeck wants the generated deck. Leaving storage inside AP-Flow would make every other app read AP-Flow's tables, which rule 16 forbids.

**QuickBooks sync is deferred, not dropped.** It has no dependents — nothing in the roadmap is gated on it — so it yields its number and moves to the tail rather than forcing a cascade:

| Was | Is now | Note |
|---|---|---|
| 9 — LedgerCore QuickBooks sync | **17** | Deferred. No phase is gated on it, so moving it costs nothing but its position |
| — | **9** (new) | Platform — onboarding & data migration |
| — | **9.5** (new) | Platform — the Document Vault |
| 10–16 | **unchanged** | AP-Flow, FP&A Engine, ForecasterPro, UnitEcon, BoardDeck, TaxGuard AI all keep their numbers |

**Why 9.5 rather than 10, and why it is a table row.** Making the Document Vault a whole number would push AP-Flow to 11–12 and cascade every phase below it, for the second time in ten days. The half-step precedent set by 3.5–3.9 exists precisely to add work without renumbering, and 9.5 sits immediately before Phase 10, which is its first consumer. It does deviate from that precedent in one respect, stated openly: 3.5–3.9 were discovered mid-build and appear only as delivered sections, never as table rows, whereas 9.5 is planned in advance and so takes a row like any other unstarted phase.

**Two settled rulings are amended by this entry.** Both were written down as decided, so both are reversed in the open rather than quietly:

1. **`multer` moves from Phase 10 to Phase 9.5.** [development.md](development.md)'s approved-dependency table assigns it to "AP-Flow's multipart document upload." The upload route is now platform-level, so the dependency lands with it. The rule itself is unchanged: no dependency before the phase that needs it. No storage SDK is approved by this entry — the filesystem backend stands, and MIME sniffing is hand-rolled in `utils/mimeSniff.ts` rather than taking `file-type`, matching how `utils/csv.ts`, `utils/levenshtein.ts` and `utils/dateParse.ts` were each built rather than installed.
2. **Document storage is no longer AP-Flow-owned.** The [Cross-cutting infrastructure](#cross-cutting-infrastructure) entry below assigned hash-addressed storage under `server/storage/` to Phase 10. Three apps now consume it, so it becomes shared infrastructure — `services/storageService.ts` and `services/documentService.ts` at the services-layer root, unprefixed, the same status as `authService`. This is the identical promotion `redactionService.ts` received in the [2026-09-01 entry](#phase-renumbering--2026-09-01), for the identical reason. It does not violate rule 16: `documents` is a platform table, so an app attaching a file talks to the platform, never to another app.

One design change comes with the promotion. AP-Flow's spec called for globally content-addressed storage — the filename *is* the SHA-256. Made suite-wide, that would let one tenant detect that another holds an identical file, and it would make deleting a blob unsafe whenever two organizations share it. The vault keys storage by organization instead (`server/storage/<org_id>/<ab>/<cd>/<sha256>`): two tenants uploading identical bytes get two blobs. It costs disk and buys tenant isolation, which is the trade this codebase makes everywhere else.

---

## Phase 9, as delivered

**9a — resumable, skippable onboarding.** A platform table `onboarding_states`, one row per `(org_id, app_slug)`, holding a four-state FSM (`NOT_STARTED → IN_PROGRESS → SKIPPED → COMPLETED`, with `COMPLETED` deliberately **not** terminal — re-running onboarding is already legal, since `completeOnboarding` is an upsert), the current step, and a `JSONB` draft. `app_slug` gets a non-blank CHECK and is validated against `isOnboardingSlug` (`isAppSlug` plus a `'platform'` sentinel) in the service rather than duplicating `config/apps.ts` into a database constraint — the same call migration 017 made for `audit_logs`. The draft is untrusted JSON: never spread into a query, always re-parsed through the target app's own zod schema at completion — see [study/typescript/runtime-validation-and-zod.md](../study/typescript/runtime-validation-and-zod.md).

`/api/v1/onboarding` is platform-level, not namespaced under `/ledger-core` (rule 16), mirroring `/audit-logs` and `/webhooks`: a checklist read, a draft autosave, skip, and resume. LedgerCore's existing `POST /settings/onboarding` stays the completer and marks its own row `COMPLETED` on the transaction it already owns (`onboardingService.markCompletedOnClient`, which runs no transition check at all — completion is legal from every state). Client-side, LedgerCore's route gate becomes **soft** — a skipped wizard leaves every route reachable behind a persistent `OnboardingBanner` instead of a forced redirect; `AppChooserPage` gains a `SetupChecklist` listing every `'building'` app's onboarding status. See [study/react/routing-nested-and-dynamic-segments.md](../study/react/routing-nested-and-dynamic-segments.md) for the hard-vs-soft gate distinction.

**A base-currency lock gap is closed here.** `PATCH /organizations` used to accept `baseCurrency` with no check that ledger lines exist — the lock lived only in the onboarding path. `organizationService.updateOrganization` now runs the identical guard (`422 Base currency cannot be changed once journal entries exist`) inside the same transaction as the write.

**9b — chart of accounts and opening balances.** Two staged importers, `CHART_OF_ACCOUNTS` and `OPENING_BALANCES`, reusing `utils/csv.ts` and `parseMoneyText` — no new dependency. **`utils/dateParse.ts` turned out not to be needed**: neither importer has a date column — a chart has no dates, and every opening balance posts at the single date `ledger_settings.books_start_date` — so this deviates from the original planned-scope wording below, recorded here rather than silently. **Deliberately shaped against Phase 6's bank import:** that one aborts the entire file on any bad row and writes live rows immediately. This one stages every row, good and bad, and separates validation from commit, because a partially-wrong chart is normal on a first export and re-uploading to discover the next error one at a time is a bad workflow. A `DRAFT → VALIDATED → COMMITTED` FSM (`migration_imports.status`), per-row errors and per-row fixes (`migration_import_rows.status`/`errors`), then one all-or-nothing commit transaction. See [study/architecture/staged-import-and-two-phase-commit.md](../study/architecture/staged-import-and-two-phase-commit.md).

Chart commit matches on `code`: an unknown code is created (parents resolved by parent *code*, depth-first over repeated passes until every row resolves — the same technique `seedDefaultChart` uses, generalized to a mix of existing and newly-staged rows), a known code merges `name`/`description` only — never `code` or `type`, which `updateAccountSchema` already refuses — and a type conflict is a row error that must be resolved before commit. A new `accountService.createAccountOnClient` (mirroring `journalService.createEntryOnClient`) lets the commit create every account inside its own transaction. Unused seeded accounts can be deactivated, never deleted; there is no account `DELETE` and the FKs forbid it.

Opening balances post **one** journal entry through `journalService.createEntryOnClient`, dated `ledger_settings.books_start_date`, with `source_type = 'opening_balance'` — never a direct `ledger_lines` write, so the period guard and the balance triggers apply unchanged. A partial unique index (`ux_migration_imports_one_committed_opening`) allows exactly one committed opening-balance import per organization, ever; a wrong one is corrected by a reversing entry (rule 6), never by re-importing. See [study/postgresql/partial-unique-indexes.md](../study/postgresql/partial-unique-indexes.md).

Three refusals define the accounting, and each closes a way the books could quietly start out lying:

- **Any imbalance is plugged to a new `3400 Opening Balance Equity` account**, shown in the preview before commit, never applied silently. A migration adds it to the default chart and backfills every existing organization, modelled on migration 003 — **the default chart becomes 45 accounts.**
- **`3200 Retained Earnings` is refused.** `reportService.balanceSheet` derives retained earnings and its own comment already warns that anything posted there is counted twice. An imported prior-year profit goes to `3400`, where it is a real posted equity balance and derived retained earnings correctly stays zero.
- **The AR/AP control accounts are refused.** A lump receivable with no invoices behind it would make `/reports/ar-aging`'s `reconciles` permanently `false`, and that flag is documented as a *correctness* claim about the books, not a completeness one. Open items migrate through the normal invoice and bill routes, which builds the control balance the honest way.

All five account types are accepted, so a mid-year migration can carry year-to-date revenue and expense; dated inside the current fiscal year, those land in the P&L and leave derived retained earnings at zero, which is right.

**`/api/v1/onboarding`** (5 routes) and **`/api/v1/migration-imports`** (9 routes: stage, list, get, list rows, patch a row, re-validate, preview, `OWNER`/`ADMIN`-only commit, delete). Full detail: [api.md](api.md). **Client:** `OnboardingBanner`, `SetupChecklist` (on `AppChooserPage`), a `Skip for now` button and draft autosave on `OnboardingPage`; `MigrationImportsPage` (register), `NewMigrationImportPage`, `MigrationImportDetailPage` (staged rows, inline fixes, the commit preview, `ConfirmDialog`-gated commit and delete), a new Data migration sidebar group.

**Acceptance ✅ — verified.** A chart CSV with two deliberately corrupt rows stages the rest as `VALID` and commits only after both are fixed (`chartImport.test.ts`). An unbalanced trial balance imports, commits with the difference in `3400`, and `GET /reports/balance-sheet` still balances by integer equality (`openingBalanceImport.test.ts`). A second committed opening-balance import is refused by the partial unique index itself, proven with raw SQL bypassing the service entirely (`migrationImportConstraints.test.ts`). **811 server tests** (up from 776) **+ 161 client tests** (up from 150), each new module carrying its own cross-tenant isolation case.

**Deliberately not built:** open-item (per-customer, per-vendor) import; foreign-currency opening balances — a foreign balance needs a frozen rate on a document that does not exist yet; API-based migration from QuickBooks or Xero, which is Phase 17's shape rather than this one's; undo of a committed import beyond the reversing entry; whole-chart account-code remapping; a database-level immutability trigger on a `COMMITTED` `migration_imports`/`migration_import_rows` row (the service refuses every write once `COMMITTED`, but nothing yet stops a raw `UPDATE` the way `invoices`/`bills`/`payments` are stopped — see [schema.md](schema.md#phase-9b--chart--opening-balance-import-ledgercore--applied)); a suite-level onboarding wizard UI for the `'platform'` sentinel (the row exists and is tracked, but only LedgerCore's app-level wizard has a page).

---

## Phase 9.5, as delivered

**Built in full**, 2026-09-10. A half-step: it renumbers nothing. Phase 10 followed the same day — see [Phase 10, as delivered](#phase-10-as-delivered) below.

A platform `documents` table — SHA-256, byte size, sniffed MIME type, original filename, `UNIQUE (org_id, sha256)` so re-uploading a file is idempotent — plus `document_links`, keyed by `(org_id, document_id, app_slug, entity_type, entity_id)`. That link table is what keeps rule 16 intact: LedgerCore attaching a PDF to an invoice and AP-Flow attaching a source image are both apps talking to the platform, never to each other.

`services/storageService.ts` keeps the narrow interface [architecture.md](architecture.md#target-layout) already reserved for it — `put`, `get`, `stat` — so object storage stays a one-file swap. Paths are org-scoped and two-level hex fanned-out, for the isolation reason given in the [renumbering entry](#phase-renumbering--2026-09-10) above.

`/api/v1/documents` is platform-level: upload, list filtered by app and entity, metadata, a streamed download, attach and detach, and a delete that is refused while any link exists. Upload takes `multer` in **memory** storage with a hard size cap, decides the MIME type by **magic bytes and never by the client's `Content-Type` header** (`utils/mimeSniff.ts`, hand-written — no `file-type` dependency), allowlists PDF/PNG/JPEG/CSV, and hashes with `node:crypto`. Downloads set `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`. The blob is written before the database row, and an orphaned blob is tolerated on rollback — rule 5 forbids post-`COMMIT` follow-up work, and an unreferenced file is inert.

**Two deliberate deviations from this section's original planned wording**, recorded here rather than silently, the same way Phase 9b recorded `dateParse` going unused:

1. **`documents` is update-immutable by trigger, not "insert-only.**" `DELETE /documents/:id` is a real route — a document can be removed once nothing links to it, refused with `409` by `documentService` while any `document_links` row still references it. Only `UPDATE` is rejected by the database (`reject_document_mutation()`, raising `0A000`). "Insert-only" was the earlier wording ([schema.md](schema.md) originally said this too, corrected in the same pass); "update-immutable, deletable while unlinked" is what actually shipped.
2. **`documents`/`document_links` carry `created_at` only, no `updated_at`.** Neither row is ever updated, so a `set_updated_at` trigger would have nothing to do.

On the client the vault is a suite-level destination beside `/account`, plus a reusable attachments panel (`components/AttachmentsPanel.tsx`) dropped onto LedgerCore's invoice, bill and journal-entry detail pages — the cross-app proof that the service is genuinely platform-level rather than LedgerCore's with a different prefix.

**Acceptance ✅ — verified.** A PDF renamed with a `.csv` extension is still sniffed as `application/pdf` from its magic bytes, never trusted by filename (`mimeSniff.test.ts`). Two organizations uploading byte-identical files receive two distinct documents at two distinct storage paths (`storageService.test.ts`). A cross-tenant `GET`/`GET .../file`/`DELETE` against another organization's document id returns `404`, never `403` (`platform/documents.test.ts`). The composite FK rejects a `document_links` row whose `org_id` doesn't match its document's, proven with raw SQL bypassing the service entirely, alongside the `0A000` immutability check on both tables (`platform/documentConstraints.test.ts`). **868 server tests** (up from 811) **+ 172 client tests** (up from 161).

**Deliberately not built:** object storage; virus scanning; thumbnail or preview generation; document versioning; blob garbage collection; per-document permissions finer than organization membership; a storage-integrity check comparing `documents` rows against blobs actually on disk (`verify:integrity` does not cover this).

---

## Phase 10, as delivered

**Built in full**, 2026-09-10. `config/apps.ts` flips `ap-flow` from `'planned'` to `'building'`. Produces a draft extraction; **posts nothing to the ledger** — that stays Phase 11's, along with COA mapping, tax split, FX-at-invoice-date, and the review queue.

Four dependencies, all pre-approved for this phase: `tesseract.js` (local OCR — local is the point, PII is located and masked before any image leaves the machine), `sharp` (rasterizing and masking image buffers), `pdfjs-dist` (rendering PDF pages to images), `@anthropic-ai/sdk` (vision extraction of the already-redacted image). `@napi-rs/canvas` appears in the lockfile as `pdfjs-dist`'s own transitive `optionalDependency` — never a direct dependency here, never imported directly; `pdfjs-dist` auto-selects it as its Node canvas factory.

Migration 031: `ap_flow_documents` (registers a platform vault document for processing, a four-state status with **no terminal state** — the first FSM in this codebase where that's true, because nothing here has posted to the ledger yet), `ap_flow_pages` (rasterized/redacted page metadata — one more table than the phase's original sketch), `ap_flow_extractions` (one current extraction per document, replaced wholesale on re-extraction rather than appended). `ap_flow_pages` is deliberately unaudited, the same ruling `bank_match_suggestions` got in migration 019.

The pipeline (`queue/handlers/apFlowExtractHandler.ts`, running as an `ap-flow-extract` background job — event-driven, no repeat schedule) is strictly ordered: rasterize → local OCR → detect PII (hand-written Luhn/Verhoeff checksums, not digit-count matching) → mask (destructive pixel compositing, never a recoverable overlay) → **only then** vision extraction, on the redacted bytes alone. `redactionService.ts` is unprefixed, shared infrastructure, matching `docs/capture.md`'s own promotion note. Every real I/O boundary (`OcrAdapter`, `VisionClient`) is injectable, which is what makes the whole pipeline testable with zero network calls in CI.

Vision extraction forces a tool call (`record_invoice`) rather than parsing free-form text, so a malformed response is structurally impossible; money crosses that boundary as decimal strings, never JSON numbers, so a model's answer never touches a float on its way to becoming cents. An arithmetic contradiction (line items vs. subtotal, subtotal+tax vs. total) is **flagged**, never silently accepted and never auto-rejected — Phase 10 posts nothing, so there's nothing yet to protect by refusing outright.

`/api/v1/capture/documents` — 5 routes (register, list, get, redacted page image, re-extract) — platform-app-namespaced under `/ap-flow`, `org_id` still the only tenancy boundary underneath. Client: `ApFlowDocumentsPage` (a capture control reading the vault's own document list, filtered client-side to scannable MIME types), `ApFlowDocumentDetailPage` (the redacted preview image captioned as exactly that, extracted fields with per-field confidence, an arithmetic-warning panel, `Re-extract` gated by `ConfirmDialog`) — deliberately thin, no per-field editing or account override, which are Phase 11's.

**Three deliberate deviations from this phase's original planned shape**, recorded here rather than silently:

1. **A third table, `ap_flow_pages`, beyond the two the ladder named.** Redacted-page metadata (dimensions, the redacted image's own hash, the masked regions) didn't fit cleanly on either `ap_flow_documents` or `ap_flow_extractions` without conflating "one document" with "one page" — a multi-page PDF needs its own row per page.
2. **The registration enqueue sits outside its own database transaction**, deliberately — a Postgres commit and a Redis `enqueue()` are two separate systems, and enqueuing *inside* the transaction would risk firing a job for a row a subsequent rollback then erases. The accepted cost is the opposite, narrower gap: a crash between commit and enqueue leaves a document visibly stuck at `PENDING`, recoverable via `POST /:id/reextract`. This is **not** routed through the transactional outbox (Phase 7) — that mechanism exists for financial events where losing one silently is unacceptable, and nothing here is financial yet.
3. **The acceptance test proves masking with a generated fixture and an injected fake OCR adapter, not real tesseract.** A hermetic CI run and a real-OCR assertion can't both be satisfied without vendoring a 15MB language pack into the repo. Detection (`pii.test.ts`) and masking (`redaction.test.ts`) are each proven directly, and a real-`tesseractOcr` case exists gated behind `AP_FLOW_OCR_E2E=1`, run deliberately rather than automatically.

One promotion, client-side, recorded the same way: `BackLink.tsx`, `ConfirmDialog.tsx` and `money.ts` moved from `Pages/` to `components/`/`utils/` — AP-Flow's pages needed all three, and an app importing from another app's page directory would be the client mirror of a rule-16 violation. The same move `redactionService.ts`/`storageService.ts` got on the server, for the identical reason: a third consumer makes a file shared infrastructure.

**Acceptance ✅ — verified.** A generated fixture image's masked region reads `(0,0,0)` at every pixel after `redactPage`, while at least one of those same pixels was demonstrably not black before — a raw-pixel comparison, not "the code ran without throwing" (`redaction.test.ts`). A stubbed vision client's captured input bytes hash-match the bytes stored at `redacted_sha256` and do **not** match the rasterized original (`pipeline.test.ts`) — the acceptance criterion for the phase's headline claim. A non-Luhn 16-digit run is left unmasked; a Luhn-valid one is masked across every OCR word it spans (`pii.test.ts`, `redaction.test.ts`). Cross-tenant isolation holds at both the API (`ap-flow/documents.test.ts`) and the worker (`pipeline.test.ts`, a handler run with the wrong `orgId` touches nothing). The database — not the service — rejects an in-place edit of a redacted page or an extraction, and a cross-tenant `ap_flow_documents` registration, proven with raw SQL bypassing `captureDocumentService` entirely (`apFlowConstraints.test.ts`). No test in the suite makes a network call or needs `ANTHROPIC_API_KEY`. **932 server tests** (up from 868) **+ 1 gated E2E case reporting as skipped** **+ 181 client tests** (up from 172).

**Deliberately not built:** posting to the GL; COA mapping from vendor history; tax split; FX normalization at invoice date; the human review queue UI; `ap_flow_line_items` as a real table (line items stay JSONB on `ap_flow_extractions` until Phase 11); a measured PII-detection recall figure, and therefore no "PII cannot leak" claim — the honest claim is "redaction pipeline implemented" (see [study/security-auth/pii-detection-and-redaction.md](../study/security-auth/pii-detection-and-redaction.md)); handwriting or non-English OCR; multi-document PDF splitting; duplicate-invoice detection; re-extraction history (a re-extract replaces the prior attempt; only `audit_logs` remembers it existed).

---

## Phase 11, as delivered

**Built in full**, 2026-09-11. AP-Flow's own draft finally reaches the ledger — the last piece the roadmap owed it. Zero new dependencies.

Migration 032 widens `ap_flow_documents.status`'s CHECK to add **`POSTED`** — this table's first terminal state, replacing the "nothing here is terminal" ruling Phase 10 recorded. `EXTRACTED → POSTED` is the only inbound edge; `POSTED`'s own edge list is empty, enforced twice — once in `AP_FLOW_DOCUMENT_TRANSITIONS`, once by `trg_ap_flow_documents_posted_guard`, a `BEFORE UPDATE` trigger with no carve-out at all (unlike `invoices`' `ISSUED → VOID` exception). Two new tables: `ap_flow_line_items` (materializing what was JSONB-only on `ap_flow_extractions.line_items`, mutable until its parent document posts, then frozen by `trg_ap_flow_line_items_posted_guard` reading the parent's own status) and `ap_flow_vendor_account_map` (the organization's own posting history, keyed by a normalized vendor-name string it computes itself, never LedgerCore's `vendors.id`). Both new tables are audited, unlike `ap_flow_pages` — a reviewer's override and a posting's vendor-history write are business state, not derived output.

**One deliberate scope correction against this doc's own build ladder, made before writing any code:** the ladder's "tax split into `1180` / `2140`" is wrong on its own terms — the two paragraphs above it in [capture.md](capture.md) already say input tax on a *purchase* is an asset (a claim against the tax authority), and `2140 GST/VAT Output Payable` is the *sales* side, which AP-Flow never touches. Posting debits only `1180`; no AP-Flow code path writes `2140`, proven in `posting.test.ts`. **A second correction:** this table's own Phase 11 row and `config/apps.ts`'s AP-Flow skills list both named "3-way matching" and "COGS tracking," neither of which appears in [capture.md](capture.md)'s Phase 11 ladder or acceptance criteria — the detailed spec is authoritative per this table's own note, so neither was built, and both strings are corrected below and in `config/apps.ts`.

**Classification runs as three tiers, cheapest first, each skipping the rest once it hits:** (1) history — an exact `ap_flow_vendor_account_map` lookup, winning outright with no downstream tier ever called; (2) chart — Levenshtein similarity (`utils/levenshtein.ts`, already built for Phase 6) between the line description and every postable Expense account's name, threshold `0.62`, tuned by hand against the default chart and **not measured against a labelled corpus**; (3) the model, given only the still-unmapped lines and the chart's own codes, forced into a `suggest_accounts` tool call so a code outside the chart is structurally discarded rather than becoming a suggestion. Tier 3 is the one place in this pipeline that degrades instead of failing: a missing `ANTHROPIC_API_KEY` or a thrown error leaves those lines `mappingSource: 'NONE'` and logs a warning — the extraction already succeeded, and a classification miss is a reviewer's problem, not a re-run.

**Posting (`services/capture/postingService.ts`) is the app boundary in practice**, and the diff proves it structurally: `grep -rnE "FROM (accounts|journal_entries|ledger_lines|ledger_settings|fx_rates)\b" server/src/services/capture/ server/src/controllers/capture/ server/src/routes/capture/` returns nothing. Every LedgerCore fact — the chart, the posting accounts, the exchange rate — arrives through an exported LedgerCore service function (`accountService`, the newly-promoted `settingsService.resolveApPostingAccountsOnClient`, `fxRateService.requireRateOnClient`) called on this file's own checked-out transaction client, and the entry itself is created by `journalService.createEntryOnClient` with `source_type = 'ap_flow'`, `source_id` = the AP-Flow document's own id. One transaction: the FSM lock, every refusal check, the FX resolution, the posting, freezing `journal_entry_id`/`posted_sha256`/`posted_at`/`posted_by` on the AP-Flow row, and the vendor-history upsert all commit together or not at all — no work after `COMMIT`.

**FX resolves at the invoice date**, never the posting date — AP-Flow has only the one date, unlike a bill's separate `bill_date`/posting-date split. **The expense debit is the line items' own summed amount, never `subtotal_cents`** — a reviewer's account override changes which account is debited, never how much, and a pre-flight integer-equality check (`422`, not a `500` — a bad number here is untrusted model output, not a service bug) refuses to post if line items plus tax don't sum to the total. Two line items on the same account merge into one ledger line, exactly like `billService.approveBill`'s expense-account grouping.

`journal_entry_id` and `ap_flow_line_items.account_id`/`ap_flow_vendor_account_map.account_id` carry **no `REFERENCES`** — rules 8 and 16 collide, and 16 wins, the same ruling `journal_entries.source_id` and `document_links.entity_id` already carry. Validity is enforced at the service layer three times over, ending at `journalService.createEntryOnClient`'s own postable-account check inside the posting transaction.

`GET /ap-flow/review-queue` orders documents arithmetic-failure first, then any unmapped line, then lowest model confidence, then newest — a `LATERAL` join computing `min()` over `jsonb_each_text(field_confidence)` and a count/count-filter pair over `ap_flow_line_items`, both scoped inside the lateral rather than the outer `WHERE`. `PATCH /documents/:id/line-items/:lineId` validates its account through `accountService.getAccountById` (`404` cross-tenant, `422` for a header or inactive account) and sets `mappingSource: 'MANUAL'`. `POST /documents/:id/post` takes no request body — there is nothing for a caller to supply, and accepting one would let a client forge provenance.

Client: `ApFlowReviewQueuePage` (the queue, confidence colour-banded red/amber/neutral), `ApFlowDocumentDetailPage` restructured into a two-column review — the existing redacted-preview caption unchanged, a per-line account `<select>` beside a mapping-source chip, and a `ConfirmDialog`-gated **Post to ledger** button disabled with a stated reason whenever arithmetic fails or a line is unmapped. A `POSTED` document shows its journal-entry link, posting timestamp, and `posted_sha256` in a labelled `font-mono` block, with Post and Re-extract both absent rather than disabled.

**Acceptance ✅ — verified**, the phase's own three criteria, each a named test in `posting.test.ts`: a two-line receipt posts one balanced entry debiting two different accounts (`a two-line receipt posts one balanced entry debiting two different accounts`); re-approving a posted document returns `409` and creates no second `journal_entries` row (`re-posting the same document does not create a second entry`); the posted entry's `source_id` resolves back to a document whose `posted_sha256` still matches the bytes in the vault (`the posted entry's source_id resolves back to the document's stored hash`). `npm run verify:integrity` passes after AP-Flow has posted. Cross-tenant isolation and the ROLLBACK path (a failed post leaves the document `EXTRACTED` and `ledger_lines` row count unchanged) are both proven. **984 server tests** (up from 932, plus the same 1 gated E2E case still reporting as skipped) **+ 189 client tests** (up from 181).

**Deliberately not built, per this doc's own scope correction above:** 3-way matching; COGS tracking; a `2140` write path anywhere in AP-Flow. Also not built: editing an extracted amount (only the account per line is editable — a wrong number is fixed by re-extracting); un-posting or reversing from AP-Flow's own side (correction is LedgerCore's `POST /journals/:id/reverse`, reached from the linked journal entry); an outbox event or webhook for a posting (the five events CLAUDE.md names are the complete set; nothing here adds a sixth); open-item or partial-document posting; duplicate-invoice detection; a measured PII-detection recall figure, unchanged from Phase 10's own limit.

---

## Phase 12, as delivered

**Phase 12** — FP&A Engine, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29, as delivered](#phase-29-as-delivered).

---

## Phase 13, as delivered

**Phase 13** — ForecasterPro, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29, as delivered](#phase-29-as-delivered).

---

## Phase 14, as delivered

**Phase 14** — UnitEcon, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29, as delivered](#phase-29-as-delivered).

---

## Phase 15, as delivered

**Phase 15** — BoardDeck Automator, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29, as delivered](#phase-29-as-delivered).

---

## Phase 16, as delivered

**Phase 16** — TaxGuard AI, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29, as delivered](#phase-29-as-delivered).

---

## Phase 18, as delivered

**Phase 18** — the sandbox dataset, **removed 2026-09-23** (Phase 29). Never revived; see [Phase 29, as delivered](#phase-29-as-delivered).

---

## Phase 29, as delivered

**Executed 2026-09-23.** A pure deletion phase, not a strategic-sequence phase — it takes the next free number rather than colliding with the reserved 20–23 range, the same reasoning that let Phase 18 jump ahead of 17 and Phase 24 jump ahead of 20–23.

**Removed:** TaxGuard AI (Phase 16), FP&A Engine (Phase 12), UnitEcon (Phase 14), BoardDeck Automator (Phase 15), and ForecasterPro (Phase 13) — all five apps, in full: every server service/controller/route/schema/test directory, every client page and test, their queue handlers (`boarddeck-generate`, `taxguard-embed`), their `reportService`/`types/accounting.ts` cross-app bridge functions, their `TAXGUARD_*`/`VOYAGE_API_KEY` env vars, and their five spec files (`docs/{taxguard,fpa-engine,unitecon,boarddeck,forecaster}.md`). The Phase 18 sandbox dataset (`sandbox_datasets`, `POST /api/v1/sandbox`, `npm run seed:demo`, `SandboxCard.tsx`) was removed alongside them since it existed to demo all eight apps together. The suite is now **LedgerCore, AP-Flow and StockLedger**, three apps — `server/src/config/apps.ts`, `server/src/routes/index.ts` and `client/src/apps/registry.ts` all name exactly those three slugs.

**Migrations — additive only, per rule 13.** `033`–`047`, the twenty tables the five apps and the sandbox built, are **not deleted or renumbered** — they stay on disk, unedited, still checksum-verified on every `npm run migrate`. A new migration, `068_platform_drop_retired_apps.sql`, drops all 20 tables (children before parents, `CASCADE` as belt-and-braces since nothing ever referenced one), drops the `vector` extension, and deletes any `organization_apps`/`onboarding_states`/`document_links` row naming a retired slug. `audit_logs`, `ai_model_calls`, `outbox_events` and `webhook_deliveries` rows carrying a retired `app_slug` were deliberately **left in place** — they record what genuinely happened, and rewriting them would falsify the Phase 5 CDC trail. See [schema.md § Phase 29](schema.md#phase-29--five-apps-retired-platform--applied) for the full table list and the `docker-compose.yml`/pgvector trade-off this forces (a fresh database still creates all 20 tables and immediately drops them again, since `033`–`047` run first regardless of `068`'s existence).

**A real, mid-execution database-state bug was found and fixed, not routed around.** The shared dev Postgres already had a migration recorded at slot `068` from an unrelated, unmerged branch's work-in-progress (two empty tables, never on `main`). Renumbering this phase's migration to avoid the collision was tried first and rejected — `migrate.ts` enforces a strictly gapless *disk-file* sequence independent of the database, so any name other than `068_*.sql` fails before the database is even consulted. The orphaned WIP tables (confirmed empty) and the stray `schema_migrations` row were removed directly from the shared database, with the organizations/users already in it verified untouched before and after. This phase's migration kept its originally planned name, `068_platform_drop_retired_apps.sql`.

**Test counts.** **1550 server tests** passing (2 skipped — the same pre-existing gated live-provider cases every phase since 16 has carried; down from 1969 — roughly 27 server test files belonged to the removed apps and the sandbox) **+ 283 client tests** passing, 0 skipped (down from 338 — 14 client test files removed). Both suites are zero-failure, full clean runs. `npm run verify:integrity` passes all five checks, unaffected by this phase by construction — none of the five checks belonged to a retired app. `guardrail-review` over the complete diff reported zero violations.

**Deliberately not built:** nothing was archived — the five apps' code was **deleted**, not moved to a branch or a flag-gated dead path. Reviving one means rebuilding it from this roadmap entry, its old (now-deleted) spec file's last committed content, and its migrations, which is why `033`–`047` were kept on disk rather than squashed away — they are the one piece of the historical record a rebuild could not otherwise recover. Now-orphaned npm dependencies (a possible `.pptx` generator, `pdf-parse`) were **not** audited or removed in this pass — out of scope, since rule 14 governs adding a dependency, not removing one, and an incorrect removal risks breaking AP-Flow's shared document pipeline; a separate follow-up should audit `server/package.json` against actual imports.

**Debt carried forward, not paid here:** Phase 27's skipped study notes are still owed — this phase only corrects notes that made false present-tense claims about a removed app or the sandbox (`study/architecture/deterministic-demo-fixtures.md` and others, marked historical rather than deleted), it does not write the notes Phase 27 itself never wrote.

---

## Module map

The domain, headline skills, and DB/engineering pattern for each module of the product. Headings keep each module's original app name alongside its current one (Phase 33).

### Accounting (was LedgerCore) — Core Accounting & Systems — Phases 3–4, 6, 8, 9b, 17

The system of record every other app posts into. Double-entry integrity enforced by the database itself, an append-only ledger, multi-currency, bank reconciliation, and a QuickBooks API sync. Full spec: [accounting.md](accounting.md).

*Includes:* chart of accounts with parent/child hierarchy, manual journal entries, reversing entries, trial balance, fiscal periods with close/lock, P&L, balance sheet, AR/AP subledgers, bank CSV ingestion with confidence matching, multi-currency FX with realized and unrealized gain/loss, chart and opening-balance import for a business migrating in (9b), QuickBooks Online sync (17).

*Pattern:* strict double-entry validation inside `BEGIN...COMMIT`, all amounts integer cents, and the same invariant enforced a second time by a `DEFERRABLE INITIALLY DEFERRED` constraint trigger that fires at `COMMIT` — the application is not the only thing standing between the ledger and an unbalanced entry. Posted rows are immutable by trigger, not by convention. `source_type` / `source_id` on `journal_entries` is the hook every other app uses to post into the GL.

### Capture — the bill inbox (was AP-Flow) — Operational Accounting — Phases 10–11, 19

A photograph of a receipt becomes a balanced, auditable journal entry. Full spec: [capture.md](capture.md).

*Pattern:* documents are OCR'd **locally** first, so PII can be located and masked on the pixels before any image reaches an external vision model; the redacted image then goes to Claude Vision for structured extraction with per-field confidence. GL coding is inferred from the organization's own posting history before a model is consulted. Individual line items map to distinct accounts, not one lump total. Posts into LedgerCore via `source_type = 'ap_flow'`, stamping the source document's SHA-256 onto the entry so an auditor can walk from a ledger line back to the original image.

### Inventory (was StockLedger) — Inventory & Warehousing — Phases 28, 32

Perpetual inventory for retail traders, manufacturers, distributors and real-estate developers alike. Full spec: [inventory.md](inventory.md).

*Pattern:* an industry-chosen starting catalogue (10 profiles, code copied into the org's own tables, not read live); per-org custom item/serial attributes as JSONB, validated in the service layer against a relational definitions table; a configurable item-code grammar with per-scope-key gapless counters; QR label generation with a deliberately minimal scan payload; moving-average and specific-identification perpetual valuation over an append-only movement ledger with an integrity-checked derived balance cache; deterministic multi-row lock ordering to keep concurrent transfers deadlock-free. `requires: []` — the one app in the suite posting nothing to the GL and reading no other app's tables; the eighth app added to the registry, not a LedgerCore module — Phase 29 later retired five of the other seven.

**Five further apps once had their own entry here** — TaxGuard AI (Phase 16, RAG over `pgvector` with question redaction), FP&A Engine (Phase 12, a linked 3-statement projection model), ForecasterPro (Phase 13, driver-based rolling forecasts and zero-based budgeting), UnitEcon (Phase 14, cohort retention and PVM variance), and BoardDeck Automator (Phase 15, close automation and `.pptx` deck generation) — all removed from the suite on 2026-09-23. See [Phase 29, as delivered](#phase-29-as-delivered) for what was removed and why, and their now-deleted spec files' last content in git history if the mechanism detail is needed.

---

## Phase 19, as delivered

**Built 2026-09-13/14.** AP-Flow's straight-through-processing slice: a second extraction/classification provider, posting rewritten onto a real LedgerCore bill, a confidence-gated auto-post, and direct upload from AP-Flow's own page. No new dependency, server or client. Migrations 048–050. **1451 server tests** (up from 1394 — the full suite, one run, zero regressions) **+ 247 client tests** (up from 244).

**A real Phase 11 bug, found and fixed.** Phase 11's `postingService.ts` credited the AP control account (`2100`) with a raw `journalService.createEntryOnClient` call and no `bills` row behind it. `agingService.apAging`'s reconciliation (subledger total vs. control-account balance) went `false` the instant AP-Flow posted anything, and the resulting payable could never be paid through `/payments` — both signs the posting path was routing around the subledger it claimed to be part of. The fix reroutes posting through two newly-exported LedgerCore `*OnClient` functions — `billService.createCapturedBillOnClient` and `billService.approveBillOnClient` — called on `postingService`'s own transaction, so an AP-Flow posting now **is** a bill, `source_type = 'bill'`, indistinguishable from one a human entered by hand. `npm run verify:integrity` and the full sandbox reseed (which posts one AP-Flow document) both pass green against the rewritten path.

**Multi-provider extraction (`services/capture/modelClient.ts`).** `CAPTURE_AI_PROVIDER` (`anthropic` | `gemini`, env-selected, default `anthropic`) resolves one `StructuredModelClient` interface both `extractionService.ts` and `mappingService.ts` call. Anthropic keeps Phase 10/11's forced-tool-call shape; Gemini is called over plain `fetch` — no SDK, the identical rule-14 precedent TaxGuard's Voyage client set — using `responseMimeType: 'application/json'` + `responseSchema` (an OpenAPI-subset dialect distinct from Anthropic's JSON Schema, which is why `field_confidence` is a fixed object on the Gemini side rather than an open map). Extraction now also captures `due_date`. A gated live case (`AP_FLOW_GEMINI_E2E=1`) proves a real Gemini call end to end; every other case in the suite injects a stub and makes zero network calls, matching Phase 10's own discipline.

**Amendment, 2026-09-14 — the shipped default Gemini model was retired.** `gemini-2.5-flash`, the default `CAPTURE_GEMINI_MODEL` at ship time, began returning `404` ("no longer available to new users") for this project's key — it still appeared in Google's `ListModels`, but `generateContent` had stopped serving it. Fixed by pinning the default to `gemini-3.6-flash` and adding a new `geminiThinkingConfig` export to `modelClient.ts`: Gemini 3.x replaced the 2.5 family's `thinkingConfig.thinkingBudget` (an integer token allowance) with `thinkingConfig.thinkingLevel` (a coarse enum), and some 3.x models — `gemini-3.6-flash` confirmed — hard-reject the old `thinkingBudget` field with `400 INVALID_ARGUMENT` rather than ignoring it, so the fix is model-family-aware rather than a blanket swap: `gemini-2.5-*` still gets `thinkingBudget: 0`, everything else gets `thinkingLevel: 'low'`. The gated E2E case (`AP_FLOW_GEMINI_E2E=1`) is what proved the live path end to end — and turned up a second, unrelated pre-existing bug in the same file: the suite-wide `beforeEach` stubbed `globalThis.fetch` to throw for every case, including the live one, so that case had never actually reached the network even when force-enabled; fixed by restoring the real `fetch` at the top of that one case. The Gemini 502 error message (`"Gemini request failed with status <code>"`) now also appends Google's error `status` enum in parentheses when present (e.g. `(NOT_FOUND)`) — never the provider's free-text message — so a future retirement is diagnosable from the failed document's `failure_reason` alone, without needing live API probing to identify. A full, unmocked `npm test` run (not done routinely — it takes ~30 minutes against real Postgres) turned up a third, unrelated pre-existing gap in the same incident: `vitest.config.ts`'s test `env` override never pinned `CAPTURE_AI_PROVIDER`/`ANTHROPIC_API_KEY`/`GEMINI_API_KEY`, so with a real `CAPTURE_AI_PROVIDER=gemini` and a live key already in this project's `server/.env`, two tests that assert the *unconfigured*-provider fallback (`extraction.test.ts`'s `503`, `mapping.test.ts`'s `NONE`) were silently making real calls to a real model instead. Fixed by pinning those three variables to the unconfigured state in `vitest.config.ts`, matching the file's own stated intent that the suite "does not depend on what happens to be in your local `.env`." Confirmed with two full suite runs: 116/116 files, 1455 passed, 2 skipped (the gated live cases), 0 failed.

**Tax allocation and vendor resolution.** `utils/money.ts` gained `allocateCents` — largest-remainder allocation in exact `BigInt` arithmetic, guaranteeing the parts sum to exactly the input total, which per-line `scaleCents` cannot promise. `vendorService.findOrCreateVendorByNameOnClient` matches an existing active vendor by normalized name or creates one, serialized per `(org, normalized name)` by a transaction-scoped `pg_advisory_xact_lock` against the race a plain `SELECT`-then-`INSERT` would leave open (`vendors.name` carries no `UNIQUE` constraint). Posting a duplicate invoice number for a vendor is now a clean `409`, for free, via `ux_bills_vendor_reference` — duplicate-invoice detection nobody had to build separately.

**Confidence-gated auto-post.** Off by default, per organization (`ap_flow_settings`, migration 050). `services/capture/autoPostPolicy.ts`'s `evaluateAutoPost` is pure — no database, no network — and checks every gate rather than stopping at the first failure (arithmetic, vendor name, invoice number, invoice date, positive total, line items present and mapped and non-negative, field/mapping confidence against the configured threshold, an optional base-currency amount limit), so a reviewer sees the complete picture in `auto_post_blockers` in one read. `HISTORY`-tier account mappings bypass the confidence threshold — an organization's own posting history is ground truth, the identical ruling Phase 11 gave it at classification time. The extraction worker calls `attemptAutoPost` directly after `savePipelineResult`; it never throws, so a blocked or rejected auto-post (a duplicate invoice, a locked fiscal period, a missing FX rate) degrades to a recorded `POSTING_REJECTED` blocker rather than ever marking a cleanly-extracted document `FAILED`.

**Direct upload (`POST /ap-flow/documents/upload`).** Vaults and registers a document in one call — `ApFlowUploadPanel.tsx` on `ApFlowDocumentsPage` — rather than requiring the vault's own upload page first. Also fixed, incidentally: the documents list previously rendered a `POSTED` document with the `Failed` pill (the `StatusPill` component had never been given a `POSTED` branch).

**Deliberately not built at the time, and explicitly deferred rather than dropped: Google Drive folder intake.** The original scope for this phase included a per-org OAuth2/PKCE-authenticated Google Drive connection, polled every 5 minutes, importing new files automatically — hand-rolled `fetch`-based OAuth, AES-256-GCM token encryption at rest, two new tables, a background sweep job, and a client settings page. None of it was built this pass; `plans/phase-19-ap-flow-automated-intake.md` was kept (not deleted) specifically so Slice E's full design survived for that work, and its header recorded exactly which files A–D changed underneath it. **It has since been delivered — see [Phase 19.2, as delivered](#phase-192-as-delivered) below** (the plan file has since been deleted, its design already shipped). Also not built by this phase: per-org AI provider choice (the selection is one server-wide env var — still true as of 19.1/19.2); auto-post re-evaluation after a manual line-item edit; a negative line item (a credit note) reaching auto-post or manual posting at all (`bill_lines.unit_price_cents >= 0` still holds); an outbox event or webhook firing on an auto-post; OAuth application verification (moot without Drive intake — still not built, see 19.2's own gaps).

---

## Phase 19.1, as delivered

**Built 2026-09-17.** A platform-level `ai_model_calls` table (migration 051) and `services/aiUsageService.ts` — every AP-Flow extraction/classification call is recorded with its token counts, latency, outcome, and cost when the calling model carries a verified price, surfaced over `GET /api/v1/ai-usage` and on each document's own detail page. No new dependency, server or client — token usage is read straight off the provider responses `modelClient.ts` already parses.

**A real gap in the existing seam, found and fixed as a prerequisite.** `StructuredModelClient.generateStructured` returned only the model's structured output — every token count both Anthropic and Gemini already send back was being silently discarded. `generateStructured` now returns `{ value, usage }`; `normalizeAnthropicUsage` and `normalizeGeminiUsage` (both new exports on `modelClient.ts`) fold each provider's incompatible usage shape into one `ModelUsage` type. Anthropic's `cache_creation_input_tokens` (a cache **write**, billed as input) is folded into `inputTokens`; `cache_read_input_tokens` is reported separately as `cachedInputTokens`. Gemini's `thoughtsTokenCount` is billed as output, so it is folded into `outputTokens` **and** reported separately as `reasoningTokens` for visibility — `reasoningTokens` is informational only and is never added to a cost a second time.

**Costing.** `utils/microUsd.ts` is operational AI spend in millionths of one US dollar — its own branded integer type, deliberately never `Cents` and never in `utils/money.ts`: a single model call routinely costs a fraction of one cent, which cents cannot represent, and a separate brand makes "AI spend posted to the GL" a compile error rather than a rounding argument. `config/aiPricing.ts` holds one hand-verified price (`claude-sonnet-5`: $2.00/$10.00 per 1M input/output tokens, verified against Anthropic's published table 2026-06-24) under a version stamp, `AI_PRICING_VERSION`. A model absent from that table — Gemini, at ship time, since its price was not verified when this table was written — is not an error: its calls are recorded with real tokens and `cost_micro_usd NULL`, and the usage summary reports them separately as `unpricedCallCount` rather than folding a fabricated number into the total. The AI usage page states this explicitly rather than showing a total that silently understates real spend.

**Recording seam.** `extractionService.ts` and `mappingService.ts` must never import `db/connect.js` (both files' own header comments say so). Metering is reported instead through an injected `onModelCall` callback — `queue/handlers/apFlowExtractHandler.ts` builds one closure per pipeline run and passes it into both services, filling in `entityType`/`entityId`/`createdBy` the services themselves don't know. `aiUsageService.recordCall` never throws — a metering failure is logged and swallowed, the same posture `autoPostService.recordBlockersSafely` already takes, because a spend-tracking bug must not be able to fail a document that extracted fine. Only calls that actually reached a provider are recorded — a `503 "... is not configured"` throws before any request and records nothing.

**Schema.** `ai_model_calls` (migration 051) is a **platform** table, not namespaced under AP-Flow — `app_slug` on the row carries the namespace, the identical convention `audit_logs`/`document_links` already use (rule 16), so TaxGuard AI can adopt this table later with zero migration. Append-only by a `BEFORE UPDATE`-only trigger (never `BEFORE DELETE`, so an org's cascade-delete still works); deliberately not CDC-audited, since it admits no UPDATE/DELETE for `audit_row_change` to capture and doing so would only duplicate every INSERT into a second append-only table at the same volume.

**Client.** A new `ApFlowUsagePage.tsx` (`/app/ap-flow/usage`) with date-range filtering, totals, and by-model/by-purpose/by-day tables; a per-document "AI usage for this document" panel on `ApFlowDocumentDetailPage.tsx`.

**Acceptance ✅ — verified.** `npm run migrate` applies migration 051 idempotently, twice. Full server and client suites pass, zero regressions in either pre-existing suite — see the combined count in [Phase 19.2, as delivered](#phase-192-as-delivered) below (both half-steps landed in the same pass and share one final verification run). Cross-tenant isolation proven: one organization's `GET /ai-usage` totals stay zero after another organization records calls, `listCallsForEntity` returns nothing for another organization's entity id, and a forged `orgId` in the query string, a header, and the body simultaneously is byte-identical to the honest response.

**Deliberately not built.** Retention or partitioning on `ai_model_calls` despite unbounded growth — the same accepted posture `audit_logs` already carries at portfolio scale. A verified cached-input pricing rate distinct from the plain input rate — harmless today since no AP-Flow caller sends `cache_control`, so `cached_input_tokens` is always `0`, but `aiUsageService`'s comment flags it as a real over-estimate the moment prompt caching is introduced. TaxGuard AI's own `answerService`/`embeddingService` calls are not yet wired into this meter — the table and service are ready for it, but instrumenting a second app was out of this pass's scope.

---

## Phase 19.2, as delivered

**Superseded the same day by [Phase 19.3, as delivered](#phase-193-as-delivered) below** — kept here as history; the tables this section describes were renamed and the single-folder design replaced.

**Built 2026-09-17, the same pass as 19.1.** Google Drive folder intake — the item Phase 19 deferred, not dropped. A per-org OAuth 2.0 + PKCE Drive connection (`drive.readonly` scope), a background sweep polling every connected organization every 5 minutes, and a manual "Sync now". No new dependency: OAuth and the Drive v3 REST surface are hand-rolled over `fetch` (`services/capture/googleDriveClient.ts`) — no `googleapis` SDK, the identical no-SDK precedent `modelClient.ts`'s Gemini adapter and `embeddingService.ts`'s Voyage adapter already set; encryption and hashing come from Node's built-in `node:crypto` (`utils/secretBox.ts`, `utils/pkce.ts`), the same module `utils/webhookSignature.ts` already uses. Migration 052.

**This is the design `plans/phase-19-ap-flow-automated-intake.md`'s Slice E specified, re-verified against the tree on 2026-09-17 and executed with the corrections that drift required** — the migration number (051 was already taken by 19.1's metering table), a few "new" steps that turned out to already exist from Phase 19 itself (the settings page, its route, and the auto-post/settings client fetchers), and nothing else. The plan file has been deleted now that its design has shipped.

**OAuth flow.** `startConnect` generates a random `state` and PKCE `verifier`, stores only a SHA-256 hash of the state and an AES-256-GCM-encrypted verifier, and returns Google's authorization URL. `completeConnect` — reached at `GET /drive/oauth/callback`, which carries **no session** — claims the matching state row first (atomically clearing it, so it is single-use) and only then calls Google, with no transaction held open across that network call (rule 5). The org comes from the matched row, never from the request — the state hash *is* the credential, the first of two documented exceptions to rule 1 in this slice (the second is the scheduler's `listConnectionsDueForSync`, which reads across every organization by design, ids only, every downstream call re-scoping by that row's own `org_id`).

**Secrets at rest.** The refresh token and PKCE verifier are AES-256-GCM encrypted (`utils/secretBox.ts`, a random 12-byte IV per call, format `v1.<iv>.<tag>.<ciphertext>`) under `INTEGRATION_ENCRYPTION_KEY` — a separate concern from the JWT token secrets (rule 11), never reused. `GET /drive` never selects the ciphertext columns; no log line, error message, or API response in this slice ever includes a token, verifier, state, or ciphertext.

**Import pipeline.** A sync lists the connected folder's PDF/PNG/JPEG files, skips any Drive file id already seen for that organization (`ap_flow_drive_files`, `UNIQUE (org_id, drive_file_id)` — one file is imported at most once, even across a folder change or a reconnect), and imports up to `AP_FLOW_DRIVE_MAX_FILES_PER_SYNC` (25) new ones per run through the exact same `captureDocumentService.captureFile` path direct upload uses. An imported file is therefore extracted, classified, metered (19.1, for free — no extra wiring), and auto-posted if the organization has that enabled, indistinguishable from a file dropped in by hand. A file over the 10 MB limit is skipped without ever being downloaded (`Content-Length` checked before the body is read, then the actual byte count after). `invalid_grant` on a refresh (Google access was revoked) moves the connection to `NEEDS_REAUTH` rather than failing the sync loudly.

**Schema.** `ap_flow_drive_connections` (`UNIQUE (org_id)`, one connection per tenant) and `ap_flow_drive_files` (migration 052). `ap_flow_drive_files.ap_flow_document_id` uses PostgreSQL 15+'s column-list `ON DELETE SET NULL (ap_flow_document_id)` form — nulling only that column, never `org_id`, when the AP-Flow document it points at is deleted, avoiding the two-column composite-FK `SET NULL` trap that would otherwise corrupt tenant scoping on the surviving row (see [study/postgresql/composite-foreign-keys-for-tenancy.md](../study/postgresql/composite-foreign-keys-for-tenancy.md)). Neither table is CDC-audited — `audit_row_change` would copy `refresh_token_ciphertext` into an append-only `audit_logs` row forever, and an encrypted secret is still a secret.

**Client.** A "Google Drive" card added to the existing `ApFlowSettingsPage.tsx`, beside the Phase 19 auto-post card — connect/reconnect, folder input, sync-now, status, and a `ConfirmDialog`-gated disconnect that states plainly it removes only the connection, not files already imported.

**Acceptance ✅ — verified.** `npm run migrate` applies migrations 051 and 052 idempotently, twice, in the same run 19.1 verified. **1546 server tests** (up from 1451, +95 — the full suite, one clean run, zero regressions, 2 skipped: the pre-existing gated live-provider cases) **+ 257 client tests** (up from 247, +10). New server coverage: 16 metering unit tests (`microUsd.test.ts`), 6 secretBox/PKCE tests, 10 constraint tests (`platform/aiUsageConstraints.test.ts`), 17 service/route tests (`platform/aiUsage.test.ts`), 8 Google Drive client tests (`googleDriveClient.test.ts`), 16 Drive intake tests (`driveIntake.test.ts`), plus ~19 new cases folded into `modelClient.test.ts`/`extraction.test.ts`/`mapping.test.ts`/`pipeline.test.ts`/`apFlowConstraints.test.ts`. New client coverage: 6 `apFlowUsage.test.tsx`, 4 `apFlowSettings.test.tsx`. Cross-tenant isolation proven: a sync against another organization's connection id writes nothing to either organization's `ap_flow_documents`; `GET /drive` under a forged org header still returns only the honest org's own connection.

**Two real bugs found and fixed by the tests themselves, not by inspection.** `completeConnect`'s claim query set `pkce_verifier_ciphertext = NULL` and tried to `RETURNING` it in the same statement — `RETURNING` reflects post-update values, so the returned ciphertext was always `NULL` and every real OAuth completion would have failed decrypting it. Fixed by splitting the claim into a `SELECT ... FOR UPDATE` (captures the old value) followed by a separate `UPDATE` inside the same transaction, atomic via the row lock, and still satisfying `chk_ap_flow_drive_connections_state_complete`'s all-three-null-together invariant. Separately, `completeConnect`'s final `UPDATE ... status = 'CONNECTED'` never checked its affected row count, so a connection deleted mid-flow (disconnect racing an in-progress authorization) would have silently reported success without actually connecting anything; it now checks `rowCount` and reports `409` honestly. A third, smaller gap closed by review rather than a failing test: `setFolder`'s `invalid_grant` handler updated `status = 'NEEDS_REAUTH'` with no status guard in its `WHERE` clause, unlike the equivalent path in `syncConnection` — now consistent.

**Deliberately not built.** Per-org AI provider choice — a Drive-imported file still uses the one server-wide `CAPTURE_AI_PROVIDER`. A second Drive folder or a second connected Google account per organization (`ux_ap_flow_drive_connections_org` is `UNIQUE (org_id)` by design). OAuth application verification with Google — an unverified app shows Google's own warning screen and is capped at a small number of test users, accepted for a portfolio build. Drive push notifications — polling only; this dev setup has no public HTTPS endpoint to receive one. An outbox event or webhook firing on an import.

---

## Phase 19.3, as delivered

**Built 2026-09-17, the same day as 19.2 — a rework prompted by a direct question: could Drive intake be simpler to connect, and could one folder feed more than one app?** Two independent decisions came out of that: authenticate with a Google service account instead of requiring every tenant to walk an OAuth consent screen, and let a folder declare what it's *for* so its files route to the app that actually parses that kind of document.

**Why a service account, concretely.** OAuth's `drive.readonly` scope is Google-classified **restricted** — real production use needs an annual third-party security assessment, not just a review. Worse for a project like this: an OAuth app in Google's **"Testing" publishing status is issued refresh tokens that expire after 7 days**, so a 19.2-style connection would have silently died weekly. A service account authenticates as itself via RFC 7523's JWT-bearer grant — no consent screen, no Google verification, and structurally no refresh token to expire, because there is nothing to refresh: a fresh signed assertion trades for a fresh access token any time, using only a key already held locally. The tenant grants access by sharing a folder with the service account's address, exactly as they'd share with a colleague. OAuth is **retained**, not removed, as the fallback for a Workspace tenant whose admin blocks external sharing.

**Why folder purpose, concretely.** 19.2 hard-coded one folder per org, feeding AP-Flow only. Two real parse destinations already existed in the codebase before this phase — AP-Flow's vision pipeline (PDF/PNG/JPEG → OCR → bill) and LedgerCore's CSV bank-statement parser — with no intake path connecting Drive to the second one. A folder now declares `VENDOR_BILL` or `BANK_STATEMENT`, and many folders can exist per org.

**The promotion, and its rule-16 justification.** With two destination apps, the integration could no longer honestly live under `/api/v1/capture/drive` — it moved to `/api/v1/integrations/drive`, alongside `/documents` and `/ai-usage` as platform-level infrastructure belonging to no single app slug. The actual routing is `services/integrations/driveIntakeDispatcher.ts`: a `switch` on purpose calling exactly one function per branch — `captureDocumentService.captureFile` or `bankImportService.importStatement`, each app's own public service, never its tables. The file contains zero SQL, provably (`grep -c "pool\.query\|client\.query"` returns `0`), and a third purpose is a compile error until the dispatcher's exhaustiveness check is updated. See [study/architecture/modular-monolith-app-namespacing.md](../study/architecture/modular-monolith-app-namespacing.md).

**The table rename, signed off.** `ap_flow_drive_connections` → `integration_drive_connections`, `ap_flow_drive_files` → `integration_drive_files`, both in a new migration (053) that never touches 052's own file — rule 13's protection is for the file that created a table, not the table's name forever. Every constraint and index kept its 052-era name through the rename (Postgres renames only the table itself) until 053 explicitly renamed those too, driven from a `pg_constraint`/`pg_index` catalog loop rather than a hand-typed list, since several names are Postgres-auto-generated and a wrong guess would fail the whole migration. See [study/postgresql/migrations-and-schema-evolution.md](../study/postgresql/migrations-and-schema-evolution.md).

**Four real defects fixed, found while re-deriving this design rather than by a failing test:**
1. **The due-query never used `last_synced_at`.** 19.2's `listConnectionsDueForSync` had no time predicate at all despite the column existing — every connected org was swept every tick, relying entirely on the sweep handler's time-bucketed jobId to avoid re-enqueueing. The new `listFoldersDueForSync` filters on it directly.
2. **No incremental cursor.** Every 19.2 sync re-listed the entire folder from scratch. Each folder now carries `drive_cursor`, a `modifiedTime` high-water mark passed as `listFolderFiles`'s `modifiedSince` option, rewound by 60 seconds from the newest timestamp seen (Drive's `files.list` is not a snapshot, so a file can surface with a timestamp slightly behind one already returned) — and advanced **only** when a listing came back both complete (under the per-sync cap) and error-free, so a truncated page or one file's transient failure can never be silently skipped on the next poll.
3. **No protection against an overlapping sync.** At 19.2's 5-minute poll this never mattered; at 19.3's ~60-second poll a slow sync can plausibly still be running when the next tick fires. `syncFolder` now claims its folder with a single conditional `UPDATE ... WHERE (last_synced_at IS NULL OR last_synced_at < now() - interval) RETURNING ...` before doing any work — `rowCount = 0` means someone else already has it, no lock needed, the row's own predicate is the lock.
4. **`resetTables()`'s test helper never listed the Drive tables.** Confirmed absent from the TRUNCATE list at `factories.ts` — 19.2's Drive rows leaked between test files. Fixed in the same pass.

**The legacy callback, kept deliberately.** `GOOGLE_OAUTH_REDIRECT_URI`'s default moved with the route, from `/api/v1/capture/drive/oauth/callback` to `/api/v1/integrations/drive/oauth/callback`. Anyone with the old value pinned in `.env` would otherwise 404 with nothing explaining why, and fixing it means hand-editing the Cloud Console's authorized-redirect list — so `routes/capture/driveRoutes.ts` shrank to exactly one route, the callback alone, kept until no `.env` in use still names the old path.

**A Redis-resident scheduler does not follow a code rename.** `upsertJobScheduler`'s repeatable-job state lives in Redis, keyed by an id the code chose — renaming the queue in TypeScript does nothing to the old scheduler already ticking there. `startWorkers` explicitly calls `removeJobScheduler('ap-flow-drive-sweep-tick')` once, or it would have fired forever against a queue no worker consumes. See [study/architecture/background-jobs-and-queues.md](../study/architecture/background-jobs-and-queues.md).

**Client.** The Drive card moved off `ApFlowSettingsPage.tsx` (which now only links to it) onto a new platform page, `/integrations`, alongside `/documents`. The service-account path is the default: the page shows the address to share with, a copy button, and — only when OAuth is also configured — a secondary "Connect with your Google account instead" link. Each folder is its own card: purpose, an account picker and date-format select for `BANK_STATEMENT`, sync-now, and a `ConfirmDialog`-gated remove.

**Acceptance ✅ — verified.** `npm run migrate` applies migration 053 idempotently, twice. Full server and client suites pass, zero regressions. Cross-tenant isolation proven at both the service layer (`syncFolder` against another org's folder id writes to neither organization; a `BANK_STATEMENT` folder naming another org's account fails `422 Bank account not found`, never a leak) and the HTTP layer (`GET`/`PATCH`/`DELETE` on another org's folder all 404, never 403; a forged `orgId` in the query, a header, and the body together produce a byte-identical response to the honest request).

**Deliberately not built.** Google Sheets in a watched folder — `alt=media` cannot export a Google-native file; a Sheet is simply never listed. Drive push notifications — still polling only; `files.watch`/`changes.watch` need a publicly reachable HTTPS endpoint with a CA-signed cert and, for `changes.watch`, are whole-drive rather than folder-scoped regardless. A `RECEIPT` or AR-invoice folder purpose — no parser exists for either yet. Re-import when a Drive file is edited in place (the dedupe key is the Drive file id, not its content or `modifiedTime`). An outbox event or webhook firing on an import. Folder-level RBAC finer than the connection's own OWNER/ADMIN gate. Service-account key rotation tooling — rotating means generating a new key in the Cloud console and redeploying by hand.

---

## Phase 19.4, as delivered

**Built 2026-09-18, a real bug reported from actually using Phase 19.3.** Uploading a renamed copy of an already-captured invoice through a Google Drive folder was imported (the Drive-intake log recorded `IMPORTED`) but never appeared anywhere in AP-Flow's document list — no new row, no error, nothing to act on. The Document Vault is content-addressed by SHA-256, so identical bytes under a different filename resolve to the same vault row; AP-Flow's own `ap_flow_documents.document_id` carried a `UNIQUE (org_id, document_id)` constraint that made a second registration of that vault row physically impossible, so `captureFile` silently returned the pre-existing registration instead. The fix: a second capture is now a real, visible event.

**The fix, mechanically.** `ux_ap_flow_documents_document` is dropped (migration 054) — a second AP-Flow registration of the same vault document is now legal by design. A new `duplicate_of_id` self-referencing column (composite FK, `ON DELETE SET NULL`) and a new `DUPLICATE` status let `captureDocumentService.createApFlowDocument` — the single function every entry point funnels through (direct upload, the two-step vault-picker registration, and Drive folder sync all call it, none re-implement the check) — decide, inside the same transaction as the `INSERT`, whether a new row is a genuinely new capture or a repeat of one already on file. A `DUPLICATE` row enqueues no extraction (no AI spend on a capture nobody has confirmed is worth processing) and carries `duplicateOfId` pointing at the earlier row. `DUPLICATE -> PENDING` is a legal FSM edge, identical in shape to `FAILED -> PENDING`, so "this is not actually a duplicate — process it" reuses the existing `POST /documents/:id/reextract` action verbatim; no new endpoint exists. `duplicateOfId` is deliberately left in place afterward as history rather than cleared.

**Two migrations corrected two real mistakes in the first one, both caught by the tests written for this same change, not by later inspection.** 054's original CHECK — `(status = 'DUPLICATE') = (duplicate_of_id IS NOT NULL)`, a biconditional — made it impossible to push a duplicate through to `PENDING` while keeping `duplicateOfId` as history, since the CHECK forced clearing it in the same statement; 055 relaxed it to one-directional (`status <> 'DUPLICATE' OR duplicate_of_id IS NOT NULL`). That in turn collided with the FK's own `ON DELETE SET NULL`: deleting the row a `DUPLICATE` points at nulls `duplicate_of_id` while leaving `status` untouched, and Postgres re-validates every CHECK against the row a cascade produces — so a still-`DUPLICATE` row with a freshly-nulled pointer violated the very constraint meant to guard that pairing. 056 drops the CHECK entirely: there is in fact no `DELETE` route anywhere on `ap_flow_documents` today, so the FK action is defensive plumbing for a case the application never triggers, and the real invariant ("a `DUPLICATE` row is never created without a target") is fully guaranteed by the one function that ever sets this status. See [study/postgresql/migrations-and-schema-evolution.md](../study/postgresql/migrations-and-schema-evolution.md).

**Client.** `ApFlowDocumentsPage`'s status filter and pill gain `DUPLICATE` (amber, "Possible duplicate") — the pill's previous unconditional fallback to red "Failed" for anything unmatched would have mislabelled it had this not been added explicitly. The document detail page shows an amber banner naming the earlier capture with a link to it, and relabels the reextract button and its confirmation dialog to "Not a duplicate — process it" / "Process it" when the document is `DUPLICATE`.

**Acceptance ✅ — verified.** `npm run migrate` applies 054–056 idempotently, twice. Full server and client suites pass, zero regressions. A dedicated regression test reproduces the exact reported bug at the dispatcher level: the same PDF bytes arriving as two different Drive files (one renamed) both report `IMPORTED`, the second as a genuinely new row with `status = DUPLICATE` and `duplicateOfId` pointing at the first. Direct upload, the two-step registration route, and Drive intake are each covered by their own case proving the identical behavior — the whole point of centralizing the check in one function.

**Deliberately not built.** Cross-organization duplicate detection — two different orgs uploading the same invoice never see each other's rows (rule 1), which also means the vault's own content-addressing is per-org, not global; this fix operates entirely within that existing boundary. A "merge" action that consolidates a confirmed-duplicate's line items or history into the primary document. Any UI affordance for browsing *all* of an org's duplicate flags at once (today: the general document list, filtered by status, same as any other status).

---

## Phase 6.1, as delivered

A half-step off Phase 6, in the 3.5–3.9 lineage — discovered mid-build, not planned in advance, so it appears only as this delivered section and carries no row in the phase table above. **Renumbers nothing**, and does not collide with the already-reserved Phase 20 ("a verification sweep," unstarted — see the table note above).

**Built 2026-09-20, LedgerCore.** Closed the one functional gap docs/accounting.md's "Not built yet" section named explicitly since Phase 6: a bank line with no counterpart document — a bank fee, interest earned, an opening capital deposit — could only be filed under `IGNORE`, which drops it from the reconciliation report's statement side entirely rather than settling it against the GL. A line that genuinely moved cash had no honest resolution.

**The fix.** `POST /bank-transactions/:id/post-journal` posts a balanced two-line journal entry directly from the bank line — a deposit debits the bank account and credits the chosen account, a withdrawal is the reverse — through `journalService.createEntryOnClient` with `sourceType: 'bank_line'`, `sourceId` = the bank transaction id, exactly the same boundary `matchTransaction` already respects for `paymentService` (rule 16: no direct `ledger_lines` write from `bankMatchService`). The amount and the date are taken only from the immutable bank line, never the request, so a caller cannot post an entry that does not correspond to the statement line it claims to settle.

**Schema.** Migration 057 adds `bank_transactions.matched_journal_entry_id` and replaces `chk_bank_txn_matched_fields` (rather than editing 019, which stays untouched per rule 13) with an XOR: `(matched_payment_id IS NULL) <> (matched_journal_entry_id IS NULL)` whenever `status = 'MATCHED'`. A `MATCHED` line now settles exactly one of two ways — a matched payment, or a direct journal posting — never both, never neither. `reject_bank_transaction_mutation()`'s carve-out list grows to exempt the new column, or the immutability trigger the same migration relies on would reject the very `UPDATE` this feature performs. `unmatch` gained a parallel branch: it reverses the journal entry (never deletes it, rule 6) exactly as it already voided a matched payment, and clears both possible match-state columns unconditionally.

**`verify:integrity` gains a fourth check**, `bank_line_journal_entries_exist` — re-verifying from scratch, the same posture `no_orphaned_ledger_lines` already takes for `ledger_lines`, that every `matched_journal_entry_id` names a real entry in its own organization, even though `fk_bank_txn_journal_entry` already guarantees it at write time.

**Client.** `BankTransactionsPage` gains a "Post journal" action on every `UNMATCHED` line, opening an inline panel (account picker excluding the line's own bank account, an optional description) rather than a modal — matching the page's existing inline-suggestion pattern rather than introducing a new interaction shape. A `MATCHED` line settled by a journal entry shows a "View entry" link to the journal detail page instead of the payment-oriented affordances.

**Acceptance ✅ — verified.** A withdrawal posted through `/post-journal` debits the chosen account and credits the bank account in a balanced entry; a deposit is the reverse (`bankLineJournal.test.ts`). Posting back to the line's own bank account is refused with `422`. Posting against an already-`MATCHED` or `IGNORED` line is `409`. Posting into a closed fiscal period is `422`. Posting against a non-postable account rolls back cleanly — no orphaned journal entry, the line stays `UNMATCHED`. Unmatching after a journal post reverses the entry and the GL balance it moved returns to zero. Cross-tenant: org B cannot post against org A's bank line (`404`), and the line is untouched. Six new raw-SQL cases in `bankConstraints.test.ts` prove the XOR constraint and the extended immutability carve-out hold regardless of what wrote the row — including a case inserting a bogus `matched_journal_entry_id` with all triggers disabled, caught by the new `verify:integrity` check rather than by any application code path.

**`walkthrough/` — the accounting scenario.** The same phase also shipped a full demonstration of the bank reconciliation workflow this endpoint completes: Harbor Point Fabrication, a fictional metal-fabrication shop, three months of vendor bills, customer invoices and bank statements, worked through the LedgerCore UI by a person rather than replayed by a seeder. `npm run walkthrough [-- --anchor YYYY-MM]` (`server/src/scripts/generateWalkthrough.ts`) writes `walkthrough/` at the repo root from one source-of-truth dataset (`walkthroughDataset.ts`): a vendor and a customer CSV imported through the Phase 24 party importer (`vendors.csv`/`customers.csv`, `walkthroughParties.ts` — added when Phase 24 landed the importer this scenario now dogfoods, superseding the original hand-typed vendor/customer step), source documents rendered as paperwork (not tables) and entered by hand, and three bank statement CSVs in three different real-world export shapes — comma/ISO with one signed amount column, semicolon/DMY with a debit/credit pair, and comma/MDY with `$`-and-parentheses amounts under headers (`Posted`/`Memo`/`Check No`/`Net`) that deliberately fail the importer's synonym auto-detection, so the column-map UI gets exercised too.

Every bank line's date, amount and memo is derived from a named **tier** (`AUTO_0`/`AUTO_1`/`AUTO_2`/`REVIEW_LATE`/`REVIEW_ANON`/`REVIEW_PARTIAL`/`REVIEW_REMAINDER`) chosen to land on an exact, predetermined score under the real `scoreMatch` engine — `walkthroughTiers.ts`'s `verifyExpectedScores` proves every one of the 25 documents' settlement lines scores exactly as the tier table claims, against the real scorer, not a guess. `walkthroughExpected.ts` then computes the full answer key — trial balance, P&L, balance sheet, AR/AP aging and bank reconciliation for each month end — by simulating the exact debit/credit shape every real posting makes (invoice issue, bill approval, payment settlement, and this phase's own journal posting), asserting the trial-balance and balance-sheet identities hold by construction rather than by inspection.

**The answer key is not merely self-consistent — it is checked against the product.** `walkthrough.test.ts`'s end-to-end case replays the entire three-month dataset through the real HTTP API — every vendor and customer created, every bill submitted and approved, every invoice issued, all three statements imported (one hitting the deliberate column-map failure), every line matched, journaled or ignored exactly as the tier table prescribes — and asserts the real `GET /reports/trial-balance`, `/profit-and-loss`, `/balance-sheet`, `/ar-aging`, `/ap-aging` and `/bank-reconciliation` equal `computeExpectedResults`'s figures, cent for cent, for all three months. This is what caught the one real bug the arithmetic module shipped with: `matchedCount` in the hand-written reconciliation figures initially counted only invoice/bill settlements, missing that a journal-posted fee or interest line also reaches `status = 'MATCHED'` — the replay test failed immediately (`expected 15 to be 11`) and named exactly which figure was wrong.

**`TUTORIAL.md`** ties the reference files together into one guided walkthrough: a hint at each step that names the actual failure mode it heads off (a document left in `DRAFT` producing no suggestion; `Post journal` and `Ignore` being opposites in the reconciliation report, not synonyms), plus the answer key's headline figures embedded inline per month so the reader checks their work without leaving the file.

**Acceptance ✅ — verified.** `npm run walkthrough -- --anchor 2026-06` regenerates the committed folder byte-identically (checked by `git status` after a real regeneration; the test checks only that the answer key is deterministic). All five CSVs — `vendors.csv`, `customers.csv`, and the three bank statements — parse through the real `parseCsv`/`parseMoneyText`/`parseFlexibleDate` utilities and, for the two party CSVs, actually stage and commit through the real customer/vendor migration importer (`createVendorsAndCustomers` in `walkthrough.test.ts` imports the exact bytes `vendors.csv`/`customers.csv` ship with, never a direct `POST /vendors`/`POST /customers`); statement 3's headers are proven not to match any importer synonym. Every vendor and customer is used at least once; every revenue and expense account named in a master record is posted to at least once. The full three-month replay passes end to end, including a cross-tenant case proving org B cannot see or match into org A's walkthrough bank lines. **1631 server tests + 263 client tests**, zero regressions, 2 server tests skipped (the pre-existing gated live-provider cases).

**Deliberately not built.** (Months 5-6 later added inventory, orders, deposits, accruals and payroll - see [Walkthrough months 5–6](#walkthrough-months-56-2026-10-16-not-a-numbered-phase); fixed assets, FX, year-end close and sales tax are still out.) No automated UI walkthrough (the end-to-end proof runs through the HTTP API, the same boundary every other integration test in this suite uses — a browser-driven walkthrough of the same scenario is a natural but separate follow-up). No second scenario or industry template. No payroll, fixed assets, inventory, accruals/prepayments or year-end close anywhere in the scenario — it is scoped to the AR/AP/cash cycle bank reconciliation lives in, stated openly in `walkthrough/00-the-business.md` rather than left for the reader to discover.

**Deliberately not built.** Everything Phase 6's own gap list already named and this phase does not touch: a bank line settling more than one document (or several lines settling one) in a single match, bank feeds/OFX/QIF/MT940 beyond CSV, and multi-currency statements. Also not built here: editing a posted bank-line journal entry (correct via `unmatch` then re-post, mirroring every other posted-document correction path in this codebase) and a bulk "post journal for all of these" action — each line is resolved one at a time, same as `/match`.

---

## Phase 24, as delivered

A direct feature request, not part of the strategic-plan sequence — see the phase-numbering note above for why it is 24 and not 20. Three LedgerCore additions plus a UI-quality pass, all in the 3.8/3.9/9b lineage.

**Payment terms.** `payment_terms` (migration 058) — a selectable, org-owned catalogue an invoice or bill's due date is derived from, instead of typed by hand. Every organization starts with seven standards (`DUE_ON_RECEIPT`, `NET_7`, `NET_15`, `NET_30`, `NET_45`, `NET_60`, `NET_90`), seeded at registration on the same transaction as the default chart of accounts and backfilled for every pre-existing organization by `058`'s own `INSERT ... ON CONFLICT DO NOTHING`. A standard term's code, name and net-days are frozen (service-enforced) — it may be deactivated, never renamed or re-dated; a custom replacement is added instead. `POST /invoices` and `POST /bills` accept an optional `paymentTermsCode`; when sent and `dueDate` is omitted, the server derives `dueDate = documentDate + term.netDays` — an explicit `dueDate` always wins. The chosen term's code and resolved label are **snapshotted** onto the document (`payment_terms_code`, the pre-existing `payment_terms`), never referenced by FK, so renaming or deactivating a term later can never reach back into an already-posted document (rule 6). Client: a `Payment terms` dropdown on both draft forms fills the due date but leaves it editable (`dueDateTouched` stops the derived-date effect the moment the user edits it directly), plus a management tab under Settings.

**Item catalogue.** `items` (migration 059) — a **catalogue, not inventory**: no on-hand quantity, no stock movement, no COGS posting, no inventory valuation. Each item carries an optional sale/purchase price (integer cents), an optional revenue/expense account (validated postable and the right `AccountType` when present), and sale/purchase tax rates in basis points. `invoice_lines`/`bill_lines` gain a nullable `item_id` (migration 061, composite FK, `ON DELETE RESTRICT`) recording which catalogue entry a line was picked from. **Picking an item copies its defaults into the line once** — description, unit price, account, tax rate — the line never reads through to the item again, so editing an item later never changes an already-saved line, and a free-typed line with no item stays legal forever. `code` and `kind` (`SERVICE`/`GOODS`) are frozen once created, matching `accounts` refusing `code`/`type` on a live account. Client: an `Items & Service` catalogue page, and a first-column item picker on both draft-line tables.

**Customer/vendor CSV import.** Extends the Phase 9b staged migration importer with two new `kind`s, `CUSTOMERS` and `VENDORS` (migration 062, widening `migration_imports.kind`'s CHECK rather than a second pipeline) — the existing per-row staging, per-row fixes, preview and all-or-nothing commit all carry over unchanged. Column headers resolve by synonym exactly like the account-shaped kinds. Commit matches a staged row to an existing party by lowercased email first, then by lowercased name: a match **merges**, filling only the columns currently `NULL` on the existing row (an import never overwrites data already in the system); no match **creates**. `customers` has no `payment_terms` column, so an imported customer's terms text is appended to `notes` instead of dropped. Client: the kind selector gains `Customers`/`Vendors`, a downloadable CSV template per kind (static, no server round trip), and the detail page's row table/preview render party columns and merge/create counts for the two new kinds.

**A real bug found and fixed mid-build, not left for a later phase.** `058`/`059` originally declared `payment_terms.org_id`/`items.org_id` as `ON DELETE RESTRICT`, copying the posted-document pattern (`invoices`, `bills`, …) rather than the reference-data pattern (`accounts`, `customers`, `vendors`, all `CASCADE`) these two tables actually belong to. Caught by `guardrail-review` before commit — it broke `DELETE FROM organizations` everywhere else in the codebase relies on cascade to clean up. `058`/`059` were already applied, so per rule 13 they were not edited; `060_ledger-core_reference_data_cascade.sql` corrects both forward.

**UI corrections.** The money-totals blocks on the invoice/bill draft and detail pages, and the dashboard's AR/AP panels, had no `gap` between a `justify-between` row's label and its figure — `justify-between` distributes free space but guarantees none, so a long label (`Amount due`, an FX conversion line) could meet its figure with zero space at narrow widths. Fixed with an explicit `gap`, `min-w-0` on the label and `whitespace-nowrap` on the figure — presentation only, no number or format call touched. **"Bill" relabelled "Expense"** throughout the UI (sidebar, page headings, buttons, confirm dialogs, error copy) and the sidebar/`CreateMenu` "Create" button relabelled "New" with its existing `+` icon. **UI label only** — the `bills`/`bill_lines` tables, `/api/v1/bills`, `billService`, `billController`, and the `Bill` type are all unchanged; the client gains `/expenses/*` routes rendering the same pages, and the four `/bills/*` routes stay mounted as aliases so existing links keep working.

**Deliberately not built.** Discount/end-of-month payment terms ("2/10 Net 30") — net-days only; a discount term needs a second term kind and a GL posting for the discount taken. Inventory quantities, stock movements, COGS posting, item-level reporting — `items` is a catalogue only. An importer for anything other than customers and vendors (no contacts, no products, no opening AR/AP balances via this path). The UI says "Expenses"; the schema, API, types and tests all still say "bills" — deliberately, to avoid a migration/API break and an AP-Flow break for a label-only change.

**Acceptance ✅ — verified.** Four new cross-tenant isolation cases (payment terms, items, line-item references, party import), each proving org A gets `404`s and org B's rows are untouched. `paymentTermConstraints.test.ts`/`itemConstraints.test.ts` prove the CHECK/UNIQUE/composite-FK constraints hold via raw SQL regardless of what wrote the row. An explicit due date always overrides a payment term, proven directly. A merge never overwrites an existing value, proven directly. `guardrail-review` clean after the `060` fix. **1678 server tests + 277 client tests**, zero regressions, 2 server tests skipped (the pre-existing gated live-provider cases).

**Follow-up, 2026-09-22 — table cell padding.** The blanket `table`, `th, td` and `th` element rules in `client/src/index.css` were unlayered, so they beat every Tailwind utility: roughly 650 padding utilities (`p-3`, `px-2`, …) and 235 `text-right` cells across 37 files did nothing, leaving table first columns flush against the card edge and every money column left-aligned. The three rules moved into `@layer base` with declarations unchanged, so utilities now win where a cell asks for them and bare tables (`TrendChart`, `BarChart`, `AccountPage`) look as before. Client-only; no page markup changed. `stylesheetLayers.test.ts` reads `index.css` as text, because `vitest.config.ts` keeps CSS off and no component test could see this; `vitest.config.ts` now lets exactly `index.css?raw` through. **277 → 280 client tests.** Visual check in a browser not done. Study note deliberately skipped at the user's direction — owed to `study/react/utility-first-css-tailwind.md`.

## Phase 25, as delivered

A direct feature request in the same convention as Phase 24: 20–23 stay reserved, and this takes the next free number. LedgerCore gains **customer and vendor accounts**, a clickable subsidiary ledger per party, and the posting rule that keeps those ledgers provably equal to the GL.

**The accounting decision.** Each customer or vendor does **not** become a GL account. The chart keeps one receivable control account (`1120` or `ledger_invoice_settings.receivable_account_id`) and one payable control account (`2100` or `ledger_settings.payable_account_id`). Each party's account is a subsidiary ledger underneath, and the trial balance, P&L and balance sheet are unchanged: they show only the control accounts. This is the standard control-account/subledger model, and how QuickBooks, Xero and SAP all work. A GL account per party was rejected: thousands of chart rows, every new customer a chart change, unreadable statements.

**Party accounts, no migration.** `partyLedgerService.ts` attributes each control-account `ledger_lines` row to a party through the document that posted it: the `journal_entry_id`/`void_journal_entry_id` of that party's invoices, bills and payments, all existing FK-constrained columns. It groups per (journal entry, document), so a payment settling three invoices is one row with the split recovered from `payment_allocations`, then runs the same explicit-`ROWS` window-function running balance as the account ledger. `GET /customers/:id/ledger`, `/customers/:id/open-items`, `/vendors/:id/ledger` and `/vendors/:id/open-items` are all readable by any member. Full detail: [api.md](api.md). The GL-side ledger and the document-side open items are derived independently. **For every party, ledger closing balance = open-items outstanding, and the sum over parties = the aging report's total = the control account's GL balance.** `partyLedger.test.ts` asserts all three for AR and AP. It holds exactly because an invoice or bill with payments applied cannot be voided.

**Journals may no longer post to a control account.** A journal line names no customer or vendor, so a manual journal on AR/AP could only break that tie; `/reports/ar-aging`'s `reconciles` would go `false` permanently. QuickBooks answers this by requiring a Name on AR/AP journal lines; SAP by refusing direct postings to reconciliation accounts (message F5354). This phase takes the SAP route. `journalService.assertNotControlAccountsOnClient` makes `POST /journals` and `POST /bank-transactions/:id/post-journal` return `422` for the control accounts. `createEntryOnClient`, the path invoices, bills, payments and FX revaluation post through, is deliberately unguarded. Reversals stay allowed. **Seven existing test files used `1120`/`2100` as a generic fixture account in manual journals; their fixtures were swapped to `1130`/`2120`.** No assertion changed meaning: none of them tested AR/AP behaviour.

**Client.** `PartyAccountPage.tsx` sits at `customers/:partyId` and `vendors/:partyId`. It shows three tiles (balance due, overdue, open documents), an open-items table linking each document, and the account ledger with date filters, opening/closing rows, and "applied to INV-…" links on payment rows. Customer and vendor names on the list pages are now links, and both lists gain a "Balance due" column from the aging report's per-party rows (it shows "—" if that call fails, without breaking the list).

**Deliberately not built.** Credit notes / bad-debt write-offs: an AR/AP adjustment now needs a document, and none exists yet. *(Credit notes and debit notes since delivered in [Phase 26](#phase-26-as-delivered); a bad-debt write-off document is still not built.)* Before this phase, the only route was a manual journal that broke reconciliation. Also not built: party tagging on journal lines (the QuickBooks model — needs a migration, a backfill and per-party FX revaluation lines); customer/vendor statements as PDF or email; statements in the party's own currency (base currency only); unapplied / on-account payments (`payments` still must allocate fully); a backfill for any pre-Phase-25 manual journals already on a control account (they stay unattributed; reverse them to restore `reconciles`); history on a *previously* configured control account after the setting changes.

**Acceptance ✅ — verified.** `controlAccountGuard.test.ts` (8 cases) covers: both 422 messages; nothing written on refusal; a custom configured receivable account refused while `1120` is then accepted; bank-line `post-journal` refused with the line still `UNMATCHED`; invoice issue still posting to `1120`; a legacy entry still reversible; and the cross-tenant case (each org's guard resolves only its own control accounts). `partyLedger.test.ts` (16 cases) covers every row kind, windowed opening balances, open-item bucketing, both subledger-ties-to-GL invariants, and cross-tenant `404`s on all four routes. **1702 server tests + 286 client tests** — full clean runs, zero regressions, 2 server tests skipped (the pre-existing gated live-provider cases). Study notes: [subledger-reconciliation-and-aging.md](../study/postgresql/subledger-reconciliation-and-aging.md) (control accounts vs party sub-accounts, attribution, the posting rule, 5 new Q&As) and [window-functions-and-running-totals.md](../study/postgresql/window-functions-and-running-totals.md) (aggregate in a CTE, then window).


---

## Phase 26, as delivered

A direct feature request in the Phase 24/25 convention (20–23 stay reserved; 24 and 25 are taken). LedgerCore gains the two correcting documents a real AR/AP cycle needs. Plan: `plans/phase-26-credit-and-debit-notes.md` (deleted on delivery).

**Terminology ruling.** The textbook/commercial sense: a **credit note** is issued by us to a customer and reduces AR on an `ISSUED` invoice; a **debit note** is issued by us to a vendor and reduces AP on a `POSTED` bill (QuickBooks' "vendor credit", Xero's "purchase credit note"). The GST-sense seller's debit note that *increases* an invoice is not built — a supplementary invoice does the same job.

**Schema — one migration, `063`.** `credit_notes`/`credit_note_lines`/`credit_note_allocations` and the `debit_notes` mirror (plus `vendor_credit_reference`), per-org `CN-`/`DN-` counters on `ledger_invoice_settings`, `to_jsonb` row-diff immutability (DRAFT editable, then only `ISSUED -> VOID`), insert-only allocations, two deferred constraint triggers (note ≤ its own total and payments + notes ≤ document total; Σ issued notes ≤ original total), and a `CREATE OR REPLACE` of `014`'s `assert_no_overallocation()` so a payment must fit inside what notes left. Full detail: [schema.md § Phase 26](schema.md#phase-26--credit--debit-notes-ledgercore--applied).

**Posting.** Issuing a credit note posts DR each revenue account (usually `4800 Sales Returns & Allowances`) + DR sales tax / CR receivable; a debit note posts DR payable / CR each expense account + CR input tax. Both post at the **original's frozen `fx_rate`**, so applying a note back to its own original is FX-neutral. In the same transaction the note auto-applies to its original up to the amount still due. **Applying** a note (auto or via `POST /:id/allocations`) posts no journal entry — it matches two open items already inside the control account. A foreign-currency note is capped at its original's amount still due, so it never leaves a remainder that would need cross-rate application. Void posts a reversal; allocations stay and stop counting. An original with an issued note against it or applied to it cannot be voided.

**Settlement, redefined in one place.** `services/accounting/settlementSql.ts` now defines "settled" as POSTED payment allocations **plus** ISSUED note allocations, and every amount-due site switched to it: invoice/bill reads and settlement filters, payment validation, bank-match candidates and suggestion re-scoring, FX revaluation exposure, AR/AP aging, party open items. That refactor landed first, before any note existed, and had to keep the full suite green with an unchanged count (1702 passed, 2 skipped). `Invoice.creditedCents` and `Bill.debitedCents` are new derived fields.

**Subledger.** An issued note's **unapplied** remainder is a negative open item (always `CURRENT`) in AR/AP aging and party open items; every `outstanding > 0` filter became `<> 0`. Party ledgers gain `CREDIT_NOTE`/`CREDIT_NOTE_VOID`/`DEBIT_NOTE`/`DEBIT_NOTE_VOID` rows. Phase 25's invariant, per party ledger closing = open-items outstanding and Σ parties = aging total = control balance, still holds with a credit balance on the books (`noteSettlement.test.ts`).

**Client.** One parameterised set of note components (`client/src/Pages/notes/` — list, form, detail with Issue/Void/Delete confirmations and an Apply-credit dialog) behind thin credit/debit page wrappers; sidebar entries under Sales and Purchases; **Create credit note** on an issued invoice and **Create debit note** on an approved expense (the form pre-fills the original's lines, defaulting a credit note's account to `4800`); credits/debits-applied rows and a notes list on the invoice/expense pages; note rows and negative open items on the party account page.

**Walkthrough — month 4, "Returns & adjustments".** `walkthrough/08-returns-and-adjustments.md` explains what each note is, when you need one (and when you don't), the journal entry each posts, and why applying posts none; then the user enters CN1 (a sales return on unpaid I15), DN1 (a supplier return on unpaid B12, with the vendor's credit-note number) and CN2 (a price allowance on I13, paid in month 3, which sits as −500.00 unapplied credit on Ferrous Works' account until applied to I16), and imports a fourth statement whose three settlement lines are for the *net* amounts. `walkthrough.test.ts` replays all four months through the real API and asserts the reports equal the computed answer key cent for cent, including the −500.00 checkpoint and `reconciles: true` while it's outstanding. Months 1–3's statement CSVs are byte-identical to before.

**Deliberately not built.** Cash refunds of unapplied credit (a refund must be bank-matchable to keep the reconciliation tying); a bad-debt write-off document; the GST-sense supplier debit note; applying a foreign-currency note to a document other than its original; outbox events/webhooks for notes; PDF/email of notes; a settings UI for the `CN-`/`DN-` prefixes; notes in the sandbox dataset; BoardDeck close checks aware of draft notes; notes from AP-Flow capture; re-scoring existing bank suggestions when a note is issued after a statement was imported. **Pre-existing gap surfaced, not fixed:** the aging report's open-document set is current state — it does not filter documents by their own date — so an `asOf` earlier than an already-entered document shows that document but not its GL line; the walkthrough's mid-month checkpoint is dated accordingly.

**Acceptance ✅ — verified.** `creditNotes.test.ts` / `debitNotes.test.ts` (17 cases each: posting shape, auto-apply, fully-paid → unapplied, cross-apply and its refusals, cumulative and foreign-currency caps, draft edit/delete vs issued, void re-opening the original, original-void refusal, a locked-period rollback that burns no number and writes no journal, VIEWER 403, and cross-tenant 404/422 on read, create, apply, list and void); `creditNoteConstraints.test.ts` / `debitNoteConstraints.test.ts` (9 each, straight at the pool: immutability, insert-only allocations, every deferred cap with its exact message, `chk_*_total`); `noteSettlement.test.ts` (7: negative open items, party ledger rows, reconciles before/after apply and after void, AP mirror, the bank matcher scoring the credited amount due at 100, cross-tenant); the four-month walkthrough replay. **1763 server tests (2 skipped, the gated live-provider cases) + 296 client tests** — full clean runs, zero regressions. Study notes: new [credit-and-debit-notes.md](../study/architecture/credit-and-debit-notes.md); extended [deferred-constraint-triggers.md](../study/postgresql/deferred-constraint-triggers.md), [subledger-reconciliation-and-aging.md](../study/postgresql/subledger-reconciliation-and-aging.md), [gapless-numbering-and-counters.md](../study/postgresql/gapless-numbering-and-counters.md).


## Phase 27, as delivered

A direct feature request in the Phase 24–26 convention (20–23 stay reserved). **Overlap with reserved Phase 21:** the entitlement half of [master-plan.md § 5.6](master-plan.md) sketches an `organization_apps` table with an `ENABLED | READ_ONLY | DISABLED` FSM and a `requireApp` guard on every app router. Phase 27 builds only the visibility slice of that: presence rows, no status column, no guard. A later Phase 21 can add the status column with a new migration (rule 13) rather than replace this. Plan: `plans/phase-27-app-selection.md` (deleted on delivery).

**Schema — one migration, `064`.** `organization_apps` (one row per enabled app; `UNIQUE (org_id, app_slug)`; `enabled_by` → `users` `RESTRICT`, nullable only for backfill; audit trigger). Backfill: every existing org gets all seven apps and a `COMPLETED` `'platform'` onboarding row, so nobody already using the suite is sent to the picker. See [schema.md § Phase 27](schema.md).

**Registry.** `AppDefinition` gains `requires: readonly string[]`; AP-Flow, FP&A Engine, UnitEcon, BoardDeck and ForecasterPro require `ledger-core` (each reads LedgerCore's services); LedgerCore and TaxGuard AI require nothing. `GET /apps` now returns the field.

**API.** `GET /organizations/apps` (any member) and `PUT /organizations/apps` (`OWNER`/`ADMIN`) — see [api.md § Organizations](api.md). A save **replaces** the set in one transaction: lock the `organizations` row `FOR UPDATE` (serializes concurrent replaces), delete the dropped apps, `INSERT … ON CONFLICT DO NOTHING` the added ones (a kept app keeps its first `enabled_at`), mark the `'platform'` onboarding row `COMPLETED` via `onboardingService.markCompletedOnClient`. Validation runs before the transaction: unknown slug, `planned` app, or a missing `requires` → `422`. The `'platform'` onboarding sentinel, reserved since Phase 9a for a suite-level wizard, is now that wizard, so `getChecklist` labels it `building`.

**Client.** `/welcome` (`WelcomeAppsPage`) — the picker a new OWNER lands on after registering; any other role is told to ask an owner/admin. `components/AppPicker.tsx` (shared with Account) ticks an app's requirements automatically and locks a required app while a dependent is ticked. `AppChooserPage` redirects to `/welcome` while `selectionCompletedAt` is `null` and shows only enabled apps; `SetupChecklist` lists only enabled apps; `useActiveApp` treats a disabled app as not found, so `AppFrame` sends its URL home. `AccountPage` gains an Apps panel (`/account#apps`, editable by OWNER/ADMIN, read-only otherwise) and the dates "Account created", "Organization created" and "You joined"; its stale hard-coded "Platform" module list (still showing Phase 4 as pending) was removed. `walkthrough/` step 1 now says to pick at least LedgerCore (edited in the generator, regenerated at the committed anchor, 2026-06).

**Deliberately not built.** Server-side enforcement — a disabled app's routes still answer (visibility, not access control); per-user app selection (the set is per organization); choosing apps on the register form itself; the sandbox loader enabling apps (it seeds all seven, and data shows up once an app is enabled); a `READ_ONLY` state; an injected-failure ROLLBACK test for the replace (the `422` paths all reject before the transaction opens). **Study notes skipped at the user's direction** and owed: a new `study/architecture/tenant-app-entitlements.md` (rows vs JSONB vs columns, replace-set `PUT` semantics, `ON CONFLICT DO NOTHING` preserving first timestamps, `= ANY($1::text[])`/`unnest`, parent-row `FOR UPDATE` to serialize replaces, client gating is not authorization), plus an extension to `study/react/routing-nested-and-dynamic-segments.md` (redirecting from derived server state with `<Navigate replace>`).

**Acceptance ✅ — verified.** `organizationApps.test.ts` (12 cases: auth, fresh-org shape, replace semantics and preserved `enabledAt`, `422`/`400` paths, dedupe, RBAC, two cross-tenant cases including a forged `X-Org-Id`, audit `INSERT`/`DELETE` rows, the onboarding link) and `appSelection.test.ts` (5 pure cases); client `appSelection`, `WelcomeAppsPage`, `AccountPage` new and `AppChooserPage` rewritten for the new endpoint. **1799 server tests** (2 skipped — the pre-existing gated live-provider cases) **+ 308 client tests**, all green.
---

## Phase 28, as delivered

**Phase number 28** is the next free number, following the Phase 24–27 "direct feature request" convention — 20–23 stay reserved. The master plan's own "proposed Phase 28" (row-level security) is only a proposal and gets renumbered when it actually starts; this Phase 28 is unrelated to that proposal and claims the number first, by delivery order.

**A direct feature request, not part of the strategic-plan sequence.** The user's request counts as sign-off on master-plan decision **D1** ([master-plan.md § 11](master-plan.md)) — but **for inventory only**: ProcureFlow, MakeFlow, PeopleCost and AssetBook stay dropped; nothing else in D1 is approved by this phase. Plan: `plans/phase-28-stockledger.md` (deleted on delivery).

**StockLedger is a new, eighth app**, slug `stock`, not a LedgerCore module. `requires: []` — the app stands alone, posting nothing to the general ledger; it does track **value** (moving average cost, or specific identification for `SERIAL` items) from day one, so a later phase only has to add the GL posting hook. StockLedger owns its own item master (`stock_items`) rather than extending LedgerCore's; rule 16 forbids reading another app's tables directly, and master-plan D5 (platform master data) is not approved, so linking a StockLedger item to a LedgerCore item is future work.

**Schema — three migrations, `065`–`067`, 12 tables.** Settings, UoMs, categories, attribute definitions, code schemes + their counters, locations (065); the item master with JSONB attributes (066); lots, serials, the append-only movement ledger, and the derived balance cache (067). See [schema.md § Phase 28](schema.md#phase-28--stockledger-platform-independent-app--applied).

**Core capabilities:** 10 industry starting profiles (code, not data — `config/inventoryIndustryProfiles.ts`, applied by copying rows into the org's own tables, mirroring how `config/apps.ts` itself is a static list); per-org, per-category custom item/serial attributes as JSONB, validated in the service layer against a relational definitions table; a small configurable item-code grammar with per-scope-key counters; perpetual inventory (moving average for `QUANTITY`/`LOT`, specific identification for `SERIAL`) with an append-only movement ledger and an integrity-checked derived balance cache; a serial status FSM; QR label generation with a deliberately minimal scan payload. Full spec: [inventory.md](inventory.md).

**API.** `/api/v1/inventory` — 36 routes across setup, catalogue (UoMs/categories/attributes/code schemes/locations), items, movements, serials and lookup/labels. See [api.md § StockLedger](api.md#stockledger--apiv1stock--phase-28).

**Dependency.** `qrcode` (server) — SVG QR generation for printable labels. See [development.md § Dependency policy](development.md#dependency-policy).

**Deliberately not built.** No GL posting (the natural rule-16 bridge — an inventory-asset debit on receipt, a COGS debit on issue — is named future work); no FIFO costing (moving average and specific identification only; FIFO cost layers are the named next build-ladder step); no stock count/cycle-count workflow; no purchase order or goods-receipt document (no 3-way matching, matching AP-Flow's own stated gap); no reservation beyond a serial's manual `BOOKED` status; no thermal-printer driver integration; no multi-currency costing; no CSV/bulk item import; no webhook event and no background job. Full list: [stock.md § Deliberately not built](inventory.md#deliberately-not-built).

**Acceptance ✅ — verified.** 1969 server tests (1967 passed, 2 skipped — the same pre-existing gated live-provider cases every prior phase's total carries; 168 of the total are StockLedger's own) + 338 client tests (30 StockLedger's own), all green. `npm run verify:integrity` passes with 5 checks, including the new `stock_balances_match_movements` reconciliation. A formal guardrail review against all 16 hard rules found zero violations. A real end-to-end browser smoke test (register → app picker → setup wizard → real-estate item creation → serial receipt with custom attributes → book/issue FSM → QR label generation with real QR images → scan-URL lookup navigation) passed all 8 milestones against the real dev stack.

**Study notes written for this phase** — 5 new, 4 extended (no debt): [inventory-valuation-and-perpetual-stock.md](../study/architecture/inventory-valuation-and-perpetual-stock.md), [jsonb-user-defined-attributes.md](../study/postgresql/jsonb-user-defined-attributes.md), [discriminated-unions-and-parsers.md](../study/typescript/discriminated-unions-and-parsers.md), [barcodes-and-qr-codes.md](../study/architecture/barcodes-and-qr-codes.md), [schema-driven-forms-and-print-layouts.md](../study/react/schema-driven-forms-and-print-layouts.md); extended [gapless-numbering-and-counters.md](../study/postgresql/gapless-numbering-and-counters.md), [partial-unique-indexes.md](../study/postgresql/partial-unique-indexes.md), [transactions-isolation-pooling.md](../study/postgresql/transactions-isolation-pooling.md), [const-assertions-and-satisfies.md](../study/typescript/const-assertions-and-satisfies.md).

**Next step: Phase 29** — linking a StockLedger item to LedgerCore's item catalogue and posting a stock movement's value into the general ledger (inventory-asset on receipt, COGS on issue), the bridge this phase deliberately left unbuilt.

---

## Phase 30, as delivered

A direct feature request, outside the strategic-plan sequence that still reserves Phases 20–23 — same reasoning as Phase 24, and the next free number after 29 (a deletion phase with no scope of its own). Migrations **069** (platform) and **070** (LedgerCore). Plan: `plans/phase-30-settings-and-invoice-templates.md` (deleted on delivery).

**Organisation profile (platform).** A new `organization_profiles` table (migration `069`) gives every organization a stored postal identity — street and mailing address, phone, contact email, website, and a logo — plus `legalName` and `industry`, which **move here from `ledger_settings`** (company identity, not bookkeeping configuration; StockLedger's industry profiles are a second future consumer of `industry`). `ledger_settings.legal_name`/`.industry` stay on disk, unedited, per rule 13 — superseded, no longer read or written by any service. `GET`/`PATCH /api/v1/organizations/profile`; a missing row is `200` with defaults and `configured: false`, never `404`. The logo FK is composite (`org_id`, `logo_document_id`) against the Document Vault's `documents (org_id, id)`, `ON DELETE RESTRICT`, so one tenant can never point its profile at another tenant's uploaded file.

**One renderer, two callers — the structural decision the request turned on.** `InvoiceDocument.tsx`, a presentational-only component (no hooks, no fetch, no router access — everything arrives as props), was extracted from `InvoiceDetailPage`'s previously inline markup and is now used, unmodified, by both the real invoice page and a new template editor's live preview. Before the extraction, a characterisation test pinned the *untouched* page's rendered output (invoice number, customer name, every line, totals, every disclosure toggle, the accent colour) — the existing test suite turned out to assert only the page's *actions*, never its printed content, so that characterisation test is what actually proves the port was faithful.

**Invoice templates — a closed set, not a template language.** Three code-defined layouts — `classic`, `modern`, `compact` — selected by `ledger_invoice_settings.template_id`, constrained by a database CHECK (migration `070`, 9 new columns, 5 CHECK constraints). A user-authored HTML/handlebars template was explicitly ruled out: it is a stored-XSS surface and a materially larger build than this request asked for. The new `InvoiceTemplatePage` (`settings/invoice-template`) is a split pane — editor left, a sticky live preview right — driven entirely by local state against a fixed sample invoice; every keystroke and toggle updates the preview with **no network request**. The logo reaches the browser as an object URL (`useDocumentObjectUrl`, wrapping the existing authenticated `downloadDocument`), never a bare `<img src="/api/…">`, since the access cookie is short-lived and the client and API sit on different origins.

**`/account` becomes five tabs** — Organisation, Apps, Members, Session, System — local `useState`, not a route, so the existing `/account#apps` deep link (from the app chooser's "Add or remove apps") still works by switching tab on that hash. `OrganizationProfilePanel` holds the address form and a two-step logo upload (`POST /documents`, then `PATCH /organizations/profile { logoDocumentId }`); a link-back failure after a successful upload leaves an orphaned, unreferenced document in the vault — the same accepted failure mode `documentService` already has on its own rollback path, not newly introduced here.

**Three more LedgerCore settings tabs, zero new server endpoints.** **Financial** — fiscal-year start month/day with a derived (never stored) year-end line, books start date, the four default posting accounts, a read-only fiscal-periods count. **Chart of accounts** — an in-settings account tree over the existing `listAccountTree`/`createAccount`/client-new `updateAccount`; rename and retire (`isActive: false`) only — `code` and `type` stay frozen once created, matching the server's own refusal to accept them on `PATCH /accounts/:id`. **Conversion balances** — a Xero-style debit/credit grid, integer cents throughout (never a float, never an epsilon balance check), that serialises its non-zero rows to the *existing* staged `OPENING_BALANCES` CSV format and hands off to the migration-import detail page for preview/commit rather than reimplementing any of that. Retained Earnings (code `3200`) and the AR/AP control accounts (the org's configured receivable account, falling back to code `1120`; code `2100` for payable) are never offered in the grid's account selects at all — excluded outright, not select-then-refused, matching `openingBalanceImportService.loadRefusedAccounts`'s own exclusions.

**Tests.** Two new cross-tenant isolation tests (`organizationProfile.test.ts`, `invoiceTemplate.test.ts`) plus the mandatory case for every other new module. **1576 server tests passing (2 skipped — the same pre-existing gated live-provider cases every phase since carries) + 369 client tests passing (0 skipped)**, up from 1550/283 at Phase 29. A `guardrail-review` over the complete diff found **zero violations**.

**A pre-existing test-infrastructure bug, found and fixed in passing.** `client/src/__tests__/ledgerCoreOnboarding.test.tsx`'s render harness mounted `LedgerCoreRoutes` directly, bypassing the real `ProtectedRoute` gate `App.tsx` always wraps it in — `OnboardingPage` seeds its `organizationName` field from `organization?.name` once, in a `useState` initializer, correct only because `ProtectedRoute` guarantees `organization` is already populated on first mount. Without that gate, a mocked `/auth/check` that resolved after mount left the field permanently empty, an intermittent (~1-in-5) race unrelated to any Phase 30 code. Fixed by wrapping the test's route in the real `ProtectedRoute`, matching `App.tsx`; not a product change, and `OnboardingPage.tsx` itself is untouched.

**Deliberately not built.** No user-authored invoice template language — three code-defined layouts only. No PDF export — printing is still `window.print()`. No logo on an AP-Flow or StockLedger document. No per-customer template override. No country picker — `countryCode` is a typed, validated 2-letter code, no list ships. No industry picker — free text, not a fixed taxonomy (StockLedger's ten industry profiles are a separate, app-owned catalogue). No bulk chart import from the new Chart of accounts tab — that stays the Phase 9b staged importer's own page. No conversion-balance commit UI of its own — `ConversionBalancesPage` stages a CSV and hands off to the existing importer's preview/commit flow. **Pre-existing, found during this phase, not fixed:** `ledger_invoice_settings.payment_terms` has no reader anywhere in the codebase (confirmed by `grep`) — the template editor deliberately has no field for it, since it would appear in the live preview and then print on no real invoice; a future cleanup should either wire it as a new-invoice default or drop the column. **Study notes for this phase remain owed** — skipped at the user's explicit direction; see the standing note in [CLAUDE.md § Standing task: study notes](../CLAUDE.md#standing-task-study-notes).

Full detail: [ledger-core.md § Phase 30](accounting.md#phase-30--invoice-templates-organization-profile--settings-tabs--shipped), [api.md](api.md#organizations--apiv1organizations), [schema.md](schema.md#phase-30--organization-profile--invoice-templates-platform--ledgercore--applied).

---

## Phase 31, as delivered

A direct feature request ("make the dashboard, settings, icons and dropdowns more interactive and intuitive"), outside the strategic-plan sequence that still reserves Phases 20–23 — same reasoning as Phases 24 and 30, and the next free number after 30. **Client-only: no migration, no route, no server file changed, no new dependency.** An untracked, never-executed draft plan at `plans/phase-31-unified-workspace-shell.md` had proposed a different Phase 31 — one sidebar shared across all three apps, hoisted into `AppFrame`, with the app chooser removed — and was explicitly **replaced** at the user's direction rather than executed; that file is deleted, not superseded by a second phase number.

**A design-token rewrite, not a redesign of the palette's meaning.** `index.css`'s seven dark-only tokens (`--bg`, `--panel`, `--border`, `--text`, `--muted`, `--good`, `--bad`) became roughly twenty: added surfaces (`--bg-subtle`, `--panel-2`), a border-strength pair, a violet `--accent` scale (`--accent`/`--accent-hover`/`--accent-soft`/`--accent-fg`), `-soft` tints for `--good`/`--bad`/a new `--warn` derived via `color-mix()`, radius/shadow/motion tokens, and Inter loaded from Google Fonts (an `index.html` `<link>`, not an npm dependency). **Fixed in passing:** sixteen StockLedger buttons and links referenced `var(--accent)`, which had never been defined anywhere in the stylesheet — those controls were rendering transparent with white text, invisible against a light background, with no code change to the sixteen files that used it once the token existed.

**A three-way light/dark/system theme**, new in this phase (previously the OS preference was the only choice, no override, no toggle). `:root`, `:root[data-theme="light"]`, and `@media (prefers-color-scheme: light) { :root:not([data-theme="dark"]) }` carry the same token names; `ThemeContext`/`ThemeProvider` (new) write `data-theme` and a `localStorage` key after mount, and a synchronous inline `<script>` in `index.html` sets the same attribute *before* mount so there is no flash of the wrong theme on load. `useTheme()` returns a safe default (`system`, a no-op setter) instead of throwing outside a provider — a deliberate departure from `useOrg()`/`useAuth()`'s throw-if-missing convention, because dozens of existing tests render shell components directly without a full provider tree. Full mechanism: [study/react/utility-first-css-tailwind.md](../study/react/utility-first-css-tailwind.md).

**A shared shell primitive library, new under `client/src/components/ui/`**: `Menu` (an accessible menu-button per the WAI-ARIA APG pattern — arrow-key roving focus, Escape-closes-and-returns-focus, outside-click, used by the app switcher, the theme toggle, the user menu, and `CreateMenu`, which now renders through it instead of its own hand-rolled outside-click effect), `PageHeader`, `EmptyState`, `TabBar` (a `links`/`buttons`-variant tab strip absorbing `SettingsTabs`, `AccountTabs`, and StockLedger's inline custom-fields tablist), `StatTile` (which `MetricTile` now wraps), `Skeleton` helpers, and `formClasses.ts` (the `inputClass`/`primaryButtonClass`/`secondaryButtonClass` strings seven settings pages previously each defined locally, byte-for-byte identical, now defined once). Full mechanism (the menu pattern specifically): [study/react/accessible-dialogs-and-focus.md](../study/react/accessible-dialogs-and-focus.md).

**Collapsible sidebars, a redesigned top bar, a footer, and a command palette — new `client/src/components/layout/` files.** `AppSidebar` is a shared, presentational rail — a collapsible icon rail on desktop (`⌘/Ctrl+B`), collapsible groups (the group holding the active route can't be collapsed away), and an off-canvas mobile drawer replacing the old horizontal scroll strip — that `LedgerCoreSidebar`, `StockSidebar`, and a **new** `ApFlowSidebar` (AP-Flow had no sidebar before this phase) each wrap with their own nav data (`ledgerCoreNav.ts`/`stockNav.ts`/`apFlowNav.ts`, extracted from the old sidebar files, `LedgerCoreSidebar`'s copied verbatim). `ShellContext`/`ShellProvider` (new) hold the collapse/drawer/palette state, with a safe default (matching `ThemeContext`'s reasoning) so tests rendering an app's routes directly, without `AppFrame`, still see an ordinary expanded sidebar. `AppTopBar` was rewritten — a hamburger (mobile only), a brand mark, an app-switcher menu, a search trigger, the theme toggle, `OrgSwitcher`, and a user menu (avatar initials, email/org, Account, Sign out) — and is now shared by `PlatformLayout` (`app={null}`) instead of the two chromes maintaining separate near-duplicate markup. `AppFooter` (new) and `CommandPalette` (new — `⌘/Ctrl+K`, navigation only, assembled from the sidebars' own nav data via a new `apps/registry.ts` export, `APP_NAV`, never another app's page component) are both mounted once by `AppFrame` and once by `PlatformLayout`.

**`useEnabledApps` replaces `useActiveApp`, killing a loading flash the app-switcher menu would otherwise have made visible far more often than the old chooser-only navigation ever did.** The deleted hook's fetch was keyed on `:appSlug`, so it reset to `loading` on every crossing between apps even though `AppFrame` itself was never unmounted (same route, same position, only the param changed) — the fix keys the fetch on `[organization?.id, orgVersion]` instead, and a new pure `resolveActiveApp(state, appSlug)` does the URL-matching separately, which is why it has a five-case unit test (`useEnabledApps.test.ts`) with no `render()` call at all. Full mechanism: [study/react/routing-nested-and-dynamic-segments.md § A fetch keyed by tenant, not by route param](../study/react/routing-nested-and-dynamic-segments.md).

**Dashboards and the app chooser.** LedgerCore's `DashboardPage` gained a `PageHeader` (org name, fiscal-year subtitle) and a quick-actions row (New invoice/expense/journal entry, Import bank statement); its four position tiles now render through `MetricTile` → `StatTile`; the hardcoded `emerald`/`rose` integrity-banner colours became `--good-soft`/`--bad-soft`. `StockDashboardPage` (no existing test coverage, confirmed before touching it) gained the same header/tile treatment plus a real loading skeleton and `EmptyState`s in place of bare "Loading…" text. `ApFlowDocumentsPage` gained header icon actions and an `EmptyState`; its status pills moved off three hardcoded Tailwind colour families onto the shared tokens. `AppChooserPage`'s cards gained a per-app icon and gradient (`apps/registry.ts`'s new `APP_BRAND` export) and a hover-lift via `.card--interactive` (new modifier on the global `.card` class, alongside a restyled `.btn`/`.btn--ghost`/`select`/`.chip`/`.status` and a global `tbody tr:hover` row highlight added inside `index.css`'s existing `@layer base` table block).

**Settings and Account.** All seven LedgerCore settings pages gained a `PageHeader` and now import `inputClass`/`primaryButtonClass` from the shared `formClasses.ts` instead of a local copy. `AccountPage` gained an avatar/role-chip header and moved `AccountTabs` out of the `.grid` it previously sat inside; `AccountTabs` and `SettingsTabs` are both now thin wrappers over `TabBar`, unchanged in their route/tab-id contracts. `StockCatalogueSettingsPage`'s inline ITEM/SERIAL tablist moved onto `TabBar`, and its Activate/Deactivate toggle buttons became bordered ghost buttons instead of unstyled text. `ApFlowSettingsPage` gained section icons and a `PageHeader`.

**A hover/motion pass**, gated behind `prefers-reduced-motion` (an existing rule in `index.css`, extended to cover the new animation classes): `ConfirmDialog`, `PaymentDialog`, and the credit/debit-note apply-credit dialog all gained a backdrop fade and a dialog pop-in; `BackLink`'s arrow nudges on hover; the chart-of-accounts tree chevron now animates its rotation.

**Tests.** Six new client test files (`themeContext`, `menu`, `appSidebar`, `commandPalette`, `appTopBar`, `useEnabledApps`) plus the mandatory case for every new module, alongside the existing suite — no assertion in any pre-existing test was weakened or removed. **1576 server tests passing (2 skipped, unchanged) + 400 client tests passing (0 skipped)**, up from 369 client tests at Phase 30 (the server total is unchanged because nothing under `server/` was touched). A guardrail check over the complete diff found no app page importing another app's page and no server file changed; `StockDashboardPage`'s pre-existing import of `ledger-core/MetricTile` (Phase 28, unrelated to this phase) is unchanged and was not introduced here.

**Deliberately not built.** No toast/snackbar notification system — save feedback is still inline "Saved." text next to the button. No custom `<select>` replacement — all ~84 native selects were restyled (a chevron, hover, and focus ring) rather than replaced. No page-transition animation between routes. No virtualization or pagination redesign for long tables. `SettingsTabs` stayed a horizontal strip rather than becoming a vertical rail beside the settings content, to avoid restructuring every settings page's layout in the same pass that introduced the shared `TabBar` component underneath it. The Phase 29/30 study-note debt already on record is unaffected by this phase and remains owed.

Full detail: no `docs/api.md` or `docs/schema.md` change (confirmed — no route, no migration). Client file tree: [architecture.md § client layout](architecture.md).

---

## Phase 32, as delivered

A direct feature request ("the inventory *is* StockLedger; the items and services we add there should be used by LedgerCore; StockLedger houses assets, inventory, even office supplies — build it to industry standard"), outside the strategic-plan sequence that still reserves Phases 20–23 — numbered like Phases 24 and 30. **Step 1 of two is delivered**; step 2 is listed under "Deliberately not built". Migrations `071` and `072`.

**One product master — the Zoho Books + Zoho Inventory model.** LedgerCore's `items` table (Phase 24) is the single master, renamed **Products & Services** in the UI, and gains `item_type`: `SERVICE`, `NON_INVENTORY` (goods bought or sold but not quantity-tracked — office supplies expensed on purchase), `INVENTORY` and `FIXED_ASSET` (reserved; nothing can create one yet, so step 2 needs no migration). **Where do standard services get created? In LedgerCore → Products & Services** — services and non-inventory items are created there; inventory items are created in StockLedger, which creates the linked product in the same transaction. `kind` (migration `059`, never edited — rule 13) stays, tied to `item_type` by a CHECK and always derived from it in the service. The API still accepts the Phase 24 `kind` (`GOODS` maps to `NON_INVENTORY`). `INVENTORY`/`FIXED_ASSET` items carry `asset_account_id` and `cogs_account_id` (a CHECK forbids them on any other type); their name and active flag are owned by StockLedger and pushed to the product by `syncLinkedItemOnClient`, so `PATCH /items/:id` refuses them.

**The link lives on the dependent side.** `stock_items.ledger_item_id` — unique per org, frozen by a trigger once set, **no `REFERENCES`** (rule 16 overrides rule 8, the ruling `032` made for AP-Flow's account ids in the other direction; the service validates and items are never deleted). StockLedger `requires: ['ledger-core']` now. A stock item created before this phase is linked on request (`POST /stock/items/:id/link-product`), which posts an opening entry (Dr Inventory / Cr 3400) for the stock it already holds — not done in a migration because a code can collide with an existing product and the opening entry needs a user, an open period and the audit context.

**Documents move stock through one seam.** `services/inventory/documentStockService.ts` is the only StockLedger module LedgerCore imports. A bill line for an `INVENTORY` product **receives** stock at its net value in **base currency** (an inventory account's net total is converted once, then split across its lines with `allocateCents` so the receipts add up to the GL debit to the cent; recoverable tax stays on the input-credit account); an invoice line **issues** stock at the current moving average and the same journal entry gains Dr COGS / Cr Inventory. LedgerCore builds its own journal from the values the seam returns — StockLedger writes no journal line for a document. Everything runs on the caller's transaction client (rule 5). **Lock order: document row → all of the document's stock balances in one sorted pass → invoice-number counter → journal.** `issueInvoice` therefore allocates the number *after* the stock issue, so a 409 for short stock leaves a DRAFT with no number consumed. `movementService` was split into `*OnClient` cores with thin `withTransaction` wrappers; the four routes behave as before.

**Provenance and voids.** `stock_movements` gains `source_type`/`source_id` (mirroring `journal_entries`), `gl_account_id` (the inventory account the value posted to; NULL = never touched the GL) and `reverses_movement_id`, plus movement types `RECEIPT_REVERSAL` and `ISSUE_REVERSAL`. Movements stay append-only — a void is a new row, and a partial unique index stops one being reversed twice. **Invoice void:** stock returns at the *exact* issued value (the reversing entry already mirrors the COGS lines). **Bill void:** refused with 409 if less than the received quantity is still on hand; otherwise the original value is removed, clamped to what the balance still holds, and any clamped difference is re-posted as a variance entry (Dr Inventory / Cr 5400) so stock and GL stay equal. Removing at the *current* moving average was rejected: 10 @ $5 then a receipt of 10 @ $10, voided, must leave $50, and the average leaves $75.

**Manual StockLedger movements of a linked item post a journal in the same transaction** (`stockGlService`): receipt → Dr Inventory / Cr Opening-stock equity (3400) — for a linked item a purchase should be a bill, so a manual receipt is treated as opening stock; issue and adjustment-out → Dr 5400 / Cr Inventory; adjustment-in → the reverse; transfers post nothing. **Behaviour change:** a linked item's movement dated in a closed fiscal period now fails with 422 and the stock does not move. Unlinked items behave exactly as in Phase 28.

**Accounts.** Two new postable default accounts — `5050 Cost of Sales — Inventory` and `5400 Inventory Adjustments & Shrinkage` (5000 is a non-postable header) — seeded for new orgs (`DEFAULT_CHART`, 47 accounts, 37 postable) and existing ones (migration `071`, the `028` pattern). `ledger_settings` gains `inventory_account_id`, `cogs_account_id`, `inventory_adjustment_account_id`, `stock_opening_account_id`. Posting uses the item's own account, then the settings account, then the default chart code — each checked for type and postability, so an imported chart that already uses 5050 for something else fails with a readable 422 instead of posting to the wrong account. `stock_settings.default_location_id` (set automatically to the profile's main location when a profile is applied, editable on the Locations page) is where a line lands when it names none; `invoice_lines`/`bill_lines` gain `stock_location_id` (no FK — rule 16).

**A sixth integrity check**, `stock_movements_reconcile_with_gl` (`npm run verify:integrity`): for every (source, inventory account) a set of GL-linked movements posted to, the movements' value equals the net debit on that account across the source's journal entries, reversals included (a reversal copies `source_type` but not `source_id`, so it is joined back through `reverses_entry_id`). Scope stated openly: it reconciles each *document* with its movements, not the whole inventory account with total stock value.

**Client.** `ItemsPage` becomes Products & Services with type tabs, on-hand quantity and "Open in StockLedger" for stock-managed rows, and a create form limited to `SERVICE`/`NON_INVENTORY`; the invoice and bill pickers group every product by type, show on-hand, disable lot/serial items and fixed assets with a reason, add a per-line location select for inventory items, and on a bill lock an inventory line's account; `StockNewItemPage` gains an accounting section (prices, revenue/inventory/COGS accounts); the item detail page shows the linked product (or a "Link" action) and a Source column on movement history; the Locations page holds the default-location select. **Quick add:** the item picker ends with "＋ New product or service…", which opens `QuickAddProductDialog` (a portal, so it is not a `<form>` nested in the document form, with `stopPropagation` so "Create and use" never submits the draft) to create a `SERVICE` or `NON_INVENTORY` product — name, type, price, account — through the same `POST /items` (no new endpoint), then picks it on that line. The code is derived from the name and retried with `-2`, `-3` … if taken; a code the person typed is never silently changed. Inventory items are deliberately not offered (stock needs a unit, tracking and a location, owned by StockLedger); free-text lines remain available and unchanged.

**Tests.** `inventoryPosting.test.ts` (25 — bill receipt, FX, multi-line rounding, invoice COGS, 409, voids incl. variance, manual movements, closed period, link, cross-tenant), `documentConcurrency.test.ts` (last-unit race; opposite line orders, repeated), `documentConstraints.test.ts` (migration `072` CHECKs, frozen link, single reversal, append-only, integrity tamper), `itemTypes.test.ts`; account counts in `accounts.test.ts`/`reports.test.ts` moved 45→47 / 35→37 (a new default chart, not a weakened test); the app-selection tests that used StockLedger as "an app with no requirements" now use LedgerCore. A guardrail review of the diff found no violations.

**Deliberately not built (step 2 and beyond).**
- Lot- and serial-tracked items on invoice/bill lines (refused with 422 at draft-save and again at posting) — lot/serial picking, and bill receipts that create lots/serials.
- `FIXED_ASSET`: capitalising on a bill (Dr 1500) with serial custody in StockLedger; **no depreciation** (named future work).
- Consumption issues to a chosen expense account (office supplies drawn from stock); credit notes restocking and debit notes returning to the vendor (note lines have no `item_id`).
- Inventory as a control account (only stock-sourced postings to 1140) and a whole-account reconciliation — a manual journal straight to 1140, or stock that pre-dates its link, can still make the account differ from StockLedger's valuation.
- Negative stock is refused (409), unlike QuickBooks, because the balance cache has a DB CHECK.
- Valuation still follows processing order, not `occurred_on`; a back-dated bill does not re-cost issues already made.
- All purchase tax is treated as recoverable (existing behaviour, now documented).
- A **pre-existing** 1-cent base-currency rounding gap on foreign-currency documents spanning several accounts (the payable line converts the total; each expense line converts separately) is not introduced or fixed here.
- A settings UI for the four inventory accounts (the fallbacks cover it; the API columns exist).
- Study notes: written in the same change — [inventory valuation](../study/architecture/inventory-valuation-and-perpetual-stock.md) extended, [cross-app transactional bridge](../study/architecture/cross-app-transactional-bridge.md) new.

## Phase 33, as delivered

A direct product decision (2026-09-25): AutoLedger stops being a portfolio suite of three apps and becomes **one full-suite accounting and bookkeeping product, built to compete with Xero**. "Integrate StockLedger and AP-Flow inside LedgerCore; the names go away; there is only AutoLedger." Numbered like 24, 30 and 32 (a direct request outside the strategic-plan sequence that still reserves 20–23). Staged in three commits, each green on its own. Plan decisions made with the user: rename UX, API and code, **not tables**; additive migrations only, no squash; UX first.

**Stage 1 — one product in the client (client-only).**
- **Shell.** One `AppShell` replaces the two sibling shells (`PlatformLayout`, and `AppFrame` at `/app/:appSlug`).
- **Navigation.** One sidebar built from `components/layout/nav.ts`, grouped like Xero: Overview · Sales · Purchases (with the **Bill inbox**) · Products & inventory · Banking · Accounting · Reports · Workspace. The command palette searches the same data.
- **Removed.** The app chooser, the `/welcome` app picker, Account → Apps, the top-bar app switcher, `apps/registry.ts`, `useEnabledApps` and `useAppBasePath`.
- **Routes.** Every page lives at a flat absolute route in `routes/ProductRoutes.tsx`, behind `routes/SetupGate.tsx` (the Phase 3.5/9a gate, soft when skipped). Pages moved into one folder per sidebar section.
- **Legacy URLs.** `routes/LegacyAppRedirect.tsx` maps every `/app/<slug>/…` URL to its replacement **permanently**, because printed QR labels encode `/app/stock/scan/…` and cannot be recalled. The lookup page accepts both QR shapes.
- **Dashboard.** One home: the accounting dashboard, plus a bill-inbox card (the review queue's size) and the inventory panel (StockLedger's dashboard, now a section).
- **Setup.** One wizard: the three accounting steps hand over to an **optional** step 4, inventory's industry template. Inventory pages show a set-up invitation (`InventoryGate`) instead of hard-redirecting.
- **Settings.** A settings hub at `/settings` gathers every settings page.
- **Bug found by a new test.** After Finish, `/onboarding`'s own "already onboarded → `/`" redirect re-evaluated while still mounted and overrode the hand-off to step 4. It now decides once, on arrival.

**Stage 2 — one namespace on the server.**
- **API paths.** `/api/v1/ledger-core/*` became `/api/v1/*`, with accounting mounted at the router root after the platform routes. `/api/v1/stock/*` became `/api/v1/inventory/*` and `/api/v1/ap-flow/*` became `/api/v1/capture/*`: flattening those two would have collided with accounting's `/items` and `/settings` and the vault's `/documents`. The old prefixes, `/apps`, `/organizations/apps` and the `/ap-flow/drive` OAuth alias now answer `404` (tested).
- **Folders and names.** Code folders became `accounting/`, `capture/` and `inventory/`, and `types/` followed. `ApFlow*` identifiers became `Capture*`. The queue `ap-flow-extract` became `capture-extract`. Env vars `AP_FLOW_AI_PROVIDER`/`AP_FLOW_GEMINI_MODEL` became `CAPTURE_*`.
- **The app registry is deleted:** `config/apps.ts`, `types/apps.ts`, `appService`, `organizationAppService` and their routes.
- **Provenance tags.** `config/modules.ts` holds the tags (`ledger-core`, `ap-flow`, `stock`), **frozen**: `audit_logs` is append-only, the audit triggers pass the tag literally, and `chk_integration_drive_files_result_app` lists two of them. Every former literal now reads `MODULE_TAGS`. The two raw `document_links` inserts take the tag as a parameter.
- **API fields.** `appSlug` became `module` in the API (audit logs, documents, onboarding, AI usage, outbox), and `byApp` became `byModule`.
- **Onboarding.** Keyed by module: accounting, plus optional inventory. The `'platform'` app-picker key is gone.
- **Other changes.**
  - QR labels now encode `/inventory/scan/…`.
  - The Drive OAuth callback returns to `/settings/connections`.
  - No user-facing message names an old app.
  - `walkthrough/` was regenerated at its original anchor (copy only). Its setup step follows the new wizard, and pre-existing drift was fixed: the 45-account chart and the removed sandbox loader.

**Stage 3 — database cleanup and docs.**
- **Migration `073`** drops `organization_apps`, deletes the `'platform'` onboarding rows, and drops two forecaster trigger functions `068` left behind.
- **Audit result.** Every live table is referenced by code, so there were no unused tables to drop.
- **Columns kept deliberately.** A `074` dropping six vestigial columns was written and **withdrawn**: `053` and `069` backfill *from* those columns, so the replay-idempotency test fails once they are gone, and rule 13 forbids editing either file. See [schema.md § Phase 33](schema.md#phase-33--one-product-schema-cleanup-platform--applied). `074` had already been applied to the dev and test databases before the replay test caught it — that left them six columns short of the checked-in schema. **Resolved 2026-09-25, in Phase 34's Step 0:** the six columns were restored (NULL-filled, additive) and the `schema_migrations` row for the withdrawn file was deleted on both `autodb` and the `autodb_test` template, freeing the `074` prefix for `074_ledger-core_bank_rules.sql`. See [roadmap.md § Phase 34, as delivered](#phase-34-as-delivered).
- **Docs.** `docs/{ledger-core,ap-flow,stock}.md` became `docs/{accounting,capture,inventory}.md`. Rule 16 is now *module boundaries*. `architecture.md`, `api.md`, `schema.md`, `development.md` and `testing.md` were rewritten for one product.

**Tests.**
- Client: 428 passing, up from 413.
- Server: 1610 passing with 2 skipped, on a database without the withdrawn `074`. That count comes from the run before `074` was written; 21 app-selection tests were deleted with their code, and 404, onboarding and migration-cleanup cases were added.
- Browser smoke test passed end to end: register, the 4-step wizard, the dashboard, the settings hub, the bill inbox, the inventory gate, and the legacy QR and invoice redirects.
- Guardrail review: no violations.

**Deliberately not built.**
- Table renames (`ap_flow_*`, `stock_*`).
- A migration squash/baseline.
- Dropping the six vestigial columns (see above).
- Merging `stock_items` into `items`: still two linked rows, per Phase 32.
- Merging the vendor-name account map into `vendors`.
- Server-side modules being optional per organization: every org has every module; inventory is simply unused until set up.
- Phase 32 step 2 is unchanged and still owed.

**Study notes:** [modular-monolith-app-namespacing.md](../study/architecture/modular-monolith-app-namespacing.md) extended (one product, provenance tags, permanent redirects, route collisions, the replay constraint on dropping columns).

## Phase 34, as delivered

A direct feature request, numbered like 24/30/32/33 outside the strategic-plan sequence that still reserves 20–23. Two features that remove repetitive bookkeeping work, both accounting-module only (`MODULE_TAGS.accounting`), no new dependency.

**Step 0 — database restore.** Before any new migration could be written, the dev database `autodb` and the test template `autodb_test` had to be brought back in line with the checked-in schema: both still carried the **withdrawn** `074_platform_drop_vestigial_columns.sql` from Phase 33 (six columns dropped, never released as a real migration). The six columns were restored NULL-filled and the stray `schema_migrations` row deleted, freeing the `074` prefix. See [Phase 33 § Known issues, now resolved](#phase-33-as-delivered).

**34a — bank rules.** A saved pattern — "memo contains STRIPE FEE, post to 6600 Bank Fees" — settles a matching bank line the same way a human already could through `POST /bank-transactions/:id/post-journal`, either automatically on every `POST /bank-imports` or on demand via `POST /bank-rules/apply`. Migration `074_ledger-core_bank_rules.sql`: table `bank_rules` (`priority`, `direction`, `memo_contains`, an inclusive `amount_min_cents`/`amount_max_cents` range on the line's absolute amount, an optional `bank_account_id` scope, `target_account_id`, `is_active`), plus `bank_transactions.matched_rule_id` with `chk_bank_txn_rule_needs_journal` (a rule match always implies a posted journal entry) and a fourth column added to `reject_bank_transaction_mutation()`'s "only the match state may change" carve-out. `bankMatchService.postJournalForTransaction` was split into a transaction-owning wrapper and a `postJournalForTransactionOnClient` core so both a human action and a rule share one posting path. Matching is deterministic — `utils/bankRuleMatch.ts`'s `findMatchingRule`, no scoring, no learning — and **a document suggestion at or above `AUTO_MATCH_THRESHOLD` (85) always wins over a rule**, so a rule only ever claims a line a real invoice/bill match did not already want. Each candidate line applies inside its own `SAVEPOINT` in the import's transaction, so one rule's posting failure (a closed period, the Phase 25 control-account guard) rolls back just that line and leaves the rest of the import to commit — see the new study-note SAVEPOINT section. `POST /bank-rules`, `GET /bank-rules`, `PATCH /bank-rules/:id`, `POST /bank-rules/apply`; a client page at `/bank/rules`, and a "Create a rule from this line" link from a just-settled bank transaction.

**34b — recurring documents.** An invoice, bill or manual journal entry becomes a template a background sweep turns into the next occurrence on schedule, as a draft or posted document, **exactly once** per due date; a recurring journal can additionally auto-reverse on the first day of the next month (e.g. a monthly accrual). Migration `075_ledger-core_recurring_schedules.sql`: `recurring_schedules` (`kind`, three mutually-exclusive nullable `source_*_id` FKs rather than one polymorphic id — rule 8 — enforced unrepresentable-in-the-database by `chk_recurring_source_matches_kind`, `frequency`/`interval_count`, `start_date`/`end_date`, `next_run_date`/`next_occurrence_index`, `mode`, `auto_reverse`, `status`, `last_error`) and append-only `recurring_runs` (one row per generated occurrence, `UNIQUE (schedule_id, run_date)`). Occurrence dates are always computed from the schedule's **anchor** `start_date`, never from the previous occurrence, so a 31st-of-the-month schedule never drifts to the 28th (`utils/recurrence.ts`). Exactly-once generation is two layers deep: `recurring_schedules ... FOR UPDATE SKIP LOCKED` before generating, plus the `UNIQUE (schedule_id, run_date)` constraint as a second line of defence if the lock discipline were ever bypassed by a bug. `invoiceService`/`billService` gained `createInvoiceOnClient`/`issueInvoiceOnClient`/`createBillOnClient` cores (the same wrapper/core split as 34a) so the sweep can create and, in `POST` mode, issue/approve a generated document inside one transaction with its `recurring_runs` row. The sweep is a BullMQ scheduler (`recurring-sweep`, every 15 minutes — `RECURRING_SWEEP_INTERVAL_MS`) that enqueues one `recurring-generate` job per due schedule, the same sweep-then-per-entity-job shape Phase 19.3's Drive intake introduced; `listDueSchedules` is a documented, ids-only, cross-org exception to rule 1, exactly like `driveSyncService.listFoldersDueForSync`. A schedule that falls behind (the worker was down) catches up at most `RECURRING_MAX_CATCHUP_PER_RUN` (12) occurrences per sweep tick, not unboundedly. `GET`/`POST /recurring-schedules`, `POST /:id/pause`, `/resume`, `/end`, `/run`; client pages at `/recurring` and `/recurring/:id`, and a `MakeRecurringDialog` opened from an invoice, bill or journal entry's detail page.

**Known deviations from the approved plan, recorded honestly:**
- The approved plan put a separate "Recurring" nav entry under Sales, Purchases and Accounting. This build uses **one** `/recurring` page with a kind filter, under Accounting, because three entries would open the same page.
- `schemas/accounting/recurringScheduleSchema.ts` validates `startDate`/`endDate` with `z.string().date()` rather than `z.iso.date()` — equivalent runtime behaviour (both require a `YYYY-MM-DD` string), just a different zod spelling than the plan named.
- The recurring sweep runs every 15 minutes, not on any other cadence the approved plan may have implied.

**Tests.** 1673 server tests passing (2 skipped — the pre-existing gated live-provider cases, unchanged) across 133 files, up from 1610. 439 client tests passing across 66 files, up from 428. `npm run verify:integrity` passes all six checks. Migrations `074` and `075` apply idempotently, verified by the replay test on the restored databases. `recurringSchedules.test.ts` carries 18 cases, including `'an invalid kind filter is a 400'` — a real bug this docs-sync pass found (`GET /recurring-schedules` threw an uncaught `ZodError` on a bad `?kind=`/`?status=` instead of answering `400`) and which was fixed in the same phase, not carried forward as debt.

**Guardrail review:** zero violations.

**Manual smoke test, through the real API:** a bank rule settled the walkthrough month-1 fee line on import; running a recurring invoice's `POST /:id/run` twice on the same day produced exactly one new draft invoice, not two.

**Deliberately not built.**
- Rules that match a party, or split a settlement across several accounts.
- Rules learned automatically from posting history.
- Recurring credit notes or debit notes.
- Editing a schedule in place — end it and create a new one.
- Emailing a generated invoice.
- Catch-up beyond 12 occurrences in one sweep tick.

**Study notes:** new [recurring-schedules-and-exactly-once-jobs.md](../study/architecture/recurring-schedules-and-exactly-once-jobs.md); [transactions-isolation-pooling.md](../study/postgresql/transactions-isolation-pooling.md) extended with a SAVEPOINT section; [fuzzy-matching-and-confidence-scoring.md](../study/architecture/fuzzy-matching-and-confidence-scoring.md) extended with deterministic rules versus scored suggestions.

## Phase 35a, as delivered

A direct feature request, numbered like 24/30/32/33/34, closing three items Phase 32 step 1 explicitly deferred: **"inventory as a control account … whole-account reconciliation," "a settings UI for the four inventory accounts,"** and **"consumption issues to a chosen expense account."** Migration `076`, one file (`MODULE_TAGS.inventory`-tagged movement/table changes plus the accounting side reads them through public services only — rule 16 unchanged). Executed from a Sonnet/Haiku-tiered build plan (`plans/phase-35a-inventory-gl-reconciliation.md`, 24 steps); this entry is the permanent record once that file is deleted.

**The reconciliation model.** An **inventory control account** is any `INVENTORY` product's `assetAccountId`, plus (only when at least one `INVENTORY` product has no override) the resolved default inventory account — a real, per-organization set, not a fixed chart code. For every such account, `Σ stock_movements.value_cents = Σ ledger_lines.base_debit_cents − base_credit_cents` is now a checked invariant (`db/integrity.ts`'s 7th check, `inventory_accounts_reconcile_with_gl`) and a guarded write path: `journalService.assertNotControlAccountsOnClient`, the opening-balance importer, bill approval's free-typed-line guard, and debit-note creation/update all refuse a posting to an inventory control account with a message naming it (`422`), extending the Phase 25 AR/AP reconciliation-account rule to a third kind of control account.

**Moving value without moving stock.** When an item's inventory account changes — a product's own `assetAccountId` edited, the settings default changed (sweeping every product with no override), or a void's reversal landing on an account that is no longer current — its on-hand value has to follow the account change without any quantity actually moving. A new value-only movement pair, `RECLASS_OUT`/`RECLASS_IN` (`quantity_milli = 0`, opposite-signed `value_cents`, migration `076` widens three `stock_movements` CHECKs to allow it), does this: `stock_balances` is untouched by the pair (`insertMovement` skips the balance `UPDATE` for a `quantity_milli = 0` row, so two sequential zero-net updates never transiently trip the `>= 0`/empty-has-no-value CHECKs), and one journal entry (`source_type MODULE_TAGS.inventory`) moves the GL side in the same transaction. `services/inventory/movementService.ts`'s `reclassOnClient` writes the pair; `services/inventory/documentStockService.ts`'s `reclassItemsOnClient`/`sweepReversalOnClient` compute which items need one; `services/accounting/inventoryAccountingService.ts` — the **only** accounting file that orchestrates a reclass — resolves accounts, calls into inventory through the existing rule-16 seam, and posts the journal. Global lock order extends Phase 32's: document row → `items` rows (`FOR SHARE` to resolve, `FOR UPDATE` to change mapping, always `ORDER BY id`) → `ledger_settings` row → `stock_balances` (one sorted pass) → invoice/bill number → journal inserts — every path resolves accounts *before* it locks balances, proven by `reclassConcurrency.test.ts` racing a product account change against a bill approval for the same product with no `40P01` deadlock.

**Reporting and self-service reconciliation.** `GET /inventory/valuation` (`?asOf=` optional) shows every control/GL-touched account's stock subledger against its GL balance, differences, the individual GL lines that are not stock-sourced ("unexplained lines"), and any linked item whose value sits on an account that is no longer its current one ("misplaced value"), plus unlinked stock items' value and count. Three actions close what it finds: `POST /reconcile/true-up` posts a journal moving the GL to match the stock subledger (Dr/Cr the inventory-adjustments account) and records an immutable `stock_gl_true_ups` audit row — **a true-up always moves the GL to the subledger, never the reverse**, since the subledger is the append-only source of truth; `POST /reconcile/reclass` sweeps every linked item's misplaced value onto its current account; `POST /items/link-all` links every remaining unlinked stock item to a same-code product, one item's failure (e.g. a code collision) not blocking the rest. `Settings → Financial → Inventory accounting` gets four `AccountSelect`s (Inventory, Cost of sales, Inventory adjustments, Opening stock) over the existing `PATCH /settings`, each type/postability-checked in the same transaction as the write; a new `Inventory → Valuation` page renders the report and the three actions, gated to `OWNER`/`ADMIN`/`ACCOUNTANT` the same way `InventoryMovementsPage` gates posting.

**Consumption issues.** A manual receipt gains `purpose` (`OPENING` default, or `ADJUSTMENT` for a count gain — picks opening-stock-equity vs. inventory-adjustments as the GL counter-account and changes the journal description); a manual issue gains `expenseAccountId` (an active postable `Expense` account, `422` otherwise) so consuming stock internally posts to the real expense it was consumed for instead of always landing in inventory-adjustments.

**The 076 backfill.** Before this phase, `itemService.linkProduct` posted a linked item's opening journal without a `stock_movements` row recording which account the value landed on, so pre-link on-hand value carried `gl_account_id NULL` and understated the control account by exactly that much. The migration repairs every item linked before 35a with one `RECLASS_OUT`/`RECLASS_IN` pair, valued at the unaccounted sum and targeted at the account its own opening journal actually debited — naturally idempotent (a second run finds no item still missing its repair row), proven by `inventoryReconciliation.test.ts`'s `'the 076 backfill repairs a link made before 35a, idempotently'` running the migration file twice inside a test.

**Plan corrections — facts that changed behaviour, not just wording** (from the executing plan's own "Plan corrections" log; each is now the actual shipped behaviour, not a deviation to fix later):
- **RECLASS pairs do not touch `stock_balances` at all**, not just "net to zero" — `insertMovement` skips the balance `UPDATE` outright for a `quantity_milli = 0` row, avoiding a transient CHECK violation two sequential updates could otherwise cause.
- `accountLedgerService.balancesForAccountsOnClient` computes each account's balance from a **pre-filtered subquery then `LEFT JOIN`**, not a `WHERE` clause on an outer join — the latter silently drops an account with zero lines once `?asOf=` is set (an inner-join-shaped bug hiding inside what looked like a `LEFT JOIN`).
- Settings' Zod schema uses this codebase's zod v4 `z.uuid().nullable().optional()`, matching the existing FX account fields — not `z.string().uuid()`.
- Integrity check count moved from 6 to 7 everywhere it's asserted, a necessary consequence of `inventory_accounts_reconcile_with_gl`, not a defect.

**Tests.** 1708 server tests passing (2 skipped — the same pre-existing gated live-provider cases), up from 1673. 451 client tests passing (0 skipped), up from 439. `npm run verify:integrity` shows 7 checks. `reclassConcurrency.test.ts` was observed to fail once under full-suite parallel load with `ECONNRESET` and pass cleanly in isolation and on immediate re-run — a flaky interaction with concurrent supertest connections under load, not a reclass or lock-order defect; see the guardrail-review report for the reproduction.

**Guardrail review:** zero violations — see the guardrail-review report accompanying this change.

**Deliberately not built (reserved for later stages of this same plan):**
- **35b** — class/category-level sub-accounts (raw materials / WIP / finished goods as separate GL accounts instead of one inventory account per product/default).
- **35c** — bills of materials and production orders (consuming several items to produce another).
- **35d** — net realizable value write-downs, credit/debit-note restocking, and landed cost (freight/duty allocated into unit cost on receipt).
- Valuation still follows processing order, not `occurred_on` — a back-dated receipt after a later issue still costs at the balance available when it is *entered*, not the balance that existed on its date (the Phase 28 gap, unchanged by this phase). `?asOf=` on `GET /inventory/valuation` filters which GL lines and movements count; it does not re-cost as of that date.
- Lot/serial items and fixed assets on document lines remain refused (`422`, unchanged from Phase 32).
- No batching for a settings-default change on a very large catalogue — every defaulted product's balances lock in one transaction (acceptable at SME scale; named as 35b's concern if it ever isn't).

**Study notes:** extended [inventory-valuation-and-perpetual-stock.md](../study/architecture/inventory-valuation-and-perpetual-stock.md) (control accounts, subledger = GL, value-only reclass pairs, why the true-up moves the GL not the stock), [subledger-reconciliation-and-aging.md](../study/postgresql/subledger-reconciliation-and-aging.md) (inventory as a third control account, alongside AR/AP), [transactions-isolation-pooling.md](../study/postgresql/transactions-isolation-pooling.md) (`FOR SHARE` vs `FOR UPDATE` as a read-mapping/write-mapping protocol; `pg_advisory_xact_lock` with `hashtextextended`).

## Phase 36a, as delivered

A direct feature request, numbered like 24/30/32/34/35a: "CSV import throughout". **Phase 36 is four steps; 36a, [36b](#phase-36b-as-delivered), [36c](#phase-36c-as-delivered) and [36d](#phase-36d-as-delivered) are all delivered — Phase 36 is complete.** 36a adds no new kind: it rebuilds the four existing ones (chart of accounts, opening balances, customers, vendors) on a shared registry and adds column mapping, server-driven templates, a step wizard with in-page guides, and Import buttons on Accounts, Customers and Vendors. Migration `078`. Executed from `plans/phase-36a-import-foundation.md` (14 steps, Sonnet/Haiku-tiered).

**Server.** A kind registry (`importKinds.ts`) replaces per-kind if/else; column resolution is a pure util (`utils/importColumns.ts`: template header, then synonyms, compared as `compactHeader`; explicit `columnMap` wins; a file column feeds one field). New routes `GET /migration-imports/kinds` and `POST /migration-imports/inspect`; `POST /` takes an optional `columnMap`; `GET /` filters by `status`. Commit now locks the import row `FOR UPDATE` inside the transaction (the old status check ran before `BEGIN`, so two commits could both pass it), persists `result`, and revalidation is one `UPDATE ... FROM unnest()`. `MAX_IMPORT_ROWS = 5000`. Migration `078` admits all nine eventual kinds in the CHECK ahead of the code and adds `column_map`/`options`/`commit_options`/`result` and row `data`/`group_key` (see [schema.md](schema.md#phase-36a--staged-importer-foundation-accounting--applied)).

**Client.** `Pages/accounting/imports/` (`useImportKinds`, `ImportSteps`, `ImportGuidePanel`, `ColumnMapper`, `ImportRowsTable`, `importGuides`), `components/imports/ImportButton`, `utils/safeReturnTo`. The detail page is metadata-driven, paged, and labels each import with its own kind (it previously labelled every non-chart kind "Opening balances"); the Imports page gains a migration checklist.

**Deliberate behaviour changes.** A chart file with no name column is `422` rather than staging every row `INVALID`. The account-type alias table is wider (Xero/QuickBooks names).

**Plan defects found during execution** (shipped behaviour, not fixups owed): `findMissingRequired` first gated its one-of check on no missing required columns, corrected in Step 3; Step 5's proof expected a clean typecheck while the controller still passed the old input shapes, closed by Step 6; `customers.test.tsx`'s sort test collected every page link and so picked up the new Import link, now scoped to the table (expected order unchanged); `settingsTabs.test.tsx`'s expected conversion-balances header became `*Code,Debit,Credit`. The refactor briefly dropped the customer payment-terms column; caught in docs review, restored with a regression test (`a customer payment-terms column is kept in notes`). One transient `ECONNRESET` in a single full server run, not reproduced.

**Tests.** 1781 server tests passing (2 skipped) and 509 client tests passing at the time. **Guardrail review:** run in the plan's final step. **Deliberately not built** (at 36a): `dateFormat`; any import of products, journals, invoices or bills (all later delivered in 36b–d). Study notes extended in the same change ([staged import](../study/architecture/staged-import-and-two-phase-commit.md), `satisfies`, batched `unnest` updates, metadata-driven forms).

## Phase 36b, as delivered

Step two of four of "CSV import throughout" (2026-09-30 to 2026-10-01). **36c (journals) and 36d (invoices and bills) are delivered below.** 36b adds the first two JSONB-staged kinds and the generic machinery every later kind needs. **No migration** — `078` already admits `ITEMS`/`INVENTORY_ITEMS` and carries `data`, `group_key` and `options`; [schema.md](schema.md) is unchanged. Executed from `plans/phase-36b-import-products.md` (13 steps, Sonnet/Haiku-tiered).

**Generic machinery.** A kind may declare `storage: 'data'`: `parseDataRow` types each cell (`utils/importValues.ts`: money → cents, percent → basis points, quantity → milli-units, date via `dateFormat`, enum aliases; integer arithmetic only) into `migration_import_rows.data` while `raw` keeps the text; rows edit through `PATCH { values }` (`COALESCE(data,'{}') || patch`); `dateFormat` (`ISO`/`DMY`/`MDY`) is stored in `options` and `POST /inspect` returns `suggestedDateFormat`; previews carry `summary` and `warnings`; `commit` calls an optional `prepareCommit` **before BEGIN** (the one place a pool read is allowed, rule 5) and **revalidates data-kind rows inside the transaction** under the `FOR UPDATE` lock (`409 N row(s) became invalid since validation`).

**`ITEMS`** (Products & Services): create by unknown code, fill-blanks-only merge by known code (never name, type or tax rates); `INVENTORY` is refused with a pointer to the inventory import. **`INVENTORY_ITEMS`**: create-only; each row makes the stock item, its linked product and optional opening stock through the inventory module's own `OPENING` receipt (GL posted, integrity checks pass), inventory set up silently if needed. Accounting reaches inventory **only** through `documentStockService.ts`, which gains `loadImportReferencesOnClient`, `createItemForImportOnClient`, `suggestedProfileForImport`, `isStockIndustryKey` and the re-exported `CreateStockItemInput` (rule 16). Item-creation bodies were extracted to `accounting/itemService.createItemOnClient` and `inventory/itemService.createItemOnClient` with unchanged `createItem` behaviour.

**Client.** Import buttons on Products & Services and Inventory → Items; two checklist steps (`products`, `stock`); the wizard's "Date format in your file" select (preset from inspect, must be chosen when ambiguous); `ImportRowsTable` edits data rows as text with an enum `<select>` for Type; a generic summary `<dl>` and warning lines on the preview; committed-result lines for both kinds.

**Tests.** **1816 server tests passing (2 skipped) + 515 client tests passing** at landing, up from 1781/509. New: `importValues.test.ts`, `itemImport.test.ts`, `inventoryItemImport.test.ts` (each with a cross-tenant case; the inventory one also runs the integrity checks after an opening-stock import and proves all-or-nothing rollback), plus client wizard/detail cases. **Guardrail review:** run in the plan's final step (Step 13). Study notes: Step 11.

**Plan-defect log** (shipped behaviour, recorded honestly):
- Step 2: the new required `ImportColumnDef` fields broke the typecheck of the 36a `importColumns.test.ts` (22 column literals); orchestrator-approved fix added four inert defaults to each literal, no assertion changed. Legacy preview services now return `LegacyCommitPreview` (without `summary`/`warnings`), wrapped in the registry.
- Step 4: appending a kind broke the 36a test `GET /kinds lists the four kinds` (hard-coded list); approved change asserts `toEqual([...MIGRATION_IMPORT_KINDS])` and renames it `GET /kinds lists every kind with template metadata`. `ITEMS` columns live in `importItemColumns.ts` to avoid an `importKinds`↔service import cycle.
- Step 5: `parseMoneyText` turns a digit-free word such as `abc` into `0` (it strips a trailing three-letter currency code); guarded in `parseImportCell` for data kinds only. See known gaps.
- Step 7: `validateRows` receives no import id, so the contract's `importDateFormatOnClient` was unusable — `importDateFormatForRowOnClient(client, orgId, rowId)` (org-scoped join) was added. The lot/serial opening-stock check fires only for an explicit `Category` (the seam exposes no default category); a lot-default category reached through a blank `Category` is caught at commit by inventory's own `422` and rolls back. Barcode uniqueness against existing stock is checked only at commit (`409`, all-or-nothing). Timing: two rows plus one opening receipt ≈ 111 ms end to end; a 1000-row import (1000 opening journal entries in one transaction) is unmeasured.
- Step 10 (scope gap): the new required client fields also broke the `baseImport`/`baseRow`/inspection factories in `importWizard.test.tsx` and `migrationImport.test.tsx`; approved factory-level defaults added, no assertion changed.
- Step 1 (contract gap, accepted): the embedded-percent regex matches the tail of a three-decimal value (`5.005%` → `005%` → 500 bp); a `(?<![\d.])` lookbehind would fix it if it ever matters.

**Escalation (one).** Step 10 (Haiku → Sonnet): its proof failed on stale preview mocks; Sonnet fixed them in the `mockRoutes` builder and, on review, restored verbatim guide text Haiku had paraphrased, restored the `canWrite` wrapper shape on `InventoryItemsPage` and three fixture notes. Tiering lesson: long verbatim-copy transcription (guide prose, a 30-column fixture) drifts under Haiku — plan it as Sonnet, or split it with a byte-comparison proof.

**Known gaps / deliberately not built.** (36c–d since delivered.) **Pre-existing, not fixed here:** `parseMoneyText` parses a digit-free word (`abc`) as `0`, which still affects the legacy opening-balance and bank-statement importers (36b guards only the new data kinds). No lot/serial opening stock by import; no import path to start tracking an existing product or to update an existing inventory item; an `ITEMS` merge never changes names, types or tax rates; `ITEMS` has no date column, so `dateFormat` only matters for `INVENTORY_ITEMS`; opening stock posts one journal entry per item.

## Phase 36c, as delivered

Step three of four of "CSV import throughout" (2026-10-01). **36d (open invoices and bills, conversion mode) is delivered below.** 36c adds the first **grouped** import kind, `JOURNALS` (many CSV rows become one journal entry), and the grouped-kind machinery 36d will reuse. **No migration was needed** — `078` already admits `JOURNALS` and carries `group_key` and its partial index; [schema.md](schema.md) is unchanged. Executed from `plans/phase-36c-import-journals.md` (9 steps, all Sonnet).

**Server.**
- *Grouping.* `JournalNumber` (case-insensitive) groups rows; with none, Date + lower-cased narration (first 200 characters) does, as a Xero manual-journal export expects. `ImportKindDef` gains `groupKeyOf`/`groupNoun`, `ImportKindMeta` gains `groupHeaderFields`. `createImport` sets every row's key and refuses more than `MAX_IMPORT_DOCUMENTS = 1000` groups (`422 … N journals; one import takes at most 1000`). `patchRow` recomputes the key when `values` is sent. `listRows` orders grouped kinds by `MIN(row_number) OVER (PARTITION BY COALESCE(group_key, id::text)), row_number` (an `ORDER BY` constant chosen by a boolean, rule 4).
- *Bulk status.* `POST /migration-imports/:id/rows/status` (`OWNER`/`ADMIN`/`ACCOUNTANT`): one `UPDATE … id = ANY($4::uuid[])` under the import's `FOR UPDATE` lock, a count check (`404 Some rows were not found in this import`), then a full re-validate.
- *Validation and commit.* Row-level: parse errors, required cells, one side per line, account existence/type/postable/active, control-account refusal. Group-level, appended to every row: fewer than two lines, imbalance in integer cents, closed or locked period; in a numbered group, the row whose date or narration differs from the first row's is flagged. Commit re-validates, then posts each group through `createEntryOnClient` with `source_type 'migration_import'` and `source_id` = the import id — so the service, `createEntryOnClient` and the deferred DB trigger each check balance (rule 7). `signedMoney` is a new cell type (money that allows a negative).
- *Shared guard refactor.* `journalService.listControlAccountsOnClient` returns the receivable/payable/inventory control ids with their exact refusal messages; `assertNotControlAccountsOnClient` is rebuilt on it with messages and precedence unchanged, so manual journals and the import cannot drift apart. `fiscalPeriodService.periodStatusOnClient` is the non-throwing status lookup.

**Client.** Import button on Journals; `ImportRowsTable` renders one header row per run of consecutive rows with the same group key (non-empty `journalNumber · date · narration` in bold, the line count, an Exclude/Include button via `setMigrationImportRowsStatus`); a committed card ("N journal entries posted (M lines)"); a Journals wizard step after stock; a JOURNALS guide; `JournalDetailPage` shows "Imported (CSV)" with a link to the import.

**Tests.** **1834 server tests passing (2 skipped) + 520 client tests passing** at landing, up from 1816/515. New: `journalImport.test.ts` (16 cases including cross-tenant), two `signedMoney` cases in `importValues.test.ts`, client cases for group headers, bulk exclude, the committed card, the "Imported (CSV)" label and the Import button. Guardrail review and study notes: see Steps 8 and 9 of the plan.

**Plan-defect log** (shipped behaviour, recorded honestly):
- Step 1: `patchRow` recomputes `group_key` only when `values` is sent, the only edit that can change it (the contract said after every data/raw update). Accepted.
- Step 2: the contract said to throw on the first control-map entry present in the lines, in map order. That would change which inventory account is named when a journal touches several. The runner kept today's behaviour exactly: receivable, then payable, then the remaining ids in line order. Messages and precedence are byte-identical; account codes are now fetched in one query instead of one per throw. Accepted.
- Step 4: the runner lost Bash to a classifier outage after the new file passed (16/16); the orchestrator ran the full proof itself (1834 passed, 2 skipped, typecheck and lint clean). A 200-two-line-journal commit test passes inside a file that runs in about 12.5 s; the exact figure for that test was not captured, and a 1000-entry commit was never measured.

**Known risks and gaps.**
- **Date + Narration merge.** Without a `JournalNumber`, two genuinely different entries that share a date and a narration are merged into one (and then fail or post as one). The in-app guide explains the grouping rule (a JournalNumber keeps such entries apart); the review table's group header makes a merge visible before commit. The 200-character narration truncation has the same shape and is negligible.
- **Commit cost.** A commit posts every entry in one transaction with per-entry account and period checks. 200 entries were exercised; 1000 (the cap) was not timed.
- **Imported journals cannot become recurring templates.** `recurringService` accepts only `source_type 'manual'`, and an imported entry is `'migration_import'`. Deliberate.
- The grouped row listing is an O(n log n) window sort over up to 5000 rows per page request, and a page boundary can split a group (its header repeats on the next page).
- Not built: auto-reversing flag, per-line descriptions, tax or tracking columns on imported journals. (Open invoices and bills: delivered in 36d.)

## Phase 36d, as delivered

Step four of four of "CSV import throughout" (2026-10-01) — **Phase 36 is complete.** 36d adds two grouped kinds, `INVOICES` and `BILLS` (shown as "Expenses"), and three user decisions: (1) the user picks at commit between **Import as drafts** and **Import and post** (post issues invoices / approves bills, OWNER/ADMIN as every commit already is), on one chosen date or each document's own; (2) imported invoices **keep their original number**, a blank one taking the next from the sequence, which is advanced so it never collides; (3) a **conversion mode**, chosen when staging, for open items dated on or before the conversion date, posting them to 3400 Opening Balance Equity. **No migration** — `078` already admits both kinds and carries `options` and `commit_options`; [schema.md](schema.md) is unchanged. Executed from `plans/phase-36d-import-invoices-bills.md` (11 steps, all Sonnet).

**Server.**
- *Plumbing.* `ImportKindDef` gains `commitModes` and `supportsConversionMode` (surfaced by `GET /kinds`); `preview` takes `{mode, postingDate}` (`?mode=&postingDate=`); `commit` takes `{mode?, postingDate?}`, with the option checks pure and before `BEGIN`, and persists `commit_options` in the same `UPDATE` as `result`. `createImport` accepts `conversionMode` (stored in `options`) only for kinds that support it. `importOptionsOnClient` / `importOptionsForRowOnClient` return the date format and the flag.
- *Resolution core.* `documentImportCore.resolveDocumentsOnClient` is the one place the rules live (contact by name among active parties with `EmailAddress` disambiguation, product defaults, account type, header agreement across a document's rows, due date from `DueDate` or `PaymentTerms`, existing-number refusal, FX rate presence, conversion-mode rules). Validate, preview and commit all call it, so a document previews clean exactly when it commits. A document with any row error is omitted and, at commit, revalidation guarantees none remain.
- *Document-service hooks.* `createInvoiceOnClient` / `createBillOnClient` gain an `options` argument (`invoiceNumber`, `equityAccountId`); `assertRevenueAccounts` / `assertExpenseAccounts` gain an `allowAccountId` that admits exactly the 3400 id; `issueInvoiceOnClient` changed in one line — `invoiceRow.invoice_number ?? allocateInvoiceNumber(...)` — so a normal draft (NULL number) is byte-identical. `findExistingInvoiceNumbersOnClient`, `findExistingBillReferencesOnClient`, `itemService.findItemDefaultsByCodesOnClient`. `invoiceSettingsService.advancePastImportedNumbersOnClient` locks the settings row and raises `next_number` to `GREATEST(next_number, max + 1)` for numbers of the form `<prefix><digits>`, before any invoice is created or issued in the transaction.
- *Commit.* Documents are created in first-row order through the document services (rule 6: only create, issue, approve), on the transaction client (rule 5), stock locations only through `documentStockService` (rule 16). A failure is wrapped with the document label and row span and rolls back everything.

**Client.** Import buttons on Invoices and Expenses; a conversion-mode checkbox on the wizard's map stage; commit-option radio groups and a posting-date input on the detail page (the preview re-fetches on change; a conversion-mode import shows a fixed note instead); a committed card reporting drafts or posted with counts; INVOICES/BILLS guides and checklist steps.

**Tests.** **1864 server tests passing (2 skipped) + 526 client tests passing** at landing, up from 1834/520. New: `invoiceImport.test.ts`, `billImport.test.ts` (both with cross-tenant cases) and client cases for the toggle, the commit options, the re-fetched preview, the conversion note, the committed card and the two Import buttons. Guardrail review and study notes: Steps 10 and 11 of the plan.

**Plan-defect log** (shipped behaviour, recorded honestly):
- Step 1: `ImportKindDef` extends `Omit<ImportKindMeta, 'commitModes' | 'supportsConversionMode'>` (optional on the def, required on the meta); `inventoryItemImportService.prepareCommit` returns `mode`/`postingDate: null`. Accepted.
- Step 3: `reference` was a synonym of both the invoice number and notes columns — a file with a Reference column and no InvoiceNumber would have turned PO references into invoice numbers. It was removed from INVOICES `invoiceNumber` and kept on BILLS (the vendor's reference is the bill number; the template header `InvoiceNumber` wins first, so a Xero bill export still maps Reference to notes). `computeLineTotals` is private in both document services, so the two lines were duplicated verbatim with a source comment. The row messages `Customer/Vendor name is required`, `Date is required` and `Vendor's invoice number is required` were added; the plan omitted them.
- Step 6 (found by its tests): `accountCodeError` (36b) produced "must be a Expense or Asset account" and "a Asset". It now chooses a/an from the type text (this also corrected the `JOURNALS` message, [api.md](api.md) updated); only `billImport.test.ts` quoted it.

**Known risks.** Concurrent inventory issuing can deadlock a posting import (it takes the invoice-number lock and later stock-balance locks, the reverse of the documented document → stock → counter order): Postgres aborts one side (`40P01`, or `40001`), the import rolls back whole, and `commit` maps it to `409 Another user was posting at the same time — nothing was imported. Commit again.` — retry. Ageing `reconciles` can be false for an `asOf` before the conversion date, because documents keep their own dates while the GL posts on the conversion date (documented, not changed). A foreign-currency document posts at the rate on its *posting* date (in conversion mode the conversion date), as a manual issue does. Stock problems (lot- or serial-tracked product, short issue, location precision) surface at commit as one wrapped error with a full rollback, not at validation. A large posted import holds the invoice-number row lock from the first issue to COMMIT (bounded by the 1000-document cap; untimed). A Xero `TaxType` with no percentage fails the percent rule — remap or edit the cell.

**Deliberately not built.** Discounts; negative lines and credit-note / debit-note import; automatic contact creation (import customers and vendors first); partial commit (one bad document rolls back the import); line-level lot/serial pre-checks at validation.

**Pre-existing gaps found during Phase 36, fixed afterwards (2026-10-01).** `parseMoneyText` turned letters-only text (`abc`, `USD`, `CR`) into `0`: the trailing-currency-code and CR/DR strips consumed the whole string. It now throws `Unparseable amount`, which every caller already turns into a row error — so the legacy opening-balance and bank-statement importers report it instead of importing a zero, and the data-kind guard in `parseImportCell` was removed as redundant. The a/an grammar is fixed in the product-account message (`itemService.assertAccount`, which also said "a Expense") and the Phase 35a settings message ("Inventory account must be an Asset account").

**Open policy question, not changed.** No posting path checks `accounts.is_active` — manual journals, invoices, bills and product defaults all accept a retired account; "inactive" means hidden from pickers. The CSV importers are stricter and refuse inactive accounts. Whether posting to a retired account should be refused everywhere is a product decision, not a one-path fix.

## Pre-showcase polish (2026-09-29)

Not a numbered phase — an audit of what an evaluator sees first, then fixes in three commits. No migration, no route, no schema change.

**1. Defects (client).** Five detail pages (invoice, expense, journal, recurring schedule, inbox document) showed the loading placeholder forever on any non-404 load failure; they now render the error. Bank-rule min/max amounts were sent as typed, i.e. as cents (typing `100` made a `1.00` rule); they are parsed as money. The bank-import closing balance could send `NaN`; it is parsed as money and may be negative. 14 swallowed `.catch(() => undefined)` calls now surface their error (5 documented best-effort ones kept). Inventory's `window.confirm`/`window.prompt` became `ConfirmDialog` — cancelling the booking prompt had still booked the serial.

**2. First impression.** `npm run seed:demo` builds *Harbor Point Fabrication* over the real HTTP API: the four walkthrough months, Manufacturing inventory received and sold, this month's open/overdue/draft/awaiting-approval documents, and two bank rules (created last, so they cannot change how the verified months match). The replay moved from `walkthrough.test.ts` into `scripts/walkthroughReplay.ts`, shared by the test and the seeder, so the demo is the data the answer-key test proves; all 7 integrity checks pass on a seeded database. Sign-in/sign-up redesigned (`AuthLayout`, a demo entry when `VITE_DEMO_EMAIL`/`VITE_DEMO_PASSWORD` are set), favicon, per-page titles derived from `nav.ts`, developer-facing text removed, `formatCents` groups thousands (and `parseCentsInput` accepts exactly that grouping back; `formatCentsPlain` for machine output), `formatDate` renders date-only strings in UTC. `sandbox/` deleted — its seeder was removed in Phase 29.

**3. Packaging.** `npm run lint` (oxlint, both packages — ESLint rejected because `typescript-eslint` needs TypeScript's JS API, which TypeScript 7 lacks). Multi-stage `server/Dockerfile` (one image: API, worker, migrate) and `client/Dockerfile` (nginx), run with `docker compose --profile app up --build`, verified end to end locally. `.github/workflows/ci.yml` — **written but not yet run on GitHub** (it needs a push). Docs drift fixed in `SETUP.md`, `api.md`, `architecture.md` (a re-verified layout), `development.md` and the three module specs.

**4. Consistency.** A product-wide bug first: `index.css`'s unlayered `h1`/`h2` element rules beat every Tailwind utility, so all 48 page titles (`text-lg font-semibold`) rendered as the small grey uppercase section label. The heading rules moved into `@layer base`, with the label look scoped to a bare `h2:not([class])`; a stylesheet test guards it. Inventory's pages moved onto the shared UI (`PageHeader`, panel tables, `EmptyState`, skeleton loading, a new shared `Pagination`), with titles matching the sidebar. 17 tables that could overflow a phone got an `overflow-x-auto` wrapper. Search on seven URL-backed list pages is debounced (`useDebouncedInput`, including a clear-filters race an existing test caught). The 404 page uses the shared empty state. Two Account-page panels (Organization profile, Business identification) had rendered their inputs unstyled since Phase 30 (no `.form` wrapper); fixed.

**5. Hardening.** `helmet()` security headers on every response. A server-side Origin check (`middleware/originCheck.ts`) refuses a state-changing request whose `Origin` is present and not the app's own — a CSRF layer independent of `SameSite=Lax`. `pino` replaces `console` across the server (29 call sites): JSON lines, credential-field redaction, and a `mixin` stamping each line with the request id, user and org from the AsyncLocalStorage context; every response carries `X-Request-Id`, and every request logs one completion line (path without its query string). **Password reset:** migration `077` (`password_reset_tokens`), `POST /auth/forgot-password` (always `202`, no enumeration) and `POST /auth/reset-password` (single use via `DELETE ... RETURNING`, 30-minute expiry, signs the user out everywhere), with `/forgot-password` and `/reset-password` pages and a link on sign-in. **The link is logged, not emailed** — there is no mail transport; verified end to end in a browser against a seeded database. 18 new server tests (reset flow, constraints, isolation, headers, request ids, the Origin check) and 5 client tests.

**6. CI's first run, and the rest of the polish (2026-09-30).** The first CI run failed in `npm test`: the suite's global setup runs migrations in Vitest's main process, which the config's `env` block never reaches, so `config/env.ts` found no token secrets — locally `server/.env` had been supplying them. Fixed with one shared `setup/testSecrets.ts`, verified by reproducing CI locally (fresh clone, no `.env`, clean containers, the workflow's env: 1726 passing). Then the polish items still open:
- **Sorting.** Invoices and expenses sort on the server (`?sort=&dir=`, whitelisted — see api.md), because they are paginated; customers, vendors, products, bank rules and webhook endpoints sort in the browser (`useTableSort`), because they load in full. Headers are `SortableHeader`, which sets `aria-sort` on the active column.
- **Pagination.** Customers, vendors, products, bank rules and webhook endpoints page 25 at a time in the browser (`useClientPage`). Two real bugs: **FX rates** requested 100 rates with no pager, and **migration imports** showed the server's first 20 with no pager — anything beyond was unreachable; both now page on the server. The 13 hand-written Previous/Next blocks moved onto the shared `Pagination`. The chart of accounts (a tree) and fiscal periods (12 a year) are deliberately left unsorted and unpaged.
- **Loading.** All 46 bare "Loading…" lines became `LoadingState` — skeleton rows plus the same text, visually hidden, in `role="status"`.
- **README screenshots** of the demo company, `docs/screenshots/`.
- Tests: 1731 server (5 new, sorting) and 490 client (11 new) passing, lint and typecheck clean.

**Found along the way.**
- `vitest.config.ts` pinned `AP_FLOW_AI_PROVIDER`, renamed to `CAPTURE_AI_PROVIDER` in Phase 33 — the pin had silently stopped pinning, so a developer's `CAPTURE_AI_PROVIDER=gemini` reached the suite. Fixed.
- `driveIntake.test.ts`'s metering case ran a real cold tesseract worker and took ~5.1 s against the 5 s default timeout — it failed in three consecutive full runs. It now injects a stub OCR like the other capture tests (5,180 ms → 259 ms).
- The first server image was 1.04 GB because `chown -R /app` copied `node_modules` into a second layer; 685 MB after re-owning only the two written directories.

**Tests.** 1726 server tests passing (2 skipped — the gated live-provider cases), up from 1708, in a clean full run; `reclassConcurrency.test.ts` failed once in one other full run and passed in every isolated run — the flake Phase 35a already recorded. 479 client tests passing, up from 451. Lint and typecheck clean in both packages.

**Deliberately not done (still open from the audit):** email verification, and delivering the reset link by email (a mail transport, as a queued job); server-side sorting for the other paginated lists (journals, payments, notes, bank lines — they keep their fixed newest-first order); and every missing Xero-standard feature the audit listed (tax rates/returns, multi-user invites — delivered in [Phase 37](#phase-37-as-delivered) — cash-flow statement, report export, quotes — delivered in [Phase 41](#phase-41-as-delivered) — purchase orders, PDF/email).

**Study notes:** new [docker-images-and-ci.md](../study/tooling/docker-images-and-ci.md) (the owed multi-stage note); extended [deterministic-demo-fixtures.md](../study/architecture/deterministic-demo-fixtures.md) (one replay, two consumers).


## One product form (2026-09-30)

A direct request, not a numbered phase: "adding stock should work like Xero — add an item, enter its cost price, done". Before this, a trading business needed about five screens and twenty-five interactions for its first stocked product:
1. inventory setup,
2. an industry template,
3. a required category and code scheme on the stock item form,
4. a separate Stock movements receipt, re-typing the cost,
5. then the invoice.

Also found:
- **Products had no edit UI at all.** The stock item page pointed to one that didn't exist.
- **Every create form hard-coded tax to 0.**
- **An untracked product could never start tracking.**
- **On a bill, an inventory product with default accounts left the line's account blank.**

**Server (no migration):**
- **`POST /inventory/items`.**
  - Only `name` is required. An omitted category resolves to a default one a plain form can satisfy.
  - An org that never set inventory up gets its onboarding-suggested industry profile applied silently, in the same transaction, under a per-org advisory lock (`setupService.ensureInventoryReadyOnClient`).
  - A new `opening` block posts opening stock through `movementService.receiveManualOnClient` in the same transaction, with the unit cost defaulting to the purchase price.
- **`POST /inventory/items/from-product/:productId`** turns tracking on for a `NON_INVENTORY` product. It is forward-only, and past documents are untouched. It goes through `ITEM_TYPE_TRANSITIONS`, the one permitted item-type transition, in accounting's `itemService`.

**Client:**
- `ProductFormDialog` is the single create/edit form for Products & Services and for the invoice/bill quick-add. It has:
  - "I purchase this" / "I sell this" sections with tax;
  - a "Track inventory" box;
  - opening quantity, unit cost and as-of date;
  - optional inventory/COGS accounts.
- An Edit action on every product.
- Receive/Adjust stock deep links from a stock item.
- The movements page prefills the default location and the product's purchase price.
- The inventory gate leads with "Add a tracked product". Setup success honours `?returnTo=`.
- The global "+" menu's "Stock item" became "Tracked product".

Detail: [inventory.md § One product form](inventory.md#one-product-form--2026-09-30), [api.md](api.md).

**Deliberately not built:** CSV import of products with opening quantities (the next step), and switching tracking off (refused by design).

**Tests.** 1746 server tests passing (2 skipped, the gated live-provider cases), up from 1731. The 15 new ones are in `productTracking.test.ts`. 498 client tests passing, up from 490. Lint and typecheck are clean in both packages. `guardrail-review` found no violations.

**Study notes:** extended [transactions-isolation-pooling.md](../study/postgresql/transactions-isolation-pooling.md) (check → lock → re-check inside a caller's transaction; the REPEATABLE READ failure mode verified on PG 16.15) and [cross-app-transactional-bridge.md](../study/architecture/cross-app-transactional-bridge.md) (one form fanning out across modules; a forward-only type transition across the boundary).

## Phase 37, as delivered

A direct feature request (2026-10-01), numbered like 24/30/32/34/35a/36: "a single user can have different organisations — after logging in, a user should be able to add an organisation or choose an existing one, and each should have a separate onboarding". The schema had allowed it since Phase 1 (`organization_members` is many-to-many, the token carries the active org, `POST /auth/switch-org` existed), but **nothing could create a second membership** — `register` was the only code that inserted one — so the switcher (hidden at one membership) never appeared and login always opened the oldest org. The user chose two options when asked: login opens the **last-used** organization, and the phase **includes invitations**.

**Server.**
- Migration `079_platform_multi_org.sql`: `users.last_active_org_id` (FK, `ON DELETE SET NULL`) and `organization_invitations` — see [schema.md](schema.md#phase-37--several-organizations-per-user-invitations-platform--applied).
- `register`'s org creation moved, unchanged, into `organizationService.createOrganizationOnClient` (org with slug retry, `OWNER` membership, chart, payment terms), shared with the new `POST /auth/organizations`, capped at 25 owned organizations under a `NO KEY UPDATE` lock on the user row.
- `issueSession` writes `last_active_org_id` (one write site for login, refresh, switch, create, accept, leave); `login` resolves the active org from it through the existing `resolveActiveOrg` fallback.
- Invitations (`invitationService.ts`): the token is 256 random bits, stored as SHA-256 only, returned to the inviter once as `acceptUrl` (no mail transport — logged outside production, like password reset). Accepting needs the token and a signed-in account with the invited email (`403` otherwise), locks the row `FOR UPDATE` so a double-accept is `410`, and creates the membership. `/register` accepts `inviteToken` in place of `organizationName` and joins instead of creating — a bad or mismatched invite rolls the new user back. Status is derived from timestamps; transitions in `INVITATION_TRANSITIONS` (rule 10).
- Members: `PATCH`/`DELETE /organizations/members/:userId`, `POST /auth/leave-org`. Only an `OWNER` touches `OWNER`; the last `OWNER` cannot be demoted, removed or leave, and nobody can leave their only organization. Each check runs after `SELECT … FOR NO KEY UPDATE` on the organization row — not `FOR UPDATE`, which would conflict with every child-table FK check (`FOR KEY SHARE`) in that organization. A concurrent mutual-demotion test proves exactly one `OWNER` survives.
- **Routing decision:** the session-moving routes (create, leave, accept, preview) live under `/auth`, not `/organizations` as planned, because the refresh cookie is path-scoped to `/api/v1/auth`; elsewhere the old refresh row could not be retired.

**Client.**
- `OrgSwitcher` is now a `Menu`, always shown: organizations (active ticked), Add organization, Manage organizations.
- `OrgContext.enterSession` applies a session, bumps `orgVersion` and navigates to `/`. Switch, create, accept and leave all use it. Landing on `/` fixes a pre-existing bug: switching on a detail page loaded the old organization's record id under the new one. It is also how a new organization reaches its setup wizard, through the existing `SetupGate`, unchanged.
- New pages: `/organizations` (switch, leave), `/organizations/new` (name only) and the public `/invite/:token`. The invite page handles three cases: signed out (sign in or create an account), signed in with the matching email (Join), and signed in with another email (sign out).
- `RegisterPage` has an invite mode, `?invite=`: no organization field, and the email is locked to the invited one.
- Account → Members (now `Pages/MembersPanel.tsx`) adds an invite form that shows the link once, pending invitations with Revoke, and per-member role select and Remove.

**Tests.**
- Server: 33 new (`platform/multiOrg.test.ts`, `platform/invitations.test.ts`), including the cross-tenant cases. Org B's admin cannot list or revoke org A's invitations, or change or remove org A's members. **1900 server tests passing (2 skipped)**.
- `guardrail-review` found two issues, both fixed:
  - The invite revoke special-cased `EXPIRED` outside the transition table. `EXPIRED → REVOKED` is now in `INVITATION_TRANSITIONS`.
  - The OWNER-only checks used the role in the access token, which can be up to 15 minutes stale. They now re-read the actor's current role under the organization lock, and a test proves a just-demoted owner is refused.
- Client: 9 new (`multiOrg.test.tsx`), **535 client tests passing**. One existing test exposed a real fragility: the member list hid behind a failed invitations request. Fixed with `Promise.allSettled`.

**Deliberately not built:**
- Emailed invitations: there is no mail transport, so the inviter copies the link.
- Email verification.
- A session with no organization: a user removed from their last organization by an admin cannot sign in until re-invited.
- Transferring ownership as one action (promote, then demote) and deleting an organization.
- Per-organization RBAC beyond the four fixed roles.
- Immediate revocation: a removed member keeps access for up to 15 minutes, per the existing trade-off.

**Study notes:** extended [transactions-isolation-pooling.md](../study/postgresql/transactions-isolation-pooling.md) (row-lock strengths: `FOR NO KEY UPDATE` vs `FOR UPDATE` vs FK `KEY SHARE`, and the "at least one owner" invariant) and [jwt-and-refresh-rotation.md](../study/security-auth/jwt-and-refresh-rotation.md) (invitation links as bearer tokens: hash at rest, binding to an email when emails are unverified, and the refresh cookie's path deciding the URL design).

## Phase 38a, as delivered

A direct feature request (2026-10-01): "two settings — one user-level, one organization-level", plus a role system with customisable access and real email. The plan splits it into three steps, each committed separately: **38a** (this), **38b** (email through Brevo: verification, change of login email, organization sender settings, notification preferences), **38c** (custom roles over a per-area permission catalogue).

**Server.**
- New `/auth` routes, all identity-scoped by `user_id`:
  - `PATCH /me`: name.
  - `POST /change-password`: needs the current password. A wrong one is `400`, not `401`, so the client's auto-refresh is not triggered. It revokes every other session and any reset link, and keeps this one.
  - `GET /sessions`.
  - `DELETE /sessions/:id`.
  - `POST /sessions/revoke-others`.
- Migration `080` gives `refresh_tokens` a `session_id` that `issueSession` carries forward through rotation, switch-org and the Phase 37 create/accept/leave routes (via `retireRefreshRow`), plus `session_started_at`, `user_agent` and `ip`. The user agent was added to the request context.
- **A real bug found by the tests:** revoking a session by deleting its row made that browser's next refresh indistinguishable from a replayed token. Reuse detection then signed out *every* session, the revoker's included. Migration `081` adds `revoked_at`: revocation leaves a tombstone, refresh refuses it quietly, and `retireRefreshRow` refuses it too.
  - That closes a second hole. A revoked (or logged-out) browser could otherwise use its still-valid access token on switch-org or create-org to mint a fresh session.
  - It is a separate migration because `080` was already applied when the bug surfaced (rule 13).

**Client.**
- `/account` is now **Account settings**, with tabs in `?tab=`:
  - Profile: editable name.
  - Password.
  - Sessions: devices described from the user agent, sign out one or all others; the token countdown moved behind a "developer" disclosure.
  - Organizations: the Phase 37 list, moved here.
  - Status.
- `/settings/profile` (organization profile and business identification, moved out of `AccountPage`) and `/settings/members` (`MembersPanel`) join the settings hub's Organization section.
- Redirects: `/account?tab=members|organization` and `/organizations` go to the new locations.
- Top-bar user menu: Account settings, Organization settings, Sign out.

**Tests.**
- Server: 10 new (`platform/accountSelfService.test.ts`). They cover the password change (wrong current password, other sessions out and this one kept, rules), the session list, the id surviving refresh and org creation, revoke one and refuse current, revoke others, a revoked browser unable to mint a session, the user agent, and cross-user isolation.
- Client: 6 rewritten or new `AccountPage` tests; the top-bar and general-settings tests were updated for the moved links.
- **1910 server tests passing (2 skipped) + 539 client tests passing**; typecheck and lint clean in both packages.

**Deliberately not built:** a device name the user can edit, geolocation from IP, and a sweep of expired tombstones (they expire with the row and are never read once past `expires_at`).

**Study notes:** extended [jwt-and-refresh-rotation.md](../study/security-auth/jwt-and-refresh-rotation.md): a session id across rotation, revocation tombstones vs reuse detection, and why the change-password wrong-password answer is 400.

## Phase 38b, as delivered

Step two of Phase 38 (2026-10-01). The user chose **Brevo** (free, 300 emails/day) and all four email features: verification, change of login email, organization sender settings, and notification preferences.

**Server.**
- Migration `082` (`email_outbox`, `user_email_tokens`, `organization_email_settings`, `user_notification_preferences`); see [schema.md](schema.md#phase-38b--email-platform--applied).
- `services/mail/`:
  - `transports.ts`: `log`, `mailpit` and `brevo`, all `fetch`, with a `MailSendError.permanent` flag that decides retries.
  - `templates.ts`: seven pure functions, all data HTML-escaped.
  - `emailOutboxService.ts`: `enqueueEmailOnClient` and `drainEmailOutbox`.
  - `notificationService.ts`: preferences, plus the two notification producers.
  - `organizationEmailSettingsService.ts`.
- A new `email-drain` repeating job runs every 5s with `attempts: 1`; retries live on the rows.
- Producers, each on its own transaction:
  - `requestPasswordReset`: the logged link is gone.
  - `createInvitation`: emailed, with `acceptUrl` still returned once as a fallback.
  - `register`: a verification email.
  - `acceptInvitationOnClient`: notifies the inviter.
  - `submitBill`: notifies approvers; it gained a `submittedBy` argument.
- New routes:
  - `POST /auth/verify-email`, `/verify-email/resend` (one-minute cooldown), `/me/email` (needs the current password; the link goes to the new address) and `/confirm-email-change` (notice to the old address).
  - `GET`/`PUT /auth/me/notifications`.
  - `GET`/`PATCH /organizations/email-settings`.
- Env: `MAIL_TRANSPORT`, `BREVO_API_KEY`, `MAIL_FROM_EMAIL`, `MAIL_FROM_NAME`, `MAILPIT_URL`. Brevo without a key or a verified sender fails at boot. Production with a real transport needs `INTEGRATION_ENCRYPTION_KEY`. Pinned to `log` under test.
- `docker-compose.yml` gains an opt-in `mailpit` service (`--profile mail`).

**Verified for real.** The Mailpit transport was run against a live `axllent/mailpit:v1.29` container: sender name, recipient and reply-to arrived as sent. The Brevo request shape matches the documentation as of 2026-10-01 and is covered by a stubbed-`fetch` test. **It was not exercised against Brevo itself** (no API key on this machine).

**Client.**
- `/verify-email` and `/confirm-email-change` link pages (`EmailLinkPage`). The token is spent by a button, never on page load: StrictMode runs effects twice, and mail scanners pre-open links.
- Account → Profile shows verification status with Resend, and a Change email form.
- Account → Notifications toggles.
- Organization settings → Email (`/settings/email`) shows which transport is live.
- A dismissible "verify your email" banner.
- The invite form says the invitation was emailed, with the link as a fallback.

**Tests.**
- Server: 22 new (`platform/email.test.ts`):
  - The drain: sent and link cleared, retry and backoff, permanent failure, the last attempt, reclaiming a stale claim, two concurrent drains never double-sending, and the CHECK refusing a finished row with a link.
  - The Brevo and Mailpit request shapes and retry classes, and HTML escaping.
  - Rollback writes no email.
  - Verification, the resend cooldown, the email-change round trip, and a stale verification link.
  - Email settings with cross-tenant isolation and the role gate.
  - Notifications with an opt-out.
- `passwordReset.test.ts` now reads the token from the outbox (new helper `__tests__/helpers/email.ts`).
- Client: 8 new.
- **1932 server tests passing (2 skipped) + 547 client tests passing**; typecheck and lint clean.

**Deliberately not built:**
- Bounce/complaint webhooks from Brevo.
- An outbox retention sweep.
- Per-organization notification preferences.
- Requiring a verified email to accept invitations.
- Emailing invoices to customers (a separate feature).
- Encrypting links when no key is configured outside production (development keeps them in plaintext until sent).

**Study notes:** extended [transactional-outbox.md](../study/architecture/transactional-outbox.md) (an existing note on the same pattern, so not a new one): claim-then-send outside a transaction, retries on the row, permanent vs retryable errors, and a bearer link encrypted at rest and cleared by a CHECK.

## Phase 38c, as delivered

Step three of Phase 38 (2026-10-01): "a user with customizable access — e.g. someone who can only issue and see invoices". The user chose per-area + action permissions, not record-level rules.

**Server.**
- `config/permissions.ts`:
  - About 60 keys across nine areas. Each has a tier (V/A/M/O) and optional `requires`.
  - `BUILTIN_ROLE_PERMISSIONS` derived from the tiers.
  - `withRequiredPermissions` (transitive closure).
- Migration `083` (`org_roles`, `org_role_permissions`, `custom_role_id` on members and invitations with composite FKs, `'CUSTOM'` admitted by re-stated CHECKs); see [schema.md](schema.md#phase-38c--custom-roles-platform--applied).
- `permissionService.resolveMemberAccess` reads the caller's **current** role and permissions (one indexed query, memoised on `req`). `requirePermission(key)` and `allowAnyMember` are in `middleware/rbac.ts`.
- **All 225 authenticated routes converted by script.** It mapped each route by (file, method, path) and asserted that the new key's tier admits exactly the old `requireRole` list (or all four roles for an un-gated read) before writing anything.
  - Most of the 94 previously un-gated reads got a `.view` key, so a narrow role really is narrow.
  - The app-shell reads (current organization, ledger and invoice settings, onboarding state, payment terms, the latest FX rate) are explicit `allowAnyMember`.
- `roleService`: list, create, edit, delete. A role in use returns 409 on delete.
- Members and invitations accept `{ role }` or `{ customRoleId }`.
- **No privilege escalation**, checked under `FOR NO KEY UPDATE` on the organization:
  - Owner-only keys never go in a custom role, and only an OWNER touches OWNER.
  - A non-owner can only create, edit or assign roles within their own permissions, and only manage members whose permissions are within theirs.
- The session gains `roleName` and `permissions`.
- **Behaviour changes worth knowing:**
  - A 403 now names the missing permission.
  - A removed member, or one whose role was edited, is affected on the **next request**, not after the 15-minute access token; this applies to organization routes.

**Client.**
- `useCan()` on `AuthContext`; the role-name comparisons in inventory pages, `BillDetailPage` and `OrganizationProfilePanel` became permission checks.
- `visibleNavGroups` filters the sidebar and command palette, and the "New" menu offers only what you can create.
- A role-aware home page for members without `reports.view`.
- `/settings/roles`: a checkbox matrix by area with start-from-preset. Ticking adds what a permission needs and unticking removes dependants; owner-only keys and keys you lack are disabled.
- Custom roles are offered in the member and invite pickers, and role names are displayed everywhere.
- Test fixtures build `permissions` from the **server's** catalogue (`__tests__/helpers/permissions.ts`), so they cannot drift.

**Tests.**
- Server, 19 new:
  - `platform/routePermissions.test.ts`: walks the Express router and fails on any authenticated route without an access decision (mutation-checked), plus catalogue invariants (nested presets, presets closed under `requires`, no dead keys).
  - `platform/customRoles.test.ts`: the invoice clerk end to end, an edit applying with no new token, immediate removal, escalation cases, delete-in-use, invitation into a custom role, a cross-tenant role refused by the composite FK (23503), and cross-tenant isolation of roles.
  - **Every pre-existing role test passed unchanged**, which is the proof built-in roles behave as before.
- Client: 6 new (`customRoles.test.tsx`); 21 fixture files gained `permissions`/`roleName`.
- **1951 server tests passing (2 skipped) + 553 client tests passing**; typecheck and lint clean in both packages.

**Deliberately not built:**
- Record-level permissions ("only invoices they created").
- Per-module permission inheritance beyond `requires`.
- A permission cache (the per-request query is a primary-key lookup).
- Showing a member's effective permissions on the Members page.
- Audit-trail display of role edits (they are recorded by the CDC triggers on `org_roles`/`org_role_permissions`).

**Study notes:** new [rbac-to-permission-based-access.md](../study/security-auth/rbac-to-permission-based-access.md).

## Phase 39, as delivered

A direct feature request (2026-10-10), numbered like 24/30/32/34. The user reviewed Xero and QuickBooks and asked for:
- customer and vendor **statements** (Outstanding on a date, Activity over a range), with a template in Settings;
- printing them, and emailing them with **user-editable email templates**;
- a list showing outstanding and overdue amounts;
- an emailed **"Review and pay"** link that opens a page with the merchant name, the overdue invoices, and a card form on the right.

Decisions taken with the user:
- **Stripe in test mode** for cards, with card data only in Stripe's iframe;
- the email carries **a summary and a secure link**, with no PDF attachment.

Shipped in three steps, each green on its own.

**39a — statements.**
- **True as-at open items.** `settlementSql.ts` gains `settledAsOfCentsSubquery` and `noteOwnAppliedAsOfCentsSubquery`, and `partyLedgerService` gains `buildAsOfOpenDocsCte`, `partyOpenItemsAsOf` and `partyBalancesAsOf`.
  - Documents count by their journal entry date and void entry date; payments by theirs; note allocations by `allocation_date`.
  - An Outstanding statement for 10 July therefore ignores a 20 July payment, an August invoice and an August void.
  - **Proven** by as-at total = `ledger({to})` closing balance on seven dates of one scenario.
- `ledger()` accepts `limit: null` for an unpaginated statement; the HTTP cap is unchanged.
- `statementService`, `statementSettingsService`, migration `084`, and `GET /statements/{customers|vendors}[/:id]`.
- Client:
  - `StatementDocument` — presentational, three layouts, shared with the editor preview and the public page;
  - the statements list (outstanding, overdue in red, totals, type and date controls in the URL);
  - the single statement page, bulk print with page breaks, and the split-pane `/settings/statement-template`;
  - nav entries "Statements" (Sales) and "Vendor statements" (Purchases), and a "Statement" button on the party account page.

**39b — email.**
- Migration `085`:
  - `statement_email_templates`, at most one default per kind via a partial unique index;
  - `statement_sends`, which stores only the link token's SHA-256;
  - `email_outbox.template` admits `party_statement`. The inline 082 CHECK is replaced by a named one.
- `utils/placeholders.ts`: a closed whitelist of eight `{{names}}`, single-pass, unknown names rejected with 422.
- `statementEmailService`:
  - template CRUD with default promotion;
  - `previewStatementEmail`;
  - `sendStatements`, which writes the send row and the outbox email in one transaction, reports skipped parties with no email, and allows a recipient override for one party.
- Public `GET /public/statements/:token` (and `/logo`), resolved by `statementLinkService.resolveLiveSend`, the only org-less lookup. Unknown, expired and revoked tokens return the same 404.
- New permission **`statements.send`** (tier A).
- `publicLinkLimiter` counts successes too.
- Client: `/settings/email-templates` (placeholder chips insert at the cursor, live sample preview, the built-in default is read-only until copied), `SendStatementDialog` (bulk or single, with a real preview), the "Emailed" history with revoke, and the public `/statement/:token` page.

**39c — card payment.**
- Migration `086`: `ledger_online_payment_settings`, `online_payments` (`UNIQUE (provider, provider_intent_id)`, FSM `ONLINE_PAYMENT_TRANSITIONS`) and `online_payment_invoices`.
- `stripeClient.ts`, **no SDK**: `fetch` with form encoding, `Idempotency-Key`, a pinned `Stripe-Version`, and webhook HMAC verification with `timingSafeEqual` and a 300 s tolerance.
- `onlinePaymentService`:
  - The **server prices** the chosen invoices under `FOR UPDATE`, commits PENDING, then creates the intent.
  - `settleIntent`, reached from both the browser's `/confirm` and the webhook, checks the intent is ours, re-reads it from Stripe, locks the row, and records one `payments` row (`CARD`, reference `pi_…`) through `createPaymentOnClient`. It runs the deferred checks inside a savepoint (`SET CONSTRAINTS ALL IMMEDIATE`), so an unappliable payment goes to `NEEDS_REVIEW` instead of being lost.
- `express.raw` is mounted for the webhook path before `express.json`.
- New env vars: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`. Test keys are enforced outside production.
- Client:
  - `@stripe/stripe-js` 10 and `@stripe/react-stripe-js` 7, the phase's only new dependencies;
  - `StripePayPanel` (two steps, Payment Element, 3-D Secure return handling);
  - `/settings/online-payments`;
  - a "Paid online" badge and a NEEDS_REVIEW panel on Payments.

**Tests.**
- Server, 39 new:
  - `partyStatements.test.ts` (12) — as-at correctness, activity over 100 rows, the list, settings, isolation;
  - `statementEmail.test.ts` (13) — placeholders, templates, send, escaping, outbox link cleared, the public token, isolation;
  - `onlinePayments.test.ts` (14) — server pricing, idempotent settlement under a three-way race, NEEDS_REVIEW, amount mismatch, decline, signature failures, raw-body mount, isolation.
- Client: `partyStatements.test.tsx`, `statementEmail.test.tsx`, `stripePayPanel.test.tsx`; one nav expectation updated (a role with `customers.view` now also sees "Statements").
- **1990 server tests passing (2 skipped) + 568 client tests passing**; typecheck and lint clean in both packages.
- **Not yet run against real Stripe**: the Stripe path is proven against an in-memory fake. Before demoing, run once with test keys and `stripe listen`.

**Deliberately not built:**
- AR/AP aging moved onto as-at settlement (`/reports/ar-aging` with a past `asOf` keeps its old limitation).
- Per-currency statements (everything is in base currency, like the subledger).
- PDF attachments.
- Stripe Connect per org, refunds from AutoLedger, partial payment of an invoice, card surcharges.
- A sweep for PENDING intents whose webhook never arrived.
- Scheduled or automatic statement runs.
- Zero-decimal and three-decimal currencies online.
- Resolving a NEEDS_REVIEW row in the UI (it is applied with a manual receipt).

**Study notes:**
- New: [payment-gateway-integration.md](../study/architecture/payment-gateway-integration.md) and [user-authored-templates-and-bearer-links.md](../study/security-auth/user-authored-templates-and-bearer-links.md).
- Extended: [webhook-signing-and-ssrf.md](../study/security-auth/webhook-signing-and-ssrf.md) (receiving Stripe's webhook, raw bodies) and [subledger-reconciliation-and-aging.md](../study/postgresql/subledger-reconciliation-and-aging.md) (as-at reads).

## Phase 40, as delivered

A direct feature request (2026-10-10), numbered like 24/30/32/34/39: Xero-style **placeholders** — `[Month]`, `[Year+1]`, `[Contact Name]` — "in template settings, as well as bills and invoices". Decisions taken with the user:
- Xero's bracket syntax with ± offsets, not Phase 39b's `{{snake_case}}`;
- fill in **every** place text is authored: recurring generation, issue/approve of any draft, invoice and statement template settings, the bill vendor reference, statement email templates, and the rest (notes, bank rules);
- dates with offsets, contact name, organisation name, due date, occurrence and invoice number;
- a recurring template draft issued directly has its placeholders filled on issue.

The user-facing rules are in [accounting.md § Phase 40](accounting.md#phase-40--placeholders--shipped).

**Engine.**
- `server/src/utils/placeholders.ts` rewritten in place: a `PLACEHOLDERS` registry (label, aliases, legacy name, offset allowed, surfaces), one alternation regex for `[Name±n]` and legacy `{{name}}` so a fill stays a single pass, `partial`/`final` modes, ISO-8601 weeks and a hand-rolled English month table (no `Intl`, whose output varies with each runtime's ICU data), abbreviating September as "Sept" like the Phase 39b emails. `[[Name]]` escapes a placeholder — unescaped only by a `final` fill, so a recurring draft's second fill cannot expand it.
- `client/src/utils/placeholders.ts` mirrors it line for line, plus `nearMisses` (Levenshtein ≤ 2, off-surface and bad-offset hints) and `upgradeLegacy`. One fixture, `client/src/__tests__/fixtures/placeholderCases.json` (28 cases), runs in both suites — the client imports it `?raw`, the server reads it with `fs`, because Vite refuses files outside its root (found while building; the plan had it the other way round).
- `utils/placeholderFields.ts` — `fillField`: re-checks the column limit on the filled text (code points, as `char_length`), refuses blank required fields, returns the `*_template` value.

**Migration `088`** (a follow-up the same day, signed off by the user) — `ux_bills_vendor_reference` becomes a partial unique index of the same name that exempts only an editable bill whose reference still contains placeholder-shaped bracket text, so two `RENT-[Month]` drafts for one vendor can coexist; uniqueness applies as approval fills the reference.

**Migration `087`** — nullable, CHECK-bounded `notes_template` / `description_template` / `vendor_reference_template` on `invoices`, `invoice_lines`, `bills`, `bill_lines` and `journal_entries`: the text as written, so an issued invoice, an approved bill or any (always-posted) journal can still regenerate. No backfill.

**Server.**
- `invoiceService.issueInvoiceOnClient` / `billService.approveBillOnClient` / `creditNoteService.issueCreditNote` / `debitNoteService.issueDebitNote` final-fill notes and lines. **Lines are updated before the status flip** (the line triggers read the parent's current status); header text rides on the flip. Invoice filling happens after the number is allocated, so a 422 rolls the number back. Bill filling happens first, because the reference feeds the stock receipt, the journal description and the event. `fillPlaceholders: false` options for imports (`invoiceImportService`, `billImportService`) and the Bill inbox auto-post (`capture/postingService`).
- Bill vendor reference: `fillVendorReferenceOnClient` pre-checks `ux_bills_vendor_reference` (org-scoped) and returns a `409` ApiError — recorded as the schedule's `lastError` by the sweep instead of a retried 23505. Recurring runs fall back to `<filled>-<runDate>` first; a manual approval never does. `approveBill` now maps a racing 23505 to 409.
- `createInvoiceOnClient` / `createBillOnClient` gain a recurring-only `placeholders: { occurrence }` option (partial fill). Hand-saved drafts store text as typed; `updateInvoice`/`updateBill` reset the templates.
- `journalService.fillJournalDescriptionOnClient` — used by manual `createEntry`, recurring journals and `bankMatchService.postJournalForTransactionOnClient` (bank rules and manual bank posting, written description only). Deliberately **not** inside `createEntryOnClient`, which carries system text like `Invoice INV-1 — <customer>`.
- `recurringService`: `occurrenceNumber` computed before generation and passed in; every copy reads `template ?? text`; a reference without placeholders keeps the Phase 34b suffix unchanged.
- `statementEmailService`: bracket built-ins, `statementContext`, legacy `{{names}}` honoured at runtime (no data migration under rule 13), unknown `{{x}}` still 422. Email output is unchanged for existing templates (dates still "Sept").

**Client.**
- `components/placeholders/PlaceholderPicker` (a `Menu` of the surface's placeholders plus "Next month"/"Last month"/"Next year"), `PlaceholderHints` (preview + near-miss hints, never blocking), `utils/usePlaceholderTarget` (insert at the caret of the last-focused field, restore it in `requestAnimationFrame`), `useOrganizationName` (non-throwing, for previews).
- Pickers on invoice, bill and credit/debit-note notes and lines, the bill reference, the journal description, bank rules, the invoice template (title, bank details, footer), invoice settings (footer), the statement template (title, footer) and the email templates (which lose their private engine and gain a "Convert to [Name] placeholders" banner).
- `InvoiceDocument` and `StatementDocument` fill the template's settings text per document as they render; a DRAFT invoice's notes and lines are previewed filled; an issued invoice's own text is never re-filled.
- Duplicating a journal or bill starts from the text as written; `MakeRecurringDialog` explains placeholders.

**Tests.**
- Server: `placeholders.test.ts` (33, pure, fixture), `accounting/documentPlaceholders.test.ts` (20 — escapes, shared draft references, issue/approve/post filling, 422 overflow rollback, recurring DRAFT/POST, issued templates, reference fallback and 409, capture opt-out, bank lines, credit notes, three cross-tenant cases), one new `statementEmail.test.ts` case (mixed legacy and bracket syntax), its engine unit test rewritten.
- Client: `placeholders.test.ts` (31, fixture parity, hints, conversion), `placeholderUi.test.tsx` (7 — caret insertion, preview, surface filtering, document rendering), one new and one rewritten `statementEmail.test.tsx` case; fixtures gained the new fields.
- **2044 server tests passing (2 skipped) + 607 client tests passing**, up from 1990/568 at Phase 39; typecheck and lint clean in both packages.

**Deliberately not built:** localized month names (no organization locale setting exists to drive them); placeholders in the stored-but-never-rendered invoice-settings `paymentTerms`; editing a schedule's text in place; template columns on credit/debit notes (they never recur); a picker on the bank-transactions inline "post journal" field (the server fills it anyway).

**Study notes:** extended [user-authored-templates-and-bearer-links.md](../study/security-auth/user-authored-templates-and-bearer-links.md) (registry, one-pass alternation, partial/final, runtime alias vs migration, ICU drift, ISO weeks, parity fixture), [document-lifecycle-fsm.md](../study/architecture/document-lifecycle-fsm.md) (child rows before the parent's flip; template columns) and [accessible-dialogs-and-focus.md](../study/react/accessible-dialogs-and-focus.md) (caret insertion through a menu).

## Phase 41, as delivered

A direct feature request (2026-10-10), numbered like 24/30/32/34/39/40: **quotes** — "creating quotes and giving the customers the expected price … customers receive the quote, and from the link get a page where they can accept or decline … a workflow for quotes which can be converted into bills", built to GAAP/IFRS. Decisions taken with the user:
- **both directions in one model** — sales quotes (→ invoice) and purchase quotes (→ bill), one `quotes` table with a `direction`;
- **acceptance = typed full name + an "I accept" tick**, recorded with time, IP, user agent and a hash of the content shown; decline takes an optional reason;
- **conversion is manual** — staff click Convert on an accepted quote and get a **draft** invoice/bill to review.

The accounting position and user-facing rules are in [accounting.md § Phase 41](accounting.md#phase-41--quotes-sales-and-purchase--shipped).

**Step 1 — behaviour-preserving refactors (before any quote code).**
- `utils/documentTotals.ts` (`computeLineTotals`, `sumDocumentTotals`) replaces four identical private copies in the invoice, bill, credit-note and debit-note services, so a quote rounds exactly like the invoice it becomes.
- `fxRateService.documentRateOnClient` replaces the two private `resolveDocumentFxRate` copies.
- `invoiceSettingsService`: Phase 26's `NOTE_COUNTER` generalised to `SERIES_COUNTER` (+ `SALES_QUOTE`, `PURCHASE_QUOTE`); `allocateQuoteNumber`; `getQuoteDefaultsOnClient`.
- `publicStatementService.addressLines` exported for the quote page. The full suite passed unchanged after this step.

**Migration `089`** — `quotes`, `quote_lines`, `quote_links`, `quote_responses`; quote counters/defaults on `ledger_invoice_settings`; `source_quote_id`/`source_quote_direction` on `invoices` and `bills` (direction-pinned composite FK + convert-once partial unique); `reject_sent_quote_mutation()` (DRAFT may only become SENT; afterwards only `QUOTE_TRANSITIONS`, and only the status/event columns may change); insert-only responses; `quote_sent`/`quote_responded` in the outbox CHECK; `quote_responded` in a now-named notification-preference CHECK. Detail: [schema.md § Phase 41](schema.md#phase-41--quotes-sales-and-purchase-accounting--applied).

**Server.**
- `types/accounting.ts` — `QUOTE_STATUSES`, `QUOTE_TRANSITIONS`, `canTransitionQuote`, `effectiveQuoteStatus` (a SENT quote past `valid_until` reads EXPIRED), `Quote`/`PublicQuoteView`; `Invoice`/`Bill` gain `sourceQuote`.
- `quoteService` — CRUD (account type checked per direction, early stock-line checks, party snapshot, indicative FX); `sendQuote` (lock chain → number → re-snapshot → content hash → supersede predecessor → freeze; optional email with a hashed, single-live link); `reviseQuote`; `voidQuote`; `recordResponse` (internal channel, finalizing a draft first); `respondOnClient` (shared with the public link: status + date + hash check under `FOR UPDATE`, insert-only evidence, transition, outbox event, sender notification); `convertQuote` (draft invoice/bill via `createInvoiceOnClient`/`createBillOnClient` with `sourceQuoteId`; due date from request → payment term → `default_due_days`; bill reference from request → party reference → quote number); `expireQuotesForOrg`.
- `quoteStatusService` — the single writer of post-send statuses, also used by `invoiceService.deleteInvoice` / `billService.deleteBill` to return a converted quote to ACCEPTED (a separate module to avoid an import cycle).
- `publicQuoteService` — `resolveLiveQuoteLink` (the module's only org-less query), the public projection, logo, accept/decline.
- Routes: `buildQuoteRouter('SALES' | 'PURCHASE')` at `/quotes` and `/purchase-quotes`; public `/public/quotes/:token` (rate-limited, `no-store`). Eight permission keys (`quotes.*`, `purchase_quotes.*`; convert requires `invoices.edit` / `bills.edit`).
- Email templates `quote_sent` (sales vs purchase wording) and `quote_responded`; `notifyQuoteRespondedOnClient`; webhook events `quote.sent/accepted/declined/converted`; attachments entity type `quote`.
- Worker: `quote-expiry-sweep` every hour (per org, `FOR UPDATE SKIP LOCKED`). Correctness never depends on it — reads derive EXPIRED and accept re-checks the date.

**Client.**
- `Pages/sales/quotes/` — `quoteKinds.ts` (the credit/debit-note kind-config pattern), `QuoteListPage` (effective-status tabs), `QuoteFormPage` (party, dates, currency, payment term, catalogue items, per-line accounts and tax, notes, terms; a revision's party is locked), `QuoteDetailPage` (actions from status and `useCan()`: send/email again, record acceptance/decline, revise, void, convert, delete, print; acceptance evidence panel; link history with revoke; revision list; attachments), `QuoteDocument` (hook-free, shared with the public page). Thin wrappers in `Pages/sales/` and `Pages/purchases/`.
- `Pages/public/PublicQuotePage.tsx` at `/quote/:token` — the frozen quote; Accept (full name + tick, button disabled until both) or Decline (optional reason); accepted/declined/expired banners.
- Sidebar (Sales → Quotes, Purchases → Purchase quotes), Create menu, "From quote …" on invoice and expense pages, a "Quotes accepted or declined" notification preference.

**Tests.**
- Server: `accounting/quoteConstraints.test.ts` (14 — every CHECK, the frozen row and lines, insert-only evidence, convert-once, direction-safe and tenant-local back-links, and the **8×8 trigger/FSM parity walk**, which found the DRAFT → ACCEPTED gap while building), `accounting/quotes.test.ts` (29 — drafts, gapless numbering, immutability, email + hashed link, re-send, revisions and supersede, internal responses, expiry on read and by sweep, void, conversion to invoice and bill with **no ledger rows at any stage**, FX resolved at the invoice's own date, convert-once and delete-reverts, viewer permissions, cross-tenant isolation), `accounting/quotePublicLink.test.ts` (10 — anonymous view, indistinguishable 404s, old link dead after a revision, evidence capture, terms/name/hash/expiry refusals, decline, a concurrent accept-vs-decline race, isolation), `quoteDocuments.test.ts` (7 — shared totals, FSM helpers, both emails incl. escaping). `email.test.ts` expectation updated for the new preference.
- Client: `quotes.test.tsx` (9 — public accept gating and payload, decline, expired and invalid links, register, permission-hidden "New", detail evidence and conversion for both directions, draft send).
- **2104 server tests passing (2 skipped) + 616 client tests passing**, up from 2044/607 at Phase 40, in full clean runs; typecheck and lint clean in both packages.

**Deliberately not built:** partial conversion (several invoices from one quote), sales and purchase orders, deposits/prepayments on acceptance, a qualified electronic signature or signer email verification, PDF output (print from the browser), editable quote email templates, a settings UI for the quote prefixes, default validity and default terms (columns and server defaults exist), organization-timezone expiry (UTC today, like every document), auto-conversion on acceptance (declined by the user). **Delivered in [Phase 42](#phase-42-as-delivered) except the qualified e-signature and auto-conversion.**

**Study notes:** new [quotes-acceptance-evidence-and-revisions.md](../study/architecture/quotes-acceptance-evidence-and-revisions.md); extended [document-lifecycle-fsm.md](../study/architecture/document-lifecycle-fsm.md) (trigger/FSM parity test, revision chains) and [gapless-numbering-and-counters.md](../study/postgresql/gapless-numbering-and-counters.md) (allocate at send, inherit on revision).

## Phase 42, as delivered

A direct feature request (2026-10-10), numbered like 24/30/32/34/39/40/41: the Phase 41 "deliberately not built" list, in seven slices (A–G). Auto-conversion on acceptance stays out (declined in Phase 41). The accounting position is in [accounting.md § Phase 42](accounting.md#phase-42--quote-follow-ups-orders-partial-billing-deposits--shipped). The work was built to a plan file and then reviewed against the 16 guardrails; no violation remained.

**Slice A — quote settings (no migration).** `quotePrefix`, `quoteNextNumber`, `purchaseQuotePrefix`, `purchaseQuoteNextNumber`, `defaultQuoteValidityDays`, `defaultQuoteTerms` on `GET/PATCH /settings/invoicing` and a "Quotes" section on Settings → Invoices. A number collision (`ux_quotes_number`) at send is `409`.

**Slice B — organization timezone (no migration).** `utils/orgDate.ts` (`todayInZone` via `Intl.DateTimeFormat.formatToParts`, `isValidTimeZone`) and `settingsService.orgTodayOnClient`. Only quote rules use it (validity, expiry, revision date, conversion default, sweep); every other document is still UTC. `PATCH /settings` rejects an unknown zone (`400 Unknown time zone`). The sweep predicate selects a UTC superset and each org applies its own date.

**Slice C — quote email templates.** Migration `090` (`quote_email_templates`); a `QUOTE` placeholder surface with four keys, mirrored on the client with fixture cases; `quoteEmailTemplateService`; `GET/POST/PATCH/DELETE /settings/quote-email-templates`; `POST …/:id/email-preview`; `templateId` on send; a settings page and a picker/preview in the send dialog. Quote templates refuse only `{{…}}` tokens (as built — statement templates refuse only unknown `{{legacy}}` names); `[Bracket text]` is prose.

**Slice D — verified-email acceptance.** Migration `091` (`quote_acceptance_codes`, `quote_responses.signer_email_verified`, `ledger_invoice_settings.quote_acceptance_requires_code`, outbox template `quote_acceptance_code`). A 6-digit CSPRNG code, SHA-256 of `linkId:code` at rest, 10-minute life, 5 attempts per code, 5 codes per link per hour; the attempt counter commits in its own transaction so a wrong guess survives the failed request, and the code is consumed inside the accept transaction. Public `POST /public/quotes/:token/verify-email`. Email-possession evidence only — **not** a qualified e-signature.

**Slice E — PDF.** `pdfkit@0.20.2` (+ dev `@types/pdfkit@0.17.6`; recorded in `development.md`). `quotePdfRenderer.ts` is a pure renderer (A4, Helvetica, currency code, PNG/JPEG logo only); `GET /quotes/:id/pdf`, `/purchase-quotes/:id/pdf`, `GET /public/quotes/:token/pdf`; Download PDF buttons.

**Slice F — orders and partial billing.** Migration `092` (`orders`, `order_lines`, `order_line_id` on invoice/bill lines, an immutability trigger mirroring `ORDER_TRANSITIONS`, and a deferred `CONSTRAINT TRIGGER` capping billed quantity at COMMIT). `orderService`, `orderLineLinks`, six permission keys, events `order.confirmed`/`order.cancelled`, routers at `/orders` (SO-) and `/purchase-orders` (PO-); client routes `/sales-orders` and `/purchase-orders`. Billed quantity is derived from non-void linked lines. A quote converts to a CONFIRMED order with `target: 'ORDER'`; the order converts to draft invoices/bills for part of each line. No journal is written by any order action; no goods-receipt document.

**Slice G — deposits and prepayments.** Migration `093` (accounts `2130 Customer Deposits` and `1150 Supplier Prepayments` — default chart now 49 accounts, 39 postable; `invoices.kind`/`bills.kind` + `deposit_for_order_id`; `quotes.deposit_percent_bp`; insert-only `deposit_applications`; two settings account ids). `depositService` (create from an order, apply, void), a third term in `settlementSql.ts` (and the `settledCentsOnClient` callers), party-ledger rows `DEPOSIT_APPLICATION`/`_VOID`. Routes `POST /orders/:id/deposit` (and purchase), `POST /invoices/:id/apply-deposit`, `POST /bills/:id/apply-prepayment`, `POST /deposit-applications/sales/:id/void` and `/purchase/:id/void`. Rules built beyond the original plan: a payment that funds an applied deposit cannot be voided (409) until its applications are voided; DEPOSIT documents are locked against draft edits (409); a non-base-currency quote deposit is refused at save; a voided application's reversal journal keeps `source_type 'deposit_application'`.

**Tests.** Server new files: `orgDate`, `quotePdf`, `accounting/{quoteSettings,quoteTimezone,quoteEmailTemplates,quoteSignerVerification,orderConstraints,orders,depositConstraints,deposits}` (each with a cross-tenant case). Client new files: `invoiceSettingsPage`, `quoteEmailTemplates`, `orders`, `deposits`, plus cases in `quotes.test.tsx`. **2197 server tests passing (2 skipped) + 632 client tests passing**, up from 2104/616 at Phase 41, in full clean runs; typecheck and lint clean in both packages.

**Deliberately not built:** a qualified electronic signature (needs a trust-service provider; verified email is the substitute), auto-conversion on acceptance, GST/VAT on advances (deposits are 0% tax), foreign-currency deposits (refused), refund of an unapplied deposit (no cash refunds exist), goods-receipt / delivery-note documents, non-Latin text in the PDF (built-in Helvetica, WinAnsi), PDF attached to emails, a product-wide timezone (only quotes moved).

**Known gap:** the staff PDF download (`downloadQuotePdf` in `fetchServices.ts`) uses a plain `fetch` without `apiDownloadBlob`'s 401-refresh, so it fails on an expired access token until the session refreshes.

**Study notes:** new [orders-partial-billing-and-deposits.md](../study/architecture/orders-partial-billing-and-deposits.md); extended [quotes-acceptance-evidence-and-revisions.md](../study/architecture/quotes-acceptance-evidence-and-revisions.md) (verified-email codes, org-timezone dates, `pdfkit` vs headless Chromium) and [user-authored-templates-and-bearer-links.md](../study/security-auth/user-authored-templates-and-bearer-links.md) (a new placeholder surface).

## Phase 43, as delivered

A direct feature request (2026-10-15), numbered like 24/30/32/34/39–42, built to `plans/phase-43-terms-attachments-credits-email-in.md` in four slices, one commit each. Bank rules were also requested but already exist (Phase 34a).

**43a — payment terms (migration `094`).** Xero-style rule types on `payment_terms` (`DAYS_AFTER_DATE`, `DAYS_AFTER_MONTH_END`, `DAY_OF_NEXT_MONTH`, `DAY_OF_CURRENT_MONTH`) computed by a pure UTC-only `computeDueDate` shared by server and client through a JSON fixture; default terms per organization (sales and purchase, `ledger_settings`) and per customer/vendor, resolved party → organization → `422` when a document carries neither `dueDate` nor `paymentTermsCode`. Composite RESTRICT FKs; the resolved term is still snapshotted on the document. Onboarding defaults both to `NET_30`; existing orgs' sales default is backfilled from `default_due_days`. Client: a rule picker with a live example, a Payment terms section on Settings → Financial, a default-terms select on the customer/vendor forms, and a pre-fill on the new invoice/expense form that yields to any manual choice. The bill/invoice zod `.refine` was removed — the service now owns the "Provide a due date or a payment term" check (`422`, was `400`). **Not built:** discount terms. Tests: 2220 server (2 skipped) + 648 client at the end of the slice. Guardrail review: no violation.

**43b — attachments and linked orders (migration `095`).** The Document Vault gains `?q=` filename search and `?unattached=true`; `documentService.attachDocumentsOnClient` links several documents on a caller's transaction client (tenancy check by count, idempotent insert), and bills/invoices accept `attachmentDocumentIds` so files uploaded or picked while drafting are linked atomically with the save. `bills.purchase_order_id` / `invoices.sales_order_id` (composite RESTRICT FKs to `orders`) record the referenced order: same party, `CONFIRMED`/`CLOSED`, set automatically on conversion; on update an omitted id leaves the link unchanged and `null` clears it. The backfill touches only editable documents (the immutability triggers stay on). Entity types `credit_note`, `debit_note`, `order` added to the vault registry. Client: `DocumentPickerDialog`, `PendingAttachments`, drag-and-drop on `AttachmentsPanel`, an order select on the new invoice/expense forms, order links on the detail pages, and attachments panels on note and order pages (the shared `NoteDetailPage`/`OrderDetailPage`). **Not built:** backfilling posted documents. Tests: 2229 server (2 skipped) + 651 client at the end of the slice. Guardrail review: no violation. Study notes extended: [file-storage-and-streaming.md](../study/architecture/file-storage-and-streaming.md), [composite-foreign-keys-for-tenancy.md](../study/postgresql/composite-foreign-keys-for-tenancy.md).

**43c — apply open credit on approval (no migration).** Approving a bill or issuing an invoice can apply the party's open credit in the same transaction. `GET /bills/:id/available-credits` and `GET /invoices/:id/available-credits` list the unapplied debit/credit notes and the received-and-unapplied prepayments/deposits legal against that draft; `POST /bills/:id/approve` and `POST /invoices/:id/issue` accept `applyCredits: [{kind: NOTE|DEPOSIT, id, amountCents}]` (max 20, each id once). The three apply functions were split into `applyDebitNoteOnClient` / `applyCreditNoteOnClient` / `applyDepositOnClient` cores (behaviour unchanged) and `availableCreditsService.applyCreditsOnClient` orders the calls on the posting's own client, so a rejected credit rolls the approval back. Lock order: document row, then notes by ascending id, then deposits by ascending id; a `40P01` deadlock against a concurrent `apply-prepayment` is mapped to `409`. Applying a note additionally needs `debit_notes.issue` / `credit_notes.issue`. Client: `ApplyCreditsDialog` (oldest-first pre-fill, "Approve only" / "Issue only" skip). Deviations recorded in the plan: the available-credits read runs at READ COMMITTED, not a REPEATABLE READ snapshot (`withTransaction` issues audit-context queries after `BEGIN`; the cores re-check at apply time); and an over-large application of a note hits the note-balance check (`Amount exceeds the credit still available on this debit note`) before the amount-due check. 2239 server (2 skipped) + 656 client tests at the time. Guardrail review: no violations.


**43d — email-in address for the bill inbox (migration `096`).** Each organization gets one address `<token>@<INBOUND_MAIL_DOMAIN>` (token: 16 lowercase base32 characters from `crypto.randomBytes`; one active address per org, rotation retires the old one at once). Brevo inbound parsing POSTs `POST /api/v1/public/inbound-mail/brevo/:secret`; the secret is compared with `crypto.timingSafeEqual` against `INBOUND_MAIL_WEBHOOK_SECRET`, a wrong secret and a disabled feature (`INBOUND_MAIL=off`, the default) are the same `404`, a malformed payload after a valid secret is `400`, and a valid call is always `200` even if no recipient matched. There is **no rate limiter** on the webhook (mirrors Stripe). Each message is recorded idempotently on `(org, provider, MessageId)` and queued as `inbound-mail-process`; the job payload is `{ orgId, messageId, attachments[] }` because the provider's download tokens are not stored. The worker downloads each PDF/PNG/JPEG (15 s timeout, byte-bounded stream) and passes it to `captureDocumentService.captureFile`, the same function direct upload and Drive use (rule 16). Outcomes: `IMPORTED`, `PARTIAL`, `REJECTED` (`No PDF, PNG or JPEG attachment`, or `No attachment could be read as a bill` when every eligible attachment fails capture), `FAILED` (retried). The address lookup by token is the one statement in the phase with no `org_id` predicate (the token is how the organization is found; documented in the service). Routes `GET /integrations/inbound-mail` (`capture.view`), `POST …/rotate` (`capture.process`), `GET …/messages`; client "Email bills in" card on the bill-inbox settings page. **Log redaction (rule 11):** the `request completed` access-log line used to write the URL path verbatim, so the webhook secret — and already every invitation, quote and statement `:token` — was logged; the value of any matched route param named `token` or `secret` is now replaced by `[redacted]`. Because Express restores `req.params` as it unwinds and error handlers run after that, the middleware records those params through an accessor on `req.params` rather than reading them at `finish` (test: `logRedaction.test.ts`). 2249 server (2 skipped) + 660 client tests at the time; `verify:integrity` clean. Guardrail review: no violations. Deviation recorded in the plan: the job payload carries the attachments. **Study notes:** new [inbound-email-webhooks.md](../study/architecture/inbound-email-webhooks.md).

**Follow-ups (2026-10-15):** four caveats closed, built to `plans/phase-43-followups.md`. (1) **Test-run lock** — `globalSetup` takes session-level advisory lock `7243001` on the test cluster before cloning, so two overlapping server test runs no longer drop each other's `autodb_test_N`; a second run fails at once with a clear message, and a killed run releases the lock with its connection. (2) **Prefix log redaction** — the `req.params` accessor in `middleware/requestContext.ts` is replaced by `SECRET_PATH_PREFIXES` and a pure `redactPath(path)`, because the accessor relied on Express assigning `req.params` per layer (an internal behaviour, not a public API); a guard test counts the 13 `:token`/`:secret` routes and fails until a new one's mount is listed. (3) **Credit-note integrity** — the 43c credit-note-on-issue case now runs the integrity verifier, and case 10's title was corrected. (4) **Email-in checklist** — a written end-to-end verification in `docs/development.md`; the live Brevo run itself is still not done.

**Deliberately not built (Phase 43):**
- The **purchase default payment term is unset for existing organizations** (only the sales default was backfilled from `default_due_days`; new organizations get both set to `NET_30`).
- **No edit form for a party's default terms** — customers and vendors set `defaultPaymentTermId` on the create form only (the API accepts it on `PATCH`).
- **Posted documents were not backfilled with order links** (`purchase_order_id` / `sales_order_id`): the immutability triggers forbid it, so only editable documents and those raised after 43b show the link.
- **No foreign-currency notes or deposits in the apply-credit dialog** — deposits apply to base-currency documents only, and the dialog offers only what the apply cores accept.
- **No real-Brevo end-to-end run** — email-in is tested against a faked provider and a stubbed download; the Brevo payload shape and webhook registration come from its public docs.
- **No OAuth bearer for attachment download** — the Brevo reference lists `api-key` and an OAuth bearer; only `api-key` is sent. If real downloads return `401`, that needs a plan update.
- Also: no inbound provider other than Brevo, no per-sender allow list, no reply to the sender.

## Phase 44, as delivered

A direct feature request (2026-10-15), numbered like 24/30/32/34/39-43, built to `plans/phase-44-manual-journals.md`: Xero-style **Manual Journals**.

- **Migration `097`:** `manual_journals` / `manual_journal_lines` (Draft / Posted / Voided, plus a `TEMPLATE` state for repeating journals), `ledger_lines.description`, `accounts.bank_account_kind` (a flag, not a sixth type: rule 12), `recurring_schedules.source_manual_journal_id` and the wider `chk_recurring_source_matches_kind_v2`; a set-based backfill turned every existing manual, recurring and imported journal into a Posted/Voided document. See [schema.md](schema.md).
- **Server:** `manualJournalService` (draft CRUD, post, void, template creation) between `journalService` and `recurringService`; `/api/v1/manual-journals` including `POST /repeating`; `POST /journals` now creates-and-posts a manual journal; `POST /journals/:id/reverse` voids an owning manual journal and refuses document-owned entries (a real bug fixed: it could previously reverse an invoice's posting); recurring runs and `JOURNALS` imports create manual journals; `assertManualJournalAccountsOnClient` refuses control and bank/credit-card accounts. No new permission key and no new dependency.
- **Client:** Manual journals list (status tabs with counts, Repeating tab), draft/edit form with Save draft / Save & add another / Post, detail page (Edit / Post / Delete / Void / Copy), New repeating journal, General journal report at `/reports/general-journal`, a bank/credit-card toggle on Chart settings and the new-account form.
- **Tests:** **2297 server (2 skipped) + 664 client** passing at the time (up from 2249 / 660 after Phase 43d). A guardrail review found no violations. Study notes extended in the same change (`document-lifecycle-fsm.md`, `migrations-and-schema-evolution.md`).

**Deliberately not built (Phase 44):**
- Tracking categories and tax on journal lines.
- Foreign-currency manual journals.
- Auto-flagging a newly imported bank account (the flag is manual after the backfill).
- An integrity check tying manual-journal line totals to their entry.
- Per-line placeholders (the narration only).
- Attaching files to a manual journal.

## Walkthrough months 5–6 (2026-10-16, not a numbered phase)

Built to a plan file that was not committed. Extends the Phase 6.1 `walkthrough/` scenario (Harbor Point Fabrication) from four months to six, plus an unscored feature tour. No migration, no route, no service change, no new dependency: only `server/src/scripts/`, `walkthrough.test.ts`, the generated `walkthrough/` folder and docs.

- **Month 5 (products, stock and orders):** `products.csv` (kind `ITEMS`, two services) and `stock-items.csv` (kind `INVENTORY_ITEMS`, no opening stock); two bank rules (service charge, interest) that settle statement lines on import; a purchase order converted to a bill that receives stock; a sales quote accepted and converted to a sales order, a 25% deposit invoice (Dr 1120 / Cr 2130, IFRS 15 contract liability) and a first partial invoice with COGS at moving average (Dr 5050 / Cr 1140); a recurring rent bill; a repeating, auto-reversing utilities accrual (2120); periods 1-4 closed.
- **Month 6 (closing the quarter):** a vendor created by form; the recurring rent draft approved; `invoices-month-6.csv` and `bills-month-6.csv` imported in **Post** mode; a payroll journal imported from `payroll-month-6.csv` (kind `JOURNALS`); the order remainder invoiced with the deposit applied on issue; statement 6's payroll line posted to 2160; period 5 closed. Hand-checked month-6 balances are asserted: 1140 7,430.00, 2130 0.00, 2120 850.00, 2160 1,600.00, AR 4,770.00, AP 0.00, inventory valuation ties out.
- **Re-anchored to 2026-04** (`--anchor 2026-04`, was 2026-06): recurring runs only generate occurrences dated on or before today, so every scenario date must be in the past. `defaultAnchor()` is now six months back (was four). Chart additions arrive through `accounts.csv` (kind `CHART_OF_ACCOUNTS`) instead of a hand-made 4300 account; onboarding is completed by the replay.
- **Placeholders:** the recurring and monthly bill descriptions use `[Month]`, filled from the document date on approval.
- **Amendments that changed what was built:** A1/A2 - `INVENTORY_ITEMS` validation rejects a category before inventory is configured, and Manufacturing's `CMP` category needs a `part_number` attribute the template cannot carry; so inventory is set up with the **Manufacturing** profile before the stock import (Settings → Inventory → Industry template) and the two stock items use category **`SPR` Stores & spares**. A5 - a recurring run appends its run date to a vendor reference that has no placeholder, so B15 arrives as `NR-RENT-<M5>-<run date>`; `10-closing-the-quarter.md` tells the reader to edit it to `NR-RENT-<M6>` and the replay leaves the suffix (no figure or score affected). A3 - response keys `bankRule` and `startsOn`.
- **`npm run seed:demo`** now replays all six months; its own inventory and bank-rule sections were removed because months 5-6 create them. It keeps the current-month open documents.
- **New generated files:** `accounts.csv`, `products.csv`, `stock-items.csv`, `invoices-month-6.csv`, `bills-month-6.csv`, `payroll-month-6.csv`, statements 5 and 6, `09-products-orders-and-stock.md`, `10-closing-the-quarter.md`, `11-feature-tour.md` (unscored).
- **Tests:** **2302 server tests passing (2 skipped)**; typecheck and lint clean. Client untouched. A guardrail review of the diff found no violation (no server service, controller or route changed; no `orgId` sent; money via `parseMoneyText`).
- **No new mechanism - no study note owed.**
- **Deliberately not built:** fixed assets/depreciation, FX, year-end close and sales tax remain out of the scenario.

## Walkthrough month 7 and test guide (2026-10-17, not a numbered phase)

Built to `plans/walkthrough-month-7-and-guide.md`. Extends the `walkthrough/` scenario (Harbor Point Fabrication) from six months to seven, and replaces the unscored feature tour with a module-by-module test guide. No migration, no route, no service or controller change, no new dependency: only `server/src/scripts/`, `server/src/__tests__/accounting/`, the generated `walkthrough/` folder and docs.

- **Month 7 (currency, tax and journals), scored:** a seventh customer (Rheinwerk Maschinenbau GmbH, EUR) created by form; three manual exchange rates; two EUR invoices (I21, I22) and a euro receipt (RC1) recorded as a manual payment into a new bank account `1115` (bank statements are base-currency only, so a euro receipt never appears as a bank-line suggestion), with a realized FX gain; 7.5% sales tax on some invoice and bill lines (`2140` output, `1180` input); manual journals posted (MJ1), saved as a draft then deleted (MJ2) and posted then voided (MJ3); a repeating insurance amortisation journal (INS1) against a new `6150 Insurance`; statement 7 (Northwind ISO) with a **Post journal** line to `1130 Prepaid Expenses`; the month-end FX revaluation; period 6 closed. The answer key gains per-month tax-summary totals, cash-flow net change, the revaluation delta and the AR control balance, and the replay asserts all of them through the real API every month.
- **Aging versus the GL after a revaluation (expected, pinned by the test):** aged receivables totals `11,920.00` while `1120` is `11,855.00`. Aging values open invoices at their own frozen rate; the `65.00` gap is the month-end unrealized revaluation, which reverses on the first day of month 8. This is current product behaviour, not an error; the answer key asserts it rather than hiding it.
- **Re-anchored to 2026-03** (`--anchor 2026-03`, was 2026-04; `defaultAnchor()` is now seven months back) so every month-7 date, and the revaluation reversal on 2026-10-01, is in the past. A pure date shift: the six existing months still replay cent for cent.
- **I20 due-date fix:** I20 alone carried a hand-typed `dueDate`; `DatasetDocument.dueDate` is removed and every due date now comes from one `documentDueDate(anchor, doc)` (document date plus `dueDays`), shared by the answer key, the replay, the CSVs and the generator.
- **The test guide:** `walkthrough/guide/` is a README plus 16 files (sign-in and account through workspace and connections), each section with Where / Do this / You should see / **Try to break it** naming the exact refusal. Generated by `npm run walkthrough` from markdown templates in `server/src/scripts/walkthroughGuide/`; a renderer fills a closed set of `{{...}}` tokens from the dataset and throws on an unknown token or leftover braces. Labels and routes were checked against the client JSX and `ProductRoutes.tsx`, and a Playwright smoke (run from the npx cache, nothing installed) ran against `seed:demo`.
- **Corrections found while writing the guide:** a revoked session is refused at its **next refresh**, not its next action; a webhook to a private host (`http://localhost:...`) is refused with `Webhook URL must not target a private host`, so guide 16 uses a public https receiver and lists that refusal; the seventh (not "13th") customer is the one added by form.
- **New generated files:** `11-currency-tax-and-journals.md`, `statements/month-7-northwind-ISO.csv`, `guide/` (17 files). `11-feature-tour.md` is gone. `walkthroughNames.ts` now holds the shared account, customer and vendor names.
- **Tests:** **2497 server tests passing (2 skipped) + 713 client tests passing**, up from 2489 server; client unchanged. `walkthroughGuide.test.ts` is new (token fill, unknown token, unknown key, every template renders, README lists every file).
- **Study note:** extended `study/architecture/deterministic-demo-fixtures.md` ("Prose that cannot drift: validated tokens in generated docs").
- **Deliberately not built:** fixed assets/depreciation, a year-end close, foreign-currency bank statements, a reconciled `1115` statement, an automated browser walkthrough committed to CI (the smoke ran once by hand).

## Phase 45, as delivered

A direct feature request (2026-10-16), numbered like 24/30/32/34/39-44, built to `plans/phase-45-reports.md`: a reports suite.

- **Migrations `098`, `099`:** `gl_exception_reviews` (four nullable subject FKs, one partial unique index each) and three `(org_id, id)` unique indexes; `accounts.cash_flow_category`.
- **Server:** a hand-written ZIP and XLSX writer on `node:zlib` (no new dependency; `engines.node` is now `>=22.2` for `zlib.crc32`), CSV, and a pdfkit table renderer; `?format=csv|xlsx|pdf` on every report; P&L comparison (MoM/QoQ/YoY), account transactions, the GL exception report with remembered reviews, tax summary, four sales/purchases reports, a cash flow statement, and `Content-Disposition` exposed through CORS (a pre-existing defect: the client could never read a download's filename cross-origin). New permission `reports.review_exceptions`.
- **Client:** an Export menu on every report page, the new report pages, a grouped reports index and sidebar entries, a cash flow category selector on the account form.
- **Two bugs the tests caught:** the exception report's `round(double precision, integer)` (no such function; cast to `numeric`), and the depreciation override placed on `1500` instead of `1590` in the default chart.
- **Plan amendments that changed what was built:** `BACKDATED` dropped (see below); `NON_DEFAULT_TAX` covers invoice and bill lines only; no FX-on-cash line; credit cards are operating, not cash; the new-account form sends `cashFlowCategory` only for balance-sheet types.
- **Demo:** the exception report's `UNUSUAL_AMOUNT` baselines are thin on the six-month demo (an account needs 10 prior lines in the 12 months before the window), so it surfaces few flags; the demo has no tax rates, so the tax summary's differences are zero.
- **Tests:** **2409 server (2 skipped) + 684 client** passing (up from 2302 / 664 after Phase 44). `verify:integrity` clean. A guardrail review found no violations. One existing client test (`navigation.test.tsx`) changed: the report card heading is now an `<h4>` under section `<h3>` headings. Study notes: three new (XLSX/ZIP by hand, robust outlier detection in SQL, the indirect cash flow statement) and three extended.

**Deliberately not built (Phase 45):**
- Push to Google Drive/Sheets (the .xlsx/.csv import into Sheets).
- Scheduled or emailed reports, and queued export jobs.
- Budgets vs actuals; tracking categories.
- ZIP64; non-Latin PDF text.
- The direct-method cash flow.
- A `BACKDATED` exception check: `journal_entries.created_at` is immutable and `seed:demo` replays months of history, so every demo entry would be flagged.
- Tax checks on credit and debit notes; item attribution on notes.
- Deposits in the tax summary (GST on advances is still unbuilt).

## Phase 46, as delivered

A direct feature request (2026-10-16), numbered like 24/30/32/34/39-45, built to `plans/phase-46-system-accounts-history.md` in five slices, one commit each: 46a `c04a03e`, 46b `f746efd`, 46c `1087e7d`, 46d `c796fbb`, 46e `6f8d437`.

- **46a - system accounts:** a lock layer. The 16 roles in `config/systemAccounts.ts` are derived (settings column, else default code), never stored, and proven against the six posting resolvers by a parity test. A system account cannot be retired or flagged as a bank/credit card account; settings refuse a retired account; `GET /accounts/system`; badges and a System accounts panel. A seeded `6830 Rounding` account (migration `100`); nothing posts to it yet.
- **46b - placeholder previews (client only):** every placeholder field previews its output, pickers show resolved values, bank-line journal memos get a picker, and a recurring schedule shows what its next run will read.
- **46c - History & notes:** an insert-only `document_history` table (migration `101`) written by each owning service in the same transaction, a Xero-style timeline with notes on documents, payments, contacts and bank lines.
- **46d - sign-in history:** `login_events` (migration `102`), written outside the rolled-back login transaction on failure; your own events, plus per-member activity for managers and actor filters on the audit log.
- **46e - bank line delete/restore:** a soft `DELETED` status (migration `103`) through the FSM, restore, statement-level delete, the dedupe hash still blocking re-import (`previouslyDeletedCount`), `deletedCount` on the reconciliation report, and a reconciliation history.
- **Migrations `100`-`103`.**
- **Tests:** **2457 server (2 skipped) + 706 client** passing (up from 2409 / 684 after Phase 45). A guardrail review per slice found zero violations. Study notes: four new (derived system-account roles, polymorphic references and history tables, recording failed logins, soft delete under an immutability trigger).

**Deliberately not built (Phase 46):**
- Automatic postings to Rounding.
- Deposit applications and online payments on document timelines.
- History backfill beyond CREATED/IMPORTED.
- A payment detail page (its history is API-only).
- Sign-in lockout and alerting; `login_events` retention.
- Hard deletion of a statement import.
- Editing or deleting notes.

**Known gaps found while building (Phase 46):**
- The append-only `document_history` trigger also refuses FK actions, so hard-deleting an organization or user that has history fails (cascade and `SET NULL`). No production path does that; a future account-deletion feature must anonymise or carve out an exception.
- `bank_transactions.deleted_by` is `ON DELETE SET NULL` but `chk_bank_txn_deleted_fields` requires it when the status is `DELETED`, so hard-deleting a user who deleted a line fails the CHECK (same class, same caveat).
- A `DELETED` bank line's match/post attempt returns the `409` "ignored - un-ignore it first" wording; the status is right, the message is slightly off.

## Phase 47, as delivered

A direct feature request (2026-10-17), numbered like 24/30/32/34/39-46, built to `plans/phase-47-business-snapshot.md` in three slices.

- **47a - server:** `GET /api/v1/reports/business-snapshot` (`reports.view`): performance and position for the period and the prior period, seven ratios in integer basis points (`null` + reason on a denominator <= 0), AR/AP aging summaries, a 12-month trend, and CSV/XLSX/PDF export through the existing report-table pipeline (no new cell kind). Migration `104` adds `accounts.balance_sheet_class` (optional current/non-current override; derived from the chart tree otherwise); `balanceSheetClass` is accepted on account create/update. Balances at 13 dates come from one `unnest(date[]) WITH ORDINALITY` query.
- **47b - client:** a Business snapshot page with four Recharts charts (position, profitability, aging, ratio trend), four Business health tiles on the dashboard, and a balance-sheet-class select on the account form and chart settings. `recharts@3.10.1` and `react-is@19.2.8` are the only dependencies added; the four hand-rolled SVG charts were not migrated.
- **47c - docs and review.**
- **Dependency audit (same change):** `npm audit` fixes within existing ranges — client `nanoid` 3.3.20, `source-map-js` 1.2.2, `undici` 7.30.1 (0 remaining); server `proxy-addr` 2.0.8 (critical), `multer` 2.4.0, `sharp` 0.35.5, `qs` 6.16.1, `ip-address` 10.7.4, `nanoid`, `source-map-js`. The unused `pptxgenjs` (orphaned by Phase 29, see its follow-up) was removed, clearing the `image-size` advisory. One moderate dev-only advisory remains (`@vitest/mocker` ≤ 4.1.10): `npm audit fix` and `npm update vitest` both crash inside npm 10.9.8's arborist (`Cannot read properties of null (reading 'edgesOut')`), so it waits on a vitest bump.
- **Plan corrections found while building:** `comparisonPeriods(..., 'previousPeriod', 1)` returns `[current, prior]`, not just the prior (two integration cases caught the destructuring; fixed to `const [, prior]`); the ratio trend chart first plotted the debt ratio (a percentage) on the multiples axis and now gives it its own right-hand axis.
- **Tests:** **2489 server (2 skipped) + 713 client** passing (up from 2457 / 706 after Phase 46). `verify:integrity` clean. A guardrail review found zero violations. Study notes: two new (financial ratios in integer basis points; charts with Recharts) and the cash-flow note extended.

**Deliberately not built (Phase 47):**
- Budgets and benchmarks.
- Charts in PDF exports.
- DSO/DPO and inventory turnover.
- Scheduled or emailed snapshots.
- `balance_sheet_class` in the chart CSV import.
- A current/non-current grouped balance sheet statement.

**Known trade-off (Phase 47):** the as-at balances query joins ledger lines once per date (13 times); fine at demo scale, a large organization would want a cumulative window sum over per-month totals. The ancestry CTE is copied from `cashFlowService.ts` rather than shared.

## Phase 48, as delivered

A direct feature request (2026-11-06), numbered like 24/30/32/34/39-47, built to `plans/phase-48-invoice-delivery.md`: get invoices out and get paid. Migration `105`.

- **PDF:** `GET /invoices/:id/pdf` and `GET /credit-notes/:id/pdf`. **One layout** (Helvetica, Latin text only) honouring `showLogo`, `showOrgAddress`, `showPaymentTerms`, `showDueDate` and `bankDetails`; the classic/modern/compact browser layouts are not reproduced.
- **Mail attachments:** the outbox stores a reference (`attachment_kind`, `attachment_ref_id`), not bytes; the PDF is rendered when the row drains, through a resolver the worker injects so platform mail never imports accounting. A missing resolver or a 404 source fails the row permanently; any other resolver error retries. Mailpit and Brevo wire formats implemented.
- **Send:** `POST /invoices/:id/send` writes an `invoice_sends` row (token stored as a SHA-256 hash), an outbox row and a history event in one transaction. Sent/viewed state is derived from `invoice_sends`, never a column on the immutable `invoices`. New permission `invoices.send`.
- **Public page and payment:** `/invoice/:token` shows the invoice and pays its whole outstanding amount by card, priced by the server, settling through the same exactly-once path as statements (`online_payments` gains `invoice_send_id`).
- **Reminders:** off by default, offsets default 7/14/30 days after due; an invoice needs an earlier non-failed send; one reminder per tick at the largest passed offset; exactly once per offset (advisory lock + unique constraint). A reminder has **no per-customer opt-out**.
- **Recurring auto-send:** `auto_send` on an invoice schedule in POST mode; no customer email means the invoice still issues and a `SEND_SKIPPED` history event is recorded.
- **Stripe and Brevo are tested against fakes only.** The Stripe path (statement and invoice) has only run against a fake, and Brevo attachments were checked against its documentation only. No `STRIPE_*` keys were set, so the card-payment check (plan Step 27 item 3) was **NOT RUN**.
- **End-to-end check (plan Step 27, 2026-11-06), against a real server, worker, Postgres, Redis and Mailpit with `MAIL_TRANSPORT=mailpit` set in the process environment; `server/.env` untouched.** Driven through the HTTP API with real sign-in, **not through the browser: the UI itself (send dialog, `/invoice/:token` page, Viewed badge) was not clicked, and the client dev server was not started.** The demo organization already existed, so `seed:demo` was not run. (1) Passed: sending issued invoice INV-000026 produced a Mailpit message with `Attachments: 1`, `INV-000026.pdf`, a valid one-page PDF (`pdftotext` shows the right number, dates, customer and line). (2) Passed at the API level: the emailed token opens `GET /public/invoices/:token` with no cookies (`200`, `Cache-Control: no-store`), and the staff invoice then shows `lastViewedAt` set. (3) NOT RUN: no Stripe test keys. (4) Passed: with reminders on for the demo organization only, `sendDueRemindersForOrg` sent exactly one reminder (offset 30, subject "Reminder: invoice INV-000026 is overdue", PDF attached) and a second run sent none; reminders were switched back off afterwards. (5) Passed: from a second organization, `GET`, `POST /send`, `GET /sends` and `GET /pdf` on the first organization's invoice all returned `404`, and no email was created.
- **Plan corrections found while building:** `invoices.send` had to land with its route in Step 8, not Step 5, because `routePermissions.test.ts` fails on a catalogue key no route uses; the plan's lowercase history actions did not fit the closed uppercase `HISTORY_ACTIONS` set, so a send uses the existing `SENT` (a reminder is distinguished by its summary) and Step 18 adds `SEND_SKIPPED`. Found at the full-suite run: the access-log redaction guard (`logRedaction.test.ts`) caught five new `:token` routes the plan did not list; `/public/invoices/` was added to `SECRET_PATH_PREFIXES` so an invoice token never reaches the access log (rule 11). The plan's exactly-once reminder wording (`INSERT ... ON CONFLICT DO NOTHING RETURNING` first) could not be built because `invoice_send_id` is `NOT NULL`; an advisory transaction lock serialises check-send-insert and the unique constraint is the backstop.
- **Tests:** 2581 server (2 skipped) + 730 client passing. `verify:integrity` clean. A guardrail review found one real violation (the unredacted invoice token in the access log, above), fixed. Study notes: `exactly-once-reminders.md` new; `transactional-outbox.md` and `user-authored-templates-and-bearer-links.md` extended.

**Deliberately not built (Phase 48):**
- Editable invoice email templates (fixed wording plus an optional sender message).
- Credit-note email and public page.
- A per-customer reminder opt-out.
- Partial online payment.
- The classic/modern/compact layouts in the PDF; non-Latin PDF text.
- Statement-style bulk send.
- A real Stripe run, a real Brevo run, and a click-through of the UI (see above).

## Warm Current redesign (2026-11-06, not a numbered phase)

A direct request: redesign the whole app to be airy and friendly, with vibrant colours, clear warning colours and fluid animation. Designed first on a Claude Design canvas, approved, then built. Client only: no migration, no route, no server file, no new dependency (all motion is CSS plus browser APIs).

**What changed:**
- **Tokens** (`client/src/index.css`): magenta and coral lead, violet/blue/teal support, on near-white with borderless cards. Crimson (`--bad`) and amber (`--warn`) are reserved for things that need action. Bricolage Grotesque for headings, Inter for body and figures. The token names are unchanged, so pages using them followed automatically.
- **Tailwind's palette remapped in `@theme`** (`amber`, `emerald`, `rose`, `red`, `sky`, `violet`, `indigo`) onto semantic tokens, fixing about 200 status badge classes whose fixed shades were unreadable in light mode.
- **Sidebar:** accordion groups with one colour-coded icon each. The group holding the current page stays open, plus the one last opened by hand. The old per-group collapse persistence (`autoledger.sidebarGroups.*`) is gone.
- **Dashboard:** an attention row, an animated cash hero (`FluidBackdrop`, `CountUp`), tiles, flowing bars. Net income moved from the two period cards to the hero. All previous content stays.
- **New shared UI:** `Alert`, `StatusPill`, `SlidingTabs` (also behind `TabBar`), `CountUp`, `FluidBackdrop`, `utils/motion.ts`.
- **Lists:** invoices and expenses show one status pill instead of a stacked status and settlement label, and overdue rows are tinted. An issued invoice now reads as its settlement state (Awaiting payment, Overdue, Paid).
- **Motion:** route entrance, staggered rows, a sliding tab pill, pouring bars, count-up figures, and a view transition on bank lines. All of it stops under `prefers-reduced-motion`.
- **Sign-in:** a full fluid panel beside the form, with the form first and the demo entry below it.
- **Print** stays plain whatever the screen theme, with animation off.

**Defects fixed in passing:**
- Unlayered `dl` and `.grid` rules were beating Tailwind utilities, which caused the dashboard's sideways rows and tiles ignoring `grid-cols-*`. Both moved into layers. Pages asking for specific columns now get them.
- `--warning-bg`, `--warning-text`, `--warning-border`, `--success-bg`, `--success-text`, `--muted-bg`, `--muted-text` and `--hover-bg` were used but never defined. They are now aliases.
- The mobile drawer closed when a group heading was tapped.
- `PageHeader` actions could not wrap, which caused horizontal scrolling on a phone.
- Amber used as text was unreadable in light mode; `--warn-ink` is the text colour now.

**Form contrast follow-up (same day):** field edges measured 1.2:1 against the page, under the 3:1 WCAG 1.4.11 asks of a control. New `--input-bg`, `--input-border` (above 4:1 in both themes) and `--input-border-hover` tokens are applied by one unlayered rule, because more than 30 pages carry their own copy of the field classes; a field that must have no box opts out with `.input-bare`. `formContrast.test.ts` reads the tokens from `index.css` and fails if the ratios drop. Field labels are dark and semibold, 99 small section headings became `.section-title`, table headers are dark, placeholders are no longer faded by Tailwind's reset, and disabled fields have a dashed edge. Also fixed: `.btn` knocking a button row out of line, and the tab row's hidden scrollbar.

**Verified:** typecheck, lint and production build. 732 client tests, with a caveat: on a loaded machine (load about 5-7 on 4 cores) about half of full runs had one failing test, a different one each time (`dashboard`, `navigation`, `bills`), each passing on rerun. It is at least partly pre-existing: run in a loop, `dashboard.test.tsx` and `navigation.test.tsx` failed 4 of 16 at the previous commit and 2 of 12 with the redesign, on the same dashboard test. The full suite was not looped at the previous commit, so a contribution from this change to the `navigation` and `bills` failures is not ruled out. In Chrome 153 against the dev stack: light and dark at 1440px, phone width at 390px with no horizontal scroll on the pages checked, and animations measured mid-flight with and without reduced motion. Only about a dozen screens were viewed; the rest inherit tokens and shared components and were not individually checked. The view transition was confirmed to fire on a status-tab change; how a row settling looks was not judged by eye. Printing was not test-printed.

**Deliberately not built:**
- An overdue count badge in the sidebar, shown in the mockup. It needs a new fetch on every page, and the dashboard summary has amounts, not a document count, which is also why its alerts state amounts.
- Unified status pills on quotes, orders, notes, bank lines and the remaining lists. They use the remapped tints rather than `StatusPill`.
- Redesigned PDF output, and the printed invoice, quote and statement layouts, which keep their own template colours.
- The mockup's brand in the sidebar: the top bar keeps it, because the setup wizard renders inside the top bar with no sidebar.

## Dashboard redesign (2026-12-14, not a numbered phase)

A direct request: the dashboard was cluttered, took about four screens of scrolling (4,027px at 1920×960), and left empty space on the right of wide screens; the collapsed sidebar was a full-height column of about twenty identical grey icons. Client only: no migration, no route, no server file, no new dependency.

**What changed:**
- **One screen, no scrolling**, on any desktop or laptop (≥1024px wide and ≥640px tall; a `fit:` variant in `index.css`). Below that it stacks and scrolls like any other page. A pure-CSS height chain: the shell is `h-dvh` on the dashboard only (`routes/useIsDashboard.ts`), `min-h-0` on each flex level, `minmax(0, …)` grid rows. A `short:` variant tightens padding and hides the footer on laptop-height windows.
- **Full width.** The dashboard drops the `90rem` cap; every other page keeps it and is now centred (`mx-auto`), so leftover width is split evenly instead of piling up on the right.
- **Content cut to the questions an owner asks**, the same core as Xero's 2025 homepage:
  - four headline tiles: cash (the animated hero, now tile-sized), net income year to date with this month, owed to you, you owe, each with its overdue part
  - revenue and expenses for six months, with net profit as a line (Recharts, filling its cell; labelled as revenue/expenses because `trend` is the ledger's accrual figures, not cash)
  - **Needs attention**, most urgent first, each row a link to the filtered list: overdue invoices and expenses, expenses to approve, bills in the inbox, low stock, the next BAS (AU), expenses coming due, drafts, unfinished setup
  - aging as two segmented bars, four health ratios plus stock value, and recent entries linking to each entry
  - a "Books balanced" pill instead of two full-width banners
- **Removed from the dashboard** (each still on its own page, linked from the panels): assets/liabilities/equity tiles and the accounting-equation bar, the fiscal-year and this-month cards, the inventory tiles, low-stock table and movements, the five action pills (all in the sidebar's New menu). Deleted as unused: `EquationBar`, `ProportionBar`, `home/BarChart`, `TrendChart`, `InboxSummaryCard`, `BusinessHealthTiles`, `SetupChecklist`, `InventoryOverview`; `NextBasBanner` became the `useNextBas` hook.
- **Collapsed sidebar:** a round New button, then one coloured icon per section instead of one per page. A section opens its pages in a flyout beside the rail (the shared `Menu`, given `placement="right"`, `heading` and a `current` item flag); the section holding the current page is highlighted. The button reads "Expand sidebar" while collapsed.

**Verified:** typecheck, lint, 776 client tests (the dashboard, navigation, sidebar and setup-row tests rewritten for the new layout). Against the dev stack with the demo company in Chromium: no page scroll at 1920×960, 1440×820 and 1366×650, light and dark, sidebar expanded and collapsed; stacking and scrolling at 390×844 and 1024×600; the rail's flyouts driven by mouse and keyboard (arrow keys, Escape back to the section button, links navigating). In one full-suite run four unrelated tests (`invoiceTemplate`, `products`) timed out while another project's test suite was loading the machine; they passed alone and in the next full run.

**Deliberately not built:**
- Opening a rail flyout on hover; it opens on click or keyboard, like every other menu here.
- A "+N more" count when Needs attention or Recent activity has more rows than fit; rows that don't fit are hidden whole (Needs attention scrolls inside its card instead, so nothing urgent is ever hidden).
- Cash in/out by month: the dashboard API has no cash movement series, so the chart shows revenue and expenses.

## Cross-cutting infrastructure

**Audit trail & CDC (Phase 5) ✅ delivered — see [Phase 5, as delivered](#phase-5-as-delivered).** System-wide PostgreSQL triggers capturing `OLD` and `NEW` row states into a centralized, immutable `audit_logs` table as `JSONB`, alongside `org_id`, actor `user_id`, client IP, table name, operation, and timestamp — shared across every app. A trigger cannot see `req`, so the actor and IP reach it through `set_config('app.current_user_id'/'app.client_ip', ..., true)` set inside the same transaction and read back with `current_setting(..., true)`. This is distinct from `updated_at` timestamp triggers — write both, but do not confuse one for the other.

Phase 5 also shipped **`npm run verify:integrity`**: a standalone checker asserting that total debits equal total credits across the entire database, that every journal entry balances individually, and that no ledger line is orphaned. It is the script you run in front of an auditor, and it is proven able to fail (`server/src/__tests__/integrity.test.ts`).

**Background jobs (Phase 7) ✅ delivered — see [Phase 7, as delivered](#phase-7-as-delivered).** `bullmq` + `ioredis`, a worker process, retry/DLQ policy — shared infrastructure AP-Flow builds on today. ForecasterPro, BoardDeck Automator and TaxGuard AI also built on it before their Phase 29 retirement.

Phase 7 also delivered **financial-event webhooks** — an outbound notification when a watched condition fires, e.g. a large unmatched bank transaction reaching the ledger. Webhooks landed here and not earlier because rule 5 forbids post-`COMMIT` follow-up work: an HTTP call to a receiver cannot be made inside the posting transaction, and firing it after `COMMIT` without a queue means a crash between the two silently loses the notification — the transactional outbox this phase built is exactly the mechanism that closes that gap.

**Onboarding state (Phase 9).** `onboarding_states`, one row per `(org_id, app_slug)`, is platform infrastructure rather than LedgerCore's: every app that acquires a setup wizard gets skip-and-resume for free, and the suite-level checklist reads across all of them. See [Phase 9, as delivered](#phase-9-as-delivered).

**Document storage (Phase 9.5) — promoted from AP-Flow.** The suite retains uploaded documents on the local filesystem under `server/storage/`, org-scoped and named by SHA-256, with metadata in a platform `documents` table and per-app attachment rows in `document_links`. This is deliberately the simplest thing that satisfies the audit requirement, and it does **not** survive a multi-instance deployment; the storage service keeps a narrow interface (`put(orgId, buffer) → hash`, `get(orgId, hash) → stream`) so object storage is a one-file swap when deployment becomes real. It was AP-Flow-owned until 2026-09-10 — see the [renumbering entry](#phase-renumbering--2026-09-10) for why it moved and why the path is keyed by organization rather than globally content-addressed.

**Dev tooling — `./dev.sh` (not a phase).** Collapses the three-terminal startup (Postgres/Redis, server, worker, client) into one command, adding no dependency. It is the process-group counterpart of the per-process drains already in `index.ts`/`worker.ts`: `set -m` puts each spawned child in its own process group so one `kill -TERM "-$pgid"` reaches the whole `npm → tsx → node` chain, which `npm` alone will not forward a signal into. See [docs/development.md](development.md).

---

## Dropped from scope

The prior roadmap (Phases 6–14, before this restructure) planned Inventory & WMS, Procurement/P2P, Manufacturing/MRP, HR & Payroll, QMS, CRM, and EAM as modules of one ERP. None of that scope survives the restructure — three apps (LedgerCore, AP-Flow, StockLedger) are the suite now; five more were built and then retired in [Phase 29](#phase-29-as-delivered). The engineering patterns those modules would have demonstrated are kept here only as a record, since some are genuinely interesting interview material even though nothing will be built against them:

- **Inventory & WMS** — **superseded by [Phase 28](#phase-28-as-delivered), StockLedger.** Master-plan decision D1 was approved for inventory only (2026-09); the pattern originally sketched here — pessimistic locking (`SELECT ... FOR UPDATE`) on stock rows, an append-only movement ledger, current quantity always derived, never a mutable counter — is exactly what Phase 28 built, plus industry-specific catalogues, custom attributes, configurable item codes and QR labels the original sketch didn't anticipate. ProcureFlow, MakeFlow, PeopleCost and AssetBook (the rest of D1) remain dropped.
- **Procurement / P2P** — FSM-enforced status progression; automated 3-way matching (the pattern AP-Flow now owns instead).
- **Manufacturing / MRP & BOM** — `WITH RECURSIVE` CTEs to resolve nested component trees; mandatory cycle detection.
- **HR & Payroll** — batch processing via cron-triggered jobs; `EXCLUDE USING GIST` constraints (requires `btree_gist`) to make overlapping leave ranges physically impossible.
- **QMS** — customer-definable inspection forms as `JSONB`, validated with `Ajv`, schema-versioned.
- **CRM** — full-text and fuzzy search via `pg_trgm` trigram indexes.
- **EAM** — nightly cron job computing depreciation and auto-posting balancing journal entries; must be idempotent.

**MagicJournal**, the prior build's rule-based keyword-scoring engine that drafted journal entries from plain English, is also dropped rather than revived — TaxGuard AI's RAG approach supersedes the idea it was reaching for, done properly this time (a database-backed, `org_id`-scoped corpus instead of a tracked CSV mutated at runtime).

## Phase 49, as delivered

A direct decision by the owner on 2026-11-06: focus on Australian businesses, with a detailed edition for them including BAS. Spec and build status: [australia.md](australia.md). Scope agreed before building: BAS is prepared here and lodged manually, PAYG figures are typed on the BAS with no payroll module, the country is chosen in setup, and existing organizations do not change.

### 49a: region foundation

`organizations.region` (`GENERIC`/`AU`) and `gst_settings` (migration `106`), `config/regions.ts`, the pack in `config/taxPacks/au.ts`, `regionService`, a `requireRegion` guard, and `region` on nav items. A country step in the setup wizard, and Settings → Country & GST for an organization that already exists. `POST /settings/region/australia`, `POST /settings/region/generic`, `PATCH /settings/gst`.

"Today" follows the organization's zone for an AU organization through `regionToday` (server) and `orgToday`/`orgNow` (client), and dates show DD/MM/YYYY. A `GENERIC` organization keeps UTC and browser-locale dates.

**Found while building:** a `ledger_settings` row means "onboarded" and its fiscal columns are `NOT NULL`, so the zone also lives on `gst_settings`. Inventory's "not in the future" check would have refused today's date on an Australian morning.

**Corrected from the plan:** chart additions landed here rather than in 49d, because activation is here.

**Deliberately left on UTC:** see [australia.md](australia.md#today-for-an-australian-organization).

2595 server (2 skipped) + 741 client tests at the time.

### 49b: GST codes and tax-inclusive pricing

A closed catalogue of twelve codes, `taxCodeService.prepareTaxOnClient`, and `computeLineTotals(lines, mode)`, threaded through invoices, bills, notes, quotes, orders, conversions, recurring runs, CSV imports and captured bills. Migration `107`, `GET /tax-codes`, a GST picker replacing the free-typed rate on all five document forms, default codes on products and accounts. A shared fixture keeps the client preview and server arithmetic in parity.

2617 server (2 skipped) + 749 client tests at the time.

**Corrected from the plan:** the catalogue lives in code with a database CHECK, as planned, but a captured bill gets a provisional code here (`P_GST` when it has tax, otherwise `P_FREE`), since approval would otherwise refuse it. 49f replaces that with a real decision.

### 49c: GST on bank lines and journals

`taxCodeService.splitGrossOnClient` and `recordJournalTaxOnClient`, `journal_tax_details` (migration `108`), and a `taxCode` on bank-line journals, bank rules and manual journal lines, carried through repeating journals. Pickers on all three screens.

2631 server (2 skipped) + 749 client tests at the time.

**Known gap until 49d:** the existing Tax summary's GL check shows this GST as a difference, because that report reads documents only.

### 49d: BAS engine and workflow

`gstEventService`, `basService`, pure `utils/basWorksheet.ts` and `utils/basPeriods.ts`, migration `109`, `/api/v1/bas`, permissions `bas.view`, `bas.prepare`, `bas.finalise`, a GST audit export, a list and detail page with label drill-down, a next-deadline banner on the dashboard. The integration suite's expected figures are all worked by hand from the transactions.

2680 server (2 skipped) + 756 client tests at the time.

**Corrected from the plan:** a manual adjustment gained a required account for the other side of its GST, because without one the clearing journal left the GST accounts permanently out by that amount. The clearing journal is dated at lodgment, because finalising has closed the period. The Tax summary's GL check now skips clearing journals, so a lodged BAS doesn't show there as a difference.

### 49e: Tax invoices

Seller snapshot at issue (migration `110`), Tax Invoice and Adjustment Note in the PDF and browser layouts, ABN, GST row, "Total includes GST", AU dates, and a warning on a draft with no ABN.

2689 server (2 skipped) + 759 client tests at the time.

**Corrected from the plan:** a `documentTitle` chosen in the template is overridden for an AU organization, since a wrong title is a compliance problem rather than a style choice. A missing ABN warns instead of blocking.

### 49f: ABN tools and capture

`utils/abn.ts`, ABN validation on the organization and parties, optional ABN Lookup, TFN masking, supplier ABN and per-line GST in extraction, `utils/capturedGst.ts`, a GST column and reason on the review screen, vendor matching by ABN (migration `111`).

2727 server (2 skipped) + 759 client tests at the time.

**Found while building:** a captured bill is approved immediately, so 49b's "provisional" code was not provisional at all. A mixed receipt could have reached the BAS with GST on its GST-free lines. It is now refused until a person chooses.

### 49g: Bank details, ABA files, bank CSV presets

`utils/abaFile.ts`, `payRunService`, `/api/v1/pay-runs`, migration `112`, permission `payments.export_aba`, a pay run page, and CBA, ANZ, Westpac and NAB presets on the statement import. Neither the ABA layout nor the bank presets have met a real bank.

2750 server (2 skipped) + 764 client tests at the time.

### 49h: TPAR

`tparService`, `/api/v1/tpar`, migration `113`, a report page with a contractor list. Reuses the GST event stream on a cash basis.

### 49i: Australian demo and walkthrough

`scripts/auDemoScenario.ts`, `seed:demo -- --region au`, `walkthrough/australia/README.md`, and `auDemo.test.ts` against a hand-worked key on both bases.

2764 server (2 skipped) + 771 client tests at the time.

**Corrected from the plan:** the guide is one hand-written file rather than generated from `walkthroughGuide` templates, because the answers have to stay independent of the code. A captured receipt isn't replayed, since it needs a real vision model.

### Phase 49: verification

Guardrail review over the whole branch: no tenant leak, no SQL in a controller, no new dependency. It found two things, both fixed: divide-by-11 rounding in two places, and weak cross-tenant coverage for bank-line journals and tax invoices.

A real browser pass (Chrome through Playwright, run from outside the repository, against a scratch database): an Australian sign-up and wizard, an invalid and a valid ABN, an inclusive tax invoice, DD/MM/YYYY under a US browser locale, then the demo's BAS with the hand-worked figures, drill-down, reconciliation, finalise, recorded lodgment, TPAR, pay run masking and bank presets. All 17 steps passed with no browser errors. It found what tests had not: the demo dashboard had no cash account or capital, the totals on forms still said "Tax", and the GST picker cut off its label. All fixed.

**Still unverified, and needed before real use:** the rules against the live ATO pages (which refused automated fetching), a registered BAS agent's review of the code mapping and answer key, an ABA upload to a real bank, real bank CSV exports, and a live ABN Lookup call.

