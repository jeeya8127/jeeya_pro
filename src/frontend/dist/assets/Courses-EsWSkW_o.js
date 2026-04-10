import { g as createLucideIcon, u as useBackend, r as reactExports, e as useQuery, j as jsxRuntimeExports, G as GraduationCap, a as BookOpen, c as Search, q as Input, B as Button, L as Link, E as ExamType, D as Skeleton } from "./index-q9_m7bVq.js";
import { B as Badge } from "./badge-BCWD2EmV.js";
import { E as EXAM_TYPE_GROUPS, a as EXAM_TYPE_LABELS, b as EXAM_TYPE_COLORS } from "./types-D4K3H1w5.js";
import { A as ArrowRight } from "./arrow-right-Dzoyzv9E.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
const COURSE_DESCRIPTIONS = {
  [ExamType.BSc]: "Bachelor of Science — core sciences & applied programs",
  [ExamType.BTech]: "B.Tech/BE engineering across all branches",
  [ExamType.BCA]: "Bachelor of Computer Applications",
  [ExamType.BBA]: "Bachelor of Business Administration",
  [ExamType.BCom]: "Bachelor of Commerce — accounting & finance",
  [ExamType.BA]: "Bachelor of Arts — humanities, social sciences",
  [ExamType.BEd]: "Bachelor of Education — teacher training",
  [ExamType.BArch]: "Bachelor of Architecture",
  [ExamType.LLB]: "Bachelor of Laws — legal studies",
  [ExamType.MBBS]: "Medicine — clinical & pre-clinical subjects",
  [ExamType.BDS]: "Bachelor of Dental Surgery",
  [ExamType.BPharm]: "Bachelor of Pharmacy",
  [ExamType.Nursing]: "Nursing — GNM, BSc Nursing programs",
  [ExamType.HotelManagement]: "Hotel & hospitality management",
  [ExamType.FashionDesign]: "Fashion design & textile studies",
  [ExamType.MassCommunication]: "Journalism, PR & media studies",
  [ExamType.Animation]: "Animation, VFX & digital media",
  [ExamType.BElectricalEng]: "B.Tech Electrical Engineering",
  [ExamType.BMechanicalEng]: "B.Tech Mechanical Engineering",
  [ExamType.BCivilEng]: "B.Tech Civil Engineering",
  [ExamType.BChemicalEng]: "B.Tech Chemical Engineering",
  [ExamType.BAerospaceEng]: "B.Tech Aerospace Engineering",
  [ExamType.BAutomobileEng]: "B.Tech Automobile Engineering",
  [ExamType.BElectronicsEng]: "B.Tech Electronics Engineering",
  [ExamType.BITEng]: "B.Tech Information Technology",
  [ExamType.BBiotech]: "B.Tech Biotechnology",
  [ExamType.MSc]: "Master of Science — advanced sciences",
  [ExamType.MTech]: "M.Tech — advanced engineering programs",
  [ExamType.MBA]: "Master of Business Administration",
  [ExamType.MCA]: "Master of Computer Applications",
  [ExamType.MCom]: "Master of Commerce — finance & accounting",
  [ExamType.MA]: "Master of Arts — advanced humanities",
  [ExamType.MEd]: "Master of Education — advanced teacher training",
  [ExamType.LLM]: "Master of Laws — advanced legal specialization",
  [ExamType.MPharm]: "Master of Pharmacy",
  [ExamType.MElectricalEng]: "M.Tech Electrical Engineering",
  [ExamType.MMechanicalEng]: "M.Tech Mechanical Engineering",
  [ExamType.MCivilEng]: "M.Tech Civil Engineering"
};
const UG_GROUP = EXAM_TYPE_GROUPS[4];
const PG_GROUP = EXAM_TYPE_GROUPS[5];
const COURSE_GROUPS = [UG_GROUP, PG_GROUP];
function CourseCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 space-y-2.5 shadow-subtle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 rounded" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full rounded-lg" })
  ] });
}
function CourseCard({
  courseType,
  noteCount,
  countsLoading
}) {
  const label = EXAM_TYPE_LABELS[courseType];
  const colorClass = EXAM_TYPE_COLORS[courseType];
  const description = COURSE_DESCRIPTIONS[courseType] ?? "Study notes & resources";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group rounded-xl border border-border bg-card p-4 flex flex-col gap-2.5 shadow-subtle hover:shadow-md hover:border-primary/30 transition-all duration-200",
      "data-ocid": `course-card-${courseType}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border ${colorClass} truncate max-w-[70%]`,
              children: label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0 tabular-nums", children: [
            countsLoading ? "…" : `${noteCount ?? 0}`,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 hidden sm:inline", children: " notes" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1", children: description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/course/$courseType", params: { courseType }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-200 h-8 text-xs",
            "data-ocid": `course-card-browse-${courseType}`,
            children: [
              "Browse Notes",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1.5 h-3 w-3" })
            ]
          }
        ) })
      ]
    }
  );
}
function CoursesPage() {
  const { actor, isLoading: actorLoading } = useBackend();
  const [search, setSearch] = reactExports.useState("");
  const allCourseTypes = reactExports.useMemo(
    () => COURSE_GROUPS.flatMap((g) => g.types),
    []
  );
  const { data: noteCounts, isLoading: countsLoading } = useQuery({
    queryKey: ["course-note-counts"],
    queryFn: async () => {
      if (!actor) return {};
      const entries = await Promise.all(
        allCourseTypes.map(async (ct) => {
          const notes = await actor.listNotes({ examType: ct });
          return [ct, notes.length];
        })
      );
      return Object.fromEntries(entries);
    },
    enabled: !!actor && !actorLoading
  });
  const totalNotes = noteCounts ? Object.values(noteCounts).reduce((a, b) => a + b, 0) : 0;
  const filteredGroups = reactExports.useMemo(() => {
    if (!search.trim()) return COURSE_GROUPS;
    const q = search.toLowerCase();
    return COURSE_GROUPS.map((group) => ({
      ...group,
      types: group.types.filter(
        (ct) => EXAM_TYPE_LABELS[ct].toLowerCase().includes(q) || (COURSE_DESCRIPTIONS[ct] ?? "").toLowerCase().includes(q)
      )
    })).filter((g) => g.types.length > 0);
  }, [search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 pb-10", "data-ocid": "courses-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground leading-tight", children: "College Courses" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Study notes for UG and PG programs — BSc, BTech, MBA, MCom & more" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            allCourseTypes.length,
            " programs"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            countsLoading ? "…" : totalNotes,
            " notes"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "courses-search-input", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search programs by name or description…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-9"
        }
      )
    ] }),
    filteredGroups.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground mb-2", children: "No programs match your search" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-5 max-w-sm", children: [
        "No results for “",
        search,
        "”. Try a different name."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => setSearch(""), children: "Clear Search" })
    ] }),
    filteredGroups.map((group, groupIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": `course-group-${groupIdx}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground", children: groupIdx === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-foreground text-lg leading-tight flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: group.icon }),
          group.label,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs font-normal", children: [
            group.types.length,
            " programs"
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3", children: actorLoading ? group.types.slice(0, 4).map((ct) => /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCardSkeleton, {}, `skel-${ct}`)) : group.types.map((ct) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        CourseCard,
        {
          courseType: ct,
          noteCount: noteCounts == null ? void 0 : noteCounts[ct],
          countsLoading
        },
        ct
      )) })
    ] }, group.label)),
    !actorLoading && !search && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Teaching or studying a course?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Upload your notes and earn ₹9–₹99 per sale. Help thousands of students." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/seller-dashboard", className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          "data-ocid": "courses-sell-cta",
          children: [
            "Start Selling",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1.5 w-3.5 h-3.5" })
          ]
        }
      ) })
    ] })
  ] });
}
export {
  CoursesPage
};
