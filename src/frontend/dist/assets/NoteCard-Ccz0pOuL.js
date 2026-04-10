import { p as useNavigate, j as jsxRuntimeExports, o as cn, a as BookOpen, L as Link, B as Button } from "./index-4BbHn-HT.js";
import { B as Badge } from "./badge-CTcd4lKv.js";
import { E as ExamBadge } from "./ExamBadge-DREtaqCo.js";
import { S as SubjectBadge, P as PriceTag } from "./SubjectBadge-MAYnXMfQ.js";
import { E as Eye } from "./eye-Ds9dLLfe.js";
import { S as ShoppingCart } from "./shopping-cart-CC6_Pot4.js";
import { S as Star } from "./star-DbRRZA8m.js";
const STAR_IDS = ["star-1", "star-2", "star-3", "star-4", "star-5"];
const STAR_FILLED = [true, true, true, true, false];
function StarRating({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
    STAR_IDS.map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Star,
      {
        className: cn(
          "w-3.5 h-3.5",
          STAR_FILLED[i] ? "fill-accent text-accent" : "text-muted-foreground"
        )
      },
      id
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-1", children: [
      "(",
      count,
      ")"
    ] })
  ] });
}
function NoteCard({
  note,
  onAddToCart,
  isPurchased = false,
  sellerVerified = false,
  className,
  "data-ocid": dataOcid
}) {
  const sellerShort = note.sellerId.toText().slice(0, 8);
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      "data-ocid": dataOcid ?? `note-card-${note.id}`,
      className: cn(
        "group relative rounded-xl border border-border bg-card shadow-subtle",
        "hover:shadow-card transition-smooth hover:-translate-y-0.5",
        "flex flex-col overflow-hidden",
        className
      ),
      children: [
        note.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-400/20 text-amber-700 border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-400 dark:border-amber-400/30 text-xs px-2 py-0.5 gap-1 font-semibold", children: "⭐ Featured" }) }),
        note.flagged && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "absolute z-10",
              note.isFeatured ? "top-2 right-2" : "top-2 right-2"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs px-1.5 py-0.5", children: "Flagged" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "p-4 flex flex-col gap-3 flex-1",
              note.isFeatured && "pt-8"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExamBadge, { examType: note.examType }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SubjectBadge, { subject: note.subject })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-smooth", children: note.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: note.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-auto pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground truncate min-w-0", children: [
                  sellerShort,
                  "…"
                ] }),
                sellerVerified && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "inline-flex items-center gap-0.5 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:bg-blue-900/20 dark:border-blue-700 dark:text-blue-400 shrink-0",
                    "data-ocid": "seller-verified-badge",
                    title: "Verified Seller",
                    children: "✓ Verified"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto shrink-0", children: [
                  Number(note.salesCount),
                  " sold"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { count: Number(note.salesCount) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 pt-2 border-t border-border/60 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriceTag, { price: note.price, size: "md" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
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
                className: "h-8 px-2.5 text-xs bg-accent text-accent-foreground hover:bg-accent/90",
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
                  "Buy ₹",
                  Number(note.price)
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
