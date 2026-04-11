import { j as jsxRuntimeExports } from "./index-ND3BQj-c.js";
import { R as RefreshCcw } from "./refresh-ccw-eBUpsAVE.js";
import { M as Mail } from "./mail-ChoE9Bzz.js";
import { T as TriangleAlert } from "./triangle-alert-BvxJvXTl.js";
import { C as CircleCheckBig } from "./circle-check-big-CFdv2LYB.js";
import { C as CircleX } from "./circle-x-BNgZ-g8R.js";
import { M as MessageSquare } from "./message-square-mV4YNkVu.js";
import { C as Clock } from "./clock-CK0lijXI.js";
const LAST_UPDATED = "April 2026";
const CONTACT_EMAIL = "notes4study02@gmail.com";
const steps = [
  {
    step: "01",
    icon: Mail,
    title: "Contact Us",
    description: `Email ${CONTACT_EMAIL} with subject line "Refund Request – [Order ID]" within 7 days of purchase.`
  },
  {
    step: "02",
    icon: MessageSquare,
    title: "Describe the Issue",
    description: "Include your transaction ID, the note title, and a clear description of the technical problem you encountered."
  },
  {
    step: "03",
    icon: Clock,
    title: "Review Period",
    description: "Our team will investigate the issue and respond within 2 business days with a decision or follow-up questions."
  },
  {
    step: "04",
    icon: CircleCheckBig,
    title: "Resolution",
    description: "Approved refunds are credited to your Notes4study wallet within 5 business days and can be used for future purchases."
  }
];
const eligibleReasons = [
  "Content was completely inaccessible after purchase due to a platform error",
  "The note file was corrupted or unreadable upon delivery",
  "Duplicate charge occurred for the same note",
  "Wrong note was delivered due to a platform bug"
];
const ineligibleReasons = [
  "Change of mind after purchase",
  "Content did not match personal expectations (not a technical fault)",
  "Already read or downloaded the note",
  "Request submitted more than 7 days after purchase",
  "Account suspension due to policy violations"
];
function RefundPolicyPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-gradient-to-br from-primary/90 via-purple-600/80 to-blue-700/90 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-16 relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "w-5 h-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium bg-white/20 backdrop-blur rounded-full px-3 py-1", children: "Legal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl sm:text-4xl font-display font-bold mb-3", children: "Refund Policy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm sm:text-base max-w-2xl", children: "Understand our refund process for digital purchases on Notes4study." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap items-center gap-4 text-sm text-white/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Last Updated: ",
            LAST_UPDATED
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: `mailto:${CONTACT_EMAIL}`,
              className: "inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-smooth underline underline-offset-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4" }),
                CONTACT_EMAIL
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 text-amber-500 shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm mb-1", children: "Digital Goods — No Standard Refunds" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/70", children: [
            "As Notes4study sells digital goods (study notes and documents), all sales are ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "final by default" }),
            ". Refunds are only granted in cases of verified technical failures as described below."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-6 mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-subtle overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-4 border-b border-border bg-green-500/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-green-600 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Eligible for Refund" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "px-5 py-4 space-y-3", children: eligibleReasons.map((reason) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-start gap-2 text-sm text-foreground/75",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" }),
                reason
              ]
            },
            reason
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-subtle overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-4 border-b border-border bg-destructive/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-5 h-5 text-destructive shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Not Eligible for Refund" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "px-5 py-4 space-y-3", children: ineligibleReasons.map((reason) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-start gap-2 text-sm text-foreground/75",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" }),
                reason
              ]
            },
            reason
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-6", children: "How to Request a Refund" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: steps.map((s) => {
          const Icon = s.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border shadow-subtle p-5 flex gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-primary/60 uppercase tracking-wider", children: [
                    "Step ",
                    s.step
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mt-0.5 mb-1", children: s.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/70 leading-relaxed", children: s.description })
                ] })
              ]
            },
            s.step
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 bg-card rounded-2xl border border-border shadow-subtle p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Resolution Timeline" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
          {
            label: "Acknowledgement",
            time: "Within 24 hours",
            note: "We confirm receipt of your refund request."
          },
          {
            label: "Investigation",
            time: "1–2 business days",
            note: "Our team verifies the technical issue."
          },
          {
            label: "Decision",
            time: "2–3 business days",
            note: "You are notified of approval or rejection."
          },
          {
            label: "Credit Issued",
            time: "Up to 5 business days",
            note: "Approved refunds appear in your wallet."
          }
        ].map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-border last:border-b-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm w-32 shrink-0", children: row.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-verified", children: row.time }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: row.note })
            ]
          },
          row.label
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-8 h-8 text-primary mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "Need a Refund?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-3", children: "Send your request with your transaction ID within 7 days of purchase." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: `mailto:${CONTACT_EMAIL}?subject=Refund Request`,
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
  RefundPolicyPage
};
