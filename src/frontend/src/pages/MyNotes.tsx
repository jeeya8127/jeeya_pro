import type { CreateDisputeInput, DisputePublic, NotePublic } from "@/backend";
import { DisputeReason, NoteApprovalStatus } from "@/backend";
import type { Purchase, UserId } from "@/backend";
import { DisputeTimeline } from "@/components/DisputeTimeline";
import { EmptyState } from "@/components/EmptyState";
import { ExamBadge } from "@/components/ExamBadge";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PaginationControls } from "@/components/PaginationControls";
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

const DISPUTES_PER_PAGE = 10;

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
        Resolved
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
function InlineReviewForm({
  noteId,
  onClose,
  onSubmitted,
}: {
  noteId: bigint;
  onClose: () => void;
  onSubmitted: () => void;
}) {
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
      toast.error(
        err instanceof Error ? err.message : "Failed to submit review",
      );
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
function DisputeForm({
  purchase,
  sellerId,
  onClose,
  onSubmitted,
}: {
  purchase: Purchase;
  sellerId: UserId;
  onClose: () => void;
  onSubmitted: () => void;
}) {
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
      toast.error(
        err instanceof Error ? err.message : "Failed to submit dispute",
      );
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
      <div className="space-y-1.5">
        <Label className="text-xs text-muted-foreground">
          Additional message{" "}
          <span className="text-muted-foreground/60">(optional)</span>
        </Label>
        <Textarea
          placeholder="Any additional context for the admin…"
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
function PurchaseCard({
  purchase,
  note,
  isNoteLoading,
  openDisputes,
}: {
  purchase: Purchase;
  note: NotePublic | null | undefined;
  isNoteLoading: boolean;
  openDisputes: Set<string>;
}) {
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
  const hasOpenDispute =
    openDisputes.has(purchase.noteId.toString()) || disputeSubmitted;
  const isExpired = isOlderThan30Days(purchase.purchasedAt);

  return (
    <article
      data-ocid={`my-notes-card-${purchase.noteId}`}
      className="group rounded-xl border border-border bg-card shadow-subtle hover:shadow-card transition-smooth hover:-translate-y-0.5 flex flex-col overflow-hidden"
    >
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          {examType !== null && <ExamBadge examType={examType} />}
          <SubjectBadge subject={subject} />
        </div>
        <h3 className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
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
function DisputeHistoryCard({
  dispute,
  noteTitle,
}: { dispute: DisputePublic; noteTitle: string }) {
  const [expanded, setExpanded] = useState(false);
  const status = dispute.status as NoteApprovalStatus;
  const isApproved = status === NoteApprovalStatus.approved;
  const isRejected = status === NoteApprovalStatus.rejected;

  return (
    <article
      data-ocid={`dispute-history-${dispute.id}`}
      className="rounded-xl border border-border bg-card shadow-subtle overflow-hidden"
    >
      {/* Header */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full text-left p-4 hover:bg-muted/20 transition-colors"
        aria-expanded={expanded}
        data-ocid={`dispute-card-toggle-${dispute.id}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground line-clamp-1">
              {noteTitle}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Filed {formatDate(dispute.createdAt)} ·{" "}
              {DISPUTE_REASON_LABELS[dispute.reason] ?? dispute.reason}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <DisputeStatusBadge status={status} />
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
        </div>

        {/* Description preview (collapsed) */}
        {!expanded && dispute.description && (
          <p className="text-xs text-muted-foreground mt-2 line-clamp-1 pr-4">
            {dispute.description}
          </p>
        )}
      </button>

      {/* Expanded: full timeline */}
      {expanded && (
        <div className="border-t border-border/60 p-4 space-y-4 bg-muted/10">
          {dispute.description && (
            <p className="text-xs text-muted-foreground leading-relaxed bg-muted/30 rounded-lg px-3 py-2 border border-border/60">
              {dispute.description}
            </p>
          )}

          {/* Resolution outcome */}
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

          <DisputeTimeline dispute={dispute} className="mt-2" />

          {dispute.resolvedAt && (
            <p className="text-xs text-muted-foreground/60">
              Resolved {formatDate(dispute.resolvedAt)}
            </p>
          )}
        </div>
      )}
    </article>
  );
}

// ─── My Disputes Tab ──────────────────────────────────────────────────────────
function MyDisputesTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const [page, setPage] = useState(1);

  const { data: disputePage, isLoading } = useQuery({
    queryKey: ["my-disputes-tab", page],
    queryFn: async () => {
      if (!actor) return { items: [], total: 0n };
      const offset = (page - 1) * DISPUTES_PER_PAGE;
      return actor.getMyDisputes(BigInt(offset), BigInt(DISPUTES_PER_PAGE));
    },
    enabled: !!actor && !actorLoading,
  });

  const disputes = disputePage?.items ?? [];
  const total = Number(disputePage?.total ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / DISPUTES_PER_PAGE));

  // Fetch note titles for dispute cards
  const noteIds = useMemo(
    () => [...new Set(disputes.map((d) => d.noteId.toString()))],
    [disputes],
  );
  const { data: noteMap } = useQuery({
    queryKey: ["dispute-notes-tab", noteIds.join(",")],
    queryFn: async () => {
      if (!actor || noteIds.length === 0) return new Map<string, string>();
      const results = await Promise.all(
        noteIds.map((id) => actor.getNoteById(BigInt(id))),
      );
      const map = new Map<string, string>();
      for (let i = 0; i < noteIds.length; i++) {
        const nid = noteIds[i];
        const note = results[i];
        if (nid && note?.title) map.set(nid, note.title);
      }
      return map;
    },
    enabled: !!actor && noteIds.length > 0,
  });

  if (isLoading) return <LoadingSkeleton variant="card" count={3} />;

  if (disputes.length === 0) {
    return (
      <div
        className="rounded-xl border border-border bg-card p-10 text-center"
        data-ocid="disputes-tab-empty"
      >
        <CheckCircle2 className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
        <p className="text-sm font-semibold text-foreground">
          No disputes filed
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Use "File a Dispute" on any purchased note if you encounter issues.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-ocid="disputes-tab-list">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{total}</span> dispute
          {total !== 1 ? "s" : ""} filed
        </p>
      </div>

      <div className="space-y-3">
        {disputes.map((d) => (
          <DisputeHistoryCard
            key={d.id.toString()}
            dispute={d}
            noteTitle={
              noteMap?.get(d.noteId.toString()) ??
              `Note #${d.noteId.toString()}`
            }
          />
        ))}
      </div>

      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        className="mt-4"
        data-ocid="disputes-pagination"
      />
    </div>
  );
}

// ─── Filters bar ──────────────────────────────────────────────────────────────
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
}: {
  search: string;
  onSearch: (v: string) => void;
  examFilter: string;
  onExamFilter: (v: string) => void;
  subjectFilter: string;
  onSubjectFilter: (v: string) => void;
  subjects: string[];
  onClear: () => void;
  hasFilters: boolean;
}) {
  return (
    <div
      className="flex flex-col sm:flex-row gap-3 mb-6"
      data-ocid="my-notes-filters"
    >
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

// ─── Tabs ─────────────────────────────────────────────────────────────────────
type TabId = "notes" | "disputes";

function TabBar({
  active,
  onChange,
  disputeCount,
}: { active: TabId; onChange: (t: TabId) => void; disputeCount: number }) {
  return (
    <div
      className="flex items-center gap-1 mb-6 border-b border-border"
      data-ocid="my-notes-tabs"
    >
      <button
        type="button"
        onClick={() => onChange("notes")}
        className={`px-4 py-2.5 text-sm font-medium transition-colors flex items-center gap-2 border-b-2 -mb-px ${
          active === "notes"
            ? "border-primary text-primary"
            : "border-transparent text-muted-foreground hover:text-foreground"
        }`}
        data-ocid="tab-my-notes"
      >
        <BookOpen className="w-4 h-4" />
        My Notes
      </button>
      <button
        type="button"
        onClick={() => onChange("disputes")}
        className={`px-4 py-2.5 text-sm font-medium transition-colors flex items-center gap-2 border-b-2 -mb-px ${
          active === "disputes"
            ? "border-primary text-primary"
            : "border-transparent text-muted-foreground hover:text-foreground"
        }`}
        data-ocid="tab-my-disputes"
      >
        <AlertTriangle className="w-4 h-4" />
        My Disputes
        {disputeCount > 0 && (
          <span className="bg-destructive/10 text-destructive text-xs font-semibold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
            {disputeCount}
          </span>
        )}
      </button>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function MyNotesPage() {
  const navigate = useNavigate();
  const { isLoading: authLoading } = useAuthGuard();
  const { actor, isLoading: actorLoading } = useBackend();

  const [activeTab, setActiveTab] = useState<TabId>("notes");
  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");

  const { data: purchases = [], isLoading: purchasesLoading } = useQuery({
    queryKey: ["my-purchases"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPurchases();
    },
    enabled: !!actor && !actorLoading,
  });

  // Count disputes for badge (page 1, small fetch)
  const { data: disputeCountPage } = useQuery({
    queryKey: ["my-disputes-count"],
    queryFn: async () => {
      if (!actor) return { total: 0n };
      return actor.getMyDisputes(BigInt(0), BigInt(1));
    },
    enabled: !!actor && !actorLoading,
  });
  const disputeCount = Number(disputeCountPage?.total ?? 0);

  // Fetch disputes for open-dispute check (pending only, first 100)
  const { data: openDisputeData } = useQuery({
    queryKey: ["my-disputes-open"],
    queryFn: async () => {
      if (!actor) return { items: [] };
      return actor.getMyDisputes(BigInt(0), BigInt(100));
    },
    enabled: !!actor && !actorLoading,
  });

  const openDisputes = useMemo(() => {
    const set = new Set<string>();
    for (const d of openDisputeData?.items ?? []) {
      if ((d.status as NoteApprovalStatus) === NoteApprovalStatus.pending) {
        set.add(d.noteId.toString());
      }
    }
    return set;
  }, [openDisputeData]);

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
        if (nid !== undefined)
          map.set(nid.toString(), noteQueries.data[i] ?? null);
      }
    }
    return map;
  }, [noteIds, noteQueries.data]);

  const subjects = useMemo(() => {
    const set = new Set<string>();
    for (const n of notesMap.values()) {
      if (n?.subject) set.add(n.subject);
    }
    return Array.from(set).sort();
  }, [notesMap]);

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
            My Library
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your purchased notes — access, review, dispute, or track disputes
            anytime.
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

      {isPageLoading ? (
        <LoadingSkeleton variant="card" count={6} />
      ) : purchases.length === 0 && activeTab === "notes" ? (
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
          <TabBar
            active={activeTab}
            onChange={setActiveTab}
            disputeCount={disputeCount}
          />

          {activeTab === "notes" && (
            <>
              <div className="flex items-center gap-3 mb-5 text-sm text-muted-foreground">
                <span className="bg-primary/10 text-primary font-semibold px-2.5 py-0.5 rounded-full text-xs border border-primary/20">
                  {purchases.length}
                </span>
                <span>
                  {purchases.length === 1 ? "note" : "notes"} purchased
                </span>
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

              <FiltersBar
                search={search}
                onSearch={setSearch}
                examFilter={examFilter}
                onExamFilter={setExamFilter}
                subjectFilter={subjectFilter}
                onSubjectFilter={setSubjectFilter}
                subjects={subjects}
                onClear={() => {
                  setSearch("");
                  setExamFilter("all");
                  setSubjectFilter("all");
                }}
                hasFilters={hasFilters}
              />

              {filtered.length === 0 ? (
                <div className="bg-card border border-border rounded-2xl shadow-subtle">
                  <EmptyState
                    variant="search"
                    title="No notes match your filters"
                    description="Try adjusting the search or filter criteria to find your notes."
                    actionLabel="Clear Filters"
                    onAction={() => {
                      setSearch("");
                      setExamFilter("all");
                      setSubjectFilter("all");
                    }}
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
            </>
          )}

          {activeTab === "disputes" && <MyDisputesTab />}
        </>
      )}
    </div>
  );
}
