import { useSyncExternalStore } from 'react';
import { todayInShop } from '@/lib/format/date';

const subscribe = () => () => {};

/**
 * Today in the shop's zone, `YYYY-MM-DD`. Pages are built ahead of time, so the server HTML uses
 * the build day; the browser switches to its own day straight after hydration (no mismatch).
 */
export function useShopToday(builtOn: string): string {
  return useSyncExternalStore(
    subscribe,
    () => todayInShop(),
    () => builtOn,
  );
}
