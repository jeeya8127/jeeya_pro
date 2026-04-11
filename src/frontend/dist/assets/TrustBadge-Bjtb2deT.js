import { g as createLucideIcon, j as jsxRuntimeExports, r as reactExports, aj as TrustBadge, o as cn } from "./index-ND3BQj-c.js";
import { U as UserCheck } from "./user-check-xbgl0bgM.js";
import { S as Shield } from "./shield-IzpjypLe.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode);
const BADGE_CONFIG = {
  [TrustBadge.trusted]: {
    label: "Trusted Seller",
    icon: Award,
    className: "badge-trusted-seller",
    tooltipText: "High-rated seller with strong sales history and few disputes."
  },
  [TrustBadge.verified]: {
    label: "Verified",
    icon: Shield,
    className: "badge-verified-seller",
    tooltipText: "Verified seller — identity and credentials confirmed."
  },
  [TrustBadge.newSeller]: {
    label: "New Seller",
    icon: UserCheck,
    className: "badge-new-seller",
    tooltipText: "New to the platform. Building their reputation."
  }
};
function TrustBadgeDisplay({
  trustScore,
  trustBadge,
  showTooltip = true,
  className
}) {
  const [tooltipVisible, setTooltipVisible] = reactExports.useState(false);
  const config = BADGE_CONFIG[trustBadge] ?? BADGE_CONFIG[TrustBadge.newSeller];
  const Icon = config.icon;
  const score = Number(trustScore);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn("relative inline-flex items-center gap-1", className),
      onMouseEnter: () => setTooltipVisible(true),
      onMouseLeave: () => setTooltipVisible(false),
      "data-ocid": "trust-badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: config.className, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3" }),
          config.label,
          score > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 font-mono text-[10px] opacity-80", children: score })
        ] }),
        showTooltip && tooltipVisible && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            role: "tooltip",
            className: "badge-tooltip left-0 pointer-events-none",
            "data-ocid": "trust-badge-tooltip",
            children: [
              config.tooltipText,
              score > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block mt-0.5 opacity-70", children: [
                "Trust score: ",
                score,
                "/100"
              ] })
            ]
          }
        )
      ]
    }
  );
}
function SellerTrustBadge({
  reputation,
  showTooltip = true,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    TrustBadgeDisplay,
    {
      trustScore: reputation.trustScore,
      trustBadge: reputation.trustBadge,
      showTooltip,
      className
    }
  );
}
export {
  Award as A,
  SellerTrustBadge as S
};
