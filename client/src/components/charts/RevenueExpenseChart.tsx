import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TrendPoint } from '../../services/fetchServices';
import { formatCents } from '../../utils/money';

/**
 * The dashboard's revenue and expenses for the trailing six months, with net
 * profit as a line. It fills whatever height its parent gives it (the
 * dashboard's grid cell), which is why the wrapper is `h-full` rather than a
 * fixed pixel height like the report-page charts.
 *
 * Revenue and expenses are the ledger's (accrual) figures from
 * `GET /reports/dashboard`'s `trend`, not cash movements, so the dashboard
 * labels them that way. Amounts stay integer cents until `formatCents`.
 *
 * The SVG is `aria-hidden`; the visually hidden table carries every number for
 * a screen reader (and for tests, since jsdom gives ResponsiveContainer no
 * size to draw into).
 */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function monthLabel(month: string): string {
  const index = Number(month.split('-')[1]) - 1;
  return MONTHS[index] ?? month;
}

/** Axis ticks in thousands, so a narrow axis never truncates "125,000.00". */
function compactCents(cents: number): string {
  const major = cents / 100;
  if (Math.abs(major) >= 1_000_000) return `${(major / 1_000_000).toFixed(1)}m`;
  if (Math.abs(major) >= 1_000) return `${Math.round(major / 1_000)}k`;
  return String(Math.round(major));
}

export default function RevenueExpenseChart({ points }: { points: TrendPoint[] }) {
  const data = points.map((point) => ({
    month: monthLabel(point.month),
    revenueCents: point.revenueCents,
    expenseCents: point.expenseCents,
    netCents: point.revenueCents - point.expenseCents,
  }));

  return (
    <figure className="m-0 h-full min-h-0 flex flex-col">
      <div aria-hidden="true" className="flex-1 min-h-[10rem] fit:min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -12 }} barGap={4}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--muted)', fontSize: 12 }} stroke="var(--border)" tickLine={false} />
            <YAxis
              tick={{ fill: 'var(--muted)', fontSize: 12 }}
              stroke="var(--border)"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => compactCents(v)}
            />
            <Tooltip
              cursor={{ fill: 'var(--panel-2)' }}
              formatter={(value) => formatCents(Number(value))}
              contentStyle={{
                background: 'var(--panel)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                color: 'var(--text)',
                fontSize: 13,
              }}
            />
            <Bar dataKey="revenueCents" name="Revenue" fill="var(--good-bright)" radius={[6, 6, 0, 0]} maxBarSize={36} />
            <Bar dataKey="expenseCents" name="Expenses" fill="var(--coral)" radius={[6, 6, 0, 0]} maxBarSize={36} />
            <Line dataKey="netCents" name="Net profit" stroke="var(--accent)" strokeWidth={2} dot={{ r: 3 }} type="monotone" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <table className="visually-hidden">
        <caption>Revenue and expenses for the last 6 months</caption>
        <thead>
          <tr>
            <th>Month</th>
            <th>Revenue</th>
            <th>Expenses</th>
            <th>Net profit</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={points[index]?.month ?? row.month}>
              <td>{row.month}</td>
              <td>{formatCents(row.revenueCents)}</td>
              <td>{formatCents(row.expenseCents)}</td>
              <td>{formatCents(row.netCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
