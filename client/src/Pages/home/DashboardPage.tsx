import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CircleAlert, CreditCard, HandCoins, LayoutDashboard, TrendingDown, TrendingUp } from 'lucide-react';
import { useOrg } from '../../context/OrgContext';
import { useRegion } from '../../context/LedgerSettingsContext';
import { visibleNavGroups } from '../../components/layout/nav';
import { getLedgerDashboard, type DashboardSummary } from '../../services/fetchServices';
import { formatCents } from '../../utils/money';
import PageHeader from '../../components/ui/PageHeader';
import RevenueExpenseChart from '../../components/charts/RevenueExpenseChart';
import AttentionList, { buildAttentionRows } from './AttentionList';
import { AgingSummary, CashTile, HealthSummary, KpiTile, Panel, RecentActivity } from './DashboardPanels';
import { useDashboardExtras } from './useDashboardExtras';
import { useNextBas } from '../bas/useNextBas';

/**
 * The product's home page: one screen, no scrolling, on any desktop or laptop
 * (the `fit:` variant, ≥64rem wide and ≥40rem tall). Below that it stacks and
 * scrolls like any other page.
 *
 * It answers three questions and nothing else, the same core a small-business
 * owner gets from Xero's homepage:
 *   1. Where do I stand? — four headline tiles: cash, net income, owed to you,
 *      you owe.
 *   2. How is it trending? — revenue and expenses for six months; receivables
 *      and payables by age; four health ratios.
 *   3. What do I do next? — "Needs attention", most urgent first, each row a
 *      link to the filtered list where it gets done.
 *
 * Everything that used to sit below the fold (assets/liabilities/equity, the
 * accounting equation, inventory movements, the "debits equal credits"
 * banner) lives on its own report page; the panels link there. Every figure is
 * still aggregated from raw `ledger_lines` on each request — the same "no
 * summary table" rule `TrialBalancePage` states for its own report.
 */

/**
 * Phase 38c — the home page for a member whose role does not include
 * "View dashboard and reports" (a custom "Invoice clerk", say). The full
 * dashboard's one request would be refused, so instead of an error they get
 * a start page linking to the sections their role can open.
 */
