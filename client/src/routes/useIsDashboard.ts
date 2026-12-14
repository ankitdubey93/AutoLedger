import { useMatch } from 'react-router-dom';

/**
 * True on the dashboard (`/`). The dashboard is the one page laid out to the
 * viewport: the shell gives it the full width and a fixed height so it fits on
 * one screen. Every other page keeps the normal capped, scrolling layout.
 */
export function useIsDashboard(): boolean {
  return useMatch({ path: '/', end: true }) !== null;
}
