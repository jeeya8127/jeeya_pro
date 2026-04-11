import { g as createLucideIcon, j as jsxRuntimeExports, o as cn } from "./index-ND3BQj-c.js";
import { C as Clock } from "./clock-CK0lijXI.js";
import { M as MessageSquare } from "./message-square-mV4YNkVu.js";
import { S as Scale } from "./scale-Bt1-C0Bd.js";
import { C as CircleCheck } from "./circle-check-BeXiD-hd.js";
import { C as CircleX } from "./circle-x-BNgZ-g8R.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
];
const Receipt = createLucideIcon("receipt", __iconNode);
function formatTs(ns) {
  return new Date(Number(ns / BigInt(1e6))).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function statusLabel(status) {
  const s = String(status).toLowerCase();
  if (s === "approved") return "Resolved — Buyer Wins";
  if (s === "rejected") return "Rejected — Seller Wins";
  if (s === "responded") return "Seller Responded";
  if (s === "admin_review") return "Admin Reviewing";
  return "Under Review";
}
function DisputeTimeline({ dispute, className }) {
  const statusStr = String(dispute.status).toLowerCase();
  const isResolved = statusStr === "approved";
  const isRejected = statusStr === "rejected";
  const isDone = isResolved || isRejected;
  const events = [
    {
      key: "filed",
      label: "Dispute Filed",
      description: dispute.description || dispute.buyerMessage,
      timestamp: dispute.createdAt,
      icon: Clock,
      nodeClass: "timeline-node-open",
      active: true
    },
    {
      key: "seller-response",
      label: "Seller Responded",
      description: dispute.sellerResponse ?? "",
      timestamp: dispute.sellerResponse ? dispute.createdAt : void 0,
      icon: MessageSquare,
      nodeClass: "timeline-node-open",
      active: !!dispute.sellerResponse
    },
    {
      key: "admin-review",
      label: "Admin Review",
      description: dispute.adminDecision ?? "Awaiting admin review.",
      timestamp: isDone ? dispute.resolvedAt : void 0,
      icon: Scale,
      nodeClass: isDone ? isResolved ? "timeline-node-resolved" : "timeline-node-rejected" : "timeline-node-open",
      active: isDone
    },
    {
      key: "resolved",
      label: isDone ? statusLabel(dispute.status) : "Resolution Pending",
      description: isDone ? dispute.adminDecision ?? "Decision recorded." : "Outcome will appear once the admin resolves the dispute.",
      timestamp: dispute.resolvedAt,
      icon: isDone ? isResolved ? CircleCheck : CircleX : Clock,
      nodeClass: isDone ? isResolved ? "timeline-node-resolved" : "timeline-node-rejected" : "timeline-node timeline-node-open opacity-40",
      active: isDone
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn("timeline-container", className),
      "data-ocid": "dispute-timeline",
      children: events.map((event, idx) => {
        const Icon = event.icon;
        const isLast = idx === events.length - 1;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "timeline-item relative", children: [
          !isLast && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "timeline-line" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "timeline-node",
                event.nodeClass,
                !event.active && "opacity-30"
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "timeline-content", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Icon,
                {
                  className: cn(
                    "w-3.5 h-3.5 shrink-0",
                    !event.active && "opacity-30"
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "timeline-status", children: event.label })
            ] }),
            event.timestamp && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "timeline-date", children: formatTs(event.timestamp) }),
            event.description && event.active && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "timeline-description", children: event.description })
          ] })
        ] }, event.key);
      })
    }
  );
}
export {
  DisputeTimeline as D,
  Receipt as R
};
