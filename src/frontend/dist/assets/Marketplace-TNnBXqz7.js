import { g as createLucideIcon, r as reactExports, j as jsxRuntimeExports, P as Presence, h as Primitive, i as useControllableState, k as useComposedRefs, l as composeEventHandlers, m as useSize, n as createContextScope, o as cn, u as useBackend, p as useNavigate, e as useQuery, a as BookOpen, F as FlaskConical, G as GraduationCap, X, c as Search, q as Input, s as Sheet, t as SheetTrigger, B as Button, v as SheetContent, w as SheetHeader, x as SheetTitle, y as Separator } from "./index-q9_m7bVq.js";
import { E as EmptyState } from "./EmptyState-E3yxjfaR.js";
import { N as NoteCard } from "./NoteCard-DYsDY6VI.js";
import { u as usePrevious, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BPpNptKQ.js";
import { C as Check } from "./check-Dd3tyTF3.js";
import { L as Label } from "./label-CWSXIxiA.js";
import { S as Slider } from "./slider-DPVPyWcz.js";
import { E as EXAM_TYPE_GROUPS, a as EXAM_TYPE_LABELS, S as SUBJECTS } from "./types-D4K3H1w5.js";
import { S as Star } from "./star-DkXtcSps.js";
import { S as School } from "./school-B_MKQFj3.js";
import { S as Shield } from "./shield-C9CyoZDS.js";
import { C as CircleCheck } from "./circle-check-OYfSjD0d.js";
import "./circle-alert-CDNDaL3r.js";
import "./badge-BCWD2EmV.js";
import "./ExamBadge-DEv6VtFy.js";
import "./SubjectBadge-DaVV4OHF.js";
import "./triangle-alert-id0TVYl9.js";
import "./eye-BP2fd_-0.js";
import "./shopping-cart-gdLdHM7H.js";
import "./chevron-up-C8aKUyoD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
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
const TRUST_ITEMS = [
  {
    icon: CircleCheck,
    label: "Admin-Verified Notes",
    desc: "Every note is reviewed before listing"
  },
  {
    icon: Shield,
    label: "Dispute & Refund Protection",
    desc: "Raise a dispute on any purchase"
  },
  {
    icon: Star,
    label: "Verified Seller Badges",
    desc: "Trusted sellers are clearly marked"
  }
];
function BuyerProtectionBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "rounded-xl border border-blue-200 bg-blue-50/60 dark:border-blue-800/60 dark:bg-blue-950/30 px-4 py-3.5 mb-5",
      "data-ocid": "buyer-protection-banner",
      "aria-label": "Buyer Protection",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 border border-blue-200 dark:border-blue-700 flex items-center justify-center mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-blue-600 dark:text-blue-400" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-blue-800 dark:text-blue-200 mb-1.5", children: "Buyer Protection — Shop with Confidence" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-x-5 gap-y-1", children: TRUST_ITEMS.map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-blue-700 dark:text-blue-300 font-medium", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-blue-500 dark:text-blue-400 hidden sm:inline", children: [
              "— ",
              desc
            ] })
          ] }, label)) })
        ] })
      ] })
    }
  );
}
function FilterPanel({
  selectedExam,
  setSelectedExam,
  selectedSubjects,
  toggleSubject,
  priceRange,
  setPriceRange,
  featuredOnly,
  setFeaturedOnly,
  hasFilters,
  clearFilters
}) {
  const [expandedGroup, setExpandedGroup] = reactExports.useState(
    "National Exams"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Filters" }),
      hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "text-xs text-primary hover:underline",
          onClick: clearFilters,
          "data-ocid": "filter-clear-all",
          children: "Clear all"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-2 rounded-lg bg-amber-400/10 border border-amber-400/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          id: "featured-only",
          checked: featuredOnly,
          onCheckedChange: (checked) => setFeaturedOnly(checked === true),
          "data-ocid": "filter-featured-only"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Label,
        {
          htmlFor: "featured-only",
          className: "text-sm cursor-pointer flex items-center gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-amber-600 fill-amber-400" }),
            "Featured Only"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setSelectedExam("all"),
          "data-ocid": "filter-exam-all",
          className: `w-full text-left text-sm px-2.5 py-1.5 rounded-md transition-smooth ${selectedExam === "all" ? "bg-primary/10 text-primary font-semibold" : "text-foreground/70 hover:bg-muted hover:text-foreground"}`,
          children: "All Categories"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setSelectedExam("college"),
          "data-ocid": "filter-exam-college",
          className: `w-full text-left text-sm px-2.5 py-1.5 rounded-md transition-smooth flex items-center gap-1.5 ${selectedExam === "college" ? "bg-violet-100 text-violet-700 font-semibold dark:bg-violet-900/30 dark:text-violet-400" : "text-foreground/70 hover:bg-muted hover:text-foreground"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(School, { className: "w-3.5 h-3.5 flex-shrink-0" }),
            "College Notes"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: EXAM_TYPE_GROUPS.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-smooth",
          onClick: () => setExpandedGroup(
            expandedGroup === group.label ? null : group.label
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: group.icon }),
              group.label
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: expandedGroup === group.label ? "▲" : "▼" })
          ]
        }
      ),
      expandedGroup === group.label && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-2 mt-0.5 space-y-0.5 max-h-48 overflow-y-auto", children: group.types.map((exam) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setSelectedExam(exam),
          "data-ocid": `filter-exam-${exam}`,
          className: `w-full text-left text-xs px-2.5 py-1 rounded-md transition-smooth ${selectedExam === exam ? "bg-primary/10 text-primary font-semibold" : "text-foreground/70 hover:bg-muted hover:text-foreground"}`,
          children: EXAM_TYPE_LABELS[exam]
        },
        exam
      )) })
    ] }, group.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3", children: "Price Range" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Slider,
        {
          min: 9,
          max: 79,
          step: 1,
          value: priceRange,
          onValueChange: (v) => setPriceRange(v),
          "data-ocid": "filter-price-slider",
          className: "mb-2"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
          "₹",
          priceRange[0]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
          "₹",
          priceRange[1]
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2", children: "Subject" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-48 overflow-y-auto", children: SUBJECTS.slice(0, 12).map((subject) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Checkbox,
          {
            id: `subject-${subject}`,
            checked: selectedSubjects.includes(subject),
            onCheckedChange: () => toggleSubject(subject),
            "data-ocid": `filter-subject-${subject.toLowerCase().replace(/\s+/g, "-")}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: `subject-${subject}`,
            className: "text-sm cursor-pointer leading-none",
            children: subject
          }
        )
      ] }, subject)) })
    ] })
  ] });
}
const QUICK_TABS = [
  { key: "all", label: "All", icon: BookOpen },
  { key: "national", label: "National Exams", icon: FlaskConical },
  { key: "state", label: "State Exams", icon: School },
  { key: "courses", label: "Courses", icon: GraduationCap }
];
const QUICK_TAB_EXAMS = {
  national: EXAM_TYPE_GROUPS[0].types,
  state: [
    ...EXAM_TYPE_GROUPS[1].types,
    ...EXAM_TYPE_GROUPS[2].types,
    ...EXAM_TYPE_GROUPS[3].types
  ],
  courses: [...EXAM_TYPE_GROUPS[4].types, ...EXAM_TYPE_GROUPS[5].types]
};
function MarketplacePage() {
  const { actor } = useBackend();
  const extActor = actor;
  const navigate = useNavigate();
  const featuredStripRef = reactExports.useRef(null);
  const [search, setSearch] = reactExports.useState("");
  const [selectedExam, setSelectedExam] = reactExports.useState("all");
  const [activeQuickTab, setActiveQuickTab] = reactExports.useState("all");
  const [selectedSubjects, setSelectedSubjects] = reactExports.useState([]);
  const [priceRange, setPriceRange] = reactExports.useState([9, 79]);
  const [sortBy, setSortBy] = reactExports.useState("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = reactExports.useState(false);
  const [featuredOnly, setFeaturedOnly] = reactExports.useState(false);
  function handleSetExam(v) {
    if (v === "college") {
      void navigate({ to: "/college-notes" });
      return;
    }
    setSelectedExam(v);
    setActiveQuickTab("all");
  }
  function handleQuickTab(tab) {
    setActiveQuickTab(tab);
    setSelectedExam("all");
  }
  const { data: featuredNotes = [], isLoading: featuredLoading } = useQuery({
    queryKey: ["featured-notes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedNotes();
    },
    enabled: !!actor
  });
  const {
    data: notes,
    isLoading,
    error
  } = useQuery({
    queryKey: [
      "notes",
      selectedExam,
      selectedSubjects,
      activeQuickTab,
      featuredOnly
    ],
    queryFn: async () => {
      if (!actor) return [];
      const examFilter = selectedExam !== "all" && selectedExam !== "college" ? selectedExam : void 0;
      return actor.listNotes({
        examType: examFilter,
        subject: selectedSubjects.length === 1 ? selectedSubjects[0] : void 0,
        featuredOnly: featuredOnly || void 0
      });
    },
    enabled: !!actor
  });
  const { data: verifiedSellersMap = {} } = useQuery({
    queryKey: [
      "verified-sellers-map",
      notes == null ? void 0 : notes.map((n) => n.sellerId.toText()).join(",")
    ],
    queryFn: async () => {
      if (!extActor || !(notes == null ? void 0 : notes.length)) return {};
      const uniqueSellers = [...new Set(notes.map((n) => n.sellerId.toText()))];
      const results2 = await Promise.all(
        uniqueSellers.map(async (sellerText) => {
          try {
            const note = notes.find((n) => n.sellerId.toText() === sellerText);
            if (!note) return [sellerText, false];
            const verified = await extActor.isSellerVerified(note.sellerId);
            return [sellerText, verified];
          } catch {
            return [sellerText, false];
          }
        })
      );
      return Object.fromEntries(results2);
    },
    enabled: !!extActor && !!(notes == null ? void 0 : notes.length),
    staleTime: 6e4
  });
  const { data: sellerReputationsMap = {} } = useQuery({
    queryKey: [
      "seller-reputations-map",
      notes == null ? void 0 : notes.map((n) => n.sellerId.toText()).join(",")
    ],
    queryFn: async () => {
      if (!actor || !(notes == null ? void 0 : notes.length)) return {};
      const uniqueSellers = [...new Set(notes.map((n) => n.sellerId.toText()))];
      const results2 = await Promise.all(
        uniqueSellers.map(async (sellerText) => {
          try {
            const note = notes.find((n) => n.sellerId.toText() === sellerText);
            if (!note) return null;
            const reputation = await actor.getSellerReputation(note.sellerId);
            return [sellerText, reputation];
          } catch {
            return null;
          }
        })
      );
      const valid = results2.filter(
        (r) => r !== null
      );
      return Object.fromEntries(valid);
    },
    enabled: !!actor && !!(notes == null ? void 0 : notes.length),
    staleTime: 6e4
  });
  const filteredNotes = reactExports.useCallback(() => {
    if (!notes) return [];
    const q = search.toLowerCase();
    const tabExams = activeQuickTab !== "all" ? QUICK_TAB_EXAMS[activeQuickTab] : null;
    const filtered = notes.filter((note) => {
      if (q && !note.title.toLowerCase().includes(q) && !note.subject.toLowerCase().includes(q))
        return false;
      const price = Number(note.price);
      if (price < priceRange[0] || price > priceRange[1]) return false;
      if (selectedSubjects.length > 0 && !selectedSubjects.includes(note.subject))
        return false;
      if (tabExams && !tabExams.includes(note.examType)) return false;
      return true;
    });
    return sortNotes(filtered, sortBy);
  }, [notes, search, priceRange, selectedSubjects, sortBy, activeQuickTab]);
  const results = filteredNotes();
  const toggleSubject = reactExports.useCallback((subject) => {
    setSelectedSubjects(
      (prev) => prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  }, []);
  function clearFilters() {
    setSelectedExam("all");
    setActiveQuickTab("all");
    setSelectedSubjects([]);
    setSearch("");
    setPriceRange([9, 79]);
    setSortBy("newest");
    setFeaturedOnly(false);
  }
  const hasFilters = selectedExam !== "all" || activeQuickTab !== "all" || selectedSubjects.length > 0 || !!search || priceRange[0] !== 9 || priceRange[1] !== 79 || featuredOnly;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-card py-6 px-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterPanel,
      {
        selectedExam,
        setSelectedExam: handleSetExam,
        selectedSubjects,
        toggleSubject,
        priceRange,
        setPriceRange,
        featuredOnly,
        setFeaturedOnly,
        hasFilters,
        clearFilters
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 p-4 md:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Browse Notes" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Discover high-quality study notes for JEE, NEET, UPSC, GATE, State Exams, UG & PG Courses and more" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BuyerProtectionBanner, {}),
      !featuredLoading && featuredNotes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", "data-ocid": "featured-notes-strip", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 text-amber-500 fill-amber-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Featured Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground bg-amber-400/10 border border-amber-400/20 rounded-full px-2 py-0.5", children: [
            featuredNotes.length,
            " promoted"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: featuredStripRef,
            className: "flex gap-3 overflow-x-auto pb-2 scrollbar-none",
            children: featuredNotes.slice(0, 8).map((note) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "min-w-[220px] max-w-[220px] shrink-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  NoteCard,
                  {
                    note,
                    sellerVerified: verifiedSellersMap[note.sellerId.toText()] === true,
                    sellerReputation: sellerReputationsMap[note.sellerId.toText()] ?? null,
                    "data-ocid": `featured-note-${note.id}`
                  }
                )
              },
              note.id.toString()
            ))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex gap-2 overflow-x-auto pb-1 mb-4 scrollbar-none",
          "data-ocid": "marketplace-quick-tabs",
          children: [
            QUICK_TABS.map(({ key, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => handleQuickTab(key),
                "data-ocid": `marketplace-qtab-${key}`,
                className: `flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth whitespace-nowrap ${activeQuickTab === key && selectedExam === "all" ? "bg-primary text-primary-foreground border-primary shadow-subtle" : "bg-card text-foreground/70 border-border hover:bg-muted hover:text-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" }),
                  label
                ]
              },
              key
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setFeaturedOnly(!featuredOnly),
                "data-ocid": "marketplace-tab-featured",
                className: `flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth whitespace-nowrap ${featuredOnly ? "bg-amber-400/20 text-amber-700 border-amber-400/40 dark:text-amber-400" : "bg-card text-foreground/70 border-border hover:bg-amber-400/10 hover:text-amber-700 hover:border-amber-400/30"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: `w-3.5 h-3.5 ${featuredOnly ? "fill-amber-500 text-amber-500" : ""}`
                    }
                  ),
                  "Featured"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => handleSetExam("college"),
                "data-ocid": "marketplace-tab-college",
                className: "flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth whitespace-nowrap bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 text-violet-700 border-violet-200 hover:from-violet-500/20 hover:to-fuchsia-500/20 dark:text-violet-400 dark:border-violet-800",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(School, { className: "w-3.5 h-3.5" }),
                  "College Notes"
                ]
              }
            )
          ]
        }
      ),
      (selectedExam !== "all" || featuredOnly) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Filtering by:" }),
        selectedExam !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full", children: [
          EXAM_TYPE_LABELS[selectedExam],
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSelectedExam("all"),
              "aria-label": "Remove filter",
              className: "ml-0.5 hover:text-primary/60",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
            }
          )
        ] }),
        featuredOnly && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-semibold bg-amber-400/15 text-amber-700 border border-amber-400/30 px-2.5 py-1 rounded-full dark:text-amber-400", children: [
          "⭐ Featured only",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setFeaturedOnly(false),
              "aria-label": "Remove featured filter",
              className: "ml-0.5 hover:opacity-60",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px] max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: search,
              onChange: (e) => setSearch(e.target.value),
              placeholder: "Search by title or subject...",
              className: "pl-9 h-9",
              "data-ocid": "marketplace-search"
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: sortBy,
            onValueChange: (v) => setSortBy(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "w-44 h-9 text-sm",
                  "data-ocid": "marketplace-sort",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.keys(SORT_LABELS).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: SORT_LABELS[s] }, s)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { open: mobileFiltersOpen, onOpenChange: setMobileFiltersOpen, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "lg:hidden h-9 gap-1.5",
              "data-ocid": "marketplace-filter-toggle",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4" }),
                "Filters",
                hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground", children: "!" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetContent, { side: "left", className: "w-[300px] overflow-y-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SheetHeader, { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTitle, { className: "font-display", children: "Filter Notes" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilterPanel,
              {
                selectedExam,
                setSelectedExam: handleSetExam,
                selectedSubjects,
                toggleSubject,
                priceRange,
                setPriceRange,
                featuredOnly,
                setFeaturedOnly,
                hasFilters,
                clearFilters
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full",
                onClick: () => setMobileFiltersOpen(false),
                "data-ocid": "marketplace-filter-apply",
                children: [
                  "Show ",
                  isLoading ? "…" : results.length,
                  " Results"
                ]
              }
            ) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse", children: "Loading notes…" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: results.length }),
          " ",
          "notes found"
        ] }) }),
        hasFilters && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "text-xs text-primary hover:underline flex items-center gap-1",
            onClick: clearFilters,
            "data-ocid": "marketplace-clear-filters",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
              "Clear filters"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4", children: ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"].map((sk) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
        sk
      )) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          variant: "error",
          onAction: () => window.location.reload(),
          "data-ocid": "marketplace-error"
        }
      ) : results.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          variant: "search",
          onAction: clearFilters,
          "data-ocid": "marketplace-empty"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4",
          "data-ocid": "marketplace-grid",
          children: results.map((note) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            NoteCard,
            {
              note,
              sellerVerified: verifiedSellersMap[note.sellerId.toText()] === true,
              sellerReputation: sellerReputationsMap[note.sellerId.toText()] ?? null,
              "data-ocid": `marketplace-note-${note.id}`
            },
            note.id.toString()
          ))
        }
      )
    ] })
  ] });
}
export {
  MarketplacePage
};
