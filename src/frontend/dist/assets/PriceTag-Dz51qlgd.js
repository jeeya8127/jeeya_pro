import { j as jsxRuntimeExports, o as cn } from "./index-ND3BQj-c.js";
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
export {
  PriceTag as P
};
