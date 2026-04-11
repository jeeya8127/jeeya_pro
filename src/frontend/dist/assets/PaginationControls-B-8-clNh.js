import { j as jsxRuntimeExports, o as cn, C as ChevronRight } from "./index-ND3BQj-c.js";
import { C as ChevronLeft } from "./chevron-left-DF0GBQc-.js";
const MAX_VISIBLE_PAGES = 5;
function getPageNumbers(current, total) {
  if (total <= MAX_VISIBLE_PAGES) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [];
  const halfWindow = Math.floor(MAX_VISIBLE_PAGES / 2);
  let start = Math.max(2, current - halfWindow);
  let end = Math.min(total - 1, current + halfWindow);
  if (current - 1 <= halfWindow)
    end = Math.min(total - 1, MAX_VISIBLE_PAGES - 1);
  if (total - current <= halfWindow)
    start = Math.max(2, total - MAX_VISIBLE_PAGES + 2);
  pages.push(1);
  if (start > 2) pages.push("ellipsis");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}
function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  className
}) {
  if (totalPages <= 1) return null;
  const pages = getPageNumbers(currentPage, totalPages);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "nav",
    {
      className: cn("pagination-container", className),
      "aria-label": "Pagination",
      "data-ocid": "pagination-controls",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onPageChange(currentPage - 1),
            disabled: currentPage <= 1,
            className: cn(
              "pagination-button pagination-button-nav",
              currentPage <= 1 && "opacity-40 cursor-not-allowed"
            ),
            "aria-label": "Previous page",
            "data-ocid": "pagination-prev",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
          }
        ),
        pages.map(
          (page, idx) => page === "ellipsis" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "pagination-ellipsis",
              "aria-hidden": "true",
              children: "…"
            },
            `ellipsis-${idx}`
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onPageChange(page),
              className: cn(
                "pagination-button",
                page === currentPage ? "pagination-button-active" : "pagination-button-inactive"
              ),
              "aria-label": `Page ${page}`,
              "aria-current": page === currentPage ? "page" : void 0,
              "data-ocid": `pagination-page-${page}`,
              children: page
            },
            page
          )
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onPageChange(currentPage + 1),
            disabled: currentPage >= totalPages,
            className: cn(
              "pagination-button pagination-button-nav",
              currentPage >= totalPages && "opacity-40 cursor-not-allowed"
            ),
            "aria-label": "Next page",
            "data-ocid": "pagination-next",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
          }
        )
      ]
    }
  );
}
export {
  PaginationControls as P
};
