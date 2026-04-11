import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";
import { useEffect, useState } from "react";

// Extend Window interface for beforeinstallprompt event
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISSED_KEY = "notes4study-pwa-dismissed";

export function PwaInstallBanner() {
  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Don't show if user already dismissed
    if (localStorage.getItem(DISMISSED_KEY)) return;

    // Already running as a standalone PWA
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
      // Small delay so it doesn't flash immediately on page load
      setTimeout(() => setVisible(true), 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    const { outcome } = await installEvent.userChoice;
    if (outcome === "accepted") setVisible(false);
    setInstallEvent(null);
  };

  const handleDismiss = () => {
    localStorage.setItem(DISMISSED_KEY, "1");
    setVisible(false);
  };

  if (!visible || !installEvent) return null;

  return (
    <div
      data-ocid="pwa-install-banner"
      className="
        fixed z-50 bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm
        md:bottom-auto md:top-20 md:left-auto md:right-4 md:translate-x-0 md:w-80
        bg-gradient-to-r from-blue-600 to-purple-600
        rounded-xl shadow-2xl overflow-hidden
        animate-in slide-in-from-bottom-4 fade-in duration-300
      "
      role="banner"
      aria-label="Install Notes4study app"
    >
      <div className="flex items-start gap-3 p-4">
        {/* Icon */}
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
          <span className="text-white font-bold text-sm">N4S</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm leading-tight">
            Install Notes4study
          </p>
          <p className="text-white/80 text-xs mt-0.5 leading-snug">
            Add to your home screen for quick access to your notes
          </p>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-3">
            <Button
              size="sm"
              type="button"
              onClick={handleInstall}
              data-ocid="pwa-install-btn"
              className="h-7 px-3 text-xs font-semibold bg-white text-blue-700 hover:bg-white/90 border-0 shadow-none"
            >
              <Download className="w-3 h-3 mr-1.5" />
              Install
            </Button>
            <button
              type="button"
              onClick={handleDismiss}
              data-ocid="pwa-dismiss-btn"
              className="text-white/70 hover:text-white text-xs underline underline-offset-2 transition-colors"
            >
              Not now
            </button>
          </div>
        </div>

        {/* Close */}
        <button
          type="button"
          onClick={handleDismiss}
          className="flex-shrink-0 text-white/60 hover:text-white transition-colors -mt-0.5"
          aria-label="Dismiss install prompt"
          data-ocid="pwa-close-btn"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
