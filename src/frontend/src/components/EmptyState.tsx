import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  BookOpen,
  Search,
  ShoppingBag,
  Upload,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  variant?: "notes" | "search" | "purchases" | "seller" | "error" | "custom";
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  "data-ocid"?: string;
}

const VARIANT_CONFIG: Record<
  NonNullable<EmptyStateProps["variant"]>,
  { icon: LucideIcon; title: string; description: string; actionLabel: string }
> = {
  notes: {
    icon: BookOpen,
    title: "No notes yet",
    description: "Be the first to upload study notes for this topic.",
    actionLabel: "Upload Notes",
  },
  search: {
    icon: Search,
    title: "No results found",
    description: "Try adjusting your search terms or filters.",
    actionLabel: "Clear Filters",
  },
  purchases: {
    icon: ShoppingBag,
    title: "No purchases yet",
    description: "Browse the marketplace to find notes for your exams.",
    actionLabel: "Browse Marketplace",
  },
  seller: {
    icon: Upload,
    title: "No notes uploaded",
    description: "Start earning by uploading your study notes.",
    actionLabel: "Upload Your First Note",
  },
  error: {
    icon: AlertCircle,
    title: "Something went wrong",
    description: "Unable to load content. Please try again.",
    actionLabel: "Try Again",
  },
  custom: {
    icon: BookOpen,
    title: "",
    description: "",
    actionLabel: "",
  },
};

export function EmptyState({
  variant = "notes",
  title,
  description,
  actionLabel,
  onAction,
  className,
  "data-ocid": dataOcid,
}: EmptyStateProps) {
  const config = VARIANT_CONFIG[variant];
  const Icon = config.icon;
  const displayTitle = title ?? config.title;
  const displayDesc = description ?? config.description;
  const displayAction = actionLabel ?? config.actionLabel;

  return (
    <div
      data-ocid={dataOcid}
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className,
      )}
    >
      <div className="mb-4 p-4 rounded-2xl bg-muted/60 border border-border">
        <Icon className="w-10 h-10 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold font-display text-foreground mb-2">
        {displayTitle}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">
        {displayDesc}
      </p>
      {displayAction && onAction && (
        <Button
          onClick={onAction}
          data-ocid={dataOcid ? `${dataOcid}-action` : undefined}
        >
          {displayAction}
        </Button>
      )}
    </div>
  );
}
