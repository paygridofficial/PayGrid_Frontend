import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useSessionStorageValue(key: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      if (!key) return null;
      try {
        return sessionStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
}
