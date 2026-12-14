import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthProvider } from '../context/AuthContext';
import { OrgProvider } from '../context/OrgContext';
import DashboardPage from '../Pages/home/DashboardPage';
import type { BusinessSnapshot, DashboardSummary } from '../services/fetchServices';
import { permissionsFor } from './helpers/permissions';

/**
 * The one-screen dashboard. `DashboardPage` depends on `OrgContext` (for the
 * organization name) and `fetchServices` directly; `LedgerSettingsContext` is
 * absent, so `useRegion()` reads GENERIC and the BAS row never appears. It
 * needs a `MemoryRouter`: every tile, panel link and attention row is a
 * `<Link>`. Recharts draws nothing in jsdom (no size), so the chart and the
 * aging bars are checked through their visually hidden tables.
 */

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

const session = {
  success: true,
  user: {
    id: 'u1',
    name: 'Ada',
    email: 'ada@example.com',
    emailVerified: false,
    createdAt: new Date().toISOString(),
  },
  organization: { id: 'o1', name: 'Acme', slug: 'acme', baseCurrency: 'USD', createdAt: new Date().toISOString() },
  role: 'OWNER',
  permissions: permissionsFor('OWNER'),
  memberships: [
    { orgId: 'o1', orgName: 'Acme', orgSlug: 'acme', role: 'OWNER', roleName: 'OWNER', joinedAt: new Date().toISOString() },
  ],
  accessTokenExpiresAt: new Date(Date.now() + 900_000).toISOString(),
};

function baseDashboard(overrides: Partial<DashboardSummary> = {}): DashboardSummary {
  return {
    asOf: '2026-06-01',
    fiscalYear: { startDate: '2026-01-01', endDate: '2026-12-31', label: 'FY 2026' },
    position: {
      assetsCents: 0,
      liabilitiesCents: 0,
      equityCents: 0,
      currentEarningsCents: 0,
      cashCents: null,
      equationHolds: true,
    },
    performance: {
      yearToDate: { revenueCents: 0, expenseCents: 0, netIncomeCents: 0 },
      currentMonth: { revenueCents: 0, expenseCents: 0, netIncomeCents: 0 },
    },
    activity: { entryCountYtd: 0, recentEntries: [] },
    integrity: { totalDebitCents: 0, totalCreditCents: 0, isBalanced: true },
    trend: Array.from({ length: 6 }, (_, i) => ({
      month: `2026-0${String(i + 1)}`,
      revenueCents: 0,
      expenseCents: 0,
    })),
    receivables: {
      outstandingCents: 0,
      overdueCents: 0,
      draftCount: 0,
      draftCents: 0,
      buckets: emptyBuckets(),
    },
    payables: {
      outstandingCents: 0,
      overdueCents: 0,
      draftCount: 0,
      draftCents: 0,
      awaitingReviewCount: 0,
      awaitingReviewCents: 0,
      buckets: emptyBuckets(),
    },
    ...overrides,
  };
}

function emptyBuckets(): DashboardSummary['receivables']['buckets'] {
  return [
    { bucket: 'CURRENT', label: 'Current', amountCents: 0, documentCount: 0 },
    { bucket: 'D1_30', label: '1–30 days', amountCents: 0, documentCount: 0 },
    { bucket: 'D31_60', label: '31–60 days', amountCents: 0, documentCount: 0 },
    { bucket: 'D61_90', label: '61–90 days', amountCents: 0, documentCount: 0 },
    { bucket: 'D90_PLUS', label: '90+ days', amountCents: 0, documentCount: 0 },
  ];
}

