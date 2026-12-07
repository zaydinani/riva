'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { OwnerIntent } from '@/lib/owners/ownerIntent';

type OwnerIntentValue = { intent: OwnerIntent; setIntent: (intent: OwnerIntent) => void };

const OwnerIntentContext = createContext<OwnerIntentValue | null>(null);

/**
 * Shares the owner's choice (sell, rent out, short stays) between the How it works switch and
 * the valuation form: choosing in one updates the other.
 */
export function OwnerIntentProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<OwnerIntent>('sell');
  const value = useMemo(() => ({ intent, setIntent }), [intent]);
  return <OwnerIntentContext.Provider value={value}>{children}</OwnerIntentContext.Provider>;
}

/** The shared choice; outside a provider it stays on "sell" and changes are kept locally. */
export function useOwnerIntent(): OwnerIntentValue {
  const shared = useContext(OwnerIntentContext);
  const [intent, setIntent] = useState<OwnerIntent>('sell');
  return shared ?? { intent, setIntent };
}
