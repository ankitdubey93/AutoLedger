import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import type { AgingBucketAmount, BusinessSnapshot, JournalEntry, SnapshotRatioValue, StockSummary } from '../../services/fetchServices';
import { formatCents } from '../../utils/money';
import { formatRatio } from '../../utils/ratio';
import { formatDate } from '../../utils/date';
import { cx } from '../../utils/cx';
import CountUp from '../../components/ui/CountUp';
import FluidBackdrop from '../../components/ui/FluidBackdrop';

/**
 * The building blocks of the one-screen dashboard. Each panel is a flex column
 * with `min-h-0`, so inside the dashboard's fixed-height grid its body shrinks
 * to the space it is given instead of pushing the page taller; below the `fit:`
 * breakpoint the same panels simply take their natural height and the page
 * scrolls.
 */

export function Panel({
  title,
  link,
  aside,
  className,
  children,
}: {
  title: string;
  link?: { label: string; to: string };
  /** Small text beside the title (a total, a period). */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={title} className={cx('card card--compact flex flex-col min-h-0 min-w-0 overflow-hidden', className)}>
      <header className="flex items-baseline justify-between gap-3 mb-3 short:mb-2">
        <h3 className="m-0 text-base font-semibold shrink-0">{title}</h3>
        {aside}
        {link !== undefined && (
          <Link to={link.to} className="shrink-0 text-xs font-semibold text-[var(--accent)] no-underline hover:underline">
            {link.label} →
          </Link>
        )}
      </header>
      <div className="flex-1 min-h-0 flex flex-col">{children}</div>
    </section>
  );
}

/** A headline figure: icon chip, label, one big number and a one-line detail. */
export function KpiTile({
  label,
  icon: Icon,
  tone,
  value,
  detail,
  to,
}: {
  label: string;
  icon: LucideIcon;
  tone: string;
  value: ReactNode;
  detail: ReactNode;
  to: string;
}) {
  return (
    <Link to={to} className="card card--compact card--interactive no-underline text-inherit flex flex-col justify-between gap-2 short:gap-1 min-w-0">
      <span className="flex items-center gap-2.5">
        <span aria-hidden="true" className={cx('nav-icon', tone)}>
          <Icon size={16} />
        </span>
        <span className="text-sm font-medium text-[var(--muted)] truncate">{label}</span>
      </span>
      <span className="display-figure text-[clamp(1.375rem,1.9vw,1.75rem)] short:text-[1.375rem] truncate">{value}</span>
      <span className="text-xs text-[var(--muted)] truncate">{detail}</span>
    </Link>
  );
}

/** The cash tile: the dashboard's one piece of the animated brand hero, at tile size. */
export function CashTile({ cashCents, currency, asOf }: { cashCents: number | null; currency: string; asOf: string }) {
  return (
    <Link
      to={cashCents === null ? '/settings/general' : '/trial-balance?type=Asset'}
      className="fluid-hero rounded-[var(--radius-lg)] px-5 py-4 short:py-3 no-underline flex flex-col justify-between gap-2 short:gap-1 min-w-0"
      style={{ color: '#ffffff' }}
    >
      <FluidBackdrop compact waveHeight={34} />
      <span className="text-sm font-semibold">Cash in the bank</span>
      <span className="display-figure text-[clamp(1.5rem,2.2vw,2rem)] short:text-[1.625rem] truncate">
        {cashCents === null ? (
          '—'
        ) : (
          <>
            <CountUp cents={cashCents} /> <span className="font-sans text-xs font-semibold opacity-80">{currency}</span>
          </>
        )}
      </span>
      <span className="text-xs opacity-90 pb-1">
        {cashCents === null ? 'No cash account configured — set one in Settings.' : `As at ${formatDate(asOf)}`}
      </span>
    </Link>
  );
}

const BUCKET_COLOR: Record<AgingBucketAmount['bucket'], string> = {
  CURRENT: 'var(--good-bright)',
  D1_30: 'var(--warn)',
  D31_60: 'var(--coral)',
  D61_90: 'var(--bad)',
  D90_PLUS: 'color-mix(in srgb, var(--bad) 65%, #000)',
};

function AgingBar({ label, buckets }: { label: string; buckets: AgingBucketAmount[] }) {
  const total = buckets.reduce((sum, b) => sum + b.amountCents, 0);
  const overdue = buckets.filter((b) => b.bucket !== 'CURRENT').reduce((sum, b) => sum + b.amountCents, 0);
  return (
    <div className="flex flex-col gap-1.5 fit:w-full">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums whitespace-nowrap">
          <span className="font-semibold">{formatCents(total)}</span>
          {overdue > 0 && <span className="ml-2 text-xs font-semibold text-[var(--bad)]">{formatCents(overdue)} overdue</span>}
        </span>
      </div>
      <span aria-hidden="true" className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-[var(--panel-2)]">
        {total > 0 &&
          buckets
            .filter((b) => b.amountCents > 0)
            .map((b) => (
              <span
                key={b.bucket}
                title={`${b.label}: ${formatCents(b.amountCents)}`}
                className="h-full first:rounded-l-full last:rounded-r-full"
                style={{ width: `${String((b.amountCents / total) * 100)}%`, background: BUCKET_COLOR[b.bucket] }}
              />
            ))}
      </span>
    </div>
  );
}

