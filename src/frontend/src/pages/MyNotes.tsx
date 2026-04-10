import type { CreateDisputeInput, DisputePublic, NotePublic } from "@/backend";
import { DisputeReason, NoteApprovalStatus } from "@/backend";
import type { Purchase, UserId } from "@/backend";
import { EmptyState } from "@/components/EmptyState";
import { ExamBadge } from "@/components/ExamBadge";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PriceTag } from "@/components/PriceTag";
import { SubjectBadge } from "@/components/SubjectBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useBackend } from "@/hooks/use-backend";
import { EXAM_TYPE_LABELS, ExamType } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileWarning,
  Loader2,
  MessageSquare,
  Receipt,
  Search,
  ShoppingBag,
  Star,
  X,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function isOlderThan30Days(ts: bigint): boolean {
  const ms = Number(ts / 1_000_000n);
  const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
  return ms < thirtyDaysAgo;
}

const DISPUTE_REASON_LABELS: Record<DisputeReason, string> = {
  [DisputeReason.poorQuality]: "Poor quality",
  [DisputeReason.plagiarized]: "Plagiarized content",
  [DisputeReason.notAsDescribed]: "Not as described",
  [DisputeReason.technicalIssues]: "Technical issues",
  [DisputeReason.other]: "Other",
};

// ─── Dispute Status Badge ──────────────────────────────────────────────────────
function DisputeStatusBadge({ status }: { status: NoteApprovalStatus }) {
  if (status === NoteApprovalStatus.pending) {
    return (
      <Badge className="bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30 gap-1">
        <Clock className="w-3 h-3" />
        Pending
      </Badge>
    );
  }
  if (status === NoteApprovalStatus.approved) {
    return (
      <Badge className="bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30 gap-1">
        <CheckCircle2 className="w-3 h-3" />
        Approved
      </Badge>
    );
  }
  return (
    <Badge className="bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30 gap-1">
      <XCircle className="w-3 h-3" />
      Rejected
    </Badge>
  );
}