/** Phase 47 — a minimal business snapshot; the tiles read the current ratios and working capital. */
const businessSnapshot: BusinessSnapshot = {
  period: { from: '2026-01-01', to: '2026-06-01' },
  priorPeriod: { from: '2025-07-02', to: '2025-12-31' },
  performance: {
    current: { revenueCents: 300000, costOfSalesCents: 120000, grossProfitCents: 180000, operatingExpensesCents: 100000, netIncomeCents: 80000 },
    prior: { revenueCents: 0, costOfSalesCents: 0, grossProfitCents: 0, operatingExpensesCents: 0, netIncomeCents: 0 },
  },
  position: {
    current: {
      asOf: '2026-06-01',
      currentAssetsCents: 700000,
      nonCurrentAssetsCents: 500000,
      totalAssetsCents: 1200000,
      currentLiabilitiesCents: 120000,
      nonCurrentLiabilitiesCents: 400000,
      totalLiabilitiesCents: 520000,
      netWorthCents: 680000,
      workingCapitalCents: 580000,
    },
    prior: {
      asOf: '2025-12-31',
      currentAssetsCents: 0,
      nonCurrentAssetsCents: 0,
      totalAssetsCents: 0,
      currentLiabilitiesCents: 0,
      nonCurrentLiabilitiesCents: 0,
      totalLiabilitiesCents: 0,
      netWorthCents: 0,
      workingCapitalCents: 0,
    },
  },
  ratios: [
    { key: 'GROSS_MARGIN', label: 'Gross margin', kind: 'PERCENT', current: { valueBp: 6000, reason: null }, prior: { valueBp: null, reason: 'DENOMINATOR_ZERO' } },
    { key: 'CURRENT_RATIO', label: 'Current ratio', kind: 'TIMES', current: { valueBp: 58333, reason: null }, prior: { valueBp: null, reason: 'DENOMINATOR_ZERO' } },
    { key: 'DEBT_RATIO', label: 'Debt ratio', kind: 'PERCENT', current: { valueBp: 4333, reason: null }, prior: { valueBp: null, reason: 'DENOMINATOR_ZERO' } },
    { key: 'DEBT_TO_EQUITY', label: 'Debt to equity', kind: 'TIMES', current: { valueBp: 7647, reason: null }, prior: { valueBp: null, reason: 'DENOMINATOR_ZERO' } },
    { key: 'WORKING_CAPITAL_TO_TOTAL_ASSETS', label: 'Working capital to total assets', kind: 'PERCENT', current: { valueBp: 4833, reason: null }, prior: { valueBp: null, reason: 'DENOMINATOR_ZERO' } },
    { key: 'FIXED_ASSETS_TO_NET_WORTH', label: 'Fixed assets to net worth', kind: 'TIMES', current: { valueBp: 7353, reason: null }, prior: { valueBp: null, reason: 'DENOMINATOR_ZERO' } },
    { key: 'CURRENT_LIABILITIES_TO_NET_WORTH', label: 'Current liabilities to net worth', kind: 'PERCENT', current: { valueBp: 1765, reason: null }, prior: { valueBp: null, reason: 'DENOMINATOR_ZERO' } },
  ],
  receivables: { asOf: '2026-06-01', buckets: emptyBuckets(), totalOutstandingCents: 0, totalOverdueCents: 0 },
  payables: { asOf: '2026-06-01', buckets: emptyBuckets(), totalOutstandingCents: 0, totalOverdueCents: 0 },
  trend: [],
};

let fetchMock: ReturnType<typeof vi.fn>;

function mockRoutes(dashboard: DashboardSummary, extra: (url: string) => Response | undefined = () => undefined) {
  fetchMock.mockImplementation((input: RequestInfo | URL) => {
    const url = typeof input === 'string' ? input : input.toString();
    const handled = extra(url);
    if (handled !== undefined) return Promise.resolve(handled);
    if (url.includes('/auth/check')) return Promise.resolve(jsonResponse(200, session));
    if (url.includes('/api/v1/reports/dashboard')) {
      return Promise.resolve(jsonResponse(200, { success: true, ...dashboard }));
    }
    if (url.includes('/api/v1/reports/business-snapshot')) {
      return Promise.resolve(jsonResponse(200, { success: true, ...businessSnapshot }));
    }
    return Promise.resolve(jsonResponse(404, { success: false, error: `unhandled in test: ${url}` }));
  });
}

beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <AuthProvider>
        <OrgProvider>
          <DashboardPage />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

function reviewQueue(totalCount: number) {
  return jsonResponse(200, { success: true, count: 0, totalCount, currentPage: 1, totalPages: 1, entries: [] });
}

function money(receivable: Partial<DashboardSummary['receivables']>, payable: Partial<DashboardSummary['payables']> = {}) {
  const base = baseDashboard();
  return { receivables: { ...base.receivables, ...receivable }, payables: { ...base.payables, ...payable } };
}

