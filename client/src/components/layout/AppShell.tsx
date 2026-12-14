import { Outlet } from 'react-router-dom';
import { useOrg } from '../../context/OrgContext';
import AppTopBar from './AppTopBar';
import AppFooter from './AppFooter';
import CommandPalette from './CommandPalette';
import { ShellProvider } from './ShellContext';
import { useIsDashboard } from '../../routes/useIsDashboard';
import { cx } from '../../utils/cx';

/**
 * The one shell every signed-in page renders inside (Phase 33). It replaces
 * the two sibling shells the suite had, PlatformLayout (chooser, account)
 * and AppFrame (one per app). There is one product now, so there is one
 * chrome and no app to resolve from the URL.
 *
 * The sidebar is not rendered here. `WorkspaceLayout` adds it, so the setup
 * wizard can render full width inside the same top bar.
 */
export default function AppShell() {
  const { organization, orgVersion } = useOrg();
  // The dashboard fits the viewport on a big enough screen (the `fit:` variant):
  // the shell becomes exactly one screen tall and the page fills what is left
  // under the top bar and above the footer.
  const dashboard = useIsDashboard();

  return (
    <ShellProvider>
      <div className={cx('min-h-screen flex flex-col bg-[var(--bg)]', dashboard && 'fit:h-dvh fit:min-h-0 fit:overflow-hidden')}>
        <AppTopBar />
        {/*
          Keyed on the active organization: switching tenants remounts the whole
          subtree, so every page refetches instead of briefly showing the previous
          organization's data, and switching into a not-yet-set-up organization
          correctly lands on the setup wizard again. Do not "optimise" it away.
        */}
        <main key={`${organization?.id ?? 'none'}-${orgVersion}`} className="flex-1 min-h-0">
          <Outlet />
        </main>
        {/* On a laptop-height screen the dashboard needs the footer's 3.5rem; Documents and Settings are in the sidebar too. */}
        <AppFooter className={dashboard ? 'short:hidden' : undefined} />
        <CommandPalette />
      </div>
    </ShellProvider>
  );
}
