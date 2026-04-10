import { g as createLucideIcon, j as jsxRuntimeExports, a as BookOpen, c as Search, L as Link, U as Upload, T as Tag, W as Wallet, r as reactExports, ae as ChevronDown } from "./index-4BbHn-HT.js";
import { S as ShoppingCart } from "./shopping-cart-CC6_Pot4.js";
import { A as ArrowRight } from "./arrow-right-CdOAc3Ff.js";
import { T as TrendingUp } from "./trending-up-BSXRWqmA.js";
import { S as Shield } from "./shield-Dqj4b_RY.js";
import { S as Star } from "./star-DbRRZA8m.js";
import { D as Download } from "./download-CeG9VswO.js";
import { M as Mail } from "./mail-BxfrQDWD.js";
import { C as ChevronUp } from "./chevron-up-DszzfT-S.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
const CONTACT_EMAIL = "notes4study02@gmail.com";
const buyerSteps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description: "Sign up with Internet Identity — no password needed. Choose the Student or Buyer role to get started. It's free to join."
  },
  {
    icon: Search,
    title: "Browse & Discover",
    description: "Explore notes by category: Exams (JEE, NEET, UPSC, GATE…), Courses (BTech, MBA, BCom…), College Notes, or use the search bar to find exactly what you need."
  },
  {
    icon: ShoppingCart,
    title: "Purchase Securely",
    description: "Add wallet balance and purchase any note for just ₹9–₹99. All transactions are encrypted and processed through Stripe."
  },
  {
    icon: BookOpen,
    title: "Access Instantly",
    description: "After purchase, notes appear in your Library. Open the secure viewer to read online. Your access never expires."
  }
];
const sellerSteps = [
  {
    icon: UserPlus,
    title: "Register as Seller",
    description: "Create an account and choose the Teacher or Seller role. Your seller dashboard is activated immediately after sign-up."
  },
  {
    icon: Upload,
    title: "Upload Your Notes",
    description: "Upload PDF, DOC, or image files. Add a title, subject, category, and detailed description. Tag the note to an exam, course, or college."
  },
  {
    icon: Tag,
    title: "Set Your Price",
    description: "Price your notes between ₹9 and ₹99. Fair pricing leads to more sales. The platform takes a 5% commission; you keep 95%."
  },
  {
    icon: TrendingUp,
    title: "Earn from Every Sale",
    description: "Earnings go directly to your in-platform wallet. Track your sales and earnings in real-time from your Seller Dashboard."
  }
];
const features = [
  {
    icon: Wallet,
    title: "In-Platform Wallet",
    description: "Top up your wallet to buy notes, or earn into it by selling. Withdraw your balance when you're ready."
  },
  {
    icon: Shield,
    title: "Secure Note Viewer",
    description: "All notes are read in a protected viewer — no downloads, no screenshots, watermarks applied automatically."
  },
  {
    icon: Star,
    title: "Ratings & Reviews",
    description: "Only buyers who have purchased a note can leave ratings and reviews, ensuring genuine feedback."
  },
  {
    icon: Download,
    title: "Instant Access",
    description: "Purchased notes are available forever in your library — access them anytime, on any device."
  }
];
const faqs = [
  {
    q: "Is it free to join Notes4study?",
    a: "Yes, creating an account is completely free. You only pay when you purchase a note (₹9–₹99 per note)."
  },
  {
    q: "How do I add money to my wallet?",
    a: "Go to your Wallet page and choose a top-up amount. Payments are processed via Stripe — you can pay by card, UPI, or other supported methods."
  },
  {
    q: "How much does the platform charge sellers?",
    a: "Notes4study takes a 5% platform commission on each sale. You receive 95% of the note price directly into your wallet."
  },
  {
    q: "Can I download notes after purchasing?",
    a: "Notes are accessed through our secure, watermarked viewer to protect seller content. Downloading is not supported by default."
  },
  {
    q: "What file formats are accepted for uploading?",
    a: "You can upload PDF, DOC/DOCX, and image files (PNG, JPG). PDF format is recommended for the best reading experience."
  },
  {
    q: "Who can leave a review?",
    a: "Only buyers who have purchased and accessed a note can submit ratings and reviews. This ensures all feedback is genuine."
  },
  {
    q: "What happens if I have a problem with a purchase?",
    a: `Contact us at ${CONTACT_EMAIL} within 7 days of purchase. See our Refund Policy for details on how we handle technical issues.`
  },
  {
    q: "How do I withdraw my earnings?",
    a: "Go to your Wallet and use the Withdraw feature. Enter your bank or UPI details and the amount. Withdrawals are simulated in the current version; real payouts are planned."
  }
];
function FaqItem({ q, a }) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((prev) => !prev),
        className: "w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-card hover:bg-muted/30 transition-smooth",
        "data-ocid": "faq-toggle",
        "aria-expanded": open,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm sm:text-base", children: q }),
          open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground shrink-0" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-4 pt-1 bg-card border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/70 leading-relaxed", children: a }) })
  ] });
}
function StepCard({
  icon: Icon,
  title,
  description,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 z-10 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
      index < 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0.5 flex-1 bg-border mt-2 mb-0" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-8 last:pb-0 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-primary/60 uppercase tracking-wider", children: [
        "Step ",
        index + 1
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/70 leading-relaxed", children: description })
    ] })
  ] });
}
function HowItWorksPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-gradient-to-br from-primary/90 via-purple-600/80 to-blue-700/90 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-16 relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-5 h-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium bg-white/20 backdrop-blur rounded-full px-3 py-1", children: "Guide" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl sm:text-4xl font-display font-bold mb-3", children: "How It Works" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm sm:text-base max-w-2xl", children: "Notes4study is the simplest way to buy high-quality study notes or earn by sharing your knowledge. Here's everything you need to know." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-12 space-y-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-subtle p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold", children: "For Students" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg leading-tight", children: "Buying Notes" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: buyerSteps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StepCard, { ...step, index: i }, step.title)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/register",
              className: "mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium hover:bg-primary/90 transition-smooth w-full",
              "data-ocid": "hiw-buyer-cta",
              children: [
                "Get Started Free",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-subtle p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold", children: "For Teachers" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg leading-tight", children: "Selling Notes" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: sellerSteps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StepCard, { ...step, index: i }, step.title)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/seller-dashboard",
              className: "mt-4 flex items-center justify-center gap-2 rounded-xl border border-border bg-card text-foreground px-4 py-2.5 text-sm font-medium hover:bg-muted/40 transition-smooth w-full",
              "data-ocid": "hiw-seller-cta",
              children: [
                "Seller Dashboard",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-6 text-center", children: "Platform Features" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: features.map((f) => {
          const Icon = f.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border shadow-subtle p-5 flex gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: f.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/70 leading-relaxed", children: f.description })
                ] })
              ]
            },
            f.title
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 sm:p-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/15 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-6 h-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Fair Commission Model" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground/70 text-sm sm:text-base max-w-lg mx-auto mb-4", children: [
          "For every note you sell, you keep",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "95% of the price" }),
          ". The platform retains a transparent",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "5% commission" }),
          " to cover infrastructure and operations. No hidden fees."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-6 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-primary", children: "95%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Seller Earnings" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-muted-foreground", children: "5%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Platform Fee" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-6 text-center", children: "Frequently Asked Questions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: faqs.map((faq) => /* @__PURE__ */ jsxRuntimeExports.jsx(FaqItem, { q: faq.q, a: faq.a }, faq.q)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-8 h-8 text-primary mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "Still have questions?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-3", children: "Our support team is happy to help — reach out anytime." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: `mailto:${CONTACT_EMAIL}`,
            className: "inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4" }),
              CONTACT_EMAIL
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  HowItWorksPage
};
