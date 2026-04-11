import { p as useNavigate, j as jsxRuntimeExports, o as cn, a as BookOpen, L as Link, I as IndianRupee, B as Button } from "./index-ND3BQj-c.js";
import { B as Badge } from "./badge-u0iYKme4.js";
import { E as ExamBadge } from "./ExamBadge-DWxeoPYp.js";
import { S as SubjectBadge } from "./SubjectBadge-DrIi7hYZ.js";
import { S as SellerTrustBadge } from "./TrustBadge-Bjtb2deT.js";
import { T as TriangleAlert } from "./triangle-alert-BvxJvXTl.js";
import { S as Star } from "./star-BPDByswT.js";
import { E as Eye } from "./eye-B-pemwe0.js";
import { C as Clock } from "./clock-CK0lijXI.js";
import { S as ShoppingCart } from "./shopping-cart-Cmtrczoz.js";
function NoteCard({
  note,
  onAddToCart,
  onPreview,
  isPurchased = false,
  sellerReputation = null,
  className,
  "data-ocid": dataOcid
}) {
  const sellerShort = note.sellerId.toText().slice(0, 8);
  const navigate = useNavigate();
  const priceRupees = (Number(note.price) / 100).toFixed(0);
  const hasReputation = sellerReputation !== null && sellerReputation !== void 0 && Number(sellerReputation.totalRatings) > 0;
  const avgRating = hasReputation ? sellerReputation.avgRating : null;
  const hasReputationWarning = (sellerReputation == null ? void 0 : sellerReputation.hasWarning) === true;
  const hasTrustInfo = (sellerReputation == null ? void 0 : sellerReputation.trustBadge) !== void 0 && (sellerReputation == null ? void 0 : sellerReputation.trustScore) !== void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      "data-ocid": dataOcid ?? `note-card-${note.id}`,
      className: cn(
        "group relative rounded-xl border border-border bg-card shadow-subtle",
        "hover:shadow-elevated hover:-translate-y-1 transition-smooth",
        "hover:border-primary/30",
        "flex flex-col overflow-hidden",
        hasReputationWarning && "border-amber-300/60 dark:border-amber-600/40",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none",
            style: {
              background: "linear-gradient(135deg, oklch(0.45 0.18 265 / 0.06) 0%, oklch(0.55 0.16 310 / 0.08) 100%)"
            }
          }
        ),
        note.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-400/20 text-amber-700 border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-400 dark:border-amber-400/30 text-xs px-2 py-0.5 gap-1 font-semibold", children: "⭐ Featured" }) }),
        hasReputationWarning && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "absolute z-10 top-2",
              note.isFeatured ? "right-2" : "right-2"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: "bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-600/40 text-xs px-1.5 py-0.5 gap-1 font-semibold",
                "data-ocid": "seller-reputation-warning",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
                  "Review with Caution"
                ]
              }
            )
          }
        ),
        note.flagged && !hasReputationWarning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute z-10 top-2 right-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs px-1.5 py-0.5", children: "Flagged" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "relative p-4 flex flex-col gap-3 flex-1",
              (note.isFeatured || hasReputationWarning) && "pt-8"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExamBadge, { examType: note.examType }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SubjectBadge, { subject: note.subject })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-smooth", children: note.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: note.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-auto pt-1 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/note/$id",
                    params: { id: note.id.toString() },
                    className: "text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline truncate min-w-0",
                    "data-ocid": "note-card-seller-link",
                    children: [
                      sellerShort,
                      "…"
                    ]
                  }
                ),
                hasReputation && avgRating !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400 shrink-0 ml-auto",
                    "data-ocid": "seller-reputation-score",
                    title: `${avgRating.toFixed(1)} average rating from ${Number(sellerReputation.totalRatings)} ratings`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-amber-400 text-amber-400" }),
                      avgRating.toFixed(1)
                    ]
                  }
                ),
                !hasReputation && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto shrink-0", children: [
                  Number(note.salesCount),
                  " sold"
                ] })
              ] }),
              hasTrustInfo && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "note-card-trust-badge", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                SellerTrustBadge,
                {
                  reputation: sellerReputation,
                  showTooltip: true
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative px-4 pb-4 pt-2.5 border-t border-border/60 flex items-center justify-between gap-2 bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-0.5 font-display font-bold text-xl",
              "data-ocid": `note-card-price-${note.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4 text-accent", strokeWidth: 2.5 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: priceRupees })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/note/$id", params: { id: note.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "h-8 px-2.5 text-xs",
                "data-ocid": `note-card-view-${note.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5 mr-1" }),
                  "Details"
                ]
              }
            ) }),
            !isPurchased && onPreview && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "h-8 px-2.5 text-xs border-primary/40 text-primary hover:bg-primary/10",
                onClick: () => onPreview(note.id),
                "data-ocid": `note-card-preview-${note.id}`,
                title: "Preview notes for 5 minutes before purchasing",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 mr-1" }),
                  "Preview"
                ]
              }
            ),
            isPurchased ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/viewer/$id", params: { id: note.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "h-8 px-2.5 text-xs bg-secondary text-secondary-foreground hover:bg-secondary/90",
                "data-ocid": `note-card-read-${note.id}`,
                children: "Read"
              }
            ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-8 px-2.5 text-xs bg-primary text-primary-foreground hover:bg-primary/90",
                onClick: () => {
                  if (onAddToCart) {
                    onAddToCart(note.id);
                  } else {
                    navigate({
                      to: "/note/$id",
                      params: { id: note.id.toString() }
                    });
                  }
                },
                "data-ocid": `note-card-buy-${note.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3.5 h-3.5 mr-1" }),
                  "Buy"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  NoteCard as N
};
