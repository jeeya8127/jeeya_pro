import { j as jsxRuntimeExports, a as BookOpen, S as ShieldCheck, b as Lock } from "./index-4BbHn-HT.js";
import { F as FileText } from "./file-text-CS5_zlgj.js";
import { M as Mail } from "./mail-BxfrQDWD.js";
import { C as CircleAlert } from "./circle-alert-D5gI4vn9.js";
import { S as Settings } from "./settings-CR6S5sqr.js";
import { R as RefreshCcw } from "./refresh-ccw-BP4Yxyku.js";
const LAST_UPDATED = "April 2026";
const CONTACT_EMAIL = "notes4study02@gmail.com";
const sections = [
  {
    id: "user-responsibility",
    icon: FileText,
    title: "1. User Responsibility",
    content: "All users — students, teachers, and professionals — are responsible for the content they upload. Every note must be original or properly authorized by the copyright owner. Submitting plagiarized, copied, or unauthorized content is strictly prohibited and may result in immediate account suspension and legal action. By uploading content, you confirm that you hold the rights to distribute it and that it does not infringe any third-party intellectual property rights."
  },
  {
    id: "pricing-policy",
    icon: BookOpen,
    title: "2. Pricing Policy",
    content: "All study materials listed on Notes4study must be priced within the range of ₹9 to ₹79. College notes are fixed at ₹9. Listings that fall outside this range will be rejected or removed without notice. The platform reserves the right to update pricing guidelines at any time. Sellers are encouraged to price their notes fairly, reflecting the quality and depth of the content provided."
  },
  {
    id: "payment-transactions",
    icon: ShieldCheck,
    title: "3. Payment & Transactions",
    get content() {
      return `All payments made on Notes4study are processed through secure, encrypted channels. Once a purchase is completed, it is considered final and non-refundable under standard conditions. Exceptions may be made in cases of proven technical failures where the purchased content was inaccessible. Refund requests must be submitted within 7 days of purchase via email at ${CONTACT_EMAIL}. The platform does not store payment card details; all payment processing is handled by certified payment gateways.`;
    }
  },
  {
    id: "content-guidelines",
    icon: CircleAlert,
    title: "4. Content Guidelines",
    content: "All uploaded notes must be educational, relevant, and appropriate for the academic community. Content that is offensive, misleading, harmful, sexually explicit, or politically inflammatory will be removed immediately and the uploading account may be suspended permanently. Notes must be clearly described with an accurate title, subject, category, and description to help buyers make informed decisions. Spam or low-quality content will not be tolerated."
  },
  {
    id: "account-security",
    icon: Lock,
    title: "5. Account Security",
    get content() {
      return `Users are solely responsible for maintaining the confidentiality of their account credentials, including passwords and Internet Identity sessions. The platform is not liable for any unauthorized access resulting from user negligence. If you suspect unauthorized access to your account, contact us immediately at ${CONTACT_EMAIL}. Do not share your login credentials with third parties.`;
    }
  },
  {
    id: "platform-rights",
    icon: Settings,
    title: "6. Platform Rights",
    get content() {
      return `Notes4study reserves the right to remove any content, suspend or permanently ban any account, or update these policies at any time and without prior notice to maintain the quality, safety, and integrity of the platform. Decisions made by the platform regarding content removal or account suspension are final. Users who believe an action was taken in error may appeal by contacting ${CONTACT_EMAIL}.`;
    }
  },
  {
    id: "privacy-summary",
    icon: ShieldCheck,
    title: "7. Privacy Policy",
    content: "User data collected on Notes4study — including account information, purchase history, and usage patterns — is used exclusively for service delivery and platform improvements. Your personal data will not be sold, rented, or shared with third parties without your explicit consent, except as required by applicable law or lawful government order. Data is stored securely on our platform infrastructure. For full details, see our Privacy Policy page."
  },
  {
    id: "changes-to-policy",
    icon: RefreshCcw,
    title: "8. Changes to Policy",
    get content() {
      return `We may update these Terms and Conditions from time to time to reflect changes in our services, legal requirements, or business practices. The most recent version will always be available on this page with the "Last Updated" date. Continued use of the Notes4study platform after any changes are posted constitutes your acceptance of the revised terms. If you disagree with any updates, please discontinue use of the platform and contact us at ${CONTACT_EMAIL}.`;
    }
  }
];
function TermsAndConditionsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-gradient-to-br from-primary/90 via-purple-600/80 to-blue-700/90 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-16 relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium bg-white/20 backdrop-blur rounded-full px-3 py-1", children: "Legal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl sm:text-4xl font-display font-bold mb-3", children: "Terms & Conditions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm sm:text-base max-w-2xl", children: "Please read these terms carefully before using Notes4study. By accessing or using our platform, you agree to be bound by these terms." }),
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 p-4 rounded-xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-5 h-5 text-primary shrink-0 mt-0.5 sm:mt-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/80", children: [
          "Questions about these terms? Contact us at",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `mailto:${CONTACT_EMAIL}`,
              className: "text-primary font-medium hover:underline",
              children: CONTACT_EMAIL
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: sections.map((section) => {
        const Icon = section.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-2xl border border-border shadow-subtle overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-6 py-4 border-b border-border bg-muted/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-base sm:text-lg", children: section.title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm sm:text-base text-foreground/75 leading-relaxed", children: section.content }) })
            ]
          },
          section.id
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-8 h-8 text-primary mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "Have questions?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-3", children: "Reach out to our team for any concerns about these terms." }),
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
  TermsAndConditionsPage
};
