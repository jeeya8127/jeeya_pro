import { a as BookOpen, U as Upload, O as ShoppingBag, c as Search, j as jsxRuntimeExports, B as Button, o as cn } from "./index-q9_m7bVq.js";
import { C as CircleAlert } from "./circle-alert-CDNDaL3r.js";
const VARIANT_CONFIG = {
  notes: {
    icon: BookOpen,
    title: "No notes yet",
    description: "Be the first to upload study notes for this topic.",
    actionLabel: "Upload Notes"
  },
  search: {
    icon: Search,
    title: "No results found",
    description: "Try adjusting your search terms or filters.",
    actionLabel: "Clear Filters"
  },
  purchases: {
    icon: ShoppingBag,
    title: "No purchases yet",
    description: "Browse the marketplace to find notes for your exams.",
    actionLabel: "Browse Marketplace"
  },
  seller: {
    icon: Upload,
    title: "No notes uploaded",
    description: "Start earning by uploading your study notes.",
    actionLabel: "Upload Your First Note"
  },
  error: {
    icon: CircleAlert,
    title: "Something went wrong",
    description: "Unable to load content. Please try again.",
    actionLabel: "Try Again"
  },
  custom: {
    icon: BookOpen,
    title: "",
    description: "",
    actionLabel: ""
  }
};
function EmptyState({
  variant = "notes",
  title,
  description,
  actionLabel,
  onAction,
  className,
  "data-ocid": dataOcid
}) {
  const config = VARIANT_CONFIG[variant];
  const Icon = config.icon;
  const displayTitle = title ?? config.title;
  const displayDesc = description ?? config.description;
  const displayAction = actionLabel ?? config.actionLabel;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": dataOcid,
      className: cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 p-4 rounded-2xl bg-muted/60 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-10 h-10 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold font-display text-foreground mb-2", children: displayTitle }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mb-6", children: displayDesc }),
        displayAction && onAction && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onAction,
            "data-ocid": dataOcid ? `${dataOcid}-action` : void 0,
            children: displayAction
          }
        )
      ]
    }
  );
}
export {
  EmptyState as E
};
