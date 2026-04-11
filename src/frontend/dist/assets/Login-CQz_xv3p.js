import { g as createLucideIcon, z as useInternetIdentity, u as useBackend, p as useNavigate, e as useQuery, r as reactExports, j as jsxRuntimeExports, a as BookOpen, b as Lock, S as ShieldCheck, B as Button, L as Link } from "./index-ND3BQj-c.js";
import { S as Star } from "./star-BPDByswT.js";
import { Z as Zap } from "./zap-DuPeM7zH.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode);
const FEATURES = [
  {
    icon: ShieldCheck,
    text: "Secure Internet Identity login — no passwords needed"
  },
  { icon: Zap, text: "Access purchased notes instantly after payment" },
  { icon: Globe, text: "Available on any device, anywhere" }
];
const TRUST_BADGES = [
  { icon: Star, label: "4.9★ Rating", sub: "500+ students" },
  { icon: Lock, label: "Secure Login", sub: "Internet Identity" },
  { icon: ShieldCheck, label: "Safe Payments", sub: "Stripe protected" }
];
function LoginPage() {
  const { login, loginStatus, identity } = useInternetIdentity();
  const { actor, isLoading: actorLoading } = useBackend();
  const navigate = useNavigate();
  const isLoggingIn = loginStatus === "logging-in";
  const isAuthenticated = !!identity;
  const { data: userRole, isLoading: roleLoading } = useQuery({
    queryKey: ["callerUserRole"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserRole();
    },
    enabled: isAuthenticated && !!actor && !actorLoading,
    retry: false
  });
  reactExports.useEffect(() => {
    if (!isAuthenticated || roleLoading || actorLoading) return;
    if (userRole === "guest") {
      navigate({ to: "/register" });
    } else if (userRole) {
      navigate({ to: "/marketplace" });
    }
  }, [isAuthenticated, userRole, roleLoading, actorLoading, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-16 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-8 shadow-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary mx-auto flex items-center justify-center mb-4 shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl font-display font-bold text-foreground", children: [
        "Welcome to ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Study" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: "India's trusted marketplace for high-quality study notes. Buy and sell notes for JEE, NEET, GATE, UPSC & more." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 mb-8", children: TRUST_BADGES.map(({ icon: Icon, label, sub }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-1 bg-muted/40 rounded-xl p-2.5 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground leading-tight", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground leading-tight", children: sub })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-primary shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary", children: "Secure Login via Internet Identity" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "No passwords. Your private key never leaves your device." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 mb-8", children: FEATURES.map((feat) => {
      const Icon = feat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full bg-secondary/15 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3 text-secondary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80", children: feat.text })
      ] }, feat.text);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-12 text-base shadow-md",
        size: "lg",
        onClick: () => login(),
        disabled: isLoggingIn || isAuthenticated && (roleLoading || actorLoading),
        "data-ocid": "login-with-ii",
        children: isLoggingIn || isAuthenticated && (roleLoading || actorLoading) ? "Connecting..." : "Sign in with Internet Identity"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-4", children: [
      "New here?",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/register",
          className: "text-primary font-medium hover:underline",
          "data-ocid": "login-register-link",
          children: "Create your account"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[10px] text-muted-foreground mt-3", children: "By signing in, you agree to our Terms of Service and Privacy Policy." })
  ] }) }) });
}
export {
  LoginPage
};
