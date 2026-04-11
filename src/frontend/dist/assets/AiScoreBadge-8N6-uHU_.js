import { j as jsxRuntimeExports, r as reactExports, o as cn } from "./index-ND3BQj-c.js";
import { T as TriangleAlert } from "./triangle-alert-BvxJvXTl.js";
import { C as CircleCheck } from "./circle-check-BeXiD-hd.js";
import { I as Info } from "./info-C8pkqVc3.js";
function scoreClass(score) {
  if (score < 40) return "score-low";
  if (score < 70) return "score-mid";
  return "score-high";
}
function scoreLabel(score) {
  if (score < 40) return "Low";
  if (score < 70) return "Medium";
  return "High";
}
function AiScoreBadge({
  qualityScore,
  relevanceScore,
  flags,
  passed = true,
  warningIssued = false,
  className
}) {
  const [showTooltip, setShowTooltip] = reactExports.useState(false);
  const quality = Number(qualityScore);
  const relevance = Number(relevanceScore);
  const avg = Math.round((quality + relevance) / 2);
  const hasFlags = flags.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("score-container relative", className),
      onMouseEnter: () => setShowTooltip(true),
      onMouseLeave: () => setShowTooltip(false),
      "data-ocid": "ai-score-badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("score-badge", scoreClass(avg)), children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold font-mono", children: avg }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cn("score-label", scoreClass(avg)), children: [
          scoreLabel(avg),
          " Quality"
        ] }),
        warningIssued && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 mt-1 text-xs text-destructive font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
          "Warning"
        ] }),
        !warningIssued && passed && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 mt-1 text-xs text-[oklch(var(--score-high))] font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
          "Passed"
        ] }),
        showTooltip && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            role: "tooltip",
            className: "badge-tooltip left-1/2 -translate-x-1/2 min-w-44 pointer-events-none",
            "data-ocid": "ai-score-tooltip",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold mb-1 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-3 h-3" }),
                " AI Verification Score"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "Quality:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-mono", children: [
                    quality,
                    "/100"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "Relevance:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-mono", children: [
                    relevance,
                    "/100"
                  ] })
                ] })
              ] }),
              hasFlags && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 border-t border-border pt-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-destructive text-[10px] uppercase tracking-wide mb-1", children: "Flags" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-0.5", children: flags.map((flag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-center gap-1 text-[10px]",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-2.5 h-2.5 text-destructive shrink-0" }),
                      flag
                    ]
                  },
                  flag
                )) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function AiVerificationBadge({
  result,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AiScoreBadge,
    {
      qualityScore: result.qualityScore,
      relevanceScore: result.relevanceScore,
      flags: result.flags,
      passed: result.passed,
      warningIssued: result.warningIssued,
      className
    }
  );
}
export {
  AiVerificationBadge as A,
  AiScoreBadge as a
};