function RoleHome() {
  const { organization, roleName, can } = useOrg();
  const region = useRegion();
  const sections = visibleNavGroups(can, region).flatMap((group) => group.items).filter((item) => item.to !== '/');
  return (
    <section className="flex flex-col gap-5">
      <PageHeader
        as="h2"
        icon={LayoutDashboard}
        title={organization?.name ?? 'Welcome'}
        subtitle={roleName === null ? undefined : `Your role: ${roleName}`}
      />
      <div className="card">
        <h3 className="m-0 mb-3 section-title">Where you can go</h3>
        {sections.length === 0 ? (
          <p className="muted m-0">Your role does not include any sections yet. Ask an owner or admin for access.</p>
        ) : (
          <ul className="m-0 p-0 list-none grid gap-2 sm:grid-cols-2">
            {sections.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="flex items-center gap-2 no-underline">
                  <item.icon size={15} aria-hidden="true" /> {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const { can } = useOrg();
  return can('reports.view') ? <FullDashboard /> : <RoleHome />;
}

/**
 * One small pill instead of two full-width banners: the books balance (debits
 * equal credits, and assets equal liabilities plus equity) or they do not.
 */
function BooksStatus({ dashboard }: { dashboard: DashboardSummary }) {
  const { integrity, position } = dashboard;
  if (integrity.isBalanced && position.equationHolds) {
    return (
      <span role="status" className="status-pill status-pill--good">
        <CheckCircle2 size={14} aria-hidden="true" /> Books balanced
      </span>
    );
  }
  const message = !integrity.isBalanced
    ? `Books are not balanced — out by ${formatCents(Math.abs(integrity.totalDebitCents - integrity.totalCreditCents))}`
    : 'Balance sheet does not balance — run the integrity check';
  return (
    <span role="status" className="status-pill status-pill--danger">
      <CircleAlert size={14} aria-hidden="true" /> {message}
    </span>
  );
}

function FullDashboard() {
  const { organization } = useOrg();
  const currency = organization?.baseCurrency ?? '';
  const [dashboard, setDashboard] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const extras = useDashboardExtras();
  const nextBas = useNextBas();

  useEffect(() => {
    let ignore = false;

    getLedgerDashboard()
      .then((res) => {
        if (!ignore) setDashboard(res);
      })
      .catch((err: unknown) => {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Could not load the dashboard');
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (error !== null) {
    return <p className="status status--bad">{error}</p>;
  }

  if (dashboard === null) {
    return (
      <div aria-busy="true" className="flex flex-col gap-3">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--card" />
        <span className="visually-hidden">Loading dashboard…</span>
      </div>
    );
  }

  const { position, performance, activity, trend, fiscalYear, receivables, payables } = dashboard;
  const attention = buildAttentionRows({
    receivables,
    payables,
    currency,
    inboxWaiting: extras.inboxWaiting,
    stock: extras.stock,
    setup: extras.setup,
    nextBas,
  });
  const netYtd = performance.yearToDate.netIncomeCents;
  const trendRevenue = trend.reduce((sum, point) => sum + point.revenueCents, 0);
  const trendExpenses = trend.reduce((sum, point) => sum + point.expenseCents, 0);

  return (
    <section className="flex flex-col gap-4 short:gap-3 fit:flex-1 fit:min-h-0">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-baseline gap-3 min-w-0">
          <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(1.375rem,2vw,1.75rem)] font-bold tracking-tight truncate">
            {organization?.name ?? 'Dashboard'}
          </h2>
          <span className="text-sm text-[var(--muted)] whitespace-nowrap">{fiscalYear.label}</span>
        </div>
        <BooksStatus dashboard={dashboard} />
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 short:gap-3">
        <CashTile cashCents={position.cashCents} currency={currency} asOf={dashboard.asOf} />
        <KpiTile
          label="Net income, year to date"
          icon={netYtd < 0 ? TrendingDown : TrendingUp}
          tone={netYtd < 0 ? 'tone-bad' : 'tone-good'}
          value={formatCents(netYtd)}
          detail={`This month ${formatCents(performance.currentMonth.netIncomeCents)}`}
          to="/reports/profit-and-loss"
        />
        <KpiTile
          label="Owed to you"
          icon={HandCoins}
          tone="tone-accent"
          value={formatCents(receivables.outstandingCents)}
          detail={
            receivables.overdueCents > 0 ? (
              <span className="text-[var(--bad)] font-semibold">{formatCents(receivables.overdueCents)} overdue</span>
            ) : (
              'Nothing overdue'
            )
          }
          to="/invoices?status=ISSUED&settlement=OUTSTANDING"
        />
        <KpiTile
          label="You owe"
          icon={CreditCard}
          tone="tone-coral"
          value={formatCents(payables.outstandingCents)}
          detail={
            payables.overdueCents > 0 ? (
              <span className="text-[var(--bad)] font-semibold">{formatCents(payables.overdueCents)} overdue</span>
            ) : (
              'Nothing overdue'
            )
          }
          to="/expenses?status=POSTED&settlement=OUTSTANDING"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 fit:flex-1 fit:min-h-0 fit:grid-rows-[minmax(0,1.25fr)_minmax(0,1fr)] short:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] short:gap-3">
        <Panel
          title="Revenue & expenses, last 6 months"
          className="lg:col-span-8"
          aside={
            // The legend doubles as the six-month totals.
            <span className="ml-auto hidden sm:flex items-center gap-4 min-w-0 overflow-hidden text-xs text-[var(--muted)] tabular-nums whitespace-nowrap">
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-2.5 rounded-sm bg-[var(--good-bright)]" /> Revenue<span className="hidden 2xl:inline"> {formatCents(trendRevenue)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-2.5 rounded-sm bg-[var(--coral)]" /> Expenses<span className="hidden 2xl:inline"> {formatCents(trendExpenses)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="w-3 h-0.5 rounded-full bg-[var(--accent)]" /> Net<span className="hidden 2xl:inline"> {formatCents(trendRevenue - trendExpenses)}</span>
              </span>
            </span>
          }
          link={{ label: 'P&L', to: '/reports/profit-and-loss' }}
        >
          <RevenueExpenseChart points={trend} />
        </Panel>

        <Panel title="Needs attention" className="lg:col-span-4">
          <AttentionList rows={attention} />
        </Panel>

        <Panel title="Aging" className="lg:col-span-4" link={{ label: 'Aged receivables', to: '/reports/aged-receivables' }}>
          <AgingSummary receivables={receivables.buckets} payables={payables.buckets} />
        </Panel>

        <Panel title="Business health" className="lg:col-span-4" link={{ label: 'Snapshot', to: '/reports/business-snapshot' }}>
          <HealthSummary snapshot={extras.snapshot} failed={extras.snapshotFailed} stock={extras.stock} currency={currency} />
        </Panel>

        <Panel title="Recent activity" className="lg:col-span-4" link={{ label: 'General journal', to: '/reports/general-journal' }}>
          <RecentActivity entries={activity.recentEntries} />
        </Panel>
      </div>
    </section>
  );
}
