import { g as createLucideIcon, O as useParams, p as useNavigate, u as useBackend, z as useInternetIdentity, r as reactExports, e as useQuery, j as jsxRuntimeExports, f as LoadingSkeleton, B as Button, b as Lock, L as Link, a as BookOpen } from "./index-4BbHn-HT.js";
import { u as useAuthGuard } from "./use-auth-guard-CISAToBl.js";
import { A as ArrowLeft } from "./arrow-left-KOxjJZ2z.js";
import { T as TriangleAlert } from "./triangle-alert-BST9ZyS6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
function useAntiCapture() {
  reactExports.useEffect(() => {
    var _a;
    if ((_a = navigator.mediaDevices) == null ? void 0 : _a.getDisplayMedia) {
      navigator.mediaDevices.getDisplayMedia = () => {
        const err = new DOMException(
          "Screen capture is disabled for protected content.",
          "SecurityError"
        );
        return Promise.reject(err);
      };
    }
    const blocked = /* @__PURE__ */ new Set(["PrintScreen"]);
    const onKeydown = (e) => {
      if (blocked.has(e.code)) {
        e.preventDefault();
        return;
      }
      if (e.ctrlKey && (e.key === "p" || e.key === "s")) {
        e.preventDefault();
        return;
      }
      if (e.metaKey && e.shiftKey && (e.key === "3" || e.key === "4")) {
        e.preventDefault();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === "c" || e.key === "x")) {
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", onKeydown);
    return () => document.removeEventListener("keydown", onKeydown);
  }, []);
}
function useSessionTimeout(onTimeout, minutes = 30) {
  const timer = reactExports.useRef(null);
  const reset = reactExports.useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(onTimeout, minutes * 60 * 1e3);
  }, [onTimeout, minutes]);
  reactExports.useEffect(() => {
    reset();
    const EVENTS = [
      "mousemove",
      "keydown",
      "scroll",
      "click",
      "touchstart"
    ];
    for (const ev of EVENTS) window.addEventListener(ev, reset);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      for (const ev of EVENTS) window.removeEventListener(ev, reset);
    };
  }, [reset]);
}
const WATERMARK_CELLS = Array.from(
  { length: 8 },
  (_, row) => Array.from({ length: 5 }, (__, col) => ({
    row,
    col,
    key: `wm-${row}-${col}`
  }))
).flat();
function WatermarkOverlay({
  username,
  principalId
}) {
  const stamp = reactExports.useMemo(
    () => (/* @__PURE__ */ new Date()).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }),
    []
  );
  const text = `${username} | ID: ${principalId} | ${stamp}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": "true",
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 40,
        pointerEvents: "none",
        overflow: "hidden"
      },
      children: WATERMARK_CELLS.map(({ key, row, col }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: {
            position: "absolute",
            top: `${row * 14 + 3}%`,
            left: `${col * 22 - 4}%`,
            transform: "rotate(-30deg)",
            fontSize: "10px",
            fontFamily: "var(--font-body, sans-serif)",
            color: "oklch(0.45 0.18 265 / 0.08)",
            whiteSpace: "nowrap",
            userSelect: "none",
            letterSpacing: "0.04em"
          },
          children: text
        },
        key
      ))
    }
  );
}
function ProtectionBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2.5 px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-amber-800",
      style: { zIndex: 50 },
      "data-ocid": "viewer-protection-banner",
      role: "alert",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium leading-snug", children: "This content is protected and monitored. Unauthorized copying or sharing is strictly prohibited." })
      ]
    }
  );
}
function AccessDenied({ id }) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "viewer-access-denied",
      className: "flex flex-col items-center justify-center min-h-[70vh] gap-6 p-8 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-10 h-10 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground", children: "Access Denied" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "You haven't purchased this note yet. Please purchase it to gain full, protected access." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/marketplace" }),
              "data-ocid": "viewer-denied-browse",
              children: "Browse Marketplace"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "bg-accent text-accent-foreground hover:bg-accent/90",
              onClick: () => navigate({ to: "/note/$id", params: { id } }),
              "data-ocid": "viewer-buy-cta",
              children: "Purchase This Note"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/my-notes",
            className: "text-sm text-primary underline-offset-4 hover:underline",
            "data-ocid": "viewer-denied-my-notes",
            children: "← Back to My Notes"
          }
        )
      ]
    }
  );
}
function ViewerHeader({ note }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "header",
    {
      className: "sticky top-0 z-50 bg-card border-b border-border shadow-subtle",
      "data-ocid": "viewer-header",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-3 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mr-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-foreground hidden sm:block", children: "Notes4study" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-5 bg-border hidden sm:block" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/my-notes",
            className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors shrink-0",
            "data-ocid": "viewer-back-link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "My Notes" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 ml-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-sm font-semibold text-foreground truncate leading-tight", children: note.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: note.subject })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1.5 text-xs font-medium text-secondary bg-secondary/10 px-2.5 py-1 rounded-full border border-secondary/20 shrink-0",
            "data-ocid": "viewer-protected-badge",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block", children: "Protected" })
            ]
          }
        )
      ] })
    }
  );
}
function NoteViewerPage() {
  const { id } = useParams({ from: "/viewer/$id" });
  const navigate = useNavigate();
  const { isLoading: authLoading } = useAuthGuard();
  const { actor, isLoading: actorLoading } = useBackend();
  const { identity } = useInternetIdentity();
  const noteId = BigInt(id);
  const principalText = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? "anonymous";
  const username = principalText.slice(0, 12);
  useAntiCapture();
  useSessionTimeout(
    reactExports.useCallback(() => navigate({ to: "/login" }), [navigate]),
    30
  );
  const { data: canView, isLoading: checkingAccess } = useQuery({
    queryKey: ["can-view", id],
    queryFn: async () => {
      if (!actor) return false;
      return actor.canViewNote(noteId);
    },
    enabled: !!actor && !actorLoading
  });
  const { data: note, isLoading: noteLoading } = useQuery({
    queryKey: ["note-viewer", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNoteById(noteId);
    },
    enabled: !!actor && !actorLoading && canView === true
  });
  const isLoading = authLoading || actorLoading || checkingAccess || noteLoading;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 max-w-4xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "detail" }) });
  }
  if (!canView) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AccessDenied, { id });
  }
  if (!note) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] gap-4 p-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-8 h-8 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground", children: "Note Unavailable" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "The note content could not be loaded. Please try again later." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          onClick: () => navigate({ to: "/my-notes" }),
          "data-ocid": "viewer-unavailable-back",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
            "Back to My Notes"
          ]
        }
      )
    ] });
  }
  const fileUrl = note.fileId.getDirectURL();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "viewer-root",
      className: "flex flex-col min-h-screen bg-muted/20",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        MozUserSelect: "none"
      },
      onContextMenu: (e) => e.preventDefault(),
      onDragStart: (e) => e.preventDefault(),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ViewerHeader, { note }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectionBanner, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(WatermarkOverlay, { username, principalId: principalText }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "main",
          {
            className: "flex-1 p-3 md:p-6",
            "data-ocid": "viewer-content-area",
            style: { pointerEvents: "auto" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl px-4 py-3 mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 shadow-subtle", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [
                  "Subject:",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-foreground", children: note.subject })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [
                  "Exam:",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-foreground", children: String(note.examType) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto italic", children: "View-only · No download" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "relative rounded-xl overflow-hidden border border-border shadow-card",
                  onDragStart: (e) => e.preventDefault(),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "iframe",
                    {
                      src: `${fileUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`,
                      className: "w-full",
                      style: { height: "calc(100vh - 13rem)" },
                      title: note.title,
                      sandbox: "allow-same-origin allow-scripts",
                      "data-ocid": "viewer-iframe",
                      onDragStart: (e) => e.preventDefault()
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-3 select-none", children: "🔒 This content is protected. Downloading, printing, and screenshots are disabled." })
            ] })
          }
        )
      ]
    }
  );
}
export {
  NoteViewerPage
};
