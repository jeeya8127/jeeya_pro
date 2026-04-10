import { z as useInternetIdentity, u as useBackend, p as useNavigate, A as useQueryClient, r as reactExports, C as useMutation, j as jsxRuntimeExports, b as Lock, B as Button, S as ShieldCheck, d as Gift, G as GraduationCap, a as BookOpen, q as Input, K as LoaderCircle, H as ue, Y as UserRole } from "./index-q9_m7bVq.js";
import { L as Label } from "./label-CWSXIxiA.js";
import "./types-D4K3H1w5.js";
import { U as UserCheck } from "./user-check-CqnSjjHb.js";
import { C as CircleCheck } from "./circle-check-OYfSjD0d.js";
import { B as Building2 } from "./building-2-BC-Osss3.js";
const ROLE_OPTIONS = [
  {
    label: "Student",
    subtitle: "Buyer",
    icon: GraduationCap,
    description: "Browse, purchase, and securely access study notes from top educators and peers.",
    benefits: [
      "Browse all notes across colleges & exams",
      "Purchase and access notes securely",
      "Notes from JEE, NEET, UPSC, GATE & more",
      "College-specific notes sections"
    ],
    roleKey: "student",
    accentClass: "text-primary",
    selectedBg: "border-primary bg-primary/5"
  },
  {
    label: "Professor / Educator",
    subtitle: "Seller",
    icon: BookOpen,
    description: "Upload and sell your study notes to thousands of students nationwide.",
    benefits: [
      "Upload and sell notes easily",
      "Earn ₹9–₹99 per note sold",
      "Manage your listings & track earnings",
      "Reach students across all colleges"
    ],
    roleKey: "professor",
    accentClass: "text-secondary",
    selectedBg: "border-secondary bg-secondary/5"
  }
];
function RegisterPage() {
  const { identity } = useInternetIdentity();
  const { actor, isLoading: actorLoading } = useBackend();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [name, setName] = reactExports.useState("");
  const [college, setCollege] = reactExports.useState("");
  const [selectedRole, setSelectedRole] = reactExports.useState("student");
  const [referralCode, setReferralCode] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) setReferralCode(ref);
  }, []);
  const { mutate: setupProfile, isPending } = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (!name.trim()) throw new Error("Please enter your name");
      await actor.assignCallerUserRole(identity.getPrincipal(), UserRole.user);
      if (referralCode) {
        try {
          await actor.applyReferralCode(referralCode);
        } catch {
        }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerUserRole"] });
      const roleLabel = selectedRole === "student" ? "Student" : "Professor";
      ue.success(`Welcome to Notes4Study! Registered as ${roleLabel}.`);
      navigate({ to: "/marketplace" });
    },
    onError: (err) => {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      ue.error(msg);
    }
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      ue.error("Please enter your full name");
      return;
    }
    setupProfile();
  };
  if (!identity && !actorLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-16 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-elevated text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-10 h-10 text-muted-foreground mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground mb-2", children: "Authentication Required" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "You need to sign in with Internet Identity before setting up your profile." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          onClick: () => navigate({ to: "/login" }),
          children: "Go to Login"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-16 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-8 shadow-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 mx-auto flex items-center justify-center mb-4 shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-8 h-8 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Create Your Account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Join Notes4Study — buy or sell quality study notes in minutes." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-xl px-4 py-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-secondary shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-secondary font-medium", children: "Your Internet Identity has been verified successfully" })
    ] }),
    referralCode && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 mb-6",
        "data-ocid": "register-referral-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4 text-primary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-medium", children: "🎉 You were invited! Sign up now to claim your welcome bonus." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-semibold text-foreground", children: [
          "I want to… ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: ROLE_OPTIONS.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.roleKey;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setSelectedRole(role.roleKey),
              "data-ocid": `register-role-${role.roleKey}`,
              "aria-pressed": isSelected,
              className: `text-left p-4 rounded-xl border-2 transition-smooth ${isSelected ? role.selectedBg : "border-border bg-background hover:border-primary/40 hover:bg-muted/30"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${isSelected ? role.roleKey === "student" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-sm font-bold ${isSelected ? role.accentClass : "text-foreground"}`,
                          children: role.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-[10px] font-semibold px-2 py-0.5 rounded-full border ${isSelected ? role.roleKey === "student" ? "bg-primary/10 border-primary/30 text-primary" : "bg-secondary/10 border-secondary/30 text-secondary" : "bg-muted border-border text-muted-foreground"}`,
                          children: role.subtitle
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground leading-snug mt-1", children: role.description })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 border-t border-border/50 pt-3", children: role.benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "text-[11px] text-muted-foreground flex items-start gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CircleCheck,
                        {
                          className: `w-3.5 h-3.5 shrink-0 mt-0.5 ${isSelected ? role.accentClass : "text-muted-foreground/40"}`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b })
                    ]
                  },
                  b
                )) })
              ]
            },
            role.roleKey
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Label,
          {
            htmlFor: "fullname",
            className: "text-sm font-semibold text-foreground",
            children: [
              "Full Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "fullname",
            type: "text",
            placeholder: "e.g. Rahul Sharma",
            value: name,
            onChange: (e) => setName(e.target.value),
            className: "h-11",
            autoComplete: "name",
            "data-ocid": "register-name-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Label,
          {
            htmlFor: "college",
            className: "text-sm font-semibold text-foreground flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-muted-foreground" }),
              "College / School Affiliation",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-normal text-muted-foreground", children: "(optional)" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "college",
            type: "text",
            placeholder: "e.g. IIT Delhi, St. Xavier's College, DPS Rohini…",
            value: college,
            onChange: (e) => setCollege(e.target.value),
            className: "h-11",
            autoComplete: "organization",
            "data-ocid": "register-college-input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Helps students find notes specific to your institution." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base font-semibold shadow-md",
          disabled: isPending || actorLoading || !name.trim(),
          "data-ocid": "register-submit",
          children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
            "Setting up profile…"
          ] }) : `Join as ${selectedRole === "student" ? "Student (Buyer)" : "Professor (Seller)"}`
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[10px] text-muted-foreground mt-4", children: "By creating an account, you agree to our Terms of Service and Privacy Policy." })
  ] }) }) });
}
export {
  RegisterPage
};
