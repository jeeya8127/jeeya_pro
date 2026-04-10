import type { NotePublic, SellerReputationPublic } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  Eye,
  Shield,
  ShoppingCart,
  Star,
} from "lucide-react";
import { ExamBadge } from "./ExamBadge";
import { PriceTag } from "./PriceTag";
import { SubjectBadge } from "./SubjectBadge";

interface NoteCardProps {
  note: NotePublic;
  onAddToCart?: (noteId: bigint) => void;
  isPurchased?: boolean;
  sellerVerified?: boolean;
  sellerReputation?: SellerReputationPublic | null;
  className?: string;
  "data-ocid"?: string;
}

export function NoteCard({
  note,
  onAddToCart,
  isPurchased = false,
  sellerVerified = false,
  sellerReputation = null,
  className,
  "data-ocid": dataOcid,
}: NoteCardProps) {
  const sellerShort = note.sellerId.toText().slice(0, 8);
  const navigate = useNavigate();

  const hasReputation =
    sellerReputation !== null &&
    sellerReputation !== undefined &&
    Number(sellerReputation.totalRatings) > 0;

  const avgRating = hasReputation ? sellerReputation!.avgRating : null;
  const hasReputationWarning = sellerReputation?.hasWarning === true;

  return (
    <article
      data-ocid={dataOcid ?? `note-card-${note.id}`}
      className={cn(
        "group relative rounded-xl border border-border bg-card shadow-subtle",
        "hover:shadow-card transition-smooth hover:-translate-y-0.5",
        "flex flex-col overflow-hidden",
        hasReputationWarning && "border-amber-300/60 dark:border-amber-600/40",
        className,
      )}
    >
      {/* Featured badge */}
      {note.isFeatured && (
        <div className="absolute top-2 left-2 z-10">
          <Badge className="bg-amber-400/20 text-amber-700 border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-400 dark:border-amber-400/30 text-xs px-2 py-0.5 gap-1 font-semibold">
            ⭐ Featured
          </Badge>
        </div>
      )}

      {/* Review with Caution warning badge */}
      {hasReputationWarning && (
        <div
          className={cn(
            "absolute z-10 top-2",
            note.isFeatured ? "right-2" : "right-2",
          )}
        >
          <Badge
            className="bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-600/40 text-xs px-1.5 py-0.5 gap-1 font-semibold"
            data-ocid="seller-reputation-warning"
          >
            <AlertTriangle className="w-3 h-3" />
            Review with Caution
          </Badge>
        </div>
      )}

      {/* Flagged indicator */}
      {note.flagged && !hasReputationWarning && (
        <div className="absolute z-10 top-2 right-2">
          <Badge variant="destructive" className="text-xs px-1.5 py-0.5">
            Flagged
          </Badge>
        </div>
      )}

      {/* Card body */}
      <div
        className={cn(
          "p-4 flex flex-col gap-3 flex-1",
          (note.isFeatured || hasReputationWarning) && "pt-8",
        )}
      >
        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <ExamBadge examType={note.examType} />
          <SubjectBadge subject={note.subject} />
        </div>

        {/* Title */}
        <h3 className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-smooth">
          {note.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {note.description}
        </p>

        {/* Seller info */}
        <div className="flex items-center gap-2 mt-auto pt-1 flex-wrap">
          <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
            <BookOpen className="w-3 h-3 text-primary" />
          </div>
          {/* Seller name — blue per platform preference */}
          <Link
            to="/note/$id"
            params={{ id: note.id.toString() }}
            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline truncate min-w-0"
            data-ocid="note-card-seller-link"
          >
            {sellerShort}…
          </Link>

          {sellerVerified && (
            <span
              className="inline-flex items-center gap-0.5 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:bg-blue-900/20 dark:border-blue-700 dark:text-blue-400 shrink-0"
              data-ocid="seller-verified-badge"
              title="Verified Seller"
            >
              <Shield className="w-3 h-3" />
              Verified
            </span>
          )}

          {/* Seller reputation score */}
          {hasReputation && avgRating !== null && (
            <span
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400 shrink-0 ml-auto"
              data-ocid="seller-reputation-score"
              title={`${avgRating.toFixed(1)} average rating from ${Number(sellerReputation!.totalRatings)} ratings`}
            >
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {avgRating.toFixed(1)}
            </span>
          )}

          {!hasReputation && (
            <span className="text-xs text-muted-foreground ml-auto shrink-0">
              {Number(note.salesCount)} sold
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 pt-2 border-t border-border/60 flex items-center justify-between gap-2">
        <PriceTag price={note.price} size="md" />

        <div className="flex items-center gap-2">
          <Link to="/note/$id" params={{ id: note.id.toString() }}>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2.5 text-xs"
              data-ocid={`note-card-view-${note.id}`}
            >
              <Eye className="w-3.5 h-3.5 mr-1" />
              Details
            </Button>
          </Link>

          {isPurchased ? (
            <Link to="/viewer/$id" params={{ id: note.id.toString() }}>
              <Button
                size="sm"
                className="h-8 px-2.5 text-xs bg-secondary text-secondary-foreground hover:bg-secondary/90"
                data-ocid={`note-card-read-${note.id}`}
              >
                Read
              </Button>
            </Link>
          ) : (
            <Button
              size="sm"
              className="h-8 px-2.5 text-xs bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => {
                if (onAddToCart) {
                  onAddToCart(note.id);
                } else {
                  navigate({
                    to: "/note/$id",
                    params: { id: note.id.toString() },
                  });
                }
              }}
              data-ocid={`note-card-buy-${note.id}`}
            >
              <ShoppingCart className="w-3.5 h-3.5 mr-1" />
              Buy ₹{Number(note.price)}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