describe('DashboardPage — headline figures', () => {
  it('shows cash, net income, owed to you and you owe in major units, each linking to its detail', async () => {
    mockRoutes(
      baseDashboard({
        position: { ...baseDashboard().position, cashCents: 1_500_000 },
        performance: {
          yearToDate: { revenueCents: 300_000, expenseCents: 220_000, netIncomeCents: 80_000 },
          currentMonth: { revenueCents: 0, expenseCents: 0, netIncomeCents: 12_345 },
        },
        ...money({ outstandingCents: 150_000, overdueCents: 50_000 }, { outstandingCents: 60_000, overdueCents: 0 }),
      }),
    );
    renderDashboard();

    const cash = await screen.findByRole('link', { name: /cash in the bank/i });
    expect(cash).toHaveTextContent('15,000.00');
    expect(cash).toHaveAttribute('href', '/trial-balance?type=Asset');

    const net = screen.getByRole('link', { name: /net income, year to date/i });
    expect(net).toHaveTextContent('800.00');
    expect(net).toHaveTextContent('This month 123.45');
    expect(net).toHaveAttribute('href', '/reports/profit-and-loss');

    const owed = screen.getByRole('link', { name: /owed to you/i });
    expect(owed).toHaveTextContent('1,500.00');
    expect(owed).toHaveTextContent('500.00 overdue');
    expect(owed).toHaveAttribute('href', '/invoices?status=ISSUED&settlement=OUTSTANDING');

    const owe = screen.getByRole('link', { name: /you owe/i });
    expect(owe).toHaveTextContent('600.00');
    expect(owe).toHaveTextContent('Nothing overdue');
  });

  it('renders a placeholder and caption when no cash account is configured', async () => {
    mockRoutes(baseDashboard());
    renderDashboard();

    const cash = await screen.findByRole('link', { name: /cash in the bank/i });
    expect(cash).toHaveTextContent('—');
    expect(cash).toHaveTextContent(/no cash account configured/i);
    expect(cash).toHaveAttribute('href', '/settings/general');
  });
});

describe('DashboardPage — books status', () => {
  it('says the books balance when they do', async () => {
    mockRoutes(baseDashboard());
    renderDashboard();

    expect(await screen.findByRole('status')).toHaveTextContent('Books balanced');
  });

  it('shows how far out the books are when debits and credits differ', async () => {
    mockRoutes(baseDashboard({ integrity: { totalDebitCents: 500, totalCreditCents: 400, isBalanced: false } }));
    renderDashboard();

    expect(await screen.findByRole('status')).toHaveTextContent(/not balanced — out by 1\.00/i);
  });

  it('warns when the balance sheet equation does not hold', async () => {
    mockRoutes(baseDashboard({ position: { ...baseDashboard().position, equationHolds: false } }));
    renderDashboard();

    expect(await screen.findByRole('status')).toHaveTextContent(/balance sheet does not balance/i);
  });
});

describe('DashboardPage — trend and aging', () => {
  it('carries all six months of revenue, expenses and net profit', async () => {
    const trend = baseDashboard().trend.map((point, i) => ({ ...point, revenueCents: (i + 1) * 10_000, expenseCents: 5_000 }));
    mockRoutes(baseDashboard({ trend }));
    renderDashboard();

    const table = await screen.findByRole('table', { name: 'Revenue and expenses for the last 6 months' });
    const rows = within(table).getAllByRole('row');
    expect(rows).toHaveLength(7); // header + six months
    expect(rows[1]).toHaveTextContent(/Jan\s*100\.00\s*50\.00\s*50\.00/);
    expect(rows[6]).toHaveTextContent(/Jun\s*600\.00\s*50\.00\s*550\.00/);
  });

  it('shows receivables and payables by age, with the overdue share', async () => {
    const receivableBuckets = emptyBuckets().map((b) => (b.bucket === 'D31_60' ? { ...b, amountCents: 40_000 } : b));
    const payableBuckets = emptyBuckets().map((b) => (b.bucket === 'CURRENT' ? { ...b, amountCents: 9_000 } : b));
    mockRoutes(
      baseDashboard(
        money(
          { outstandingCents: 40_000, overdueCents: 40_000, buckets: receivableBuckets },
          { outstandingCents: 9_000, buckets: payableBuckets },
        ),
      ),
    );
    renderDashboard();

    const panel = await screen.findByRole('region', { name: 'Aging' });
    expect(panel).toHaveTextContent('400.00 overdue');
    const table = within(panel).getByRole('table', { name: 'Receivables and payables by age' });
    const rows = within(table).getAllByRole('row');
    expect(rows[1]).toHaveTextContent(/Current\s*0\.00\s*90\.00/);
    expect(rows[3]).toHaveTextContent(/31–60 days\s*400\.00\s*0\.00/);
  });
});

