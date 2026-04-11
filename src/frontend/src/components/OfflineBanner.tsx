import { WifiOff, X } from "lucide-react";
import { useEffect, useState } from "react";

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    function handleOffline() {
      setIsOffline(true);
      setDismissed(false);
    }
    function handleOnline() {
      setIsOffline(false);
      setDismissed(false);
    }

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (!isOffline || dismissed) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      data-ocid="offline-banner"
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-3 bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-elevated"
    >
      <div className="flex items-center gap-2 flex-1 justify-center">
        <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>You are offline. Some features may not be available.</span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss offline banner"
        className="shrink-0 rounded p-0.5 hover:bg-amber-600 transition-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        data-ocid="offline-banner-dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