/**
 * Receivables and payables by age: one segmented bar each, coloured from
 * current (green) to 90+ days (deep crimson), with the total and how much of it
 * is overdue. The exact bucket amounts are in the visually hidden table (and on
 * a segment's tooltip); the aged receivables/payables reports have the detail.
 */
export function AgingSummary({ receivables, payables }: { receivables: AgingBucketAmount[]; payables: AgingBucketAmount[] }) {
  return (
    // On the one-screen layout a legend with no room left wraps into a clipped
    // second column and disappears whole rather than being cut in half.
    <div className="flex flex-col gap-3 short:gap-2 fit:flex-wrap fit:h-full fit:overflow-hidden content-start">
      <AgingBar label="Owed to you" buckets={receivables} />
      <AgingBar label="You owe" buckets={payables} />
      <ul aria-hidden="true" className="m-0 p-0 list-none flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--muted)] fit:w-full">
        {receivables.map((b) => (
          <li key={b.bucket} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: BUCKET_COLOR[b.bucket] }} />
            {b.label}
          </li>
        ))}
      </ul>
      <table className="visually-hidden">
        <caption>Receivables and payables by age</caption>
        <thead>
          <tr>
            <th>Age</th>
            <th>Owed to you</th>
            <th>You owe</th>
          </tr>
        </thead>
        <tbody>
          {receivables.map((b, index) => (
            <tr key={b.bucket}>
              <td>{b.label}</td>
              <td>{formatCents(b.amountCents)}</td>
              <td>{formatCents(payables[index]?.amountCents ?? 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const NO_VALUE: SnapshotRatioValue = { valueBp: null, reason: null };

/** Four ratios from the business snapshot (year to date), plus stock value once inventory is set up. */
export function HealthSummary({
  snapshot,
  failed,
  stock,
  currency,
}: {
  snapshot: BusinessSnapshot | null;
  failed: boolean;
  stock: StockSummary | null;
  currency: string;
}) {
  if (failed) return <p className="m-0 text-sm text-[var(--muted)]">Business health is unavailable right now.</p>;
  if (snapshot === null) return <div className="skeleton skeleton--card" aria-hidden="true" />;

  const ratio = (key: 'GROSS_MARGIN' | 'CURRENT_RATIO' | 'DEBT_TO_EQUITY') =>
    snapshot.ratios.find((r) => r.key === key)?.current ?? NO_VALUE;

  const items: Array<{ label: string; value: string }> = [
    { label: 'Gross margin (YTD)', value: formatRatio('PERCENT', ratio('GROSS_MARGIN').valueBp) },
    { label: 'Current ratio', value: formatRatio('TIMES', ratio('CURRENT_RATIO').valueBp) },
    { label: 'Debt to equity', value: formatRatio('TIMES', ratio('DEBT_TO_EQUITY').valueBp) },
    { label: 'Working capital', value: formatCents(snapshot.position.current.workingCapitalCents) },
  ];
  if (stock !== null) {
    items.push({ label: 'Stock value', value: `${formatCents(stock.totalValueCents)} ${currency}`.trim() });
  }

  return (
    // On the one-screen layout the items flow down two columns and wrap; any that
    // do not fit wholly wrap into a third column, which is clipped (see RecentActivity).
    <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-3 fit:flex fit:flex-col fit:flex-wrap fit:h-full fit:gap-x-0 fit:overflow-hidden content-start">
      {items.map((item) => (
        <div key={item.label} className="min-w-0 fit:w-1/2 fit:pr-4">
          <dt className="text-xs text-[var(--muted)] truncate">{item.label}</dt>
          <dd className="m-0 mt-0.5 text-lg font-bold tabular-nums truncate">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function entryTotalCents(lines: { debitCents: number }[]): number {
  return lines.reduce((sum, line) => sum + line.debitCents, 0);
}

/**
 * The latest ledger entries, as many as fit whole. On the one-screen layout the
 * list is a wrapping flex column of full-width rows: a row with no room left
 * wraps into a second column, which `overflow-hidden` clips away entirely, so a
 * short screen shows fewer rows rather than half of one. No height is measured.
 */
export function RecentActivity({ entries }: { entries: JournalEntry[] }) {
  if (entries.length === 0) return <p className="m-0 text-sm text-[var(--muted)]">No activity yet.</p>;
  return (
    <ul className="m-0 p-0 list-none flex flex-col fit:flex-wrap fit:h-full -mx-2 min-h-0 overflow-hidden content-start">
      {entries.map((entry) => (
        <li key={entry.id} className="fit:w-full">
          <Link
            to={`/journals/${entry.id}`}
            className="flex items-center gap-3 px-2 py-1.5 rounded-xl no-underline text-[var(--text)] hover:bg-[var(--panel-2)] transition-colors"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-sm truncate">{entry.description ?? '—'}</span>
              <span className="block text-xs text-[var(--muted)]">{formatDate(entry.entryDate)}</span>
            </span>
            <span className="shrink-0 text-sm tabular-nums">{formatCents(entryTotalCents(entry.lines))}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
