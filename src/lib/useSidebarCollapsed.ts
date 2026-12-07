import { useSyncExternalStore } from "react";

const KEY = "paygrid_sidebar_collapsed";
const EVENT = "paygrid:sidebar-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === "true";
  } catch {
    return false;
  }
}

export function useSidebarCollapsed() {
  const collapsed = useSyncExternalStore(subscribe, read, () => false);

  const setCollapsed = (next: boolean) => {
    try {
      localStorage.setItem(KEY, String(next));
    } catch {
      // storage unavailable: the change just will not persist
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return [collapsed, setCollapsed] as const;
}
