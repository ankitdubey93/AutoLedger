import { Plus } from 'lucide-react';
import Menu from '../ui/Menu';
import { useCan } from '../../context/AuthContext';

/**
 * The single entry point for "start something new" anywhere in the product
 * (an invoice, a bill, a stock item, a journal entry) rather than a
 * scattered button per page. Rendered at the top of the sidebar.
 *
 * Built on the shared `Menu` primitive (arrow keys, focus return,
 * outside-click).
 */
const ITEMS = [
  { label: 'Quote', to: '/quotes/new', permission: 'quotes.edit' },
  { label: 'Sales order', to: '/sales-orders/new', permission: 'sales_orders.edit' },
  { label: 'Invoice', to: '/invoices/new', permission: 'invoices.edit' },
  { label: 'Purchase quote', to: '/purchase-quotes/new', permission: 'purchase_quotes.edit' },
  { label: 'Purchase order', to: '/purchase-orders/new', permission: 'purchase_orders.edit' },
  { label: 'Expense', to: '/expenses/new', permission: 'bills.edit' },
  { label: 'Upload a bill', to: '/inbox', permission: 'capture.process' },
  { label: 'Journal entry', to: '/journals/new', permission: 'journals.create' },
  { label: 'Customer', to: '/customers?new=1', permission: 'customers.manage' },
  { label: 'Vendor', to: '/vendors?new=1', permission: 'vendors.manage' },
  { label: 'Product or service', to: '/products?new=1', permission: 'products.manage' },
  { label: 'Tracked product', to: '/products?new=1&track=1', permission: 'inventory.operate' },
  { label: 'Account', to: '/accounts?new=1', permission: 'accounts.manage' },
];

/**
 * `compact` is the collapsed sidebar's version: a round "+" that opens the same
 * menu beside the rail instead of under a full-width pill.
 */
export default function CreateMenu({ compact = false }: { compact?: boolean }) {
  // Phase 38c — offer only what this member can create; a read-only role sees no "New" button at all.
  const can = useCan();
  const items = ITEMS.filter((item) => can(item.permission)).map(({ label, to }) => ({ label, to }));
  if (items.length === 0) return null;

  if (compact) {
    return (
      <Menu
        panelLabel="Create new"
        heading="Create new"
        placement="right"
        items={items}
        trigger={({ buttonProps }) => (
          <button
            {...buttonProps}
            type="button"
            aria-label="New"
            title="New"
            className="flex size-10 items-center justify-center rounded-full border-0 cursor-pointer bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <Plus size={18} aria-hidden="true" />
          </button>
        )}
      />
    );
  }

  return (
    <Menu
      panelLabel="Create new"
      align="left"
      panelClassName="right-0 w-auto"
      items={items}
      trigger={({ buttonProps }) => (
        <button
          {...buttonProps}
          type="button"
          className="flex w-full items-center justify-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium border-0 cursor-pointer bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
        >
          <Plus size={15} aria-hidden="true" /> New
        </button>
      )}
    />
  );
}