// ─── Star Picker ──────────────────────────────────────────────────────────────
function StarPicker({
  value,
  onChange,
  disabled = false,
}: {
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <fieldset className="flex items-center gap-1 border-none p-0 m-0">
      <legend className="sr-only">Star rating selector</legend>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          disabled={disabled}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          className="p-0.5 rounded transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default"
        >
          <Star
            className={`w-5 h-5 transition-colors ${
              n <= (hovered || value)
                ? "fill-accent text-accent"
                : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </fieldset>
  );
}

// ─── Inline Review Form ────────────────────────────────────────────────────────
interface ReviewFormProps {
  noteId: bigint;
  onClose: () => void;
  onSubmitted: () => void;
}

function InlineReviewForm({ noteId, onClose, onSubmitted }: ReviewFormProps) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const [score, setScore] = useState(0);
  const [review, setReview] = useState("");

  const createRating = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (score === 0) throw new Error("Please select a star rating");
      return actor.createRating({ noteId, score: BigInt(score), review });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ratings", noteId.toString()],
      });
      toast.success("Review submitted! Thank you.");
      onSubmitted();
    },
    onError: (err) => {
      const msg =
        err instanceof Error ? err.message : "Failed to submit review";
      toast.error(msg);
    },
  });

  return (
    <div
      className="mt-2 p-3 rounded-lg border border-border bg-muted/30 space-y-3"
      data-ocid={`review-form-${noteId}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-primary" />
          Write a Review
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close review form"
          className="p-0.5 rounded hover:bg-muted transition-colors"
        >
          <X className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Your rating:</span>
        <StarPicker
          value={score}
          onChange={setScore}
          disabled={createRating.isPending}
        />
        {score > 0 && (
          <span className="text-xs font-semibold text-accent">{score}/5</span>
        )}
      </div>
      <Textarea
        placeholder="Share your thoughts about this note (optional)…"
        rows={2}
        value={review}
        onChange={(e) => setReview(e.target.value)}
        disabled={createRating.isPending}
        className="text-xs resize-none"
        data-ocid={`review-text-${noteId}`}
      />
      <Button
        size="sm"
        className="w-full h-8 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={score === 0 || createRating.isPending}
        onClick={() => createRating.mutate()}
        data-ocid={`review-submit-${noteId}`}
      >
        {createRating.isPending ? (
          <>
            <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            <Star className="w-3.5 h-3.5 mr-1.5" />
            Submit Review
          </>
        )}
      </Button>
    </div>
  );
}

// ─── Dispute Form ──────────────────────────────────────────────────────────────
interface DisputeFormProps {
  purchase: Purchase;
  sellerId: UserId;
  onClose: () => void;
  onSubmitted: () => void;
}

function DisputeForm({
  purchase,
  sellerId,
  onClose,
  onSubmitted,
}: DisputeFormProps) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const [reason, setReason] = useState<DisputeReason | "">("");
  const [description, setDescription] = useState("");
  const [buyerMessage, setBuyerMessage] = useState("");

  const createDispute = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (!reason) throw new Error("Please select a reason");
      if (description.trim().length < 10)
        throw new Error(
          "Please provide a description (at least 10 characters)",
        );

      const input: CreateDisputeInput = {
        purchaseId: purchase.id,
        noteId: purchase.noteId,
        reason: reason as DisputeReason,
        description: description.trim(),
        buyerMessage: buyerMessage.trim(),
      };
      return actor.createDispute(input, sellerId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-disputes"] });
      toast.success("Dispute submitted — admin will review within 48 hours");
      onSubmitted();
    },
    onError: (err) => {
      const msg =
        err instanceof Error ? err.message : "Failed to submit dispute";
      toast.error(msg);
    },
  });

  return (
    <div
      className="mt-2 p-3 rounded-lg border border-border bg-muted/30 space-y-3"
      data-ocid={`dispute-form-${purchase.noteId}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <FileWarning className="w-3.5 h-3.5 text-destructive" />
          File a Dispute
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dispute form"
          className="p-0.5 rounded hover:bg-muted transition-colors"
        >
          <X className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
      </div>

      {/* Reason */}
      <div className="space-y-1.5">
        <Label className="text-xs text-muted-foreground">Reason *</Label>
        <Select
          value={reason}
          onValueChange={(v) => setReason(v as DisputeReason)}
          disabled={createDispute.isPending}
        >
          <SelectTrigger
            className="h-8 text-xs"
            data-ocid={`dispute-reason-${purchase.noteId}`}
          >
            <SelectValue placeholder="Select a reason…" />
          </SelectTrigger>
          <SelectContent>
            {Object.values(DisputeReason).map((r) => (
              <SelectItem key={r} value={r} className="text-xs">
                {DISPUTE_REASON_LABELS[r]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label className="text-xs text-muted-foreground">
          Description *{" "}
          <span className="text-muted-foreground/60">(min 10 chars)</span>
        </Label>
        <Textarea
          placeholder="Describe the issue with this note in detail…"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={createDispute.isPending}
          className="text-xs resize-none"
          data-ocid={`dispute-description-${purchase.noteId}`}
        />
      </div>

      {/* Buyer message */}
      <div className="space-y-1.5">
        <Label className="text-xs text-muted-foreground">
          Additional message to admin{" "}
          <span className="text-muted-foreground/60">(optional)</span>
        </Label>
        <Textarea
          placeholder="Any additional context or message for the admin…"
          rows={2}
          value={buyerMessage}
          onChange={(e) => setBuyerMessage(e.target.value)}
          disabled={createDispute.isPending}
          className="text-xs resize-none"
          data-ocid={`dispute-buyer-msg-${purchase.noteId}`}
        />
      </div>

      <Button
        size="sm"
        variant="destructive"
        className="w-full h-8 text-xs"
        disabled={
          !reason || description.trim().length < 10 || createDispute.isPending
        }
        onClick={() => createDispute.mutate()}
        data-ocid={`dispute-submit-${purchase.noteId}`}
      >
        {createDispute.isPending ? (
          <>
            <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            <FileWarning className="w-3.5 h-3.5 mr-1.5" />
            Submit Dispute
          </>
        )}
      </Button>
    </div>
  );
}

// ─── Purchase card ─────────────────────────────────────────────────────────────
interface PurchaseCardProps {
  purchase: Purchase;
  note: NotePublic | null | undefined;
  isNoteLoading: boolean;
  openDisputes: Set<string>;
}

function PurchaseCard({
  purchase,
  note,
  isNoteLoading,
  openDisputes,
}: PurchaseCardProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [showDisputeForm, setShowDisputeForm] = useState(false);
  const [disputeSubmitted, setDisputeSubmitted] = useState(false);

  if (isNoteLoading) {
    return (
      <div className="rounded-xl border border-border bg-card p-4 shadow-subtle animate-pulse space-y-3">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/2" />
        <div className="h-9 bg-muted rounded" />
      </div>
    );
  }

  const title = note?.title ?? `Note #${purchase.noteId.toString()}`;
  const subject = note?.subject ?? "—";
  const examType = note?.examType ?? null;
  const sellerId = note?.sellerId ?? null;

  const noteKey = purchase.noteId.toString();
  const hasOpenDispute = openDisputes.has(noteKey) || disputeSubmitted;
  const isExpired = isOlderThan30Days(purchase.purchasedAt);

  return (
    <article
      data-ocid={`my-notes-card-${purchase.noteId}`}
      className="group rounded-xl border border-border bg-card shadow-subtle hover:shadow-card transition-smooth hover:-translate-y-0.5 flex flex-col overflow-hidden"
    >
      {/* Card body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {examType !== null && <ExamBadge examType={examType} />}
          <SubjectBadge subject={subject} />
        </div>

        {/* Title */}
        <h3 className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Meta */}
        <div className="flex flex-col gap-1.5 mt-auto text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>Purchased {formatDate(purchase.purchasedAt)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Receipt className="w-3.5 h-3.5 shrink-0" />
            <span>
              Paid{" "}
              <PriceTag
                price={purchase.paidAmount}
                size="sm"
                className="inline"
              />
            </span>
          </div>
        </div>

        {/* Review section */}
        {reviewSubmitted ? (
          <div className="flex items-center gap-1.5 text-xs text-green-700 dark:text-green-400 font-medium py-1.5 px-2 rounded-lg bg-green-500/10 border border-green-500/20">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            Review submitted — thank you!
          </div>
        ) : showReviewForm ? (
          <InlineReviewForm
            noteId={purchase.noteId}
            onClose={() => setShowReviewForm(false)}
            onSubmitted={() => {
              setShowReviewForm(false);
              setReviewSubmitted(true);
            }}
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowReviewForm(true)}
            data-ocid={`my-notes-write-review-${purchase.noteId}`}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-smooth font-medium py-1.5 px-2 rounded-lg hover:bg-primary/5 border border-dashed border-border hover:border-primary/30"
          >
            <Star className="w-3.5 h-3.5 shrink-0" />
            Rate this note
          </button>
        )}

        {/* Dispute section */}
        {hasOpenDispute ? (
          <div
            className="flex items-center gap-1.5 text-xs text-yellow-700 dark:text-yellow-400 font-medium py-1.5 px-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20"
            data-ocid={`dispute-pending-${purchase.noteId}`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            Dispute Pending — admin review in progress
          </div>
        ) : showDisputeForm && sellerId ? (
          <DisputeForm
            purchase={purchase}
            sellerId={sellerId}
            onClose={() => setShowDisputeForm(false)}
            onSubmitted={() => {
              setShowDisputeForm(false);
              setDisputeSubmitted(true);
            }}
          />
        ) : isExpired ? (
          <div
            className="flex items-center gap-1.5 text-xs text-muted-foreground/60 py-1.5 px-2 rounded-lg bg-muted/40 border border-dashed border-border/40"
            data-ocid={`dispute-expired-${purchase.noteId}`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            Dispute window closed (30-day limit)
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowDisputeForm(true)}
            data-ocid={`dispute-btn-${purchase.noteId}`}
            className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:text-destructive transition-smooth font-medium py-1.5 px-2 rounded-lg hover:bg-destructive/5 border border-dashed border-blue-300/40 dark:border-blue-500/30 hover:border-destructive/30"
          >
            <FileWarning className="w-3.5 h-3.5 shrink-0" />
            File a Dispute
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 pt-2 border-t border-border/60">
        <Link to="/viewer/$id" params={{ id: purchase.noteId.toString() }}>
          <Button
            size="sm"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
            data-ocid={`my-notes-view-${purchase.noteId}`}
          >
            <BookOpen className="w-3.5 h-3.5 mr-1.5" />
            View Note
          </Button>
        </Link>
      </div>
    </article>
  );
}

// ─── Dispute History Card ──────────────────────────────────────────────────────
interface DisputeHistoryCardProps {
  dispute: DisputePublic;
  noteTitle: string;
}

function DisputeHistoryCard({ dispute, noteTitle }: DisputeHistoryCardProps) {
  const status = dispute.status as NoteApprovalStatus;
  const isApproved = status === NoteApprovalStatus.approved;
  const isRejected = status === NoteApprovalStatus.rejected;

  return (
    <article
      data-ocid={`dispute-history-${dispute.id}`}
      className="rounded-xl border border-border bg-card shadow-subtle p-4 space-y-3"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground line-clamp-1">
            {noteTitle}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Filed {formatDate(dispute.createdAt)} ·{" "}
            {DISPUTE_REASON_LABELS[dispute.reason] ?? dispute.reason}
          </p>
        </div>
        <DisputeStatusBadge status={status} />
      </div>

      {/* Description */}
      {dispute.description && (
        <p className="text-xs text-muted-foreground leading-relaxed bg-muted/30 rounded-lg px-3 py-2 border border-border/60">
          {dispute.description}
        </p>
      )}

      {/* Resolution */}
      {isApproved && (
        <div className="flex items-start gap-2 text-xs text-green-700 dark:text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Refund processed to wallet</p>
            {dispute.adminDecision && (
              <p className="text-green-600/80 dark:text-green-400/70 mt-0.5">
                Admin note: {dispute.adminDecision}
              </p>
            )}
          </div>
        </div>
      )}

      {isRejected && dispute.adminDecision && (
        <div className="flex items-start gap-2 text-xs text-red-700 dark:text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
          <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Dispute rejected</p>
            <p className="text-red-600/80 dark:text-red-400/70 mt-0.5">
              {dispute.adminDecision}
            </p>
          </div>
        </div>
      )}

      {dispute.resolvedAt && (
        <p className="text-xs text-muted-foreground/60">
          Resolved {formatDate(dispute.resolvedAt)}
        </p>
      )}
    </article>
  );
}

// ─── Dispute History Section ───────────────────────────────────────────────────
interface DisputeHistorySectionProps {
  disputes: DisputePublic[];
  noteTitles: Map<string, string>;
  isLoading: boolean;
}

function DisputeHistorySection({
  disputes,
  noteTitles,
  isLoading,
}: DisputeHistorySectionProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <section className="mt-8" data-ocid="dispute-history-section">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-2 mb-4 w-full text-left group"
        data-ocid="dispute-history-toggle"
      >
        <div className="w-8 h-8 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4 h-4 text-destructive" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors">
            My Disputes
          </h2>
          <p className="text-xs text-muted-foreground">
            {disputes.length === 0
              ? "No disputes filed"
              : `${disputes.length} dispute${disputes.length > 1 ? "s" : ""} filed`}
          </p>
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
        )}
      </button>

      {expanded && isLoading && <LoadingSkeleton variant="card" count={2} />}
      {expanded && !isLoading && disputes.length === 0 && (
        <div className="rounded-xl border border-border bg-card p-6 text-center">
          <CheckCircle2 className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground font-medium">
            No disputes filed
          </p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            Use "File a Dispute" on any purchased note if you encounter issues.
          </p>
        </div>
      )}
      {expanded && !isLoading && disputes.length > 0 && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="dispute-history-grid"
        >
          {disputes.map((d) => (
            <DisputeHistoryCard
              key={d.id.toString()}
              dispute={d}
              noteTitle={
                noteTitles.get(d.noteId.toString()) ??
                `Note #${d.noteId.toString()}`
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

// ─── Filters bar ──────────────────────────────────────────────────────────────
interface FiltersBarProps {
  search: string;
  onSearch: (v: string) => void;
  examFilter: string;
  onExamFilter: (v: string) => void;
  subjectFilter: string;
  onSubjectFilter: (v: string) => void;
  subjects: string[];
  onClear: () => void;
  hasFilters: boolean;
}

function FiltersBar({
  search,
  onSearch,
  examFilter,
  onExamFilter,
  subjectFilter,
  onSubjectFilter,
  subjects,
  onClear,
  hasFilters,
}: FiltersBarProps) {
  return (
    <div
      className="flex flex-col sm:flex-row gap-3 mb-6"
      data-ocid="my-notes-filters"
    >
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search notes…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="pl-9"
          data-ocid="my-notes-search"
        />
      </div>

      {/* Exam filter */}
      <Select value={examFilter} onValueChange={onExamFilter}>
        <SelectTrigger
          className="w-full sm:w-44"
          data-ocid="my-notes-exam-filter"
        >
          <SelectValue placeholder="All exam types" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All exam types</SelectItem>
          {Object.values(ExamType).map((et) => (
            <SelectItem key={et} value={et}>
              {EXAM_TYPE_LABELS[et]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Subject filter */}
      <Select value={subjectFilter} onValueChange={onSubjectFilter}>
        <SelectTrigger
          className="w-full sm:w-40"
          data-ocid="my-notes-subject-filter"
        >
          <SelectValue placeholder="All subjects" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All subjects</SelectItem>
          {subjects.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="shrink-0"
          data-ocid="my-notes-clear-filters"
        >
          <X className="w-4 h-4 mr-1.5" />
          Clear
        </Button>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function MyNotesPage() {
  const navigate = useNavigate();
  const { isLoading: authLoading } = useAuthGuard();
  const { actor, isLoading: actorLoading } = useBackend();

  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");

  // Fetch purchases
  const { data: purchases = [], isLoading: purchasesLoading } = useQuery({
    queryKey: ["my-purchases"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPurchases();
    },
    enabled: !!actor && !actorLoading,
  });

  // Fetch my disputes
  const { data: disputes = [], isLoading: disputesLoading } = useQuery({
    queryKey: ["my-disputes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyDisputes();
    },
    enabled: !!actor && !actorLoading,
  });

  // Derive open dispute noteIds (pending disputes only)
  const openDisputes = useMemo(() => {
    const set = new Set<string>();
    for (const d of disputes) {
      if ((d.status as NoteApprovalStatus) === NoteApprovalStatus.pending) {
        set.add(d.noteId.toString());
      }
    }
    return set;
  }, [disputes]);

  // Fetch note details for each purchase in parallel
  const noteIds = useMemo(() => purchases.map((p) => p.noteId), [purchases]);

  const noteQueries = useQuery({
    queryKey: ["my-purchase-notes", noteIds.map(String).join(",")],
    queryFn: async () => {
      if (!actor || noteIds.length === 0) return [];
      return Promise.all(noteIds.map((id) => actor.getNoteById(id)));
    },
    enabled: !!actor && !actorLoading && noteIds.length > 0,
  });

  const notesMap = useMemo(() => {
    const map = new Map<string, NotePublic | null>();
    if (noteQueries.data) {
      for (let i = 0; i < noteIds.length; i++) {
        const nid = noteIds[i];
        if (nid !== undefined) {
          map.set(nid.toString(), noteQueries.data[i] ?? null);
        }
      }
    }
    return map;
  }, [noteIds, noteQueries.data]);

  // Note titles map for dispute history
  const noteTitles = useMemo(() => {
    const map = new Map<string, string>();
    for (const [k, n] of notesMap.entries()) {
      if (n?.title) map.set(k, n.title);
    }
    return map;
  }, [notesMap]);

  // Collect unique subjects for filter
  const subjects = useMemo(() => {
    const set = new Set<string>();
    for (const n of notesMap.values()) {
      if (n?.subject) set.add(n.subject);
    }
    return Array.from(set).sort();
  }, [notesMap]);

  // Filtered purchases
  const filtered = useMemo(() => {
    return purchases.filter((p) => {
      const note = notesMap.get(p.noteId.toString());
      const matchSearch =
        !search ||
        note?.title?.toLowerCase().includes(search.toLowerCase()) ||
        note?.subject?.toLowerCase().includes(search.toLowerCase());
      const matchExam =
        examFilter === "all" || String(note?.examType) === examFilter;
      const matchSubject =
        subjectFilter === "all" || note?.subject === subjectFilter;
      return matchSearch && matchExam && matchSubject;
    });
  }, [purchases, notesMap, search, examFilter, subjectFilter]);

  const hasFilters =
    search !== "" || examFilter !== "all" || subjectFilter !== "all";

  const isPageLoading = authLoading || actorLoading || purchasesLoading;

  const handleClearFilters = () => {
    setSearch("");
    setExamFilter("all");
    setSubjectFilter("all");
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1
            className="text-2xl font-display font-bold text-foreground flex items-center gap-2"
            data-ocid="my-notes-title"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary" />
            </div>
            My Notes
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your purchased notes — access, review, or dispute anytime.
          </p>
        </div>

        <Link to="/marketplace">
          <Button
            variant="outline"
            size="sm"
            className="shrink-0"
            data-ocid="my-notes-browse-more"
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Browse Marketplace
          </Button>
        </Link>
      </div>

      {/* Loading state */}
      {isPageLoading ? (
        <LoadingSkeleton variant="card" count={6} />
      ) : purchases.length === 0 ? (
        /* Empty state */
        <div
          className="bg-card border border-border rounded-2xl shadow-subtle"
          data-ocid="my-notes-empty"
        >
          <EmptyState
            variant="purchases"
            onAction={() => navigate({ to: "/marketplace" })}
          />
        </div>
      ) : (
        <>
          {/* Stats strip */}
          <div className="flex items-center gap-3 mb-5 text-sm text-muted-foreground">
            <span className="bg-primary/10 text-primary font-semibold px-2.5 py-0.5 rounded-full text-xs border border-primary/20">
              {purchases.length}
            </span>
            <span>{purchases.length === 1 ? "note" : "notes"} purchased</span>
            <span className="text-xs text-muted-foreground flex items-center gap-1 ml-2">
              <Star className="w-3 h-3 text-accent" />
              Click "Rate this note" to leave a review
            </span>
            {hasFilters && (
              <span className="ml-auto text-xs text-muted-foreground">
                Showing {filtered.length} of {purchases.length}
              </span>
            )}
          </div>

          {/* Filters */}
          <FiltersBar
            search={search}
            onSearch={setSearch}
            examFilter={examFilter}
            onExamFilter={setExamFilter}
            subjectFilter={subjectFilter}
            onSubjectFilter={setSubjectFilter}
            subjects={subjects}
            onClear={handleClearFilters}
            hasFilters={hasFilters}
          />

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl shadow-subtle">
              <EmptyState
                variant="search"
                title="No notes match your filters"
                description="Try adjusting the search or filter criteria to find your notes."
                actionLabel="Clear Filters"
                onAction={handleClearFilters}
                data-ocid="my-notes-filtered-empty"
              />
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
              data-ocid="my-notes-grid"
            >
              {filtered.map((purchase) => (
                <PurchaseCard
                  key={purchase.id.toString()}
                  purchase={purchase}
                  note={notesMap.get(purchase.noteId.toString())}
                  isNoteLoading={noteQueries.isLoading}
                  openDisputes={openDisputes}
                />
              ))}
            </div>
          )}

          {/* Dispute History */}
          <DisputeHistorySection
            disputes={disputes}
            noteTitles={noteTitles}
            isLoading={disputesLoading}
          />
        </>
      )}
    </div>
  );
}
