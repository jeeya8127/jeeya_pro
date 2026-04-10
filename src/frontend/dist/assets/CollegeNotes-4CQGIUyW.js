import { u as useBackend, r as reactExports, e as useQuery, j as jsxRuntimeExports, G as GraduationCap, a as BookOpen, c as Search, q as Input, L as Link, B as Button, D as Skeleton } from "./index-4BbHn-HT.js";
import { E as EmptyState } from "./EmptyState-RWUSst46.js";
import { A as ArrowRight } from "./arrow-right-CdOAc3Ff.js";
import "./circle-alert-D5gI4vn9.js";
function CollegeCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-3 shadow-subtle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-lg flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full rounded-lg mt-1" })
  ] });
}
function CollegeCardSkeletonGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CollegeCardSkeleton, {}, `college-skel-${i + 1}`)) });
}
function CollegeCard({ collegeName, noteCount }) {
  const encodedName = encodeURIComponent(collegeName);
  const initials = collegeName.split(/\s+/).slice(0, 2).map((w) => {
    var _a;
    return ((_a = w[0]) == null ? void 0 : _a.toUpperCase()) ?? "";
  }).join("");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group rounded-xl border border-border bg-card p-5 flex flex-col gap-3 shadow-subtle hover:shadow-md hover:border-primary/30 transition-all duration-200",
      "data-ocid": "college-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-primary font-display leading-none", children: initials || /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "font-semibold font-display text-foreground text-base leading-tight truncate",
                title: collegeName,
                children: collegeName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: noteCount === 0 ? "No notes yet" : noteCount === 1 ? "1 note available" : `${noteCount} notes available` })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/college-notes/$collegeName",
            params: { collegeName: encodedName },
            "data-ocid": "college-card-browse-link",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-200",
                children: [
                  "Browse Notes",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1.5 h-3.5 w-3.5" })
                ]
              }
            )
          }
        )
      ]
    }
  );
}
function CollegeNotesPage() {
  const { actor, isLoading: actorLoading } = useBackend();
  const [search, setSearch] = reactExports.useState("");
  const { data: colleges, isLoading: collegesLoading } = useQuery({
    queryKey: ["colleges"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getColleges();
    },
    enabled: !!actor && !actorLoading
  });
  const { data: noteCounts, isLoading: countsLoading } = useQuery({
    queryKey: ["college-note-counts", colleges],
    queryFn: async () => {
      if (!actor || !colleges || colleges.length === 0) return {};
      const entries = await Promise.all(
        colleges.map(async (college) => {
          const notes = await actor.listNotes({ collegeName: college });
          return [college, notes.length];
        })
      );
      return Object.fromEntries(entries);
    },
    enabled: !!actor && !actorLoading && !!colleges && colleges.length > 0
  });
  const isLoading = actorLoading || collegesLoading;
  const filteredColleges = reactExports.useMemo(() => {
    if (!colleges) return [];
    if (!search.trim()) return colleges;
    const q = search.toLowerCase();
    return colleges.filter((c) => c.toLowerCase().includes(q));
  }, [colleges, search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 pb-10", "data-ocid": "college-notes-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground leading-tight", children: "College Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Find notes from your college or school" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2 self-start sm:self-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5 flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          isLoading ? "…" : (colleges == null ? void 0 : colleges.length) ?? 0,
          " college",
          (colleges == null ? void 0 : colleges.length) !== 1 ? "s" : "",
          " listed"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "college-search-input", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search colleges by name…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-9"
        }
      )
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(CollegeCardSkeletonGrid, {}),
    !isLoading && (colleges == null ? void 0 : colleges.length) === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: "custom",
        title: "No colleges listed yet",
        description: "Be the first to upload college notes!",
        actionLabel: "Start Selling Notes",
        onAction: () => {
          window.location.href = "/seller-dashboard";
        },
        "data-ocid": "college-notes-empty"
      }
    ),
    !isLoading && colleges && colleges.length > 0 && filteredColleges.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: "search",
        title: "No colleges match your search",
        description: `No results for "${search}". Try a different name.`,
        actionLabel: "Clear Search",
        onAction: () => setSearch(""),
        "data-ocid": "college-notes-search-empty"
      }
    ),
    !isLoading && filteredColleges.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
        "data-ocid": "college-notes-grid",
        children: filteredColleges.map((college) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          CollegeCard,
          {
            collegeName: college,
            noteCount: countsLoading ? 0 : (noteCounts == null ? void 0 : noteCounts[college]) ?? 0
          },
          college
        ))
      }
    )
  ] });
}
export {
  CollegeNotesPage
};
