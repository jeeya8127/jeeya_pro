import { g as createLucideIcon, u as useBackend, r as reactExports, e as useQuery, j as jsxRuntimeExports, F as FlaskConical, a as BookOpen, c as Search, q as Input, B as Button, G as GraduationCap, L as Link, E as ExamType, D as Skeleton } from "./index-q9_m7bVq.js";
import { B as Badge } from "./badge-BCWD2EmV.js";
import { a as EXAM_TYPE_LABELS, E as EXAM_TYPE_GROUPS, b as EXAM_TYPE_COLORS } from "./types-D4K3H1w5.js";
import { A as ArrowRight } from "./arrow-right-Dzoyzv9E.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10 18v-7", key: "wt116b" }],
  [
    "path",
    {
      d: "M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",
      key: "1m329m"
    }
  ],
  ["path", { d: "M14 18v-7", key: "vav6t3" }],
  ["path", { d: "M18 18v-7", key: "aexdmj" }],
  ["path", { d: "M3 22h18", key: "8prr45" }],
  ["path", { d: "M6 18v-7", key: "1ivflk" }]
];
const Landmark = createLucideIcon("landmark", __iconNode);
const EXAM_DESCRIPTIONS = {
  [ExamType.JEE]: "Engineering entrance for IITs, NITs & more",
  [ExamType.NEET]: "Medical entrance for MBBS & BDS admissions",
  [ExamType.GATE]: "Graduate engineering entrance for PSUs & M.Tech",
  [ExamType.UPSC]: "Civil services for IAS, IPS, IFS officers",
  [ExamType.CAT]: "MBA entrance for IIMs and top B-schools",
  [ExamType.MAT]: "Management aptitude test for MBA programs",
  [ExamType.GMAT]: "Global management aptitude for MBA abroad",
  [ExamType.GRE]: "Graduate record exam for MS/PhD abroad",
  [ExamType.NDA]: "National Defence Academy entrance exam",
  [ExamType.CDS]: "Combined Defence Services entrance exam",
  [ExamType.CLAT]: "Common Law Admission Test for NLUs",
  [ExamType.AIIMS]: "AIIMS entrance for premier medical colleges",
  [ExamType.SSC]: "Staff Selection Commission for central govt jobs",
  [ExamType.Banking]: "IBPS/SBI PO, Clerk and SO examinations",
  [ExamType.Railway]: "RRB exams for Group D, NTPC & JE posts",
  [ExamType.Boards]: "Class 10 & 12 board examinations",
  [ExamType.International]: "SAT, GRE, TOEFL & global exams",
  [ExamType.UPPSC]: "Uttar Pradesh Public Service Commission",
  [ExamType.TNPSC]: "Tamil Nadu Public Service Commission",
  [ExamType.APPSC]: "Andhra Pradesh Public Service Commission",
  [ExamType.WBCS]: "West Bengal Civil Service examination",
  [ExamType.BPSC]: "Bihar Public Service Commission",
  [ExamType.RPSC]: "Rajasthan Public Service Commission",
  [ExamType.OPSC]: "Odisha Public Service Commission",
  [ExamType.CGPSC]: "Chhattisgarh Public Service Commission",
  [ExamType.MPSC]: "Maharashtra Public Service Commission",
  [ExamType.KPSC]: "Karnataka Public Service Commission",
  [ExamType.MPPSC]: "Madhya Pradesh Public Service Commission",
  [ExamType.JPSC]: "Jharkhand Public Service Commission",
  [ExamType.GPSC]: "Gujarat Public Service Commission",
  [ExamType.HPPSC]: "Himachal Pradesh Public Service Commission",
  [ExamType.PPSC]: "Punjab Public Service Commission",
  [ExamType.APSC]: "Assam Public Service Commission",
  [ExamType.JKPSC]: "Jammu & Kashmir Public Service Commission",
  [ExamType.UttarakhandPSC]: "Uttarakhand Public Service Commission",
  [ExamType.ManipurPSC]: "Manipur Public Service Commission",
  [ExamType.MeghalayaPSC]: "Meghalaya Public Service Commission",
  [ExamType.MizoramPSC]: "Mizoram Public Service Commission",
  [ExamType.NagalandPSC]: "Nagaland Public Service Commission",
  [ExamType.SikkimPSC]: "Sikkim Public Service Commission",
  [ExamType.TripuraPSC]: "Tripura Public Service Commission",
  [ExamType.GoaPSC]: "Goa Public Service Commission",
  [ExamType.HaryanaPSC]: "Haryana Public Service Commission",
  [ExamType.MHTCET]: "Maharashtra engineering & pharmacy entrance",
  [ExamType.WBJEE]: "West Bengal Joint Entrance Examination",
  [ExamType.KCET]: "Karnataka Common Entrance Test",
  [ExamType.KEAM]: "Kerala Engineering Architecture Medical exam",
  [ExamType.GUJCET]: "Gujarat Common Entrance Test",
  [ExamType.APEAMCET]: "AP Engineering & Medical combined entrance",
  [ExamType.TSEAMCET]: "Telangana Engineering & Medical entrance",
  [ExamType.OJEE]: "Odisha Joint Entrance Examination",
  [ExamType.TNEA]: "Tamil Nadu Engineering Admissions",
  [ExamType.UPSEE]: "Uttar Pradesh State Entrance Exam",
  [ExamType.JCECE]: "Jharkhand Combined Entrance Competitive Exam",
  [ExamType.BCECE]: "Bihar Combined Entrance Competitive Exam",
  [ExamType.CGPET]: "Chhattisgarh Pre Engineering Test",
  [ExamType.MPPET]: "Madhya Pradesh Pre Engineering Test",
  [ExamType.HPCET]: "Himachal Pradesh CET for engineering",
  [ExamType.JKCET]: "J&K Common Entrance Test",
  [ExamType.GCET]: "Goa Common Entrance Test",
  [ExamType.AssamCEE]: "Assam Combined Entrance Examination",
  [ExamType.HaryanaHSTES]: "Haryana State Technical Education entrance",
  [ExamType.MaharashtraBoard]: "Maharashtra HSC & SSC board exams",
  [ExamType.CBSEBoard]: "Central Board of Secondary Education",
  [ExamType.ICSEBoard]: "Indian Certificate of Secondary Education",
  [ExamType.StateBoardsClass10]: "All state board Class 10 exams",
  [ExamType.StateBoardsClass12]: "All state board Class 12 exams"
};
const EXAM_ONLY_GROUPS = EXAM_TYPE_GROUPS.slice(0, 4);
const GROUP_ICONS = [
  /* @__PURE__ */ jsxRuntimeExports.jsx(Landmark, { className: "w-5 h-5" }, "national"),
  /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-5 h-5" }, "psc"),
  /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-5 h-5" }, "eng"),
  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" }, "board")
];
function ExamCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 space-y-2.5 shadow-subtle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 rounded" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full rounded-lg" })
  ] });
}
function ExamCard({
  examType,
  noteCount,
  countsLoading
}) {
  const label = EXAM_TYPE_LABELS[examType];
  const colorClass = EXAM_TYPE_COLORS[examType];
  const description = EXAM_DESCRIPTIONS[examType] ?? "Study notes & resources";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group rounded-xl border border-border bg-card p-4 flex flex-col gap-2.5 shadow-subtle hover:shadow-md hover:border-primary/30 transition-all duration-200",
      "data-ocid": `exam-card-${examType}`,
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/exam/$examType", params: { examType }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-200 h-8 text-xs",
            "data-ocid": `exam-card-browse-${examType}`,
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
function ExamsPage() {
  const { actor, isLoading: actorLoading } = useBackend();
  const [search, setSearch] = reactExports.useState("");
  const allExamTypes = reactExports.useMemo(
    () => EXAM_ONLY_GROUPS.flatMap((g) => g.types),
    []
  );
  const { data: noteCounts, isLoading: countsLoading } = useQuery({
    queryKey: ["exam-note-counts"],
    queryFn: async () => {
      if (!actor) return {};
      const entries = await Promise.all(
        allExamTypes.map(async (et) => {
          const notes = await actor.listNotes({ examType: et });
          return [et, notes.length];
        })
      );
      return Object.fromEntries(entries);
    },
    enabled: !!actor && !actorLoading
  });
  const totalNotes = noteCounts ? Object.values(noteCounts).reduce((a, b) => a + b, 0) : 0;
  const filteredGroups = reactExports.useMemo(() => {
    if (!search.trim()) return EXAM_ONLY_GROUPS;
    const q = search.toLowerCase();
    return EXAM_ONLY_GROUPS.map((group) => ({
      ...group,
      types: group.types.filter(
        (et) => EXAM_TYPE_LABELS[et].toLowerCase().includes(q) || (EXAM_DESCRIPTIONS[et] ?? "").toLowerCase().includes(q)
      )
    })).filter((g) => g.types.length > 0);
  }, [search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 pb-10", "data-ocid": "exams-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-6 w-6 text-secondary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground leading-tight", children: "Competitive Exams" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Notes for national exams, state PSC, engineering & board exams" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            allExamTypes.length,
            " exams"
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
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "exams-search-input", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search exams by name or description…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-9"
        }
      )
    ] }),
    filteredGroups.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground mb-2", children: "No exams match your search" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-5 max-w-sm", children: [
        "No results for “",
        search,
        "”. Try a different name."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => setSearch(""), children: "Clear Search" })
    ] }),
    filteredGroups.map((group, groupIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": `exam-group-${groupIdx}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground", children: GROUP_ICONS[groupIdx] ?? /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-foreground text-lg leading-tight flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: group.icon }),
          group.label,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs font-normal", children: [
            group.types.length,
            " exams"
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3", children: actorLoading ? group.types.slice(0, 4).map((et) => /* @__PURE__ */ jsxRuntimeExports.jsx(ExamCardSkeleton, {}, `skel-${et}`)) : group.types.map((et) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ExamCard,
        {
          examType: et,
          noteCount: noteCounts == null ? void 0 : noteCounts[et],
          countsLoading
        },
        et
      )) })
    ] }, group.label)),
    !actorLoading && !search && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-secondary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5 text-secondary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Don't see notes for your exam?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Be the first to upload study notes and earn ₹9–₹99 per sale." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/seller-dashboard", className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
          "data-ocid": "exams-sell-cta",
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
  ExamsPage
};
