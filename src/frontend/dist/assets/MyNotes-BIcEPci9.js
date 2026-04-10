import { g as createLucideIcon, p as useNavigate, u as useBackend, r as reactExports, e as useQuery, j as jsxRuntimeExports, a as BookOpen, L as Link, B as Button, N as ShoppingBag, f as LoadingSkeleton, c as Search, q as Input, E as ExamType, X, A as useQueryClient, C as useMutation, H as ue, K as LoaderCircle } from "./index-4BbHn-HT.js";
import { E as EmptyState } from "./EmptyState-RWUSst46.js";
import { E as ExamBadge } from "./ExamBadge-DREtaqCo.js";
import { S as SubjectBadge, P as PriceTag } from "./SubjectBadge-MAYnXMfQ.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-nyymhFOB.js";
import { T as Textarea } from "./textarea-4hmpMJiv.js";
import { u as useAuthGuard } from "./use-auth-guard-CISAToBl.js";
import { a as EXAM_TYPE_LABELS } from "./types-Bfl-mcFT.js";
import { S as Star } from "./star-DbRRZA8m.js";
import { R as Receipt } from "./receipt-DyM2HwMb.js";
import { C as CircleCheck } from "./circle-check-DDST_jlj.js";
import { M as MessageSquare } from "./message-square-BMiuo3Ry.js";
import "./circle-alert-D5gI4vn9.js";
import "./check-CpYTAZoP.js";
import "./chevron-up-DszzfT-S.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
function formatDate(ts) {
  const ms = Number(ts / 1000000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function StarPicker({
  value,
  onChange,
  disabled = false
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex items-center gap-1 border-none p-0 m-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Star rating selector" }),
    [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "aria-label": `${n} star${n > 1 ? "s" : ""}`,
        disabled,
        onClick: () => onChange(n),
        onMouseEnter: () => setHovered(n),
        onMouseLeave: () => setHovered(0),
        className: "p-0.5 rounded transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Star,
          {
            className: `w-5 h-5 transition-colors ${n <= (hovered || value) ? "fill-accent text-accent" : "text-muted-foreground/30"}`
          }
        )
      },
      n
    ))
  ] });
}
function InlineReviewForm({ noteId, onClose, onSubmitted }) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const [score, setScore] = reactExports.useState(0);
  const [review, setReview] = reactExports.useState("");
  const createRating = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (score === 0) throw new Error("Please select a star rating");
      return actor.createRating({ noteId, score: BigInt(score), review });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ratings", noteId.toString()]
      });
      ue.success("Review submitted! Thank you.");
      onSubmitted();
    },
    onError: (err) => {
      const msg = err instanceof Error ? err.message : "Failed to submit review";
      ue.error(msg);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mt-2 p-3 rounded-lg border border-border bg-muted/30 space-y-3",
      "data-ocid": `review-form-${noteId}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-3.5 h-3.5 text-primary" }),
            "Write a Review"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              "aria-label": "Close review form",
              className: "p-0.5 rounded hover:bg-muted transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 text-muted-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Your rating:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StarPicker,
            {
              value: score,
              onChange: setScore,
              disabled: createRating.isPending
            }
          ),
          score > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-accent", children: [
            score,
            "/5"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            placeholder: "Share your thoughts about this note (optional)…",
            rows: 2,
            value: review,
            onChange: (e) => setReview(e.target.value),
            disabled: createRating.isPending,
            className: "text-xs resize-none",
            "data-ocid": `review-text-${noteId}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            className: "w-full h-8 text-xs bg-primary text-primary-foreground hover:bg-primary/90",
            disabled: score === 0 || createRating.isPending,
            onClick: () => createRating.mutate(),
            "data-ocid": `review-submit-${noteId}`,
            children: createRating.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 mr-1.5 animate-spin" }),
              "Submitting…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 mr-1.5" }),
              "Submit Review"
            ] })
          }
        )
      ]
    }
  );
}
function PurchaseCard({ purchase, note, isNoteLoading }) {
  const [showReviewForm, setShowReviewForm] = reactExports.useState(false);
  const [reviewSubmitted, setReviewSubmitted] = reactExports.useState(false);
  if (isNoteLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 shadow-subtle animate-pulse space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted rounded w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded w-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 bg-muted rounded" })
    ] });
  }
  const title = (note == null ? void 0 : note.title) ?? `Note #${purchase.noteId.toString()}`;
  const subject = (note == null ? void 0 : note.subject) ?? "—";
  const examType = (note == null ? void 0 : note.examType) ?? null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      "data-ocid": `my-notes-card-${purchase.noteId}`,
      className: "group rounded-xl border border-border bg-card shadow-subtle hover:shadow-card transition-smooth hover:-translate-y-0.5 flex flex-col overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            examType !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(ExamBadge, { examType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SubjectBadge, { subject })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 mt-auto text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Purchased ",
                formatDate(purchase.purchasedAt)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-3.5 h-3.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Paid",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PriceTag,
                  {
                    price: purchase.paidAmount,
                    size: "sm",
                    className: "inline"
                  }
                )
              ] })
            ] })
          ] }),
          reviewSubmitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-green-700 dark:text-green-400 font-medium py-1.5 px-2 rounded-lg bg-green-500/10 border border-green-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }),
            "Review submitted — thank you!"
          ] }) : showReviewForm ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            InlineReviewForm,
            {
              noteId: purchase.noteId,
              onClose: () => setShowReviewForm(false),
              onSubmitted: () => {
                setShowReviewForm(false);
                setReviewSubmitted(true);
              }
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowReviewForm(true),
              "data-ocid": `my-notes-write-review-${purchase.noteId}`,
              className: "flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-smooth font-medium py-1.5 px-2 rounded-lg hover:bg-primary/5 border border-dashed border-border hover:border-primary/30",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 shrink-0" }),
                "Rate this note"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 pt-2 border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/viewer/$id", params: { id: purchase.noteId.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium",
            "data-ocid": `my-notes-view-${purchase.noteId}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 mr-1.5" }),
              "View Note"
            ]
          }
        ) }) })
      ]
    }
  );
}
function FiltersBar({
  search,
  onSearch,
  examFilter,
  onExamFilter,
  subjectFilter,
  onSubjectFilter,
  subjects,
  onClear,
  hasFilters
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col sm:flex-row gap-3 mb-6",
      "data-ocid": "my-notes-filters",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search notes…",
              value: search,
              onChange: (e) => onSearch(e.target.value),
              className: "pl-9",
              "data-ocid": "my-notes-search"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: examFilter, onValueChange: onExamFilter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "w-full sm:w-44",
              "data-ocid": "my-notes-exam-filter",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All exam types" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All exam types" }),
            Object.values(ExamType).map((et) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: et, children: EXAM_TYPE_LABELS[et] }, et))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: subjectFilter, onValueChange: onSubjectFilter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "w-full sm:w-40",
              "data-ocid": "my-notes-subject-filter",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All subjects" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All subjects" }),
            subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s))
          ] })
        ] }),
        hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: onClear,
            className: "shrink-0",
            "data-ocid": "my-notes-clear-filters",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 mr-1.5" }),
              "Clear"
            ]
          }
        )
      ]
    }
  );
}
function MyNotesPage() {
  const navigate = useNavigate();
  const { isLoading: authLoading } = useAuthGuard();
  const { actor, isLoading: actorLoading } = useBackend();
  const [search, setSearch] = reactExports.useState("");
  const [examFilter, setExamFilter] = reactExports.useState("all");
  const [subjectFilter, setSubjectFilter] = reactExports.useState("all");
  const { data: purchases = [], isLoading: purchasesLoading } = useQuery({
    queryKey: ["my-purchases"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPurchases();
    },
    enabled: !!actor && !actorLoading
  });
  const noteIds = reactExports.useMemo(() => purchases.map((p) => p.noteId), [purchases]);
  const noteQueries = useQuery({
    queryKey: ["my-purchase-notes", noteIds.map(String).join(",")],
    queryFn: async () => {
      if (!actor || noteIds.length === 0) return [];
      return Promise.all(noteIds.map((id) => actor.getNoteById(id)));
    },
    enabled: !!actor && !actorLoading && noteIds.length > 0
  });
  const notesMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    if (noteQueries.data) {
      for (let i = 0; i < noteIds.length; i++) {
        const nid = noteIds[i];
        if (nid !== void 0) {
          map.set(nid.toString(), noteQueries.data[i] ?? null);
        }
      }
    }
    return map;
  }, [noteIds, noteQueries.data]);
  const subjects = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const n of notesMap.values()) {
      if (n == null ? void 0 : n.subject) set.add(n.subject);
    }
    return Array.from(set).sort();
  }, [notesMap]);
  const filtered = reactExports.useMemo(() => {
    return purchases.filter((p) => {
      var _a, _b;
      const note = notesMap.get(p.noteId.toString());
      const matchSearch = !search || ((_a = note == null ? void 0 : note.title) == null ? void 0 : _a.toLowerCase().includes(search.toLowerCase())) || ((_b = note == null ? void 0 : note.subject) == null ? void 0 : _b.toLowerCase().includes(search.toLowerCase()));
      const matchExam = examFilter === "all" || String(note == null ? void 0 : note.examType) === examFilter;
      const matchSubject = subjectFilter === "all" || (note == null ? void 0 : note.subject) === subjectFilter;
      return matchSearch && matchExam && matchSubject;
    });
  }, [purchases, notesMap, search, examFilter, subjectFilter]);
  const hasFilters = search !== "" || examFilter !== "all" || subjectFilter !== "all";
  const isPageLoading = authLoading || actorLoading || purchasesLoading;
  const handleClearFilters = () => {
    setSearch("");
    setExamFilter("all");
    setSubjectFilter("all");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "h1",
          {
            className: "text-2xl font-display font-bold text-foreground flex items-center gap-2",
            "data-ocid": "my-notes-title",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }) }),
              "My Notes"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Your purchased notes — access and review them anytime." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/marketplace", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "shrink-0",
          "data-ocid": "my-notes-browse-more",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 mr-2" }),
            "Browse Marketplace"
          ]
        }
      ) })
    ] }),
    isPageLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "card", count: 6 }) : purchases.length === 0 ? (
      /* Empty state */
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-card border border-border rounded-2xl shadow-subtle",
          "data-ocid": "my-notes-empty",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              variant: "purchases",
              onAction: () => navigate({ to: "/marketplace" })
            }
          )
        }
      )
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-primary/10 text-primary font-semibold px-2.5 py-0.5 rounded-full text-xs border border-primary/20", children: purchases.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          purchases.length === 1 ? "note" : "notes",
          " purchased"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1 ml-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 text-accent" }),
          'Click "Rate this note" to leave a review'
        ] }),
        hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
          "Showing ",
          filtered.length,
          " of ",
          purchases.length
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FiltersBar,
        {
          search,
          onSearch: setSearch,
          examFilter,
          onExamFilter: setExamFilter,
          subjectFilter,
          onSubjectFilter: setSubjectFilter,
          subjects,
          onClear: handleClearFilters,
          hasFilters
        }
      ),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          variant: "search",
          title: "No notes match your filters",
          description: "Try adjusting the search or filter criteria to find your notes.",
          actionLabel: "Clear Filters",
          onAction: handleClearFilters,
          "data-ocid": "my-notes-filtered-empty"
        }
      ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
          "data-ocid": "my-notes-grid",
          children: filtered.map((purchase) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            PurchaseCard,
            {
              purchase,
              note: notesMap.get(purchase.noteId.toString()),
              isNoteLoading: noteQueries.isLoading
            },
            purchase.id.toString()
          ))
        }
      )
    ] })
  ] });
}
export {
  MyNotesPage
};
