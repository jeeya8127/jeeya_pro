import { j as jsxRuntimeExports, o as cn } from "./index-4BbHn-HT.js";
function PriceTag({ price, className, size = "md" }) {
  const priceNum = Number(price);
  const sizeClasses = {
    sm: "text-sm font-semibold",
    md: "text-base font-bold",
    lg: "text-xl font-bold"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn("text-accent font-display", sizeClasses[size], className),
      children: [
        "₹",
        priceNum
      ]
    }
  );
}
function SubjectBadge({ subject, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium",
        "bg-muted text-muted-foreground border border-border",
        className
      ),
      children: subject
    }
  );
}
export {
  PriceTag as P,
  SubjectBadge as S
};
