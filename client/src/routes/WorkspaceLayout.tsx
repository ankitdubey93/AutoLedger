import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import OnboardingBanner from '../Pages/home/OnboardingBanner';
import VerifyEmailBanner from '../components/layout/VerifyEmailBanner';
import { prefersMotion } from '../utils/motion';
import { cx } from '../utils/cx';
import { useIsDashboard } from './useIsDashboard';

/**
 * Sidebar plus page: every product page renders inside this.
 *
 * Each navigation replays one entrance on the page container. The Web Animations
 * API rather than a `key` on the container because a key would remount the page,
 * throwing away its state and refetching its data just to animate it. It leaves
 * nothing behind on the element, and a layout effect starts it before the browser
 * paints the new page in its final position.
 */
export default function WorkspaceLayout({ showBanner = false }: { showBanner?: boolean }) {
  const { pathname } = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!prefersMotion()) return;
    pageRef.current?.animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  }, [pathname]);

  // The dashboard uses the full width and, on a big enough screen (`fit:`), exactly
  // the height left under the top bar: the page column becomes a flex column so a
  // banner above the dashboard takes its own height and the dashboard the rest.
  // Every other page keeps a readable cap and is centred, so leftover width on a
  // wide screen is split evenly instead of piling up on the right.
  const dashboard = useIsDashboard();

  return (
    <div className={cx('flex flex-col md:flex-row md:gap-8 px-4 md:px-7', dashboard && 'fit:h-full fit:min-h-0')}>
      <Sidebar />
      <div
        ref={pageRef}
        className={cx(
          'min-w-0 flex-1',
          dashboard ? 'py-6 md:py-6 fit:flex fit:flex-col fit:min-h-0 fit:pt-5 fit:pb-3' : 'py-6 md:py-8 max-w-[90rem] mx-auto',
        )}
      >
        <VerifyEmailBanner />
        {showBanner && <OnboardingBanner />}
        <Outlet />
      </div>
    </div>
  );
}
