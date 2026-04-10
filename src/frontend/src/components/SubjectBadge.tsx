import { cn } from "@/lib/utils";

interface SubjectBadgeProps {
  subject: string;
  className?: string;
}

export function SubjectBadge({ subject, className }: SubjectBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium",
        "bg-muted text-muted-foreground border border-border",
        className,
      )}
    >
      {subject}
    </span>
  );
}
