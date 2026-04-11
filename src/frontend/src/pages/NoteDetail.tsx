import { EmptyState } from "@/components/EmptyState";
import { ExamBadge } from "@/components/ExamBadge";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PriceTag } from "@/components/PriceTag";
import { RazorpayCheckout } from "@/components/RazorpayCheckout";
import { SubjectBadge } from "@/components/SubjectBadge";
import { SellerTrustBadge } from "@/components/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useBackend } from "@/hooks/use-backend";
import type { CouponValidationResult, RatingPublic } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Link,
  useNavigate,
  useParams,
  useSearch,
} from "@tanstack/react-router";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  BookOpen,
  Clock,
  CreditCard,
  Eye,
  EyeOff,
  Flag,
  Lock,
  MessageSquare,
  ShoppingCart,
  Star,
  Tag,
  Timer,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Star helpers ──────────────────────────────────────────────────────────────

const STAR_IDS = ["s1", "s2", "s3", "s4", "s5"] as const;

function StarDisplay({
  score,
  size = "sm",
}: { score: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {STAR_IDS.map((sid, i) => (
        <Star
          key={sid}
          className={`${cls} ${i < score ? "fill-accent text-accent" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

function RatingHeader({
  average,
  count,
}: { average: number | null; count: number }) {
  if (count === 0)
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <StarDisplay score={0} />
        <span>No reviews yet</span>
      </div>
    );
  const display = average !== null ? average.toFixed(1) : "—";
  return (
    <div className="flex items-center gap-2">
      <StarDisplay score={average !== null ? Math.round(average) : 0} />
      <span className="text-sm font-semibold text-foreground">{display}/5</span>
      <span className="text-sm text-muted-foreground">
        ({count} {count === 1 ? "review" : "reviews"})
      </span>
    </div>
  );
}

// ─── Star Picker ───────────────────────────────────────────────────────────────

function StarPicker({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <fieldset className="flex items-center gap-1 border-none p-0 m-0">
      <legend className="sr-only">Star rating selector</legend>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          className="p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          data-ocid={`rating-star-${n}`}
        >
          <Star
            className={`w-7 h-7 transition-colors ${n <= (hovered || value) ? "fill-accent text-accent" : "text-muted-foreground/30 hover:text-accent/50"}`}
          />
        </button>
      ))}
      {value > 0 && (
        <span className="ml-2 text-sm font-medium text-muted-foreground">
          {["", "Poor", "Fair", "Good", "Great", "Excellent"][value]}
        </span>
      )}
    </fieldset>
  );
}

// ─── Rating Widget ─────────────────────────────────────────────────────────────

function RatingWidget({
  noteId,
  canView,
  hasRated,
  userRatingScore,
  isLoggedIn,
}: {
  noteId: bigint;
  canView: boolean;
  hasRated: boolean;
  userRatingScore?: number;
  isLoggedIn: boolean;
}) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const [score, setScore] = useState(0);
  const [review, setReview] = useState("");

  const createRating = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.createRating({ noteId, score: BigInt(score), review });
    },
    onSuccess: () => {
      toast.success("Rating submitted! Thank you for your feedback.");
      queryClient.invalidateQueries({
        queryKey: ["ratings", noteId.toString()],
      });
      queryClient.invalidateQueries({
        queryKey: ["avg-rating", noteId.toString()],
      });
      queryClient.invalidateQueries({
        queryKey: ["has-rated", noteId.toString()],
      });
    },
    onError: () => toast.error("Failed to submit rating. Please try again."),
  });

  if (!isLoggedIn)
    return (
      <div className="rounded-xl border border-border bg-muted/20 p-4 text-center text-sm text-muted-foreground">
        <Lock className="w-4 h-4 mx-auto mb-1.5 text-muted-foreground/60" />
        Sign in to leave a review
      </div>
    );

  if (!canView)
    return (
      <div
        className="rounded-xl border border-border bg-muted/20 p-4 flex items-center gap-2.5 text-sm text-muted-foreground"
        data-ocid="rating-not-purchased"
      >
        <ShoppingCart className="w-4 h-4 flex-shrink-0 text-muted-foreground/60" />
        Purchase this note to leave a review
      </div>
    );

  if (hasRated)
    return (
      <div
        className="rounded-xl border border-secondary/20 bg-secondary/5 p-4 flex items-center gap-3"
        data-ocid="rating-already-rated"
      >
        <BadgeCheck className="w-5 h-5 text-secondary flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-foreground">
            You rated this note {userRatingScore ?? "?"} star
            {userRatingScore !== 1 ? "s" : ""}
          </p>
          <p className="text-xs text-muted-foreground">
            Thanks for your feedback!
          </p>
        </div>
      </div>
    );

  return (
    <div
      className="rounded-xl border border-border bg-card p-5 space-y-4"
      data-ocid="rating-widget"
    >
      <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-primary" />
        Write a Review
      </h3>
      <div className="space-y-1.5">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
          Your rating
        </p>
        <StarPicker value={score} onChange={setScore} />
      </div>
      <div className="space-y-1.5">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
          Review (optional)
        </p>
        <Textarea
          placeholder="Share your experience with this note — quality, clarity, usefulness…"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          rows={3}
          className="resize-none text-sm"
          data-ocid="rating-review-input"
        />
      </div>
      <Button
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
        disabled={score === 0 || createRating.isPending}
        onClick={() => createRating.mutate()}
        data-ocid="rating-submit"
      >
        {createRating.isPending ? (
          <span className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
            Submitting…
          </span>
        ) : (
          <>
            <Star className="w-4 h-4 mr-1.5" />
            Submit Review
          </>
        )}
      </Button>
      {score === 0 && (
        <p className="text-xs text-muted-foreground text-center -mt-2">
          Select a star rating to submit
        </p>
      )}
    </div>
  );
}

// ─── Review List ───────────────────────────────────────────────────────────────

function ReviewList({
  ratings,
  isLoading,
}: { ratings: RatingPublic[]; isLoading: boolean }) {
  if (isLoading)
    return (
      <div className="space-y-3">
        {[1, 2].map((n) => (
          <div
            key={n}
            className="rounded-xl border border-border p-4 space-y-2"
          >
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        ))}
      </div>
    );

  if (ratings.length === 0)
    return (
      <div className="rounded-xl border border-dashed border-border p-6 text-center">
        <Star className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">
          No reviews yet. Be the first to review!
        </p>
      </div>
    );

  return (
    <div className="space-y-3" data-ocid="reviews-list">
      {ratings.map((r) => {
        const raterShort = r.raterId.toText().slice(0, 6);
        const date = new Date(
          Number(r.createdAt / 1_000_000n),
        ).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
        return (
          <div
            key={r.id.toString()}
            className="rounded-xl border border-border bg-card p-4 space-y-2"
            data-ocid="review-item"
          >
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-primary font-mono">
                    {raterShort.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {raterShort}…
                </span>
              </div>
              <div className="flex items-center gap-2">
                <StarDisplay score={Number(r.score)} size="sm" />
                <span className="text-xs text-muted-foreground">{date}</span>
              </div>
            </div>
            {r.review.trim() && (
              <p className="text-sm text-foreground leading-relaxed">
                {r.review}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Watermark Preview ─────────────────────────────────────────────────────────

function WatermarkPreview() {
  return (
    <div
      className="relative rounded-xl border border-border bg-muted/20 overflow-hidden"
      style={{ userSelect: "none", WebkitUserSelect: "none" }}
      aria-label="Blurred note preview — purchase to access full content"
    >
      <div
        className="p-5 space-y-2.5 filter blur-sm pointer-events-none"
        aria-hidden
      >
        {([80, 95, 70, 90, 60, 85, 75, 50, 88, 65] as const).map((w) => (
          <div
            key={`preview-line-${w}`}
            className="h-2.5 rounded-full bg-foreground/20"
            style={{ width: `${w}%` }}
          />
        ))}
        <div className="mt-4 h-px bg-border" />
        {([55, 90, 70, 80, 45, 95, 60] as const).map((w) => (
          <div
            key={`preview-line2-${w}`}
            className="h-2.5 rounded-full bg-foreground/20"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/60 backdrop-blur-[2px]">
        <div className="bg-card border border-border rounded-xl px-5 py-4 flex flex-col items-center gap-2 shadow-elevated">
          <div className="p-2.5 rounded-full bg-primary/10">
            <Lock className="w-5 h-5 text-primary" />
          </div>
          <p className="text-sm font-semibold text-foreground">
            Preview Locked
          </p>
          <p className="text-xs text-muted-foreground text-center max-w-[180px]">
            Purchase this note to unlock the full content
          </p>
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden
        >
          <span className="text-4xl font-display font-black text-primary/5 rotate-[-35deg] whitespace-nowrap uppercase tracking-widest">
            Notes4study
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Coupon Input ──────────────────────────────────────────────────────────────

function CouponSection({
  noteId,
  couponCode,
  setCouponCode,
  couponResult,
  setCouponResult,
  originalPrice,
}: {
  noteId: bigint;
  couponCode: string;
  setCouponCode: (v: string) => void;
  couponResult: CouponValidationResult | null;
  setCouponResult: (v: CouponValidationResult | null) => void;
  originalPrice: bigint;
}) {
  const { actor } = useBackend();
  const [isValidating, setIsValidating] = useState(false);

  async function handleApply() {
    if (!actor || !couponCode.trim()) return;
    setIsValidating(true);
    try {
      const result = await actor.validateCoupon(
        couponCode.trim().toUpperCase(),
        noteId,
      );
      setCouponResult(result);
      if (!result.valid) toast.error(result.message || "Invalid coupon code");
      else
        toast.success(`Coupon applied! ${Number(result.discountPercent)}% off`);
    } catch {
      toast.error("Failed to validate coupon");
      setCouponResult(null);
    } finally {
      setIsValidating(false);
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
        <Tag className="w-3.5 h-3.5" />
        Coupon Code
      </p>
      <div className="flex gap-2">
        <Input
          placeholder="Enter coupon code"
          value={couponCode}
          onChange={(e) => {
            setCouponCode(e.target.value.toUpperCase());
            if (couponResult) setCouponResult(null);
          }}
          className="h-9 text-sm uppercase font-mono"
          data-ocid="coupon-input"
        />
        {couponResult?.valid ? (
          <Button
            variant="outline"
            size="sm"
            className="h-9 px-3 text-xs text-destructive border-destructive/40 hover:bg-destructive/10"
            onClick={() => {
              setCouponCode("");
              setCouponResult(null);
            }}
          >
            Clear
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="h-9 px-3 text-xs"
            onClick={handleApply}
            disabled={isValidating || !couponCode.trim()}
            data-ocid="coupon-apply-btn"
          >
            {isValidating ? "…" : "Apply"}
          </Button>
        )}
      </div>
      {couponResult && (
        <div
          className={`flex items-center gap-2 text-xs rounded-lg px-2.5 py-1.5 ${couponResult.valid ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400" : "bg-destructive/10 border border-destructive/20 text-destructive"}`}
        >
          {couponResult.valid ? (
            <>
              <BadgeCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                {Number(couponResult.discountPercent)}% off applied!{" "}
                <span className="line-through opacity-60">
                  ₹{Number(originalPrice)}
                </span>{" "}
                →{" "}
                <span className="font-bold">
                  ₹{Number(couponResult.finalPrice)}
                </span>
              </span>
            </>
          ) : (
            <>
              <span>✗</span>
              <span>{couponResult.message}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Checkout Modal (wallet) ───────────────────────────────────────────────────

function CheckoutModal({
  open,
  onClose,
  noteId,
  noteTitle,
  noteSubject,
  price,
  onPurchaseSuccess,
  walletBalance,
}: {
  open: boolean;
  onClose: () => void;
  noteId: bigint;
  noteTitle: string;
  noteSubject: string;
  price: bigint;
  onPurchaseSuccess: () => void;
  walletBalance: bigint;
}) {
  const { actor } = useBackend();
  const [isProcessing, setIsProcessing] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponResult, setCouponResult] =
    useState<CouponValidationResult | null>(null);

  const effectivePrice = couponResult?.valid ? couponResult.finalPrice : price;
  const hasEnoughBalance = walletBalance >= effectivePrice;

  async function handleConfirmPurchase() {
    if (!actor) return;
    setIsProcessing(true);
    try {
      const result =
        couponResult?.valid && couponCode
          ? await actor.purchaseWithCoupon(
              noteId,
              couponCode.trim().toUpperCase(),
            )
          : await actor.purchaseNote(noteId);

      if (result.__kind__ === "ok") {
        toast.success("Purchase successful! You can now access this note.");
        onPurchaseSuccess();
        onClose();
      } else if (result.__kind__ === "alreadyPurchased") {
        toast.info("You already own this note.");
        onPurchaseSuccess();
        onClose();
      } else if (result.__kind__ === "noteNotFound") {
        toast.error("Note not found.");
      } else if (result.__kind__ === "notApproved") {
        toast.error("This note is not yet approved for purchase.");
      } else if (result.__kind__ === "insufficientBalance") {
        toast.error(
          "Insufficient wallet balance. Please top up your wallet first.",
        );
      } else if (result.__kind__ === "selfPurchase") {
        toast.error("You cannot purchase your own note.");
      } else if (result.__kind__ === "couponInvalid") {
        toast.error(`Coupon error: ${result.couponInvalid}`);
        setCouponResult(null);
        setCouponCode("");
      }
    } catch {
      toast.error("Purchase failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  }

  function handleClose() {
    if (!isProcessing) {
      setCouponCode("");
      setCouponResult(null);
      onClose();
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-sm" data-ocid="checkout-modal">
        <DialogHeader>
          <DialogTitle className="font-display">Order Summary</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-muted/20 p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
                  {noteTitle}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {noteSubject}
                </p>
              </div>
            </div>
          </div>
          <div
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${hasEnoughBalance ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400" : "bg-destructive/10 border border-destructive/20 text-destructive"}`}
          >
            <Wallet className="w-3.5 h-3.5 flex-shrink-0" />
            <span>
              Wallet balance:{" "}
              <span className="font-bold">
                ₹{Number(walletBalance).toLocaleString("en-IN")}
              </span>
              {!hasEnoughBalance && " — insufficient"}
            </span>
            {!hasEnoughBalance && (
              <Link
                to="/wallet"
                className="ml-auto underline text-primary font-medium text-xs whitespace-nowrap"
              >
                Top Up →
              </Link>
            )}
          </div>
          <CouponSection
            noteId={noteId}
            couponCode={couponCode}
            setCouponCode={setCouponCode}
            couponResult={couponResult}
            setCouponResult={setCouponResult}
            originalPrice={price}
          />
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Note price</span>
              <span
                className={
                  couponResult?.valid
                    ? "line-through text-muted-foreground"
                    : "text-foreground"
                }
              >
                ₹{Number(price)}
              </span>
            </div>
            {couponResult?.valid && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-emerald-600 dark:text-emerald-400">
                  Discount ({Number(couponResult.discountPercent)}%)
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  − ₹{Number(price) - Number(couponResult.finalPrice)}
                </span>
              </div>
            )}
            <Separator />
            <div className="flex items-center justify-between font-semibold">
              <span className="text-foreground">Total</span>
              <span className="text-lg text-primary">
                ₹{Number(effectivePrice)}
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-secondary/10 border border-secondary/20 p-3 space-y-1.5">
            {[
              { icon: Wallet, text: "Paid from your Notes4study wallet" },
              { icon: Lock, text: "Instant access after payment" },
              { icon: EyeOff, text: "Protected, view-only access" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-xs text-foreground/80"
              >
                <Icon className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={isProcessing}
              data-ocid="checkout-cancel"
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              onClick={handleConfirmPurchase}
              disabled={isProcessing || !hasEnoughBalance}
              data-ocid="checkout-confirm"
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground animate-spin" />
                  Processing…
                </span>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 mr-1.5" />
                  Pay ₹{Number(effectivePrice)}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Preview Button ────────────────────────────────────────────────────────────

function PreviewButton({
  noteId,
  onPreviewStarted,
}: { noteId: bigint; onPreviewStarted: () => void }) {
  const { actor } = useBackend();
  const [isStarting, setIsStarting] = useState(false);

  // Check if there's already an active preview session
  const { data: existingSession } = useQuery({
    queryKey: ["preview-session", noteId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNotePreviewSession(noteId);
    },
    enabled: !!actor,
  });

  const hasActivePreview = existingSession && !existingSession.isExpired;

  async function handleStartPreview() {
    if (!actor) {
      toast.error("Please sign in to preview this note.");
      return;
    }
    setIsStarting(true);
    try {
      await actor.startNotePreview(noteId);
      onPreviewStarted();
    } catch {
      toast.error("Could not start preview. Please try again.");
    } finally {
      setIsStarting(false);
    }
  }

  if (hasActivePreview) {
    const expiresAt = Number(existingSession.expiresAt / 1_000_000n);
    const minsLeft = Math.max(0, Math.ceil((expiresAt - Date.now()) / 60000));
    return (
      <Button
        variant="outline"
        className="w-full border-primary/40 text-primary hover:bg-primary/5 font-medium"
        onClick={onPreviewStarted}
        data-ocid="note-detail-resume-preview"
      >
        <Timer className="w-4 h-4 mr-2" />
        Resume Preview ({minsLeft}m left)
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      className="w-full border-primary/40 text-primary hover:bg-primary/5 font-medium"
      onClick={handleStartPreview}
      disabled={isStarting}
      data-ocid="note-detail-preview"
    >
      {isStarting ? (
        <span className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
          Starting…
        </span>
      ) : (
        <>
          <Clock className="w-4 h-4 mr-2" />
          Preview 5 min — Check Before Buying
        </>
      )}
    </Button>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export function NoteDetailPage() {
  const { id } = useParams({ from: "/note/$id" });
  const navigate = useNavigate();
  const { actor, isLoading: actorLoading } = useBackend();
  const { identity } = useInternetIdentity();

  const noteId = BigInt(id);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [razorpayOpen, setRazorpayOpen] = useState(false);
  const [purchased, setPurchased] = useState(false);

  const { data: note, isLoading } = useQuery({
    queryKey: ["note", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNoteById(noteId);
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: canViewRaw, refetch: refetchCanView } = useQuery({
    queryKey: ["can-view", id],
    queryFn: async () => {
      if (!actor) return false;
      return actor.canViewNote(noteId);
    },
    enabled: !!actor && !actorLoading,
  });

  const canView = canViewRaw || purchased;

  const { data: walletData } = useQuery({
    queryKey: ["wallet"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyWallet();
    },
    enabled: !!actor && !actorLoading && !!identity,
  });

  const walletBalance = walletData?.balance ?? 0n;

  const { data: ratings, isLoading: ratingsLoading } = useQuery({
    queryKey: ["ratings", id],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRatingsForNote(noteId);
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: averageRatingRaw } = useQuery({
    queryKey: ["avg-rating", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAverageRating(noteId);
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: hasRated } = useQuery({
    queryKey: ["has-rated", id],
    queryFn: async () => {
      if (!actor || !identity) return false;
      const callerPrincipal = identity.getPrincipal().toText();
      const allRatings = await actor.getRatingsForNote(noteId);
      return allRatings.some((r) => r.raterId.toText() === callerPrincipal);
    },
    enabled: !!actor && !actorLoading,
  });

  // Seller reputation
  const { data: sellerReputation } = useQuery({
    queryKey: ["seller-reputation", note?.sellerId?.toText()],
    queryFn: async () => {
      if (!actor || !note) return null;
      return actor.getSellerTrust(note.sellerId);
    },
    enabled: !!actor && !actorLoading && !!note,
  });

  function handlePurchaseSuccess() {
    setPurchased(true);
    void refetchCanView();
  }

  function handlePreviewStarted() {
    navigate({
      to: "/viewer/$id",
      params: { id },
      search: { preview: "true" },
    });
  }

  if (actorLoading || isLoading)
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <LoadingSkeleton variant="detail" />
      </div>
    );

  if (!note)
    return (
      <div className="p-6">
        <EmptyState
          variant="error"
          title="Note not found"
          description="This note may have been removed or is no longer available."
          actionLabel="Back to Marketplace"
          onAction={() => navigate({ to: "/marketplace" })}
        />
      </div>
    );

  const ratingsList: RatingPublic[] = (ratings ?? []).map((r) => ({
    id: r.id,
    noteId: r.noteId,
    raterId: r.raterId,
    score: r.score,
    review: r.review,
    createdAt: r.createdAt,
  }));

  let averageRating: number | null = null;
  if (averageRatingRaw !== null && averageRatingRaw !== undefined) {
    const raw = Number(averageRatingRaw);
    averageRating = raw > 5 ? raw / 10 : raw;
  }

  const reviewCount = ratingsList.length;
  const userAlreadyRated = hasRated === true;
  const callerText = identity?.getPrincipal().toText();
  const userOwnRating = callerText
    ? ratingsList.find((r) => r.raterId.toText() === callerText)
    : undefined;
  const userRatingScore = userAlreadyRated
    ? Number(userOwnRating?.score ?? 5)
    : undefined;
  const salesCount = Number(note.salesCount);

  return (
    <>
      <div
        className="p-4 md:p-6 max-w-4xl mx-auto"
        data-ocid="note-detail-page"
      >
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate({ to: "/marketplace" })}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-smooth mb-6"
          data-ocid="note-detail-back"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-5">
            {/* Header card */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
              <div className="p-6 bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-b border-border">
                <div className="flex items-start gap-2 flex-wrap mb-3">
                  <ExamBadge examType={note.examType} />
                  <SubjectBadge subject={note.subject} />
                  {note.isFeatured && (
                    <Badge className="bg-amber-400/20 text-amber-700 border-amber-400/40 dark:text-amber-400 text-xs gap-1">
                      ⭐ Featured
                    </Badge>
                  )}
                  {note.flagged && <Badge variant="destructive">Flagged</Badge>}
                </div>
                <h1 className="text-xl md:text-2xl font-display font-bold text-foreground mb-3 leading-snug">
                  {note.title}
                </h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span className="text-sm text-blue-600 dark:text-blue-400 font-mono font-medium">
                      {note.sellerId.toText().slice(0, 12)}…
                    </span>
                  </div>
                  <Separator orientation="vertical" className="h-4" />
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="w-3.5 h-3.5" />
                    {salesCount} students purchased
                  </div>
                  {/* Seller trust badge */}
                  {sellerReputation && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <SellerTrustBadge reputation={sellerReputation} />
                    </>
                  )}
                </div>

                {/* Seller trust score strip */}
                {sellerReputation && (
                  <div className="mt-3 flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg px-2.5 py-1.5 border border-border/60">
                      <Award className="w-3.5 h-3.5 text-primary shrink-0" />
                      Trust Score:{" "}
                      <span className="font-bold text-foreground ml-0.5">
                        {Number(sellerReputation.trustScore)}/100
                      </span>
                    </div>
                    {sellerReputation.avgRating > 0 && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg px-2.5 py-1.5 border border-border/60">
                        <Star className="w-3.5 h-3.5 text-accent fill-accent shrink-0" />
                        Avg rating:{" "}
                        <span className="font-bold text-foreground ml-0.5">
                          {sellerReputation.avgRating.toFixed(1)}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg px-2.5 py-1.5 border border-border/60">
                      <Users className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span className="font-bold text-foreground">
                        {Number(sellerReputation.salesCount)}
                      </span>{" "}
                      sales
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-5">
                <RatingHeader average={averageRating} count={reviewCount} />
                <div>
                  <h2 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                    About this note
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {note.description}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: Eye, label: "View-only access" },
                    { icon: Lock, label: "Copy-protected" },
                    { icon: BadgeCheck, label: "Verified seller" },
                    { icon: BookOpen, label: "Instant access" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <Icon className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                      {label}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    toast.info(
                      "Report submitted — our team will review it within 24 hours.",
                    )
                  }
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-smooth"
                  data-ocid="note-detail-flag"
                >
                  <Flag className="w-3.5 h-3.5" />
                  Report this note
                </button>
              </div>
            </div>

            {/* Watermark preview */}
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <h2 className="text-sm font-semibold text-foreground">
                  Preview
                </h2>
                <Badge variant="outline" className="text-xs">
                  Blurred
                </Badge>
              </div>
              <WatermarkPreview />
            </div>

            {/* Ratings & Reviews */}
            <div className="space-y-4" data-ocid="ratings-section">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-display font-semibold text-foreground flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent" />
                  Ratings & Reviews
                </h2>
                {reviewCount > 0 && (
                  <span className="text-xs text-muted-foreground bg-muted/50 rounded-full px-2.5 py-0.5">
                    {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
                  </span>
                )}
              </div>
              <RatingWidget
                noteId={noteId}
                canView={canView ?? false}
                hasRated={userAlreadyRated}
                userRatingScore={userRatingScore}
                isLoggedIn={!!actor}
              />
              <ReviewList ratings={ratingsList} isLoading={ratingsLoading} />
            </div>
          </div>

          {/* Sticky sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl shadow-card sticky top-20 overflow-hidden">
              <div className="p-5 border-b border-border bg-gradient-to-b from-muted/20 to-card">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">
                  Price
                </p>
                <PriceTag price={note.price} size="lg" />
                <p className="text-xs text-muted-foreground mt-1">
                  One-time payment · Instant access
                </p>
              </div>

              <div className="p-5 space-y-3">
                {canView ? (
                  <>
                    <div className="flex items-center gap-2 text-sm text-secondary font-medium mb-1">
                      <BadgeCheck className="w-4 h-4" />
                      You own this note
                    </div>
                    <Button
                      className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
                      onClick={() =>
                        navigate({ to: "/viewer/$id", params: { id } })
                      }
                      data-ocid="note-detail-read"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Read Now
                    </Button>
                  </>
                ) : (
                  <div className="space-y-2">
                    {/* Primary: Wallet purchase */}
                    <Button
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11 text-base"
                      onClick={() => setCheckoutOpen(true)}
                      data-ocid="note-detail-buy"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Buy Now — ₹{Number(note.price)}
                    </Button>

                    {/* Secondary: Razorpay */}
                    <Button
                      variant="outline"
                      className="w-full border-primary/40 text-primary hover:bg-primary/5 font-medium"
                      onClick={() => setRazorpayOpen(true)}
                      data-ocid="note-detail-razorpay"
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pay with Razorpay (UPI / Card)
                    </Button>

                    {/* Preview */}
                    <PreviewButton
                      noteId={noteId}
                      onPreviewStarted={handlePreviewStarted}
                    />
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  {[
                    { icon: Wallet, text: "Pay from wallet balance" },
                    {
                      icon: CreditCard,
                      text: "Or pay via Razorpay (UPI, cards)",
                    },
                    { icon: EyeOff, text: "Protected, view-only" },
                  ].map(({ icon: Icon, text }) => (
                    <div
                      key={text}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <Icon className="w-3.5 h-3.5 text-secondary/70 flex-shrink-0" />
                      {text}
                    </div>
                  ))}
                </div>

                <Separator />

                {reviewCount > 0 && (
                  <div className="rounded-lg bg-accent/5 border border-accent/15 p-3 flex items-center gap-2">
                    <StarDisplay
                      score={Math.round(averageRating ?? 0)}
                      size="sm"
                    />
                    <span className="text-xs font-semibold text-foreground">
                      {averageRating?.toFixed(1) ?? "—"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      · {reviewCount} reviews
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <span className="text-xs text-muted-foreground">
                    Exam:{" "}
                    <span className="text-foreground font-medium">
                      {note.examType}
                    </span>
                  </span>
                  <span className="text-muted-foreground mx-2">·</span>
                  <span className="text-xs text-muted-foreground">
                    Subject:{" "}
                    <span className="text-foreground font-medium">
                      {note.subject}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet checkout modal */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        noteId={noteId}
        noteTitle={note.title}
        noteSubject={note.subject}
        price={note.price}
        onPurchaseSuccess={handlePurchaseSuccess}
        walletBalance={walletBalance}
      />

      {/* Razorpay checkout overlay */}
      {razorpayOpen && (
        <RazorpayCheckout
          noteId={noteId}
          noteTitle={note.title}
          amount={note.price * 100n}
          onSuccess={() => {
            setRazorpayOpen(false);
            handlePurchaseSuccess();
            navigate({ to: "/viewer/$id", params: { id } });
          }}
          onClose={() => setRazorpayOpen(false)}
        />
      )}
    </>
  );
}