describe('DashboardPage — needs attention', () => {
  it('lists what to act on, most urgent first, each linking to its filtered list', async () => {
    mockRoutes(
      baseDashboard(
        money(
          { outstandingCents: 50_000, overdueCents: 50_000, draftCount: 1 },
          { outstandingCents: 30_000, overdueCents: 10_000, awaitingReviewCount: 2, awaitingReviewCents: 12_000 },
        ),
      ),
    );
    renderDashboard();

    const panel = await screen.findByRole('region', { name: 'Needs attention' });
    const links = within(panel).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/invoices?status=ISSUED&settlement=OVERDUE',
      '/expenses?status=POSTED&settlement=OVERDUE',
      '/expenses?status=AWAITING_APPROVAL',
      '/expenses?status=POSTED&settlement=OUTSTANDING',
      '/invoices?status=DRAFT',
    ]);
    expect(links[0]).toHaveTextContent('Overdue invoices500.00 USD');
    expect(links[2]).toHaveTextContent('2 expenses · 120.00 USD');
    expect(links[3]).toHaveTextContent('Expenses coming due200.00 USD');
  });

  it('says everything is caught up when nothing needs doing', async () => {
    mockRoutes(baseDashboard());
    renderDashboard();

    const panel = await screen.findByRole('region', { name: 'Needs attention' });
    expect(panel).toHaveTextContent("You're all caught up");
  });

  it('adds bills waiting in the inbox, low stock and unfinished setup', async () => {
    mockRoutes(baseDashboard(), (url) => {
      if (url.includes('/review-queue')) return reviewQueue(3);
      if (url.includes('/api/v1/inventory/settings')) {
        return jsonResponse(200, { success: true, settings: { configured: true, industryProfile: 'RETAIL', suggestedProfile: 'RETAIL' } });
      }
      if (url.includes('/api/v1/inventory/summary')) {
        return jsonResponse(200, {
          success: true,
          summary: { activeItemCount: 4, totalValueCents: 250_000, lowStockItemCount: 1, expiringLotCount: 0, locationCount: 2 },
        });
      }
      if (url.includes('/onboarding')) {
        return jsonResponse(200, {
          success: true,
          count: 2,
          items: [
            { module: 'ledger-core', status: 'COMPLETED' },
            { module: 'stock', status: 'IN_PROGRESS' },
          ],
        });
      }
      return undefined;
    });
    renderDashboard();

    const panel = await screen.findByRole('region', { name: 'Needs attention' });
    expect(await within(panel).findByRole('link', { name: /bills to review in the inbox/i })).toHaveAttribute('href', '/inbox/review');
    expect(within(panel).getByRole('link', { name: /bills to review/i })).toHaveTextContent('3 bills');
    expect(await within(panel).findByRole('link', { name: /low stock/i })).toHaveAttribute('href', '/inventory/items');
    expect(await within(panel).findByRole('link', { name: /set up inventory/i })).toHaveAttribute('href', '/inventory/setup');
    expect(within(panel).queryByText(/accounting setup/i)).not.toBeInTheDocument();
    // Stock value joins business health once inventory is set up.
    expect(await screen.findByText('2,500.00 USD')).toBeInTheDocument();
  });

  it('shows no inventory figures when inventory is not set up', async () => {
    mockRoutes(baseDashboard(), (url) => {
      if (url.includes('/api/v1/inventory/settings')) {
        return jsonResponse(200, { success: true, settings: { configured: false, industryProfile: null, suggestedProfile: 'RETAIL' } });
      }
      return undefined;
    });
    renderDashboard();

    await screen.findByText('5.83×');
    expect(screen.queryByText('Stock value')).not.toBeInTheDocument();
    expect(screen.queryByText('Low stock')).not.toBeInTheDocument();
  });
});

describe('DashboardPage — business health', () => {
  it('shows the snapshot ratios and links to the full snapshot', async () => {
    mockRoutes(baseDashboard());
    renderDashboard();

    const panel = await screen.findByRole('region', { name: 'Business health' });
    expect(await within(panel).findByText('5.83×')).toBeInTheDocument();
    expect(within(panel).getByText('60.00%')).toBeInTheDocument();
    expect(within(panel).getByText('5,800.00')).toBeInTheDocument();
    expect(within(panel).getByRole('link', { name: /snapshot/i })).toHaveAttribute('href', '/reports/business-snapshot');
  });

  it('says so, and keeps the rest of the dashboard, when the snapshot fails', async () => {
    mockRoutes(baseDashboard(), (url) =>
      url.includes('/business-snapshot') ? jsonResponse(500, { success: false, error: 'boom' }) : undefined,
    );
    renderDashboard();

    expect(await screen.findByText('Business health is unavailable right now.')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Needs attention' })).toBeInTheDocument();
  });
});
