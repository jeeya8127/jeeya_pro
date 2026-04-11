import { j as jsxRuntimeExports, L as Link, B as Button, a as BookOpen, S as ShieldCheck, b as Lock, E as ExamType, G as GraduationCap, c as Search, I as IndianRupee, d as Gift, u as useBackend, e as useQuery, f as LoadingSkeleton, T as Tag, r as reactExports } from "./index-ND3BQj-c.js";
import { E as ExamBadge } from "./ExamBadge-DWxeoPYp.js";
import { N as NoteCard } from "./NoteCard-CN09sLE4.js";
import { B as Badge } from "./badge-u0iYKme4.js";
import "./types-CKl132l6.js";
import { Z as Zap } from "./zap-DuPeM7zH.js";
import { A as ArrowRight } from "./arrow-right-CmtDAi5S.js";
import { C as CircleCheck } from "./circle-check-BeXiD-hd.js";
import { S as Star } from "./star-BPDByswT.js";
import { U as Users } from "./users-D1cT9qXI.js";
import { S as School } from "./school-D8-58lcQ.js";
import { T as TrendingUp } from "./trending-up-BFOZhwE5.js";
import { C as Check } from "./check-sj6x_bYT.js";
import { C as Copy } from "./copy-DeOaCp4F.js";
import "./SubjectBadge-DrIi7hYZ.js";
import "./TrustBadge-Bjtb2deT.js";
import "./user-check-xbgl0bgM.js";
import "./shield-IzpjypLe.js";
import "./triangle-alert-BvxJvXTl.js";
import "./eye-B-pemwe0.js";
import "./clock-CK0lijXI.js";
import "./shopping-cart-Cmtrczoz.js";
const TRUST_BADGES = [
  {
    icon: Users,
    value: "50,000+",
    label: "Students",
    sub: "Active learners",
    color: "text-primary",
    bg: "bg-primary/10"
  },
  {
    icon: BookOpen,
    value: "10,000+",
    label: "Notes",
    sub: "Ready to study",
    color: "text-secondary",
    bg: "bg-secondary/10"
  },
  {
    icon: ShieldCheck,
    value: "500+",
    label: "Verified Sellers",
    sub: "Quality assured",
    color: "text-accent",
    bg: "bg-accent/10"
  },
  {
    icon: Lock,
    value: "SSL",
    label: "Secure Payments",
    sub: "Bank-grade encryption",
    color: "text-primary",
    bg: "bg-primary/10"
  }
];
const FEATURED_CATEGORIES = [
  {
    title: "Competitive Exams",
    description: "JEE, NEET, UPSC, GATE",
    link: "/exams",
    emoji: "🏆",
    gradient: "from-blue-600 to-indigo-600",
    ocid: "cat-exams"
  },
  {
    title: "College Courses",
    description: "BTech, MBA, BSc & more",
    link: "/courses",
    emoji: "🎓",
    gradient: "from-violet-600 to-purple-600",
    ocid: "cat-courses"
  },
  {
    title: "College Notes",
    description: "All colleges",
    link: "/college-notes",
    emoji: "🏫",
    gradient: "from-fuchsia-600 to-pink-600",
    ocid: "cat-college-notes"
  }
];
const HOW_IT_WORKS = [
  {
    step: "01",
    icon: GraduationCap,
    title: "Create Account / Login",
    description: "Sign up with secure authentication — instant and free.",
    color: "from-blue-500 to-indigo-500"
  },
  {
    step: "02",
    icon: Search,
    title: "Browse & Buy",
    description: "Find notes for your exam or course starting from ₹9 only.",
    color: "from-violet-500 to-purple-500"
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Sell & Earn",
    description: "Upload your notes and earn 95% of every sale you make.",
    color: "from-fuchsia-500 to-pink-500"
  }
];
const ANIMATED_STATS = [
  { value: "50,000+", label: "Students", icon: Users },
  { value: "10,000+", label: "Notes", icon: BookOpen },
  { value: "₹1 Cr+", label: "Earned by Sellers", icon: IndianRupee },
  { value: "4.8★", label: "Average Rating", icon: Star }
];
const TESTIMONIALS = [
  {
    quote: "These UPSC notes saved me 3 months of preparation. The structured content is exactly what I needed.",
    name: "Priya S.",
    role: "UPSC Aspirant",
    stars: 5,
    avatar: "PS"
  },
  {
    quote: "JEE Organic Chemistry notes were a lifesaver! Detailed with solved examples. Totally worth ₹49.",
    name: "Rahul M.",
    role: "JEE Advanced Student",
    stars: 5,
    avatar: "RM"
  },
  {
    quote: "I uploaded my BTech notes and earned ₹4,000 in a month. The platform is super easy to use.",
    name: "Ananya K.",
    role: "BTech CSE, 3rd Year",
    stars: 5,
    avatar: "AK"
  }
];
const EXAM_CATEGORIES = [
  {
    type: ExamType.JEE,
    count: "1,200+",
    description: "Engineering entrance",
    emoji: "⚡",
    color: "from-blue-500/10 to-indigo-500/10 border-blue-200"
  },
  {
    type: ExamType.NEET,
    count: "980+",
    description: "Medical entrance",
    emoji: "🩺",
    color: "from-green-500/10 to-emerald-500/10 border-green-200"
  },
  {
    type: ExamType.GATE,
    count: "640+",
    description: "Graduate engineering",
    emoji: "🔬",
    color: "from-purple-500/10 to-violet-500/10 border-purple-200"
  },
  {
    type: ExamType.UPSC,
    count: "820+",
    description: "Civil services",
    emoji: "🏛️",
    color: "from-amber-500/10 to-orange-500/10 border-amber-200"
  },
  {
    type: ExamType.Boards,
    count: "1,500+",
    description: "Class 10 & 12",
    emoji: "📚",
    color: "from-rose-500/10 to-pink-500/10 border-rose-200"
  },
  {
    type: ExamType.International,
    count: "420+",
    description: "SAT, GRE & more",
    emoji: "🌍",
    color: "from-cyan-500/10 to-teal-500/10 border-cyan-200"
  }
];
const TOP_COURSES = [
  {
    type: ExamType.BTech,
    label: "BTech/BE",
    description: "All branches",
    emoji: "⚙️",
    color: "from-blue-500/10 to-indigo-500/10 border-blue-200"
  },
  {
    type: ExamType.BSc,
    label: "BSc",
    description: "Sciences & math",
    emoji: "🔬",
    color: "from-green-500/10 to-teal-500/10 border-green-200"
  },
  {
    type: ExamType.MBA,
    label: "MBA",
    description: "Business & mgmt",
    emoji: "💼",
    color: "from-amber-500/10 to-orange-500/10 border-amber-200"
  },
  {
    type: ExamType.MCom,
    label: "MCom",
    description: "Commerce & finance",
    emoji: "📊",
    color: "from-purple-500/10 to-violet-500/10 border-purple-200"
  },
  {
    type: ExamType.BCA,
    label: "BCA",
    description: "Computer applications",
    emoji: "💻",
    color: "from-cyan-500/10 to-sky-500/10 border-cyan-200"
  },
  {
    type: ExamType.BCom,
    label: "BCom",
    description: "Commerce & accounting",
    emoji: "📚",
    color: "from-rose-500/10 to-pink-500/10 border-rose-200"
  }
];
const MOCK_NOTES = [
  {
    id: "m1",
    title: "JEE Advanced – Organic Chemistry Complete",
    subject: "Chemistry",
    examType: ExamType.JEE,
    price: 49,
    sales: 312,
    seller: "Rahul S.",
    description: "Comprehensive handwritten notes covering all JEE Advanced topics with solved examples and reaction mechanisms."
  },
  {
    id: "m2",
    title: "NEET Biology – Human Physiology Vol. 1",
    subject: "Biology",
    examType: ExamType.NEET,
    price: 39,
    sales: 278,
    seller: "Priya M.",
    description: "Detailed typed notes for Human Physiology. Includes diagrams, flowcharts and NCERT alignments."
  },
  {
    id: "m3",
    title: "UPSC Polity – Indian Constitution Simplified",
    subject: "Political Science",
    examType: ExamType.UPSC,
    price: 79,
    sales: 189,
    seller: "Amit K.",
    description: "Structured notes for UPSC Prelims and Mains. Covers all Articles, Amendments and landmark judgements."
  },
  {
    id: "m4",
    title: "GATE CS – Data Structures & Algorithms",
    subject: "Computer Science",
    examType: ExamType.GATE,
    price: 59,
    sales: 143,
    seller: "Shreya P.",
    description: "Algorithm analysis, tree traversals, sorting, hashing – everything for GATE CS preparation."
  },
  {
    id: "m5",
    title: "Class 12 Maths – Calculus & Vectors",
    subject: "Mathematics",
    examType: ExamType.Boards,
    price: 29,
    sales: 421,
    seller: "Vikram T.",
    description: "CBSE-aligned notes with step-by-step solutions. Perfect for boards and JEE Mains."
  },
  {
    id: "m6",
    title: "SAT Math – Complete Prep Guide 2024",
    subject: "Mathematics",
    examType: ExamType.International,
    price: 69,
    sales: 98,
    seller: "Ananya R.",
    description: "All SAT math topics with practice questions, tips and strategies for scoring 750+."
  }
];
function useInView(threshold = 0.12) {
  const ref = reactExports.useRef(null);
  const [inView, setInView] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}
