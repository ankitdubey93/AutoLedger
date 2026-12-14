import { useEffect, useState } from 'react';
import { listBas } from '../../services/fetchServices';
import { useCan } from '../../context/AuthContext';
import { useRegion } from '../../context/LedgerSettingsContext';
import { orgToday } from '../../utils/date';

export interface NextBas {
  dueDate: string;
  to: string;
  overdue: boolean;
}

/**
 * Phase 49d — the next BAS deadline, for an Australian organization whose
 * member may see BAS. `null` for everyone else, while loading, and on failure:
 * the dashboard shows it as one "Needs attention" row and stands on its own
 * without it (the BAS page reports its own errors).
 */
export function useNextBas(): NextBas | null {
  const region = useRegion();
  const can = useCan();
  const visible = region === 'AU' && can('bas.view');
  const [next, setNext] = useState<NextBas | null>(null);

  useEffect(() => {
    if (!visible) return;
    let ignore = false;
    listBas()
      .then((res) => {
        if (ignore) return;
        const today = orgToday();
        const open = res.returns.filter((r) => r.status !== 'LODGED').map((r) => ({ dueDate: r.dueDate, to: `/bas/${r.id}` }));
        // A period still running has nothing to lodge yet, so it isn't a deadline.
        const unstarted = res.suggested.filter((p) => p.end < today).map((p) => ({ dueDate: p.dueDate, to: '/bas' }));
        const [first] = [...open, ...unstarted].sort((a, b) => (a.dueDate < b.dueDate ? -1 : 1));
        setNext(first === undefined ? null : { ...first, overdue: first.dueDate < today });
      })
      .catch(() => undefined);
    return () => {
      ignore = true;
    };
  }, [visible]);

  return visible ? next : null;
}
