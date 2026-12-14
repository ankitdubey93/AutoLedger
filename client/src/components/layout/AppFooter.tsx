import { Link } from 'react-router-dom';
import { cx } from '../../utils/cx';

/** A slim footer under every signed-in page. `className` lets the shell hide it on the dashboard on a short screen. */
export default function AppFooter({ className }: { className?: string | undefined }) {
  const year = new Date().getFullYear();
  return (
    <footer className={cx('no-print mt-auto px-4 md:px-7 py-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]', className)}>
      <span>© {year} AutoLedger</span>
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline">
          <kbd className="border border-[var(--border)] rounded px-1 py-0.5">⌘K</kbd> search ·{' '}
          <kbd className="border border-[var(--border)] rounded px-1 py-0.5">⌘B</kbd> sidebar
        </span>
        <Link to="/documents" className="text-[var(--muted)] hover:text-[var(--text)] transition-colors">
          Documents
        </Link>
        <Link to="/settings" className="text-[var(--muted)] hover:text-[var(--text)] transition-colors">
          Settings
        </Link>
      </div>
    </footer>
  );
}