function AnimatedSection({
  children,
  className = "",
  delay = 0
}) {
  const { ref, inView } = useInView();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className,
      style: {
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`
      },
      children
    }
  );
}
function CouponCard({ coupon }) {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    });
  };
  const expiryDate = coupon.expiryTimestamp ? new Date(Number(coupon.expiryTimestamp / 1000000n)).toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "short", year: "numeric" }
  ) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `coupon-card-${coupon.code}`,
      className: "group relative rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-smooth overflow-hidden flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-black px-3 py-1 rounded-bl-xl rounded-tr-xl", children: [
          Number(coupon.discountPercent),
          "% OFF"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Promo Code" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-display font-black text-foreground tracking-widest uppercase truncate", children: coupon.code })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Save",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-primary", children: [
              Number(coupon.discountPercent),
              "%"
            ] }),
            " ",
            "on your purchase"
          ] }),
          expiryDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-400 inline-block shrink-0" }),
            "Expires ",
            expiryDate
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            Number(coupon.usedCount),
            " / ",
            Number(coupon.maxUses),
            " uses"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 pt-2 border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleCopy,
            "data-ocid": `coupon-copy-${coupon.code}`,
            className: "w-full flex items-center justify-center gap-2 h-9 rounded-lg border border-primary/30 bg-primary/5 text-primary text-sm font-semibold hover:bg-primary/10 transition-smooth active:scale-95",
            children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }),
              "Copied!"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
              "Copy Code"
            ] })
          }
        ) })
      ]
    }
  );
}
function TopCouponsSection() {
  const { actor, isLoading } = useBackend();
  const { data: coupons, isLoading: couponsLoading } = useQuery({
    queryKey: ["public-coupons"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        const all = await actor.listAllCoupons();
        const now = BigInt(Date.now()) * 1000000n;
        return all.filter(
          (c) => c.isActive && Number(c.usedCount) < Number(c.maxUses) && (!c.expiryTimestamp || c.expiryTimestamp > now)
        ).slice(0, 6);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isLoading
  });
  const activeCoupons = coupons ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "bg-muted/30 border-b border-border py-14 md:py-18",
      "data-ocid": "top-coupons-section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-primary border-primary/30 mb-3",
                children: "🎟️ Limited Offers"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-display font-bold text-foreground mb-2", children: "Top Coupons & Deals" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md", children: "Use these promo codes at checkout for instant savings on your next purchase." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/marketplace", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "border-primary/30 text-primary hover:bg-primary/5 font-medium shrink-0",
              "data-ocid": "coupons-browse-btn",
              children: [
                "Browse Notes ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
              ]
            }
          ) })
        ] }),
        couponsLoading || isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "card", count: 3 }) : activeCoupons.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-6 h-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: "Check back soon for deals!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "New coupon codes are added regularly. Follow us to stay updated on the latest discounts." })
        ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: activeCoupons.map((coupon, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 80, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CouponCard, { coupon }) }, coupon.code)) })
      ] })
    }
  );
}
function FeaturedNotesSection() {
  const { actor, isLoading } = useBackend();
  const { data: notes, isLoading: notesLoading } = useQuery({
    queryKey: ["featured-notes"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.listNotes({});
      return results.slice(0, 6);
    },
    enabled: !!actor && !isLoading
  });
  const loading = isLoading || notesLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-14 md:py-20 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-primary border-primary/30 mb-3",
            children: "✨ Trending Now"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-display font-bold text-foreground mb-2", children: "Featured Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md", children: "Top-rated study materials chosen by our editorial team this week." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/marketplace", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          className: "border-primary/30 text-primary hover:bg-primary/5 font-medium",
          "data-ocid": "home-view-all-notes",
          children: [
            "View All Notes ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
          ]
        }
      ) })
    ] }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "card", count: 6 }) : notes && notes.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: notes.map((note, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 80, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NoteCard, { note }) }, note.id.toString())) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: MOCK_NOTES.map((mock, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 80, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MockNoteCard, { ...mock }) }, mock.id)) })
  ] }) });
}
function MockNoteCard({
  id,
  title,
  subject,
  examType,
  price,
  sales,
  seller,
  description
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      "data-ocid": `mock-note-card-${id}`,
      className: "group relative rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card transition-smooth hover:-translate-y-0.5 flex flex-col overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExamBadge, { examType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium", children: subject })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-smooth", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-auto pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-blue-600 dark:text-blue-400", children: seller }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
              sales,
              " sold"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: `w-3.5 h-3.5 ${i <= 4 ? "fill-accent text-accent" : "text-muted-foreground"}`
              },
              i
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-1", children: [
              "(",
              sales,
              ")"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 pt-2 border-t border-border/60 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl font-display font-bold text-foreground", children: [
            "₹",
            price
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/marketplace", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", className: "h-8 px-2.5 text-xs", children: "Details" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/marketplace", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-8 px-2.5 text-xs bg-accent text-accent-foreground hover:bg-accent/90",
                children: [
                  "Buy ₹",
                  price
                ]
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
function HomeFooter() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card border-t border-border", "data-ocid": "footer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-xl text-foreground", children: "Notes4study" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs leading-relaxed mb-4", children: "India's #1 marketplace for study notes. Buy and sell high-quality notes for every exam and course." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "📧",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "mailto:notes4study02@gmail.com",
              className: "hover:text-primary transition-smooth",
              children: "notes4study02@gmail.com"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-bold text-foreground text-sm mb-4", children: "Quick Links" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
          { label: "Marketplace", to: "/marketplace" },
          { label: "Exams", to: "/exams" },
          { label: "Courses", to: "/courses" },
          { label: "College Notes", to: "/college-notes" }
        ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: l.to,
            className: "text-sm text-muted-foreground hover:text-primary transition-smooth",
            children: l.label
          }
        ) }, l.label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-bold text-foreground text-sm mb-4", children: "Sell" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
          { label: "Upload Notes", to: "/seller-dashboard" },
          { label: "Seller Dashboard", to: "/seller-dashboard" },
          { label: "Earnings", to: "/seller-dashboard" },
          { label: "Referral Program", to: "/referral" }
        ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: l.to,
            className: "text-sm text-muted-foreground hover:text-primary transition-smooth",
            children: l.label
          }
        ) }, l.label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-bold text-foreground text-sm mb-4", children: "Legal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
          { label: "Terms & Conditions", to: "/terms" },
          { label: "Privacy Policy", to: "/privacy" },
          { label: "Refund Policy", to: "/refund" },
          { label: "How It Works", to: "/how-it-works" }
        ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: l.to,
            className: "text-sm text-muted-foreground hover:text-primary transition-smooth",
            children: l.label
          }
        ) }, l.label)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "© ",
        year,
        " Notes4study. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5 text-secondary" }),
          " Secure Payments"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 text-primary" }),
          " 256-bit SSL Encrypted"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400 text-xs font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3 h-3 shrink-0" }),
          "Site Verified & Protected"
        ] })
      ] })
    ] })
  ] }) });
}
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.35 0.22 265) 0%, oklch(0.28 0.2 290) 50%, oklch(0.22 0.18 310) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl",
              style: { background: "oklch(0.7 0.2 200)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-15 blur-3xl",
              style: { background: "oklch(0.7 0.18 320)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-screen-xl mx-auto px-4 sm:px-6 py-16 md:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 text-white/90 text-xs font-semibold mb-6 bg-white/10 backdrop-blur-sm",
                  "data-ocid": "hero-badge",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-yellow-300" }),
                    "India's #1 Notes Marketplace"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-5xl lg:text-6xl font-display font-black text-white leading-[1.08] mb-5 tracking-tight", children: [
                "India's #1",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-block", children: [
                  "Notes",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "svg",
                    {
                      className: "absolute -bottom-1 left-0 w-full",
                      viewBox: "0 0 200 8",
                      fill: "none",
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M1 5.5C40 2 80 1 100 2C120 3 160 5 199 5.5",
                          stroke: "#fbbf24",
                          strokeWidth: "3",
                          strokeLinecap: "round"
                        }
                      )
                    }
                  )
                ] }),
                " ",
                "Marketplace"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg text-white/80 mb-8 leading-relaxed max-w-xl", children: [
                "Buy, sell, and access study notes for every exam, course, and college in India. Trusted by",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white", children: "50,000+ students" }),
                ". Starting at just ₹9."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/marketplace", "data-ocid": "hero-browse-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    className: "bg-white text-primary hover:bg-white/90 font-bold shadow-elevated px-7 h-12 transition-smooth",
                    children: [
                      "Browse Notes ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", "data-ocid": "hero-sell-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    variant: "outline",
                    className: "border-white/40 text-white hover:bg-white/10 font-semibold px-7 h-12",
                    children: "Sell Your Notes"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6",
                  "data-ocid": "hero-stats-row",
                  children: [
                    { value: "50,000+", label: "Students" },
                    { value: "10,000+", label: "Notes" },
                    { value: "₹9", label: "Starting Price" },
                    { value: "500+", label: "Verified Sellers" }
                  ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex flex-col items-center text-center px-3 py-2 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-display font-black text-white leading-tight", children: s.value }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/70", children: s.label })
                      ]
                    },
                    s.label
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 flex-wrap", children: [
                { icon: CircleCheck, text: "Secure SSL Payments" },
                { icon: CircleCheck, text: "Verified Sellers" },
                { icon: CircleCheck, text: "Instant Access" }
              ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-1.5 text-xs text-white/70",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-green-300" }),
                    text
                  ]
                },
                text
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:flex justify-end items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 rounded-3xl blur-2xl scale-110 opacity-40",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.6 0.18 265), oklch(0.6 0.15 320))"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/hero-students-marketplace.dim_900x560.png",
                  alt: "Students studying with Notes4study",
                  className: "relative w-full max-w-lg rounded-3xl shadow-elevated"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-4 -left-4 bg-card rounded-xl shadow-elevated px-4 py-3 flex items-center gap-3 border border-border backdrop-blur-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 fill-accent text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-bold text-foreground", children: "4.8 / 5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "10,000+ students" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-4 -right-4 bg-card rounded-xl shadow-elevated px-4 py-3 border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-bold text-foreground", children: "₹9 – ₹79" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "per subject" })
              ] })
            ] }) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-b border-border",
        "data-ocid": "trust-badges",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: TRUST_BADGES.map((badge, i) => {
          const Icon = badge.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 80, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center text-center gap-3 p-4 rounded-2xl hover:bg-muted/30 transition-smooth",
              "data-ocid": `trust-badge-${badge.label.toLowerCase().replace(/\s+/g, "-")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-12 h-12 rounded-2xl ${badge.bg} flex items-center justify-center`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-6 h-6 ${badge.color}` })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-display font-black text-foreground", children: badge.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: badge.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: badge.sub })
                ] })
              ]
            }
          ) }, badge.label);
        }) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border py-14 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-primary border-primary/30 mb-3",
            children: "📂 Browse by Category"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-display font-bold text-foreground mb-2", children: "Find Notes for Your Need" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg mx-auto", children: "Explore our top categories — competitive exams, college courses, and institution-specific notes." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10", children: FEATURED_CATEGORIES.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 100, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: cat.link,
          "data-ocid": cat.ocid,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.gradient} p-6 cursor-pointer transition-smooth hover:scale-105 hover:shadow-elevated`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-smooth rounded-2xl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: cat.emoji }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-white text-xl mb-1", children: cat.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm", children: cat.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-white/90 text-sm font-semibold mt-1", children: [
                    "Explore ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ] })
                ] })
              ]
            }
          )
        }
      ) }, cat.title)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3", children: [
        EXAM_CATEGORIES.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 50, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/marketplace",
            search: { exam: cat.type },
            "data-ocid": `home-exam-${cat.type.toLowerCase()}`,
            className: `group flex flex-col items-center gap-2 p-4 rounded-2xl border bg-gradient-to-br ${cat.color} hover:shadow-card hover:scale-105 transition-smooth text-center block`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: cat.emoji }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ExamBadge, { examType: cat.type, className: "text-xs" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: cat.count })
            ]
          }
        ) }, cat.type)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: EXAM_CATEGORIES.length * 50, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/college-notes",
            "data-ocid": "home-exam-college-notes",
            className: "group flex flex-col items-center gap-2 p-4 rounded-2xl border bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border-violet-200 hover:shadow-card hover:scale-105 transition-smooth text-center block",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(School, { className: "w-7 h-7 text-violet-600" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold bg-violet-100 text-violet-700 border border-violet-200", children: "College" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "500+ notes" })
            ]
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background border-b border-border py-14 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-secondary border-secondary/30 mb-3",
            children: "⚡ Simple & Easy"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-display font-bold text-foreground mb-3", children: "How It Works" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Three simple steps to start buying or selling study notes." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: HOW_IT_WORKS.map((step, i) => {
        const Icon = step.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 120, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative flex flex-col gap-4 p-6 rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-smooth",
            "data-ocid": `how-step-${step.step}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl font-display font-black text-muted-foreground/20 select-none leading-none", children: step.step }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-11 h-11 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-white" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base mb-1", children: step.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: step.description })
              ] }),
              i < HOW_IT_WORKS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground/30 z-10" })
            ]
          }
        ) }, step.step);
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden py-14 md:py-18",
        style: {
          background: "linear-gradient(135deg, oklch(0.38 0.2 265) 0%, oklch(0.32 0.18 290) 50%, oklch(0.26 0.17 310) 100%)"
        },
        "data-ocid": "stats-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl bg-white" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-10 blur-3xl bg-white" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-screen-xl mx-auto px-4 sm:px-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { className: "text-center mb-10", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-display font-bold text-white mb-2", children: "Trusted by Thousands Across India" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70", children: "Real numbers from our growing community" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: ANIMATED_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center text-center gap-2 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 transition-smooth",
                  "data-ocid": `stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-white" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl md:text-3xl font-display font-black text-white", children: stat.value }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/70", children: stat.label })
                  ]
                }
              ) }, stat.label);
            }) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedNotesSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopCouponsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border py-14 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-primary border-primary/30 mb-3",
            children: "🎓 Browse by Program"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-display font-bold text-foreground mb-2", children: "Popular College Courses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg", children: "Notes for UG and PG programs. Find resources for your course and college." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "border-primary/30 text-primary hover:bg-primary/5 font-medium shrink-0",
              "data-ocid": "home-view-all-courses",
              children: [
                "All Programs ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
              ]
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4", children: TOP_COURSES.map((course, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 60, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/course/$courseType",
          params: { courseType: course.type },
          "data-ocid": `home-course-${course.type}`,
          className: `group flex flex-col items-center gap-3 p-5 rounded-2xl border bg-gradient-to-br ${course.color} hover:shadow-card hover:scale-105 transition-smooth text-center block`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: course.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-bold text-foreground", children: course.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: course.description })
            ] })
          ]
        }
      ) }, course.type)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background border-b border-border py-14 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-accent border-accent/30 mb-3",
            children: "💬 Student Reviews"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-display font-bold text-foreground mb-3", children: "What Students Say" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Real feedback from students who've used Notes4study to crack their exams." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { delay: i * 100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col gap-4 p-6 rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-smooth h-full",
          "data-ocid": `testimonial-${i}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: Array.from({ length: t.stars }).map((_, si) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: "w-4 h-4 fill-accent text-accent"
              },
              `star-${t.name}-${si}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground leading-relaxed flex-1", children: [
              '"',
              t.quote,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-white", children: t.avatar }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: t.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t.role })
              ] })
            ] })
          ]
        }
      ) }, t.name)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-screen-xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedSection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden rounded-3xl border border-border bg-card shadow-card p-8 md:p-12 flex flex-col md:flex-row items-center gap-8",
        "data-ocid": "referral-promo",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none rounded-3xl",
              style: {
                background: "linear-gradient(135deg, oklch(0.45 0.18 265 / 0.06) 0%, oklch(0.55 0.16 310 / 0.08) 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-9 h-9 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 text-center md:text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-primary border-primary/30 mb-2",
                children: "🎁 Referral Program"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl md:text-3xl font-display font-black text-foreground mb-2", children: [
              "Refer a Friend, Earn",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "₹10!" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg", children: "Share your unique invite link. When your friend signs up and buys their first note, you both get ₹10 added to your wallets — instantly!" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/referral", "data-ocid": "referral-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-elevated px-8 h-12",
              children: [
                "Get Your Link ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
              ]
            }
          ) }) })
        ]
      }
    ) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden py-16 md:py-22",
        style: {
          background: "linear-gradient(135deg, oklch(0.38 0.2 265) 0%, oklch(0.3 0.18 290) 50%, oklch(0.24 0.16 315) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl bg-white" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-10 blur-3xl bg-white" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-screen-xl mx-auto px-4 sm:px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatedSection, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-yellow-300" }),
              "Join 50,000+ students today"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-display font-black text-white mb-4 leading-tight", children: "Ready to Study Smarter?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/75 mb-8 max-w-lg mx-auto text-lg leading-relaxed", children: "Access thousands of quality notes for your exam. First note from ₹9. No subscription required." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", "data-ocid": "cta-signup-btn", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "bg-white text-primary hover:bg-white/90 font-bold shadow-elevated px-8 h-12",
                  children: [
                    "Sign Up Free ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/marketplace", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  className: "border-white/40 text-white hover:bg-white/10 font-semibold px-8 h-12",
                  "data-ocid": "cta-browse-btn",
                  children: "Browse Notes First"
                }
              ) })
            ] })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HomeFooter, {})
  ] });
}
export {
  HomePage
};
