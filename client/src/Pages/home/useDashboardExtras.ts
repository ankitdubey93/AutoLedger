import { useEffect, useState } from 'react';
import {
  fetchStockSettings,
  fetchStockSummary,
  getBusinessSnapshot,
  getOnboardingChecklist,
  listCaptureReviewQueue,
  type BusinessSnapshot,
  type OnboardingChecklistItem,
  type StockSummary,
} from '../../services/fetchServices';

/**
 * Everything on the dashboard that is not `GET /reports/dashboard`: the
 * business snapshot's ratios, the bill inbox count, inventory, and setup
 * progress. Each is its own request and each fails on its own: a failure
 * leaves that field `null` and the dashboard simply shows less, the same rule
 * the separate panels these replaced (BusinessHealthTiles, InboxSummaryCard,
 * InventoryOverview, SetupChecklist) each followed.
 *
 * `stock` is `null` both while loading and when inventory is not set up, since
 * inventory is optional and an organization without it has nothing to show.
 */
export interface DashboardExtras {
  snapshot: BusinessSnapshot | null;
  snapshotFailed: boolean;
  inboxWaiting: number | null;
  stock: StockSummary | null;
  setup: OnboardingChecklistItem[] | null;
}

export function useDashboardExtras(): DashboardExtras {
  const [snapshot, setSnapshot] = useState<BusinessSnapshot | null>(null);
  const [snapshotFailed, setSnapshotFailed] = useState(false);
  const [inboxWaiting, setInboxWaiting] = useState<number | null>(null);
  const [stock, setStock] = useState<StockSummary | null>(null);
  const [setup, setSetup] = useState<OnboardingChecklistItem[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const live = () => !signal.aborted;

    getBusinessSnapshot()
      .then((res) => {
        if (live()) setSnapshot(res);
      })
      .catch(() => {
        if (live()) setSnapshotFailed(true);
      });

    listCaptureReviewQueue({ limit: 1 }, signal)
      .then((res) => {
        if (live() && typeof res.totalCount === 'number') setInboxWaiting(res.totalCount);
      })
      .catch(() => undefined);

    fetchStockSettings(signal)
      .then(async (res) => {
        if (!live() || !res.settings.configured) return;
        const summary = await fetchStockSummary(signal);
        if (live()) setStock(summary.summary);
      })
      .catch(() => undefined);

    getOnboardingChecklist(signal)
      .then((res) => {
        // Defensive: an unexpected shape must not crash the dashboard.
        if (live() && Array.isArray(res.items)) setSetup(res.items);
      })
      .catch(() => undefined);

    return () => controller.abort();
  }, []);

  return { snapshot, snapshotFailed, inboxWaiting, stock, setup };
}
