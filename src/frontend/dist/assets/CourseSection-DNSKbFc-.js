import { Y as useParams, p as useNavigate, E as ExamType, u as useBackend, r as reactExports, e as useQuery, j as jsxRuntimeExports, L as Link, C as ChevronRight, G as GraduationCap, B as Button, c as Search, q as Input, X, a as BookOpen } from "./index-ND3BQj-c.js";
import { N as NoteCard } from "./NoteCard-CN09sLE4.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-K6sxxN-G.js";
import { S as Slider } from "./slider-BguVvwvT.js";
import { a as EXAM_TYPE_LABELS, b as EXAM_TYPE_COLORS } from "./types-CKl132l6.js";
import { A as ArrowLeft } from "./arrow-left-Cu4QtR54.js";
import { P as Plus } from "./plus-DvIpYzVv.js";
import "./badge-u0iYKme4.js";
import "./ExamBadge-DWxeoPYp.js";
import "./SubjectBadge-DrIi7hYZ.js";
import "./TrustBadge-Bjtb2deT.js";
import "./user-check-xbgl0bgM.js";
import "./shield-IzpjypLe.js";
import "./triangle-alert-BvxJvXTl.js";
import "./star-BPDByswT.js";
import "./eye-B-pemwe0.js";
import "./clock-CK0lijXI.js";
import "./shopping-cart-Cmtrczoz.js";
import "./check-sj6x_bYT.js";
import "./chevron-up-gWyHq5H1.js";
const SORT_LABELS = {
  newest: "Newest First",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  popular: "Most Popular"
};
function sortNotes(notes, sort) {
  return [...notes].sort((a, b) => {
    if (sort === "newest") return Number(b.createdAt - a.createdAt);
    if (sort === "price-asc") return Number(a.price - b.price);
    if (sort === "price-desc") return Number(b.price - a.price);
    if (sort === "popular") return Number(b.salesCount - a.salesCount);
    return 0;
  });
}
function NoteSkeletonGrid() {
  const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4", children: SKELETON_IDS.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card p-4 space-y-3 shadow-subtle animate-pulse",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-16 rounded-full bg-muted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-20 rounded-md bg-muted" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4/5 rounded bg-muted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-full rounded bg-muted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-3/4 rounded bg-muted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-12 rounded bg-muted" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-24 rounded-lg bg-muted" })
        ] })
      ]
    },
    id
  )) });
}
const COURSE_LONG_DESCRIPTIONS = {
  [ExamType.BTech]: "B.Tech / BE study notes covering all engineering branches — CSE, ECE, EEE, Mechanical, Civil and more.",
  [ExamType.BSc]: "Bachelor of Science notes for Physics, Chemistry, Mathematics, Biology, Computer Science and allied programs.",
  [ExamType.MBA]: "MBA study materials covering Marketing, Finance, HR, Operations, Strategy and case studies.",
  [ExamType.MCom]: "Master of Commerce notes covering Advanced Accounting, Business Finance, Economics and taxation.",
  [ExamType.BCA]: "BCA study notes for programming, data structures, DBMS, networks and software engineering.",
  [ExamType.BCom]: "BCom notes covering Financial Accounting, Business Law, Economics, Income Tax and more.",
  [ExamType.MSc]: "Master of Science notes for advanced Physics, Chemistry, Mathematics, Computer Science and Biology.",
  [ExamType.MTech]: "M.Tech study materials for advanced engineering specializations including VLSI, AI, Robotics.",
  [ExamType.MCA]: "MCA notes covering advanced programming, algorithms, distributed systems and cloud computing."
};
function CourseSectionPage() {
  const { courseType: rawCourseType } = useParams({ strict: false });
  const navigate = useNavigate();
  const courseType = rawCourseType ?? ExamType.BTech;
  const courseLabel = EXAM_TYPE_LABELS[courseType] ?? rawCourseType ?? "Course";
  const courseColorClass = EXAM_TYPE_COLORS[courseType] ?? "";
  const courseDescription = COURSE_LONG_DESCRIPTIONS[courseType] ?? `Comprehensive study notes and resources for ${courseLabel} program.`;
  const { actor } = useBackend();
  const [search, setSearch] = reactExports.useState("");
  const [priceRange, setPriceRange] = reactExports.useState([9, 99]);
  const [sortBy, setSortBy] = reactExports.useState("newest");
  const {
    data: notes,
    isLoading,
    error
  } = useQuery({
    queryKey: ["course-section-notes", courseType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotes({ examType: courseType });
    },
    enabled: !!actor && !!courseType
  });
  const filteredNotes = reactExports.useCallback(() => {
    if (!notes) return [];
    const q = search.toLowerCase();
    const filtered = notes.filter((note) => {
      if (q && !note.title.toLowerCase().includes(q) && !note.subject.toLowerCase().includes(q) && !(note.collegeName ?? "").toLowerCase().includes(q))
        return false;
      const price = Number(note.price);
      if (price < priceRange[0] || price > priceRange[1]) return false;
      return true;
    });
    return sortNotes(filtered, sortBy);
  }, [notes, search, priceRange, sortBy]);
  const results = filteredNotes();
  const hasFilters = !!search || priceRange[0] !== 9 || priceRange[1] !== 99 || sortBy !== "newest";
  function clearFilters() {
    setSearch("");
    setPriceRange([9, 99]);
    setSortBy("newest");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full bg-background", "data-ocid": "course-section-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 md:px-8 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "nav",
        {
          className: "flex items-center gap-1.5 text-xs text-muted-foreground mb-4 flex-wrap",
          "aria-label": "Breadcrumb",
          "data-ocid": "course-section-breadcrumb",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-primary transition-colors", children: "Home" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", className: "hover:text-primary transition-colors", children: "Courses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: courseLabel })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h1",
                {
                  className: "font-display font-bold text-xl md:text-2xl text-foreground",
                  "data-ocid": "course-section-title",
                  children: [
                    courseLabel,
                    " Notes"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border ${courseColorClass}`,
                  children: courseLabel
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xl", children: courseDescription })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "shrink-0 gap-1.5 text-muted-foreground hover:text-foreground",
            onClick: () => navigate({ to: "/courses" }),
            "data-ocid": "course-section-back",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "All Courses" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background px-4 md:px-8 py-4 border-b border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px] max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: search,
              onChange: (e) => setSearch(e.target.value),
              placeholder: "Search by title, subject or college…",
              className: "pl-9 h-9",
              "data-ocid": "course-section-search"
            }
          ),
          search && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSearch(""),
              className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
              "aria-label": "Clear search",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-card border border-border rounded-lg px-3 py-2 min-w-[200px] flex-1 max-w-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground whitespace-nowrap shrink-0", children: [
            "₹",
            priceRange[0],
            "–₹",
            priceRange[1]
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider,
            {
              min: 9,
              max: 99,
              step: 1,
              value: priceRange,
              onValueChange: (v) => setPriceRange(v),
              "data-ocid": "course-section-price-slider",
              className: "flex-1"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: sortBy,
            onValueChange: (v) => setSortBy(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "w-44 h-9 text-sm shrink-0",
                  "data-ocid": "course-section-sort",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.keys(SORT_LABELS).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: SORT_LABELS[s] }, s)) })
            ]
          }
        ),
        hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "text-xs text-primary hover:underline flex items-center gap-1 whitespace-nowrap",
            onClick: clearFilters,
            "data-ocid": "course-section-clear-filters",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
              "Clear"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-sm text-muted-foreground", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse", children: "Loading notes…" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: results.length }),
        " ",
        results.length === 1 ? "note" : "notes",
        " found"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 md:px-8 py-6", "data-ocid": "course-section-content", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(NoteSkeletonGrid, {}) : error ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-7 h-7 text-destructive" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground mb-2", children: "Failed to load notes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-5 max-w-sm", children: [
        "Something went wrong fetching ",
        courseLabel,
        " notes. Please try again."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => window.location.reload(), children: "Retry" })
    ] }) : results.length === 0 && notes && notes.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground mb-2", children: "No matching notes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5 max-w-sm", children: "No notes match your current filters. Try adjusting your search or price range." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: clearFilters, children: "Clear filters" })
    ] }) : results.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "course-section-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-8 h-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground mb-3", children: [
            "No notes yet for ",
            courseLabel
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground max-w-sm mb-6", children: [
            "Be the first to upload quality study notes for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: courseLabel }),
            ". Help fellow students and earn ₹9–₹99 per sale!"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/seller-dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "gap-2 bg-primary text-primary-foreground hover:bg-primary/90",
              "data-ocid": "course-section-sell-cta",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Upload Notes for ",
                courseLabel
              ]
            }
          ) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4",
        "data-ocid": "course-section-grid",
        children: results.map((note) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          NoteCard,
          {
            note,
            "data-ocid": `course-section-note-${note.id}`
          },
          note.id.toString()
        ))
      }
    ) })
  ] });
}
export {
  CourseSectionPage
};
