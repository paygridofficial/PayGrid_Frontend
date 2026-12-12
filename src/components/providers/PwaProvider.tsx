"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Share, WifiOff, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "paygrid-install-dismissed";

/* ---------- small external stores (keeps server and client renders identical) ---------- */
const subscribeOnline = (cb: () => void) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};
const useIsOnline = () =>
  useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);

const noopSubscribe = () => () => {};
const usePlatform = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => {
      const ua = navigator.userAgent;
      const isIos =
        /iphone|ipad|ipod/i.test(ua) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true;
      return `${isIos ? "ios" : "other"}:${standalone ? "standalone" : "browser"}`;
    },
    () => "other:standalone", // nothing is shown during the server render
  );

const readDismissed = () => {
  try {
    return localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
};

export default function PwaProvider() {
  const online = useIsOnline();
  const platform = usePlatform();
  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(() =>
    typeof window === "undefined" ? true : readDismissed(),
  );

  const [isIos, mode] = platform.split(":");
  const isStandalone = mode === "standalone";

  // Register the service worker (production only, so development never serves stale files)
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((reg) => reg.unregister()))
        .catch(() => {});
      return;
    }

    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch(() => {});
  }, []);

  // Android / desktop Chrome and Edge: capture the install prompt
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstallEvent(null);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice.catch(() => null);
    setInstallEvent(null);
  };

  const showInstall = !isStandalone && !dismissed && Boolean(installEvent);
  const showIosHint = !isStandalone && !dismissed && isIos === "ios";

  return (
    <>
      {!online && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-0 top-0 z-110 flex items-center justify-center gap-2 bg-charcoal px-4 py-2 text-xs font-semibold text-warm-ivory"
        >
          <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
          You&apos;re offline. Some things won&apos;t work until you reconnect.
        </div>
      )}

      {(showInstall || showIosHint) && (
        <div
          role="dialog"
          aria-label="Install PayGrid"
          className="fixed inset-x-3 bottom-20 z-90 mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-soft-mint/40 bg-deep-teal p-4 text-warm-ivory shadow-2xl lg:bottom-6 lg:left-auto lg:mx-0"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-mint/20 text-soft-mint">
            {showInstall ? (
              <Download className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Share className="h-5 w-5" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm font-bold">Install PayGrid</p>
            {showInstall ? (
              <>
                <p className="mt-0.5 text-xs leading-relaxed text-pale-sage/85">
                  Add PayGrid to your home screen for faster access, like a real app.
                </p>
                <button
                  type="button"
                  onClick={install}
                  className="mt-3 rounded-xl bg-soft-mint px-4 py-2 text-xs font-bold text-deep-teal transition-colors hover:bg-pale-sage"
                >
                  Install app
                </button>
              </>
            ) : (
              <p className="mt-0.5 text-xs leading-relaxed text-pale-sage/85">
                Tap the <strong>Share</strong> button in Safari, then choose{" "}
                <strong>Add to Home Screen</strong>.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss install message"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-pale-sage/75 transition-colors hover:bg-ocean-teal/50 hover:text-warm-ivory"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
