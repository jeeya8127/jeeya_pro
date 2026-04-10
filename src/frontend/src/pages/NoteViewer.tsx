import type { NotePublic } from "@/backend";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useBackend } from "@/hooks/use-backend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Lock,
  ShieldAlert,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef } from "react";

// ─── Anti-capture hook ────────────────────────────────────────────────────────
function useAntiCapture() {
  useEffect(() => {
    // Block Screen Capture API
    if (navigator.mediaDevices?.getDisplayMedia) {
      navigator.mediaDevices.getDisplayMedia = () => {
        const err = new DOMException(
          "Screen capture is disabled for protected content.",
          "SecurityError",
        );
        return Promise.reject(err);
      };
    }

    const blocked = new Set(["PrintScreen"]);

    const onKeydown = (e: KeyboardEvent) => {
      if (blocked.has(e.code)) {
        e.preventDefault();
        return;
      }
      // Block Print & Save
      if (e.ctrlKey && (e.key === "p" || e.key === "s")) {
        e.preventDefault();
        return;
      }
      // Block macOS screenshot shortcuts
      if (e.metaKey && e.shiftKey && (e.key === "3" || e.key === "4")) {
        e.preventDefault();
        return;
      }
      // Block Copy & Cut
      if ((e.ctrlKey || e.metaKey) && (e.key === "c" || e.key === "x")) {
        e.preventDefault();
      }
    };

    document.addEventListener("keydown", onKeydown);
    return () => document.removeEventListener("keydown", onKeydown);
  }, []);
}

// ─── Session timeout hook ─────────────────────────────────────────────────────
function useSessionTimeout(onTimeout: () => void, minutes = 30) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(onTimeout, minutes * 60 * 1000);
  }, [onTimeout, minutes]);

  useEffect(() => {
    reset();
    const EVENTS = [
      "mousemove",
      "keydown",
      "scroll",
      "click",
      "touchstart",
    ] as const;
    for (const ev of EVENTS) window.addEventListener(ev, reset);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      for (const ev of EVENTS) window.removeEventListener(ev, reset);
    };
  }, [reset]);
}

// ─── Watermark grid ────────────────────────────────────────────────────────────
const WATERMARK_CELLS = Array.from({ length: 8 }, (_, row) =>
  Array.from({ length: 5 }, (__, col) => ({
    row,
    col,
    key: `wm-${row}-${col}`,
  })),
).flat();

function WatermarkOverlay({
  username,
  principalId,
}: {
  username: string;
  principalId: string;
}) {
  const stamp = useMemo(
    () =>
      new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    [],
  );
  const text = `${username} | ID: ${principalId} | ${stamp}`;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 40,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {WATERMARK_CELLS.map(({ key, row, col }) => (
        <div
          key={key}
          style={{
            position: "absolute",
            top: `${row * 14 + 3}%`,
            left: `${col * 22 - 4}%`,
            transform: "rotate(-30deg)",
            fontSize: "10px",
            fontFamily: "var(--font-body, sans-serif)",
            color: "oklch(0.45 0.18 265 / 0.08)",
            whiteSpace: "nowrap",
            userSelect: "none",
            letterSpacing: "0.04em",
          }}
        >
          {text}
        </div>
      ))}
    </div>
  );
}

// ─── Protection notice banner ─────────────────────────────────────────────────
function ProtectionBanner() {
  return (
    <div
      className="flex items-center gap-2.5 px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-amber-800"
      style={{ zIndex: 50 }}
      data-ocid="viewer-protection-banner"
      role="alert"
    >
      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
      <p className="text-xs font-medium leading-snug">
        This content is protected and monitored. Unauthorized copying or sharing
        is strictly prohibited.
      </p>
    </div>
  );
}

// ─── Access denied screen ─────────────────────────────────────────────────────
function AccessDenied({ id }: { id: string }) {
  const navigate = useNavigate();
  return (
    <div
      data-ocid="viewer-access-denied"
      className="flex flex-col items-center justify-center min-h-[70vh] gap-6 p-8 text-center"
    >
      <div className="w-20 h-20 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center shadow-subtle">
        <Lock className="w-10 h-10 text-destructive" />
      </div>
      <div className="space-y-2 max-w-md">
        <h2 className="text-2xl font-display font-bold text-foreground">
          Access Denied
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          You haven't purchased this note yet. Please purchase it to gain full,
          protected access.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/marketplace" })}
          data-ocid="viewer-denied-browse"
        >
          Browse Marketplace
        </Button>
        <Button
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={() => navigate({ to: "/note/$id", params: { id } })}
          data-ocid="viewer-buy-cta"
        >
          Purchase This Note
        </Button>
      </div>
      <Link
        to="/my-notes"
        className="text-sm text-primary underline-offset-4 hover:underline"
        data-ocid="viewer-denied-my-notes"
      >
        ← Back to My Notes
      </Link>
    </div>
  );
}

