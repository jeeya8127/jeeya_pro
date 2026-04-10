import { j as jsxRuntimeExports, o as cn } from "./index-4BbHn-HT.js";
import { a as EXAM_TYPE_LABELS, b as EXAM_TYPE_COLORS } from "./types-Bfl-mcFT.js";
function ExamBadge({ examType, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
        EXAM_TYPE_COLORS[examType],
        className
      ),
      children: EXAM_TYPE_LABELS[examType]
    }
  );
}
export {
  ExamBadge as E
};
