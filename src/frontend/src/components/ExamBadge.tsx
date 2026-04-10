import { cn } from "@/lib/utils";
import { EXAM_TYPE_COLORS, EXAM_TYPE_LABELS, type ExamType } from "@/types";

interface ExamBadgeProps {
  examType: ExamType;
  className?: string;
}

export function ExamBadge({ examType, className }: ExamBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
        EXAM_TYPE_COLORS[examType],
        className,
      )}
    >
      {EXAM_TYPE_LABELS[examType]}
    </span>
  );
}
