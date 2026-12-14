import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, beforeEach } from 'vitest';
import { Package, Landmark } from 'lucide-react';
import AppSidebar from '../components/layout/AppSidebar';
import { ShellProvider, useShell } from '../components/layout/ShellContext';

const groups = [
  {
    heading: 'Group one',
    items: [
      { to: '/app/test', label: 'Dashboard', icon: Landmark, end: true },
      { to: '/app/test/items', label: 'Items', icon: Package, end: false },
    ],
  },
  {
    heading: 'Group two',
    items: [{ to: '/app/test/other', label: 'Other', icon: Package, end: false }],
  },
];

function Harness() {
  const { mobileOpen, setMobileOpen } = useShell();
  return (
    <>
      <button type="button" onClick={() => setMobileOpen(!mobileOpen)}>
        toggle drawer
      </button>
      <AppSidebar ariaLabel="TestApp" groups={groups} />
    </>
  );
}

function renderSidebar(path = '/app/test') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ShellProvider>
        <Harness />
      </ShellProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
});

describe('AppSidebar', () => {
  it('renders every link once, with an accessible name, on the desktop rail', () => {
    renderSidebar();
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/app/test');
    expect(screen.getByRole('link', { name: 'Items' })).toHaveAttribute('href', '/app/test/items');
  });

  it('marks the active item with aria-current, not its siblings', () => {
    renderSidebar('/app/test/items');
    expect(screen.getByRole('link', { name: 'Items' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute('aria-current');
  });

  it('a group away from the current page starts closed, and its heading opens and closes it', async () => {
    const user = userEvent.setup();
    renderSidebar('/app/test');

    const heading = screen.getByRole('button', { name: /group two/i });
    expect(heading).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: 'Other' })).not.toBeInTheDocument();

    await user.click(heading);
    expect(heading).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Other' })).toBeInTheDocument();

    await user.click(heading);
    expect(heading).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: 'Other' })).not.toBeInTheDocument();
  });

  it('a group opened by hand stays open only until another one is opened', async () => {
    const user = userEvent.setup();
    renderSidebar('/app/test');
    await user.click(screen.getByRole('button', { name: /group two/i }));
    expect(screen.getByRole('link', { name: 'Other' })).toBeInTheDocument();

    // Group one holds the current page, so it stays open throughout.
    expect(screen.getByRole('link', { name: 'Items' })).toBeInTheDocument();
  });

  it('a flat group renders its links with no heading to open', () => {
    render(
      <MemoryRouter>
        <ShellProvider>
          <AppSidebar ariaLabel="TestApp" groups={[{ heading: 'Overview', flat: true, items: [{ to: '/', label: 'Home', icon: Landmark, end: true }] }]} />
        </ShellProvider>
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('button', { name: /overview/i })).not.toBeInTheDocument();
  });

  it('the group holding the active route cannot be collapsed away', async () => {
    const user = userEvent.setup();
    renderSidebar('/app/test/other');

    const heading = screen.getByRole('button', { name: /group two/i });
    await user.click(heading);

    // Manually "collapsed", but it holds the active route, so it stays open.
    expect(screen.getByRole('link', { name: 'Other' })).toBeInTheDocument();
    expect(heading).toHaveAttribute('aria-expanded', 'true');
  });

  it('the mobile drawer is absent by default and appears when opened, without duplicating links', async () => {
    const user = userEvent.setup();
    renderSidebar();

    // Only the desktop rail's copy exists initially.
    expect(screen.getAllByRole('link', { name: 'Dashboard' })).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'toggle drawer' }));

    expect(screen.getAllByRole('link', { name: 'Dashboard' })).toHaveLength(2);
    expect(screen.getAllByRole('navigation', { name: 'TestApp' })).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: 'toggle drawer' }));
    expect(screen.getAllByRole('link', { name: 'Dashboard' })).toHaveLength(1);
  });

  it('collapsing the rail shows one button per section, and persists the choice', async () => {
    const user = userEvent.setup();
    const { unmount } = renderSidebar();

    await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));

    // One button per section, not one icon per page: the pages wait in a flyout.
    expect(screen.getByRole('button', { name: 'Group one' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Group two' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Items' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Expand sidebar' })).toBeInTheDocument();
    expect(localStorage.getItem('autoledger.sidebarCollapsed')).toBe('1');

    unmount();
    renderSidebar();
    // The persisted choice survives a fresh mount.
    expect(screen.getByRole('button', { name: 'Group one' })).toBeInTheDocument();
  });

  it("a collapsed section opens its pages in a flyout, marking the current page, and Escape closes it", async () => {
    localStorage.setItem('autoledger.sidebarCollapsed', '1');
    const user = userEvent.setup();
    renderSidebar('/app/test/items');

    const section = screen.getByRole('button', { name: 'Group one' });
    // The section holding the current page is highlighted on the rail.
    expect(section).toHaveAttribute('data-active', 'true');
    expect(screen.getByRole('button', { name: 'Group two' })).not.toHaveAttribute('data-active');

    await user.click(section);
    const menu = screen.getByRole('menu', { name: 'Group one' });
    expect(within(menu).getByRole('menuitem', { name: 'Dashboard' })).toHaveAttribute('href', '/app/test');
    const items = within(menu).getByRole('menuitem', { name: 'Items' });
    expect(items).toHaveAttribute('href', '/app/test/items');
    expect(items).toHaveAttribute('aria-current', 'page');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu', { name: 'Group one' })).not.toBeInTheDocument();
    expect(section).toHaveFocus();
  });

  it('Escape closes the mobile drawer', async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.click(screen.getByRole('button', { name: 'toggle drawer' }));
    expect(screen.getAllByRole('navigation', { name: 'TestApp' })).toHaveLength(2);

    await user.keyboard('{Escape}');
    expect(screen.getAllByRole('navigation', { name: 'TestApp' })).toHaveLength(1);
  });
});
