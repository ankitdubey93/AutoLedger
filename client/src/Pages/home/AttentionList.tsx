import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import type { DashboardSummary, OnboardingChecklistItem, StockSummary } from '../../services/fetchServices';
import { formatCents } from '../../utils/money';
import { formatDate } from '../../utils/date';
import { cx } from '../../utils/cx';
import type { NextBas } from '../bas/useNextBas';

/**
 * "Needs attention": one short row per thing a person should act on, most
 * urgent first, each linking to the filtered list where it gets done. It
 * replaces what used to be separate full-width blocks on the dashboard (the
 * overdue alert banners, the bill inbox card, the setup checklist and the
 * inventory section), which together took more than a screen.
 *
 * Crimson is only for money that is really late; amber for what waits on a
 * person; neutral for what is merely coming up. Same rule as before.
 */

export type AttentionTone = 'danger' | 'warn' | 'neutral';

export interface AttentionRow {
  key: string;
  tone: AttentionTone;
  label: string;
  /** Amount and/or count, already formatted. */
  detail: string;
  to: string;
}

/**
 * The setup tasks that have a wizard, keyed by the onboarding state the
 * server keeps for each (internal module tags, never shown). Tasks the server
 * reports but that have no setup screen are not listed.
 */
const SETUP_TASKS: Record<string, { label: string; to: string }> = {
  'ledger-core': { label: 'Finish accounting setup', to: '/onboarding' },
  stock: { label: 'Set up inventory (optional)', to: '/inventory/setup' },
};

function plural(count: number, one: string, many: string): string {
  return `${String(count)} ${count === 1 ? one : many}`;
}

export function buildAttentionRows(input: {
  receivables: DashboardSummary['receivables'];
  payables: DashboardSummary['payables'];
  currency: string;
  inboxWaiting: number | null;
  stock: StockSummary | null;
  setup: OnboardingChecklistItem[] | null;
  /** Australian organizations only (Phase 49d); `null` everywhere else. */
  nextBas?: NextBas | null;
}): AttentionRow[] {
  const { receivables, payables, currency, inboxWaiting, stock, setup, nextBas = null } = input;
  const money = (cents: number) => `${formatCents(cents)} ${currency}`.trim();
  const rows: AttentionRow[] = [];

  if (nextBas?.overdue === true) {
    rows.push({ key: 'bas', tone: 'danger', label: 'A BAS is overdue', detail: `Was due ${formatDate(nextBas.dueDate)}`, to: nextBas.to });
  }

  if (receivables.overdueCents > 0) {
    rows.push({
      key: 'invoices-overdue',
      tone: 'danger',
      label: 'Overdue invoices',
      detail: money(receivables.overdueCents),
      to: '/invoices?status=ISSUED&settlement=OVERDUE',
    });
  }
  if (payables.overdueCents > 0) {
    rows.push({
      key: 'expenses-overdue',
      tone: 'danger',
      label: 'Overdue expenses',
      detail: money(payables.overdueCents),
      to: '/expenses?status=POSTED&settlement=OVERDUE',
    });
  }
  if (payables.awaitingReviewCount > 0) {
    rows.push({
      key: 'expenses-review',
      tone: 'warn',
      label: 'Expenses to approve',
      detail: `${plural(payables.awaitingReviewCount, 'expense', 'expenses')} · ${money(payables.awaitingReviewCents)}`,
      to: '/expenses?status=AWAITING_APPROVAL',
    });
  }
  if (inboxWaiting !== null && inboxWaiting > 0) {
    rows.push({
      key: 'inbox',
      tone: 'warn',
      label: 'Bills to review in the inbox',
      detail: plural(inboxWaiting, 'bill', 'bills'),
      to: '/inbox/review',
    });
  }
  if (stock !== null && stock.lowStockItemCount > 0) {
    rows.push({
      key: 'low-stock',
      tone: 'warn',
      label: 'Low stock',
      detail: `${plural(stock.lowStockItemCount, 'item', 'items')} below reorder point`,
      to: '/inventory/items',
    });
  }
  if (nextBas !== null && !nextBas.overdue) {
    rows.push({ key: 'bas', tone: 'warn', label: 'Next BAS due', detail: formatDate(nextBas.dueDate), to: nextBas.to });
  }
  const payablesDueCents = payables.outstandingCents - payables.overdueCents;
  if (payablesDueCents > 0) {
    rows.push({
      key: 'expenses-due',
      tone: 'neutral',
      label: 'Expenses coming due',
      detail: money(payablesDueCents),
      to: '/expenses?status=POSTED&settlement=OUTSTANDING',
    });
  }
  if (receivables.draftCount > 0) {
    rows.push({
      key: 'invoice-drafts',
      tone: 'neutral',
      label: 'Draft invoices',
      detail: plural(receivables.draftCount, 'draft', 'drafts'),
      to: '/invoices?status=DRAFT',
    });
  }
  if (payables.draftCount > 0) {
    rows.push({
      key: 'expense-drafts',
      tone: 'neutral',
      label: 'Draft expenses',
      detail: plural(payables.draftCount, 'draft', 'drafts'),
      to: '/expenses?status=DRAFT',
    });
  }
  for (const item of setup ?? []) {
    const task = SETUP_TASKS[item.module];
    if (task === undefined || item.status === 'COMPLETED') continue;
    rows.push({
      key: `setup-${item.module}`,
      tone: 'neutral',
      label: task.label,
      detail: item.status === 'IN_PROGRESS' ? 'In progress' : item.status === 'SKIPPED' ? 'Skipped' : 'Not started',
      to: task.to,
    });
  }

  return rows;
}

const DOT: Record<AttentionTone, string> = {
  danger: 'bg-[var(--bad)]',
  warn: 'bg-[var(--warn)]',
  neutral: 'bg-[var(--muted)] opacity-50',
};

export default function AttentionList({ rows }: { rows: AttentionRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-2 text-center text-[var(--muted)] py-6">
        <CheckCircle2 size={28} aria-hidden="true" className="text-[var(--good)]" />
        <p className="m-0 font-semibold text-[var(--text)]">You're all caught up</p>
        <p className="m-0 text-sm">Nothing is overdue or waiting on you.</p>
      </div>
    );
  }

  return (
    <ul className="m-0 p-0 list-none flex flex-col -mx-2 min-h-0 overflow-y-auto">
      {rows.map((row) => (
        <li key={row.key}>
          <Link
            to={row.to}
            className="group flex items-center gap-3 px-2 py-2 rounded-xl no-underline text-[var(--text)] hover:bg-[var(--panel-2)] transition-colors"
          >
            <span aria-hidden="true" className={cx('size-2 shrink-0 rounded-full', DOT[row.tone])} />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold truncate">{row.label}</span>
              <span
                className={cx(
                  'block text-xs tabular-nums truncate',
                  row.tone === 'danger' ? 'text-[var(--bad)]' : 'text-[var(--muted)]',
                )}
              >
                {row.detail}
              </span>
            </span>
            <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-[var(--muted)] group-hover:text-[var(--text)]" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