// ─── Viewer header ────────────────────────────────────────────────────────────
function ViewerHeader({ note }: { note: NotePublic }) {
  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle"
      data-ocid="viewer-header"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <div className="flex items-center gap-2 mr-2 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-sm text-foreground hidden sm:block">
            Notes4study
          </span>
        </div>

        <div className="w-px h-5 bg-border hidden sm:block" />

        <Link
          to="/my-notes"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors shrink-0"
          data-ocid="viewer-back-link"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>My Notes</span>
        </Link>

        <div className="flex-1 min-w-0 ml-2">
          <h1 className="text-sm font-semibold text-foreground truncate leading-tight">
            {note.title}
          </h1>
          <p className="text-xs text-muted-foreground truncate">
            {note.subject}
          </p>
        </div>

        <div
          className="flex items-center gap-1.5 text-xs font-medium text-secondary bg-secondary/10 px-2.5 py-1 rounded-full border border-secondary/20 shrink-0"
          data-ocid="viewer-protected-badge"
        >
          <Lock className="w-3 h-3" />
          <span className="hidden sm:block">Protected</span>
        </div>
      </div>
    </header>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function NoteViewerPage() {
  const { id } = useParams({ from: "/viewer/$id" });
  const navigate = useNavigate();
  const { isLoading: authLoading } = useAuthGuard();
  const { actor, isLoading: actorLoading } = useBackend();
  const { identity } = useInternetIdentity();

  const noteId = BigInt(id);
  const principalText = identity?.getPrincipal().toText() ?? "anonymous";
  const username = principalText.slice(0, 12);

  useAntiCapture();
  useSessionTimeout(
    useCallback(() => navigate({ to: "/login" }), [navigate]),
    30,
  );

  const { data: canView, isLoading: checkingAccess } = useQuery({
    queryKey: ["can-view", id],
    queryFn: async () => {
      if (!actor) return false;
      return actor.canViewNote(noteId);
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: note, isLoading: noteLoading } = useQuery({
    queryKey: ["note-viewer", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNoteById(noteId);
    },
    enabled: !!actor && !actorLoading && canView === true,
  });

  const isLoading =
    authLoading || actorLoading || checkingAccess || noteLoading;

  if (isLoading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <LoadingSkeleton variant="detail" />
      </div>
    );
  }

  if (!canView) {
    return <AccessDenied id={id} />;
  }

  if (!note) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center">
          <ShieldAlert className="w-8 h-8 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-display font-bold text-foreground">
          Note Unavailable
        </h2>
        <p className="text-muted-foreground max-w-sm">
          The note content could not be loaded. Please try again later.
        </p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/my-notes" })}
          data-ocid="viewer-unavailable-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to My Notes
        </Button>
      </div>
    );
  }

  const fileUrl = note.fileId.getDirectURL();

  return (
    <div
      data-ocid="viewer-root"
      className="flex flex-col min-h-screen bg-muted/20"
      style={
        {
          userSelect: "none",
          WebkitUserSelect: "none",
          MozUserSelect: "none",
        } as React.CSSProperties
      }
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <ViewerHeader note={note} />
      <ProtectionBanner />
      <WatermarkOverlay username={username} principalId={principalText} />

      <main
        className="flex-1 p-3 md:p-6"
        data-ocid="viewer-content-area"
        style={{ pointerEvents: "auto" }}
      >
        <div className="max-w-5xl mx-auto">
          {/* Note meta bar */}
          <div className="bg-card border border-border rounded-xl px-4 py-3 mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 shadow-subtle">
            <span className="text-xs font-medium text-muted-foreground">
              Subject:
              <span className="ml-1 text-foreground">{note.subject}</span>
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              Exam:
              <span className="ml-1 text-foreground">
                {String(note.examType)}
              </span>
            </span>
            <span className="text-xs text-muted-foreground ml-auto italic">
              View-only · No download
            </span>
          </div>

          {/* Sandboxed iframe viewer */}
          <div
            className="relative rounded-xl overflow-hidden border border-border shadow-card"
            onDragStart={(e) => e.preventDefault()}
          >
            <iframe
              src={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
              className="w-full"
              style={{ height: "calc(100vh - 13rem)" }}
              title={note.title}
              sandbox="allow-same-origin allow-scripts"
              data-ocid="viewer-iframe"
              onDragStart={(e) => e.preventDefault()}
            />
          </div>

          <p className="text-center text-xs text-muted-foreground mt-3 select-none">
            🔒 This content is protected. Downloading, printing, and screenshots
            are disabled.
          </p>
        </div>
      </main>
    </div>
  );
}
