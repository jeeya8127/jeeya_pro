import type { Backend } from "@/backend";
import type {
  AIVerificationResult,
  DisputePublic,
  FraudAlertPublic,
  NotePublic,
  ResolveDisputeInput,
  WithdrawalRequest as WRBackend,
} from "@/backend.d";

// Extended actor type for seller verification methods not yet in generated bindings
type BackendWithVerification = Backend & {
  verifySeller(userId: { toText: () => string }): Promise<void>;
  unverifySeller(userId: { toText: () => string }): Promise<void>;
  isSellerVerified(userId: { toText: () => string }): Promise<boolean>;
};
import { AiScoreBadge } from "@/components/AiScoreBadge";
import { PaginationControls } from "@/components/PaginationControls";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useBackend } from "@/hooks/use-backend";
import type {
  AdminStats,
  CommissionRecord,
  CouponCodePublic,
  EarningsTrend,
  UserRecord,
  WithdrawalRequest,
} from "@/types";
import { PayoutStatus, WithdrawalStatus } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Ban,
  BarChart3,
  Brain,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  Gift,
  KeyRound,
  MessageSquare,
  Scale,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Star,
  Tag,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatTs(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function shortPrincipal(p: { toText: () => string } | string): string {
  const text = typeof p === "string" ? p : p.toText();
  return `${text.slice(0, 8)}…`;
}

function feeOf(amount: bigint): bigint {
  return (amount * 5n) / 100n;
}
function payoutOf(amount: bigint): bigint {
  return amount - feeOf(amount);
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  gradient: string;
  badge?: { label: string; className: string };
}

function StatCard({ label, value, icon, gradient, badge }: StatCardProps) {
  return (
    <Card className="relative overflow-hidden border-0 shadow-md">
      <div className={`absolute inset-0 opacity-10 ${gradient}`} />
      <CardContent className="relative flex items-center gap-4 p-5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${gradient} text-primary-foreground shadow-sm`}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="flex items-center gap-2">
            <p className="truncate text-2xl font-bold text-foreground font-display">
              {value}
            </p>
            {badge && (
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${badge.className}`}
              >
                {badge.label}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Withdrawal Status Badge ──────────────────────────────────────────────────

function WStatusBadge({ status }: { status: WithdrawalStatus }) {
  if (status === WithdrawalStatus.pending) {
    return (
      <Badge
        variant="outline"
        className="border-amber-300 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 gap-1"
      >
        <Clock className="h-3 w-3" /> Pending
      </Badge>
    );
  }
  if (status === WithdrawalStatus.approved) {
    return (
      <Badge
        variant="outline"
        className="border-green-300 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 gap-1"
      >
        <CheckCircle className="h-3 w-3" /> Approved
      </Badge>
    );
  }
  return (
    <Badge variant="destructive" className="gap-1">
      <XCircle className="h-3 w-3" /> Rejected
    </Badge>
  );
}

// ─── Approve Confirmation Dialog ──────────────────────────────────────────────

interface ApproveDialogProps {
  request: WithdrawalRequest | null;
  onClose: () => void;
  onConfirm: (id: bigint) => void;
  isPending: boolean;
}

function ApproveDialog({
  request,
  onClose,
  onConfirm,
  isPending,
}: ApproveDialogProps) {
  if (!request) return null;
  const fee = feeOf(request.amount);
  const payout = payoutOf(request.amount);

  return (
    <Dialog open={!!request} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Approve Withdrawal
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="rounded-xl bg-muted/40 p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Request Amount</span>
              <span className="font-semibold text-foreground">
                ₹{request.amount.toString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Platform Fee (5%)</span>
              <span className="font-semibold text-destructive">
                − ₹{fee.toString()}
              </span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between text-sm">
              <span className="font-semibold text-foreground">
                User Receives
              </span>
              <span className="font-bold text-green-700 dark:text-green-400 text-base">
                ₹{payout.toString()}
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Approving this will deduct a 5% platform fee. The remaining ₹
            {payout.toString()} will be released to the user.
          </p>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            data-ocid="confirm-approve-withdrawal-btn"
            disabled={isPending}
            onClick={() => onConfirm(request.id)}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            {isPending ? "Approving…" : "Approve & Release"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Reject Dialog ─────────────────────────────────────────────────────────────

interface RejectDialogProps {
  request: WithdrawalRequest | null;
  onClose: () => void;
  onConfirm: (id: bigint, reason: string) => void;
  isPending: boolean;
}

function RejectDialog({
  request,
  onClose,
  onConfirm,
  isPending,
}: RejectDialogProps) {
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!request) setReason("");
  }, [request]);

  if (!request) return null;

  return (
    <Dialog open={!!request} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <XCircle className="h-5 w-5 text-destructive" />
            Reject Withdrawal
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="rounded-xl bg-muted/40 p-4 text-sm">
            <span className="text-muted-foreground">Amount: </span>
            <span className="font-semibold">₹{request.amount.toString()}</span>
            <span className="ml-3 text-muted-foreground">User: </span>
            <span className="font-mono text-xs">
              {shortPrincipal(request.userId)}
            </span>
          </div>
          <div className="space-y-2">
            <Label htmlFor="reject-reason">Reason for rejection</Label>
            <Textarea
              id="reject-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Insufficient verification, suspicious activity…"
              rows={3}
              data-ocid="reject-reason-input"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            The user's balance will be restored. The reason will be recorded.
          </p>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            data-ocid="confirm-reject-withdrawal-btn"
            disabled={isPending || !reason.trim()}
            onClick={() => onConfirm(request.id, reason.trim())}
          >
            {isPending ? "Rejecting…" : "Reject Request"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Withdrawals Tab ──────────────────────────────────────────────────────────

function WithdrawalsTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [approveTarget, setApproveTarget] = useState<WithdrawalRequest | null>(
    null,
  );
  const [rejectTarget, setRejectTarget] = useState<WithdrawalRequest | null>(
    null,
  );

  const { data: pending = [], isLoading: pendingLoading } = useQuery<
    WithdrawalRequest[]
  >({
    queryKey: ["pending-withdrawals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingWithdrawals() as Promise<WithdrawalRequest[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: allWithdrawals = [], isLoading: allLoading } = useQuery<
    WithdrawalRequest[]
  >({
    queryKey: ["all-withdrawals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWithdrawals() as Promise<WithdrawalRequest[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  const approveMutation = useMutation({
    mutationFn: async (requestId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = (await actor.approveWithdrawal(requestId)) as
        | { __kind__: "ok"; ok: WRBackend }
        | { __kind__: "err"; err: string };
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success("Withdrawal approved — funds released to user");
      setApproveTarget(null);
      void qc.invalidateQueries({ queryKey: ["pending-withdrawals"] });
      void qc.invalidateQueries({ queryKey: ["all-withdrawals"] });
      void qc.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to approve"),
  });

  const rejectMutation = useMutation({
    mutationFn: async ({
      requestId,
      reason,
    }: {
      requestId: bigint;
      reason: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = (await actor.rejectWithdrawal(requestId, reason)) as
        | { __kind__: "ok"; ok: WRBackend }
        | { __kind__: "err"; err: string };
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success("Withdrawal rejected — balance restored to user");
      setRejectTarget(null);
      void qc.invalidateQueries({ queryKey: ["pending-withdrawals"] });
      void qc.invalidateQueries({ queryKey: ["all-withdrawals"] });
      void qc.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to reject"),
  });

  const isLoading = pendingLoading || allLoading;

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* ── Pending Withdrawals ─────────────────────────────────────── */}
      <section>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
            <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <h3 className="font-semibold text-foreground text-lg">
            Pending Withdrawals
          </h3>
          {pending.length > 0 && (
            <span
              className="rounded-full bg-amber-100 px-2.5 py-0.5 text-sm font-bold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
              data-ocid="pending-withdrawals-count"
            >
              {pending.length}
            </span>
          )}
        </div>

        {pending.length === 0 ? (
          <div className="rounded-xl border border-border bg-muted/20 py-12 text-center">
            <CheckCircle className="mx-auto mb-2 h-9 w-9 text-green-500 opacity-60" />
            <p className="text-sm text-muted-foreground">
              No pending withdrawals — queue is clear
            </p>
          </div>
        ) : (
          <div
            className="overflow-x-auto rounded-xl border border-border"
            data-ocid="pending-withdrawals-table"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Request ID
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    User
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Platform Fee (5%)
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    User Receives
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Requested
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {pending.map((wr) => (
                  <tr
                    key={wr.id.toString()}
                    data-ocid="pending-withdrawal-row"
                    className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      #{wr.id.toString()}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {shortPrincipal(wr.userId)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-semibold text-foreground">
                      ₹{wr.amount.toString()}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-destructive">
                      ₹{feeOf(wr.amount).toString()}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-bold text-green-700 dark:text-green-400">
                      ₹{payoutOf(wr.amount).toString()}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {formatTs(wr.requestedAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          data-ocid="approve-withdrawal-btn"
                          disabled={
                            approveMutation.isPending ||
                            rejectMutation.isPending
                          }
                          onClick={() => setApproveTarget(wr)}
                          className="gap-1 bg-green-600 hover:bg-green-700 text-white text-xs h-7 px-2"
                        >
                          <CheckCircle className="h-3 w-3" /> Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          data-ocid="reject-withdrawal-btn"
                          disabled={
                            approveMutation.isPending ||
                            rejectMutation.isPending
                          }
                          onClick={() => setRejectTarget(wr)}
                          className="gap-1 border-destructive/40 text-destructive hover:bg-destructive/10 text-xs h-7 px-2"
                        >
                          <XCircle className="h-3 w-3" /> Reject
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ── All Withdrawals History ──────────────────────────────────── */}
      <section>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Wallet className="h-4 w-4 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground text-lg">
            All Withdrawals
          </h3>
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            {allWithdrawals.length} total
          </span>
        </div>

        {allWithdrawals.length === 0 ? (
          <div className="rounded-xl border border-border bg-muted/20 py-10 text-center">
            <Wallet className="mx-auto mb-2 h-8 w-8 text-muted-foreground opacity-40" />
            <p className="text-sm text-muted-foreground">
              No withdrawal history yet
            </p>
          </div>
        ) : (
          <div
            className="overflow-x-auto rounded-xl border border-border"
            data-ocid="all-withdrawals-table"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    User
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Requested
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Final Payout
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Processed
                  </th>
                </tr>
              </thead>
              <tbody>
                {allWithdrawals.map((wr) => (
                  <tr
                    key={wr.id.toString()}
                    data-ocid="withdrawal-history-row"
                    className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      #{wr.id.toString()}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {shortPrincipal(wr.userId)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-medium">
                      ₹{wr.amount.toString()}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {wr.finalPayout !== undefined &&
                      wr.finalPayout !== null ? (
                        <span className="font-bold text-green-700 dark:text-green-400">
                          ₹{wr.finalPayout.toString()}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <WStatusBadge status={wr.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {formatTs(wr.requestedAt)}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {wr.processedAt !== undefined && wr.processedAt !== null
                        ? formatTs(wr.processedAt)
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Dialogs */}
      <ApproveDialog
        request={approveTarget}
        onClose={() => setApproveTarget(null)}
        onConfirm={(id) => approveMutation.mutate(id)}
        isPending={approveMutation.isPending}
      />
      <RejectDialog
        request={rejectTarget}
        onClose={() => setRejectTarget(null)}
        onConfirm={(id, reason) =>
          rejectMutation.mutate({ requestId: id, reason })
        }
        isPending={rejectMutation.isPending}
      />
    </div>
  );
}

// ─── Earnings Bar Chart (inline SVG) ─────────────────────────────────────────

function EarningsBarChart({ trend }: { trend: EarningsTrend }) {
  const { periods } = trend;
  if (periods.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
        No earnings data
      </div>
    );
  }

  const maxAmount = periods.reduce(
    (max, p) => (p.amount > max ? p.amount : max),
    BigInt(0),
  );
  const chartH = 160;
  const barW = 28;
  const gap = 8;
  const total = periods.length;
  const svgW = total * (barW + gap) - gap;

  return (
    <div className="overflow-x-auto">
      <svg
        width={svgW}
        height={chartH + 32}
        viewBox={`0 0 ${svgW} ${chartH + 32}`}
        className="min-w-full"
        aria-label="Platform earnings trend chart"
        role="img"
      >
        <defs>
          <linearGradient id="adminBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(var(--primary) / 0.9)" />
            <stop offset="100%" stopColor="oklch(var(--secondary) / 0.7)" />
          </linearGradient>
        </defs>
        {periods.map((period, i) => {
          const ratio =
            maxAmount > 0n ? Number(period.amount) / Number(maxAmount) : 0;
          const barH = Math.max(4, ratio * chartH);
          const x = i * (barW + gap);
          const y = chartH - barH;
          const label = period.periodLabel.slice(0, 6);

          return (
            <g key={period.weekStart.toString()}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx={4}
                fill="url(#adminBarGrad)"
                opacity={0.88}
              />
              <text
                x={x + barW / 2}
                y={chartH + 16}
                textAnchor="middle"
                fontSize="9"
                fill="currentColor"
                opacity={0.6}
              >
                {label}
              </text>
              <title>
                {period.periodLabel}: ₹{period.amount.toString()}
              </title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ─── Analytics Tab ────────────────────────────────────────────────────────────

function AnalyticsTab({ stats }: { stats: AdminStats | null }) {
  const { actor, isLoading: actorLoading } = useBackend();
  const [trendPeriod, setTrendPeriod] = useState<"weekly" | "monthly">(
    "weekly",
  );
  const numWeeks = trendPeriod === "monthly" ? 24n : 12n;

  const { data: earningsTrend, isLoading: trendLoading } =
    useQuery<EarningsTrend | null>({
      queryKey: ["platform-earnings-trend", numWeeks.toString()],
      queryFn: async () => {
        if (!actor) return null;
        return actor.getPlatformEarningsTrend(
          numWeeks,
        ) as Promise<EarningsTrend>;
      },
      enabled: !!actor && !actorLoading,
    });

  const extendedStats = stats as
    | (AdminStats & {
        totalReferrals?: bigint;
        totalBonusPayout?: bigint;
        topReferrers?: { userId: string; count: bigint; bonus: bigint }[];
      })
    | null;

  const totalReferrals = extendedStats?.totalReferrals ?? 0n;
  const totalBonusPayout = extendedStats?.totalBonusPayout ?? 0n;
  const topReferrers = extendedStats?.topReferrers ?? MOCK_TOP_REFERRERS;
  const totalEarned = earningsTrend?.totalEarned ?? 0n;

  return (
    <div className="space-y-8">
      <Card className="border border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-primary" />
              Platform Earnings Trend
            </CardTitle>
            <div className="flex gap-1 rounded-lg bg-muted/60 p-1">
              {(["weekly", "monthly"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  data-ocid={`earnings-period-${p}`}
                  onClick={() => setTrendPeriod(p)}
                  className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors ${
                    trendPeriod === p
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Total commission earned:{" "}
            <span className="font-semibold text-foreground">
              ₹{totalEarned.toString()}
            </span>
          </p>
        </CardHeader>
        <CardContent>
          {trendLoading ? (
            <Skeleton className="h-48 w-full rounded-lg" />
          ) : earningsTrend ? (
            <EarningsBarChart trend={earningsTrend} />
          ) : (
            <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
              No trend data available
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="relative overflow-hidden border-0 shadow-md">
          <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-pink-500 to-purple-600" />
          <CardContent className="relative flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-sm">
              <Gift className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">
                Total Referrals
              </p>
              <p className="text-2xl font-bold text-foreground font-display">
                {totalReferrals.toString()}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-md">
          <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-violet-500 to-indigo-600" />
          <CardContent className="relative flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-sm">
              <DollarSign className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">
                Bonus Payouts
              </p>
              <p className="text-2xl font-bold text-foreground font-display">
                ₹{totalBonusPayout.toString()}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-md">
          <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-blue-500 to-purple-600" />
          <CardContent className="relative flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-sm">
              <Users className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">
                Active Referrers
              </p>
              <p className="text-2xl font-bold text-foreground font-display">
                {topReferrers.length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">
            Top Referrers
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div
            className="overflow-x-auto rounded-b-xl"
            data-ocid="top-referrers-table"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    User
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Referrals
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Bonus Earned
                  </th>
                </tr>
              </thead>
              <tbody>
                {topReferrers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No referral data yet
                    </td>
                  </tr>
                ) : (
                  topReferrers.map((r, idx) => (
                    <tr
                      key={r.userId}
                      data-ocid="referrer-row"
                      className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white">
                            {idx + 1}
                          </div>
                          <span className="font-mono text-xs text-muted-foreground">
                            {r.userId.length > 12
                              ? `${r.userId.slice(0, 8)}…`
                              : r.userId}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums font-medium">
                        {r.count.toString()}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        <Badge
                          variant="secondary"
                          className="bg-primary/10 text-primary border-primary/20"
                        >
                          ₹{r.bonus.toString()}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const MOCK_TOP_REFERRERS: { userId: string; count: bigint; bonus: bigint }[] = [
  { userId: "student-priya-sharma", count: 12n, bonus: BigInt(120) },
  { userId: "teacher-rahul-verma", count: 8n, bonus: BigInt(80) },
  { userId: "student-ananya-singh", count: 5n, bonus: BigInt(50) },
  { userId: "professional-arjun-mehta", count: 3n, bonus: BigInt(30) },
];

// ─── Overview Tab ─────────────────────────────────────────────────────────────

function OverviewTab({
  stats,
  records,
}: {
  stats: AdminStats;
  records: CommissionRecord[];
}) {
  const recentRecords = records.slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Platform Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Active Users", value: stats.activeUsers.toString() },
              {
                label: "Total Revenue",
                value: `\u20B9${stats.totalRevenue.toString()}`,
              },
              {
                label: "Commission Rate",
                value: `${stats.commissionRate.toString()}%`,
              },
              {
                label: "Avg. per Sale",
                value:
                  stats.totalSales > 0n
                    ? `\u20B9${(stats.totalRevenue / stats.totalSales).toString()}`
                    : "\u2014",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between border-b border-border/50 pb-2 last:border-0 last:pb-0"
              >
                <span className="text-sm text-muted-foreground">
                  {row.label}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {row.value}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Recent Commissions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentRecords.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No commission records yet
              </p>
            ) : (
              recentRecords.map((r) => (
                <div
                  key={r.noteId.toString()}
                  className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs text-muted-foreground">
                      Note #{r.noteId.toString()}
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      Sale: \u20B9{r.saleAmount.toString()}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="shrink-0 text-xs bg-primary/10 text-primary border-primary/20"
                  >
                    \u20B9{r.commissionAmount.toString()}
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ─── Users Tab ────────────────────────────────────────────────────────────────

const PAGE_SIZE = 10n;

function UsersTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [offset, setOffset] = useState(0n);

  const { data: users = [], isLoading } = useQuery<UserRecord[]>({
    queryKey: ["admin-users", offset.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllUsers({ offset, limit: PAGE_SIZE }) as Promise<
        UserRecord[]
      >;
    },
    enabled: !!actor && !actorLoading,
  });

  const suspendMutation = useMutation({
    mutationFn: async (userId: UserRecord["userId"]) => {
      if (!actor) throw new Error("Not connected");
      await actor.suspendUser(userId);
    },
    onSuccess: () => {
      toast.success("User suspended");
      void qc.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: () => toast.error("Failed to suspend user"),
  });

  const reinstateMutation = useMutation({
    mutationFn: async (userId: UserRecord["userId"]) => {
      if (!actor) throw new Error("Not connected");
      await actor.reinstateUser(userId);
    },
    onSuccess: () => {
      toast.success("User reinstated");
      void qc.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: () => toast.error("Failed to reinstate user"),
  });

  const truncate = (p: { toText: () => string }) =>
    `${p.toText().slice(0, 8)}\u2026`;

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm" data-ocid="admin-users-table">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                User ID
              </th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                Role
              </th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                Notes
              </th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                Purchases
              </th>
              <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-10 text-center text-muted-foreground"
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.userId.toText()}
                  data-ocid="admin-user-row"
                  className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {truncate(user.userId)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={
                        user.role === "admin"
                          ? "border-purple-300 bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300"
                          : "border-border bg-muted/40"
                      }
                    >
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {user.notesCount.toString()}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {user.purchasesCount.toString()}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {user.isSuspended ? (
                      <Badge variant="destructive" className="gap-1 text-xs">
                        <Ban className="h-3 w-3" /> Suspended
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="gap-1 border-green-300 bg-green-50 text-xs text-green-700 dark:bg-green-900/20 dark:text-green-400"
                      >
                        <CheckCircle className="h-3 w-3" /> Active
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {user.isSuspended ? (
                      <Button
                        size="sm"
                        variant="outline"
                        data-ocid="reinstate-user-btn"
                        disabled={reinstateMutation.isPending}
                        onClick={() => reinstateMutation.mutate(user.userId)}
                        className="border-green-300 text-green-700 hover:bg-green-50 dark:text-green-400"
                      >
                        Reinstate
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        data-ocid="suspend-user-btn"
                        disabled={
                          suspendMutation.isPending || user.role === "admin"
                        }
                        onClick={() => suspendMutation.mutate(user.userId)}
                        className="border-destructive/40 text-destructive hover:bg-destructive/10"
                      >
                        Suspend
                      </Button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {offset.toString()}\u2013
          {(offset + BigInt(users.length)).toString()} users
        </p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={offset === 0n}
            onClick={() =>
              setOffset((p) => (p >= PAGE_SIZE ? p - PAGE_SIZE : 0n))
            }
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={users.length < Number(PAGE_SIZE)}
            onClick={() => setOffset((p) => p + PAGE_SIZE)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Notes Tab ────────────────────────────────────────────────────────────────

const NOTES_PAGE_SIZE = 10n;

function AiFlaggedTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const offset = BigInt((page - 1) * Number(NOTES_PAGE_SIZE));

  const { data, isLoading } = useQuery<{
    items: AIVerificationResult[];
    total: bigint;
    hasMore: boolean;
  }>({
    queryKey: ["admin-ai-flagged", page],
    queryFn: async () => {
      if (!actor) return { items: [], total: 0n, hasMore: false };
      return actor.listNotesWithAIFlags({
        offset: BigInt(offset),
        limit: BigInt(NOTES_PAGE_SIZE),
      }) as Promise<{
        items: AIVerificationResult[];
        total: bigint;
        hasMore: boolean;
      }>;
    },
    enabled: !!actor && !actorLoading,
  });

  const items = data?.items ?? [];
  const total = data?.total ?? 0n;
  const totalPages = Math.max(
    1,
    Math.ceil(Number(total) / Number(NOTES_PAGE_SIZE)),
  );

  const approveMutation = useMutation({
    mutationFn: async (noteId: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.approveNote(noteId);
    },
    onSuccess: () => {
      toast.success("Note approved");
      void qc.invalidateQueries({ queryKey: ["admin-ai-flagged"] });
      void qc.invalidateQueries({ queryKey: ["admin-all-notes"] });
    },
    onError: () => toast.error("Failed to approve note"),
  });

  const removeMutation = useMutation({
    mutationFn: async (noteId: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.removeNote(noteId);
    },
    onSuccess: () => {
      toast.success("Note removed");
      void qc.invalidateQueries({ queryKey: ["admin-ai-flagged"] });
      void qc.invalidateQueries({ queryKey: ["admin-all-notes"] });
    },
    onError: () => toast.error("Failed to remove note"),
  });

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 4 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-violet-200 bg-violet-50/50 px-4 py-3 dark:border-violet-800/40 dark:bg-violet-900/10">
        <p className="text-sm text-violet-700 dark:text-violet-300 flex items-center gap-2">
          <Brain className="h-4 w-4 shrink-0" />
          Notes that received a low AI quality or relevance score. Review and
          decide to approve or remove.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-border bg-muted/20 py-14 text-center">
          <Brain className="mx-auto mb-3 h-10 w-10 text-muted-foreground opacity-40" />
          <p className="font-medium text-foreground">No AI-flagged notes</p>
          <p className="mt-1 text-sm text-muted-foreground">
            All checked notes meet quality standards
          </p>
        </div>
      ) : (
        <div
          className="overflow-x-auto rounded-xl border border-border"
          data-ocid="ai-flagged-notes-table"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Note ID
                </th>
                <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                  Quality
                </th>
                <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                  Relevance
                </th>
                <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                  Confidence
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Flags
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Checked
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => {
                const quality = Number(r.qualityScore);
                const relevance = Number(r.relevanceScore);
                const confidence = Number(r.confidence);

                function scorePill(score: number) {
                  const color =
                    score < 40
                      ? "border-rose-200 bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400"
                      : score < 70
                        ? "border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                        : "border-green-200 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400";
                  return (
                    <span
                      className={`inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-bold tabular-nums ${color}`}
                    >
                      {score}
                    </span>
                  );
                }

                return (
                  <tr
                    key={r.noteId.toString()}
                    data-ocid="ai-flagged-note-row"
                    className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      #{r.noteId.toString()}
                      {r.warningIssued && (
                        <span className="ml-1.5 inline-flex items-center gap-0.5 rounded-full bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold text-destructive">
                          <AlertTriangle className="h-2.5 w-2.5" />
                          Warned
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {scorePill(quality)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {scorePill(relevance)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {confidence}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {r.flags.length === 0 ? (
                          <span className="text-xs text-muted-foreground">
                            None
                          </span>
                        ) : (
                          r.flags.map((flag) => (
                            <span
                              key={flag}
                              className="inline-flex items-center gap-0.5 rounded-full border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[10px] font-medium text-rose-700 dark:bg-rose-900/20 dark:border-rose-700 dark:text-rose-400"
                            >
                              <AlertTriangle className="h-2.5 w-2.5" />
                              {flag}
                            </span>
                          ))
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {formatTs(r.checkedAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          data-ocid={`ai-approve-note-btn-${r.noteId}`}
                          disabled={
                            approveMutation.isPending ||
                            removeMutation.isPending
                          }
                          onClick={() => approveMutation.mutate(r.noteId)}
                          className="gap-1 bg-green-600 hover:bg-green-700 text-white text-xs h-7 px-2"
                        >
                          <CheckCircle className="h-3 w-3" /> Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          data-ocid={`ai-remove-note-btn-${r.noteId}`}
                          disabled={
                            approveMutation.isPending ||
                            removeMutation.isPending
                          }
                          onClick={() => removeMutation.mutate(r.noteId)}
                          className="gap-1 border-destructive/40 text-destructive hover:bg-destructive/10 text-xs h-7 px-2"
                        >
                          <XCircle className="h-3 w-3" /> Remove
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {Number(total)} flagged notes · Page {page} of {totalPages}
          </p>
          <PaginationControls
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}

function AllNotesSubTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();

  const { data: flagReports = [], isLoading: flagLoading } = useQuery({
    queryKey: ["admin-flag-reports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFlagReports();
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: allNotes = [], isLoading: notesLoading } = useQuery<
    NotePublic[]
  >({
    queryKey: ["admin-all-notes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotes({}) as Promise<NotePublic[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  const approveMutation = useMutation({
    mutationFn: async (noteId: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.approveNote(noteId);
    },
    onSuccess: () => {
      toast.success("Note approved");
      void qc.invalidateQueries({ queryKey: ["admin-all-notes"] });
      void qc.invalidateQueries({ queryKey: ["admin-flag-reports"] });
    },
    onError: () => toast.error("Failed to approve note"),
  });

  const removeMutation = useMutation({
    mutationFn: async (noteId: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.removeNote(noteId);
    },
    onSuccess: () => {
      toast.success("Note removed");
      void qc.invalidateQueries({ queryKey: ["admin-all-notes"] });
      void qc.invalidateQueries({ queryKey: ["admin-flag-reports"] });
    },
    onError: () => toast.error("Failed to remove note"),
  });

  const featureMutation = useMutation({
    mutationFn: async ({
      noteId,
      isFeatured,
    }: { noteId: bigint; isFeatured: boolean }) => {
      if (!actor) throw new Error("Not connected");
      await actor.markNoteFeatured(noteId, isFeatured);
    },
    onSuccess: (_, { isFeatured }) => {
      toast.success(
        isFeatured ? "Note marked as featured" : "Note removed from featured",
      );
      void qc.invalidateQueries({ queryKey: ["admin-all-notes"] });
    },
    onError: () => toast.error("Failed to update featured status"),
  });

  if (flagLoading || notesLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  const pendingFlags = flagReports.filter((r) => !r.resolved);

  return (
    <div className="space-y-8">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="font-semibold text-foreground">
            User-Flagged Notes ({pendingFlags.length})
          </h3>
        </div>
        {pendingFlags.length === 0 ? (
          <div className="rounded-xl border border-border bg-muted/20 py-8 text-center">
            <CheckCircle className="mx-auto mb-2 h-8 w-8 text-green-500 opacity-60" />
            <p className="text-sm text-muted-foreground">
              No flagged notes — queue is clear
            </p>
          </div>
        ) : (
          <div className="space-y-2" data-ocid="flagged-notes-list">
            {pendingFlags.map((report) => (
              <div
                key={report.id.toString()}
                data-ocid="flagged-note-row"
                className="flex items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/50 px-4 py-3 dark:border-amber-800/40 dark:bg-amber-900/10"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    Note #{report.noteId.toString()}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {report.reason}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    data-ocid="approve-note-btn"
                    disabled={approveMutation.isPending}
                    onClick={() => approveMutation.mutate(report.noteId)}
                    className="gap-1 border-green-300 text-green-700 hover:bg-green-50"
                  >
                    <CheckCircle className="h-3.5 w-3.5" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    data-ocid="remove-note-btn"
                    disabled={removeMutation.isPending}
                    onClick={() => removeMutation.mutate(report.noteId)}
                    className="gap-1 border-destructive/40 text-destructive hover:bg-destructive/10"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="mb-3 font-semibold text-foreground">
          All Notes ({allNotes.length})
        </h3>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm" data-ocid="admin-notes-table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Title
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Subject
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Price
                </th>
                <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                  Featured
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {allNotes.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-muted-foreground"
                  >
                    No notes found
                  </td>
                </tr>
              ) : (
                allNotes.map((note) => (
                  <tr
                    key={note.id.toString()}
                    data-ocid="admin-note-row"
                    className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                  >
                    <td className="max-w-[200px] px-4 py-3">
                      <p className="truncate font-medium text-foreground">
                        {note.title}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {note.subject}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-medium">
                      ₹{note.price.toString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {note.flagged ? (
                        <Badge
                          variant="outline"
                          className="border-amber-300 bg-amber-50 text-amber-700 dark:bg-amber-900/20"
                        >
                          Flagged
                        </Badge>
                      ) : note.isActive ? (
                        <Badge
                          variant="outline"
                          className="border-green-300 bg-green-50 text-green-700 dark:bg-green-900/20"
                        >
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Inactive</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {note.isFeatured ? (
                        <button
                          type="button"
                          onClick={() =>
                            featureMutation.mutate({
                              noteId: note.id,
                              isFeatured: false,
                            })
                          }
                          disabled={featureMutation.isPending}
                          className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-400/20 text-amber-700 border border-amber-400/40 rounded-full px-2 py-0.5 hover:bg-amber-400/30 dark:text-amber-400 transition-colors"
                          data-ocid={`unfeature-note-${note.id}`}
                        >
                          <Star className="h-3 w-3 fill-amber-400" /> Featured
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            featureMutation.mutate({
                              noteId: note.id,
                              isFeatured: true,
                            })
                          }
                          disabled={featureMutation.isPending}
                          className="inline-flex items-center gap-1 text-xs text-muted-foreground border border-border rounded-full px-2 py-0.5 hover:bg-amber-400/10 hover:text-amber-700 hover:border-amber-400/30 transition-colors"
                          data-ocid={`feature-note-${note.id}`}
                        >
                          <Star className="h-3 w-3" /> Feature
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          data-ocid="admin-approve-note-btn"
                          disabled={approveMutation.isPending || note.isActive}
                          onClick={() => approveMutation.mutate(note.id)}
                          className="h-7 px-2 text-xs text-green-700 hover:bg-green-50"
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          data-ocid="admin-remove-note-btn"
                          disabled={removeMutation.isPending}
                          onClick={() => removeMutation.mutate(note.id)}
                          className="h-7 px-2 text-xs text-destructive hover:bg-destructive/10"
                        >
                          Remove
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function NotesTab() {
  return (
    <Tabs defaultValue="all" data-ocid="notes-subtabs">
      <TabsList className="mb-6 rounded-xl bg-muted/60 p-1">
        <TabsTrigger
          value="all"
          className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
        >
          All Notes
        </TabsTrigger>
        <TabsTrigger
          value="ai-flagged"
          data-ocid="ai-flagged-tab-trigger"
          className="gap-1.5 rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
        >
          <Brain className="h-3.5 w-3.5" />
          AI Flagged
        </TabsTrigger>
      </TabsList>
      <TabsContent value="all">
        <AllNotesSubTab />
      </TabsContent>
      <TabsContent value="ai-flagged" data-ocid="ai-flagged-tab">
        <AiFlaggedTab />
      </TabsContent>
    </Tabs>
  );
}

// ─── Coupons Tab ──────────────────────────────────────────────────────────────

function CouponsTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [code, setCode] = useState("");
  const [discountPct, setDiscountPct] = useState("");
  const [maxUses, setMaxUses] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const { data: coupons = [], isLoading } = useQuery<CouponCodePublic[]>({
    queryKey: ["all-coupons"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllCoupons() as Promise<CouponCodePublic[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const expiryTs = expiryDate
        ? BigInt(new Date(expiryDate).getTime()) * 1_000_000n
        : undefined;
      const result = await actor.createCoupon({
        code: code.trim().toUpperCase(),
        discountPercent: BigInt(Number(discountPct)),
        maxUses: BigInt(Number(maxUses)),
        expiryTimestamp: expiryTs,
      });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success("Coupon created successfully");
      setCode("");
      setDiscountPct("");
      setMaxUses("");
      setExpiryDate("");
      void qc.invalidateQueries({ queryKey: ["all-coupons"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to create coupon"),
  });

  const deactivateMutation = useMutation({
    mutationFn: async (couponId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.deactivateCoupon(couponId);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      toast.success("Coupon deactivated");
      void qc.invalidateQueries({ queryKey: ["all-coupons"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to deactivate"),
  });

  const activateMutation = useMutation({
    mutationFn: async (couponId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.activateCoupon(couponId);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      toast.success("Coupon activated");
      void qc.invalidateQueries({ queryKey: ["all-coupons"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to activate"),
  });

  return (
    <div className="space-y-8">
      {/* Create Coupon Form */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Tag className="h-4 w-4 text-primary" />
            Create Coupon Code
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="space-y-1.5">
              <Label htmlFor="coupon-code" className="text-xs">
                Code *
              </Label>
              <Input
                id="coupon-code"
                placeholder="e.g. SAVE20"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="font-mono uppercase"
                data-ocid="coupon-code-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="discount-pct" className="text-xs">
                Discount % (1–90) *
              </Label>
              <Input
                id="discount-pct"
                type="number"
                min={1}
                max={90}
                placeholder="e.g. 20"
                value={discountPct}
                onChange={(e) => setDiscountPct(e.target.value)}
                data-ocid="coupon-discount-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="max-uses" className="text-xs">
                Max Uses *
              </Label>
              <Input
                id="max-uses"
                type="number"
                min={1}
                placeholder="e.g. 100"
                value={maxUses}
                onChange={(e) => setMaxUses(e.target.value)}
                data-ocid="coupon-max-uses-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="expiry-date" className="text-xs">
                Expiry Date (optional)
              </Label>
              <Input
                id="expiry-date"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                data-ocid="coupon-expiry-input"
              />
            </div>
          </div>
          <Button
            onClick={() => createMutation.mutate()}
            disabled={
              createMutation.isPending ||
              !code.trim() ||
              !discountPct ||
              !maxUses
            }
            className="bg-primary hover:bg-primary/90"
            data-ocid="create-coupon-btn"
          >
            {createMutation.isPending ? "Creating…" : "Create Coupon"}
          </Button>
        </CardContent>
      </Card>

      {/* Coupons Table */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            All Coupons ({coupons.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-4 space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : coupons.length === 0 ? (
            <div className="py-10 text-center text-muted-foreground text-sm">
              No coupons created yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm" data-ocid="coupons-table">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    {[
                      "Code",
                      "Discount",
                      "Uses",
                      "Active",
                      "Expiry",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left font-semibold text-muted-foreground"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coupons.map((c) => (
                    <tr
                      key={c.id.toString()}
                      data-ocid="coupon-row"
                      className="border-b border-border/50 hover:bg-muted/20 transition-colors last:border-0"
                    >
                      <td className="px-4 py-3 font-mono font-semibold text-foreground">
                        {c.code}
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="bg-primary/10 text-primary border-primary/20">
                          {Number(c.discountPercent)}% off
                        </Badge>
                      </td>
                      <td className="px-4 py-3 tabular-nums text-muted-foreground">
                        {Number(c.usedCount)}/{Number(c.maxUses)}
                      </td>
                      <td className="px-4 py-3">
                        {c.isActive ? (
                          <Badge className="bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 text-xs">
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">
                            Inactive
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {c.expiryTimestamp
                          ? new Date(
                              Number(c.expiryTimestamp / 1_000_000n),
                            ).toLocaleDateString("en-IN")
                          : "No expiry"}
                      </td>
                      <td className="px-4 py-3">
                        {c.isActive ? (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 px-2 text-xs border-destructive/40 text-destructive hover:bg-destructive/10"
                            onClick={() => deactivateMutation.mutate(c.id)}
                            disabled={deactivateMutation.isPending}
                            data-ocid={`deactivate-coupon-${c.id}`}
                          >
                            Deactivate
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 px-2 text-xs border-green-300 text-green-700 hover:bg-green-50"
                            onClick={() => activateMutation.mutate(c.id)}
                            disabled={activateMutation.isPending}
                            data-ocid={`activate-coupon-${c.id}`}
                          >
                            Activate
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Payout Schedule Tab ──────────────────────────────────────────────────────

function PayoutScheduleTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [failReasons, setFailReasons] = useState<Record<string, string>>({});

  const { data: schedule = [], isLoading } = useQuery<WithdrawalRequest[]>({
    queryKey: ["payout-schedule"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPayoutSchedule() as Promise<WithdrawalRequest[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  const completeMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.markPayoutCompleted(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success("Payout marked as completed");
      void qc.invalidateQueries({ queryKey: ["payout-schedule"] });
      void qc.invalidateQueries({ queryKey: ["all-withdrawals"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to mark completed"),
  });

  const failMutation = useMutation({
    mutationFn: async ({ id, reason }: { id: bigint; reason: string }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.markPayoutFailed(id, reason);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success("Payout marked as failed — balance refunded to user");
      void qc.invalidateQueries({ queryKey: ["payout-schedule"] });
      void qc.invalidateQueries({ queryKey: ["all-withdrawals"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to mark failed"),
  });

  function maskAccount(acc: string) {
    return `${"*".repeat(Math.max(0, acc.length - 4))}${acc.slice(-4)}`;
  }

  if (isLoading)
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
          <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="font-semibold text-foreground text-lg">
          Processing Payouts
        </h3>
        {schedule.length > 0 && (
          <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-sm font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            {schedule.length}
          </span>
        )}
      </div>

      {schedule.length === 0 ? (
        <div className="rounded-xl border border-border bg-muted/20 py-12 text-center">
          <CheckCircle className="mx-auto mb-2 h-9 w-9 text-green-500 opacity-60" />
          <p className="text-sm text-muted-foreground">
            No payouts in processing state
          </p>
        </div>
      ) : (
        <div
          className="overflow-x-auto rounded-xl border border-border"
          data-ocid="payout-schedule-table"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  User
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Amount
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Bank
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  IFSC
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Account
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Scheduled
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((wr) => {
                const idStr = wr.id.toString();
                const failReason = failReasons[idStr] ?? "";
                return (
                  <tr
                    key={idStr}
                    data-ocid="payout-schedule-row"
                    className="border-b border-border/50 hover:bg-muted/20 transition-colors last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {shortPrincipal(wr.userId)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-semibold">
                      ₹
                      {wr.finalPayout !== undefined
                        ? wr.finalPayout.toString()
                        : wr.amount.toString()}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {wr.bankAccountDetails?.bankName ?? "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {wr.bankAccountDetails?.ifscCode ?? "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {wr.bankAccountDetails
                        ? maskAccount(wr.bankAccountDetails.accountNumber)
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {wr.payoutScheduledAt
                        ? formatTs(wr.payoutScheduledAt)
                        : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1.5 items-end">
                        <Button
                          size="sm"
                          className="gap-1 bg-green-600 hover:bg-green-700 text-white text-xs h-7 px-2"
                          onClick={() => completeMutation.mutate(wr.id)}
                          disabled={
                            completeMutation.isPending || failMutation.isPending
                          }
                          data-ocid={`mark-paid-btn-${idStr}`}
                        >
                          <CheckCircle className="h-3 w-3" /> Mark Paid
                        </Button>
                        <div className="flex gap-1 w-full">
                          <Input
                            placeholder="Failure reason"
                            value={failReason}
                            onChange={(e) =>
                              setFailReasons((prev) => ({
                                ...prev,
                                [idStr]: e.target.value,
                              }))
                            }
                            className="h-7 text-xs w-32"
                            data-ocid={`fail-reason-input-${idStr}`}
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-1 border-destructive/40 text-destructive hover:bg-destructive/10 text-xs h-7 px-2 shrink-0"
                            onClick={() =>
                              failMutation.mutate({
                                id: wr.id,
                                reason: failReason,
                              })
                            }
                            disabled={
                              failMutation.isPending || !failReason.trim()
                            }
                            data-ocid={`mark-failed-btn-${idStr}`}
                          >
                            <XCircle className="h-3 w-3" /> Fail
                          </Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Seller Verification Tab ──────────────────────────────────────────────────

function SellerVerificationTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const extActor = actor as BackendWithVerification | null;
  const qc = useQueryClient();
  const [offset, setOffset] = useState(0n);

  const { data: users = [], isLoading } = useQuery<UserRecord[]>({
    queryKey: ["admin-users-verify", offset.toString()],
    queryFn: async () => {
      if (!extActor) return [];
      return extActor.listAllUsers({ offset, limit: PAGE_SIZE }) as Promise<
        UserRecord[]
      >;
    },
    enabled: !!extActor && !actorLoading,
  });

  // Fetch verification status for all loaded users
  const { data: verifiedMap = {} } = useQuery<Record<string, boolean>>({
    queryKey: [
      "admin-verified-map",
      offset.toString(),
      users.map((u) => u.userId.toText()).join(","),
    ],
    queryFn: async () => {
      if (!extActor || !users.length) return {};
      const results = await Promise.all(
        users.map(async (u) => {
          try {
            const verified = await extActor.isSellerVerified(u.userId);
            return [u.userId.toText(), verified] as [string, boolean];
          } catch {
            return [u.userId.toText(), false] as [string, boolean];
          }
        }),
      );
      return Object.fromEntries(results);
    },
    enabled: !!extActor && users.length > 0,
    staleTime: 30_000,
  });

  const verifyMutation = useMutation({
    mutationFn: async (userId: UserRecord["userId"]) => {
      if (!extActor) throw new Error("Not connected");
      await extActor.verifySeller(userId);
    },
    onSuccess: () => {
      toast.success("Seller verified successfully");
      void qc.invalidateQueries({ queryKey: ["admin-verified-map"] });
      void qc.invalidateQueries({ queryKey: ["verified-sellers-map"] });
    },
    onError: () => toast.error("Failed to verify seller"),
  });

  const unverifyMutation = useMutation({
    mutationFn: async (userId: UserRecord["userId"]) => {
      if (!extActor) throw new Error("Not connected");
      await extActor.unverifySeller(userId);
    },
    onSuccess: () => {
      toast.success("Verification removed");
      void qc.invalidateQueries({ queryKey: ["admin-verified-map"] });
      void qc.invalidateQueries({ queryKey: ["verified-sellers-map"] });
    },
    onError: () => toast.error("Failed to remove verification"),
  });

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-blue-200 bg-blue-50/50 px-4 py-3 dark:border-blue-800/40 dark:bg-blue-900/10">
        <p className="text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          Verified sellers receive a{" "}
          <strong className="font-semibold">✓ Verified</strong> badge on all
          their notes in the marketplace. Grant verification only to trusted,
          high-quality sellers.
        </p>
      </div>

      <div
        className="overflow-x-auto rounded-xl border border-border"
        data-ocid="seller-verification-table"
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                User ID
              </th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                Role
              </th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                Notes
              </th>
              <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                Verified Status
              </th>
              <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-10 text-center text-muted-foreground"
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => {
                const isVerified = verifiedMap[user.userId.toText()] === true;
                const isBusy =
                  verifyMutation.isPending || unverifyMutation.isPending;
                return (
                  <tr
                    key={user.userId.toText()}
                    data-ocid="seller-verify-row"
                    className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {shortPrincipal(user.userId)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className={
                          user.role === "admin"
                            ? "border-purple-300 bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300"
                            : "border-border bg-muted/40"
                        }
                      >
                        {user.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">
                      {user.notesCount.toString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {isVerified ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900/20 dark:border-blue-700 dark:text-blue-400">
                          <CheckCircle className="h-3 w-3" />✓ Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs text-muted-foreground">
                          Not verified
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {isVerified ? (
                        <Button
                          size="sm"
                          variant="outline"
                          data-ocid="unverify-seller-btn"
                          disabled={isBusy || user.role === "admin"}
                          onClick={() => unverifyMutation.mutate(user.userId)}
                          className="border-destructive/40 text-destructive hover:bg-destructive/10 text-xs h-7 px-2"
                        >
                          Remove Verification
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          data-ocid="verify-seller-btn"
                          disabled={isBusy || user.role === "admin"}
                          onClick={() => verifyMutation.mutate(user.userId)}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-7 px-2"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verify Seller
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {offset.toString()}–
          {(offset + BigInt(users.length)).toString()} users
        </p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={offset === 0n}
            onClick={() =>
              setOffset((p) => (p >= PAGE_SIZE ? p - PAGE_SIZE : 0n))
            }
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={users.length < Number(PAGE_SIZE)}
            onClick={() => setOffset((p) => p + PAGE_SIZE)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Approval Queue Tab ───────────────────────────────────────────────────────

// Fetches AI result for a single note and shows inline AiScoreBadge
function NoteAiScore({ noteId }: { noteId: bigint }) {
  const { actor, isLoading: actorLoading } = useBackend();
  const { data: result, isLoading } = useQuery<AIVerificationResult | null>({
    queryKey: ["ai-result", noteId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getAIVerificationResult(noteId);
      // unwrap optional (ICP returns [] or [value])
      if (Array.isArray(r)) return r[0] ?? null;
      return r ?? null;
    },
    enabled: !!actor && !actorLoading,
    staleTime: 60_000,
  });

  if (isLoading)
    return (
      <span className="inline-block h-4 w-16 rounded bg-muted animate-pulse" />
    );
  if (!result) return <span className="text-xs text-muted-foreground">—</span>;

  return (
    <AiScoreBadge
      qualityScore={result.qualityScore}
      relevanceScore={result.relevanceScore}
      flags={result.flags}
      passed={result.passed}
      warningIssued={result.warningIssued}
      className="flex-row items-center gap-1.5"
    />
  );
}

function ApprovalQueueTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [rejectTarget, setRejectTarget] = useState<NotePublic | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const { data: pendingNotes = [], isLoading } = useQuery<NotePublic[]>({
    queryKey: ["admin-pending-notes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingNotes() as Promise<NotePublic[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  const approveMutation = useMutation({
    mutationFn: async (noteId: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.approveNote(noteId);
    },
    onSuccess: () => {
      toast.success("Note approved and published to marketplace");
      void qc.invalidateQueries({ queryKey: ["admin-pending-notes"] });
      void qc.invalidateQueries({ queryKey: ["admin-all-notes"] });
      void qc.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: () => toast.error("Failed to approve note"),
  });

  const rejectMutation = useMutation({
    mutationFn: async ({
      noteId,
      reason,
    }: { noteId: bigint; reason: string }) => {
      if (!actor) throw new Error("Not connected");
      await actor.rejectNote(noteId, reason);
    },
    onSuccess: () => {
      toast.success("Note rejected — seller has been notified");
      setRejectTarget(null);
      setRejectReason("");
      void qc.invalidateQueries({ queryKey: ["admin-pending-notes"] });
      void qc.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to reject note"),
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-blue-200 bg-blue-50/50 px-4 py-3 dark:border-blue-800/40 dark:bg-blue-900/10">
        <p className="text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          All notes are hidden by default until approved. Review each note
          carefully before approving for marketplace visibility.
        </p>
      </div>

      {pendingNotes.length === 0 ? (
        <div className="rounded-xl border border-border bg-muted/20 py-16 text-center">
          <CheckCircle className="mx-auto mb-3 h-10 w-10 text-green-500 opacity-60" />
          <p className="font-medium text-foreground">Approval queue is clear</p>
          <p className="mt-1 text-sm text-muted-foreground">
            All submitted notes have been reviewed
          </p>
        </div>
      ) : (
        <div
          className="overflow-x-auto rounded-xl border border-border"
          data-ocid="pending-notes-table"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Title
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Subject / Exam
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Seller
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Price
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  AI Score
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Uploaded
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {pendingNotes.map((note) => (
                <tr
                  key={note.id.toString()}
                  data-ocid="pending-note-row"
                  className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                >
                  <td className="max-w-[200px] px-4 py-3">
                    <p className="truncate font-medium text-foreground">
                      {note.title}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-foreground">
                        {note.subject}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {String(note.examType)}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {shortPrincipal(note.sellerId)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums font-semibold">
                    ₹{note.price.toString()}
                  </td>
                  <td className="px-4 py-3">
                    <NoteAiScore noteId={note.id} />
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {formatTs(note.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        data-ocid="approve-pending-note-btn"
                        disabled={
                          approveMutation.isPending || rejectMutation.isPending
                        }
                        onClick={() => approveMutation.mutate(note.id)}
                        className="gap-1 bg-green-600 hover:bg-green-700 text-white text-xs h-7 px-2"
                      >
                        <CheckCircle className="h-3 w-3" /> Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        data-ocid="reject-pending-note-btn"
                        disabled={
                          approveMutation.isPending || rejectMutation.isPending
                        }
                        onClick={() => {
                          setRejectTarget(note);
                          setRejectReason("");
                        }}
                        className="gap-1 border-destructive/40 text-destructive hover:bg-destructive/10 text-xs h-7 px-2"
                      >
                        <XCircle className="h-3 w-3" /> Reject
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Rejection Reason Dialog */}
      <Dialog
        open={!!rejectTarget}
        onOpenChange={(o) => {
          if (!o) {
            setRejectTarget(null);
            setRejectReason("");
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-destructive" />
              Reject Note
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {rejectTarget && (
              <div className="rounded-xl bg-muted/40 p-3 text-sm">
                <span className="font-medium text-foreground">
                  {rejectTarget.title}
                </span>
                <span className="ml-2 text-muted-foreground">
                  · {rejectTarget.subject}
                </span>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="note-reject-reason">Reason for rejection *</Label>
              <Textarea
                id="note-reject-reason"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g. Poor quality, incomplete content, duplicate note, copyright violation…"
                rows={4}
                data-ocid="note-reject-reason-input"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              This reason will be sent to the seller so they can fix and
              resubmit.
            </p>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setRejectTarget(null);
                setRejectReason("");
              }}
              disabled={rejectMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              data-ocid="confirm-reject-note-btn"
              disabled={rejectMutation.isPending || !rejectReason.trim()}
              onClick={() =>
                rejectTarget &&
                rejectMutation.mutate({
                  noteId: rejectTarget.id,
                  reason: rejectReason.trim(),
                })
              }
            >
              {rejectMutation.isPending ? "Rejecting…" : "Send Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Disputes Tab ─────────────────────────────────────────────────────────────

function DisputeStatusBadge({ status }: { status: string }) {
  if (status === "approved") {
    return (
      <Badge
        variant="outline"
        className="border-green-300 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 gap-1 text-xs"
      >
        <CheckCircle className="h-3 w-3" /> Refunded
      </Badge>
    );
  }
  if (status === "rejected") {
    return (
      <Badge variant="destructive" className="gap-1 text-xs">
        <XCircle className="h-3 w-3" /> Dismissed
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="border-amber-300 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 gap-1 text-xs"
    >
      <Clock className="h-3 w-3" /> Pending
    </Badge>
  );
}

function DisputesTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [expandedId, setExpandedId] = useState<bigint | null>(null);
  const [decisions, setDecisions] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const DISP_PAGE_SIZE = 10;
  const offset = BigInt((page - 1) * DISP_PAGE_SIZE);

  const { data: disputeResult, isLoading } = useQuery<{
    items: DisputePublic[];
    total: bigint;
    hasMore: boolean;
  }>({
    queryKey: ["admin-disputes", page],
    queryFn: async () => {
      if (!actor) return { items: [], total: 0n, hasMore: false };
      const result = await actor.adminListAllDisputes(
        BigInt(offset),
        BigInt(DISP_PAGE_SIZE),
      );
      return result;
    },
    enabled: !!actor && !actorLoading,
  });

  const disputes = disputeResult?.items ?? [];
  const totalDisputes = disputeResult?.total ?? 0n;
  const totalPages = Math.max(
    1,
    Math.ceil(Number(totalDisputes) / DISP_PAGE_SIZE),
  );

  const resolveMutation = useMutation({
    mutationFn: async ({
      disputeId,
      status,
      adminDecision,
    }: {
      disputeId: bigint;
      status: "approved" | "rejected";
      adminDecision: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const input: ResolveDisputeInput = {
        disputeId,
        adminDecision,
        status: status as unknown as ResolveDisputeInput["status"],
      };
      await actor.adminResolveDispute(input);
    },
    onSuccess: (_, { status }) => {
      toast.success(
        status === "approved"
          ? "Refund approved — buyer wallet credited"
          : "Dispute dismissed",
      );
      void qc.invalidateQueries({ queryKey: ["admin-disputes"] });
      void qc.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: (e: Error) =>
      toast.error(e.message || "Failed to resolve dispute"),
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const pending = disputes.filter((d) => d.status === "pending");
  const resolved = disputes.filter((d) => d.status !== "pending");

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-amber-200 bg-amber-50/50 px-4 py-3 dark:border-amber-800/40 dark:bg-amber-900/10">
        <p className="text-sm text-amber-700 dark:text-amber-300 flex items-center gap-2">
          <Scale className="h-4 w-4 shrink-0" />
          All disputes require manual admin review. Approving a refund credits
          the buyer's wallet. No auto-refunds.
        </p>
      </div>

      {/* Pending Disputes */}
      <section>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
            <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <h3 className="font-semibold text-foreground text-lg">
            Pending Disputes
          </h3>
          {pending.length > 0 && (
            <span
              className="rounded-full bg-amber-100 px-2.5 py-0.5 text-sm font-bold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
              data-ocid="pending-disputes-count"
            >
              {pending.length}
            </span>
          )}
        </div>

        {pending.length === 0 ? (
          <div className="rounded-xl border border-border bg-muted/20 py-10 text-center">
            <CheckCircle className="mx-auto mb-2 h-8 w-8 text-green-500 opacity-60" />
            <p className="text-sm text-muted-foreground">No pending disputes</p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="pending-disputes-list">
            {pending.map((dispute) => {
              const idStr = dispute.id.toString();
              const decision = decisions[idStr] ?? "";
              const isExpanded = expandedId === dispute.id;
              return (
                <div
                  key={idStr}
                  data-ocid="dispute-row"
                  className="rounded-xl border border-border overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : dispute.id)
                    }
                    className="w-full flex items-center justify-between gap-4 px-4 py-3 hover:bg-muted/30 transition-colors text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-foreground text-sm">
                          Note #{dispute.noteId.toString()}
                        </span>
                        <Badge
                          variant="outline"
                          className="border-border text-xs"
                        >
                          {dispute.reason}
                        </Badge>
                        <DisputeStatusBadge status={dispute.status} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Buyer: {shortPrincipal(dispute.buyerId)} · Seller:{" "}
                        {shortPrincipal(dispute.sellerId)} ·{" "}
                        {formatTs(dispute.createdAt)}
                      </p>
                    </div>
                    <MessageSquare className="h-4 w-4 text-muted-foreground shrink-0" />
                  </button>

                  {isExpanded && (
                    <div className="border-t border-border bg-muted/20 px-4 py-4 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Buyer's Complaint
                          </p>
                          <p className="text-sm text-foreground bg-card rounded-lg p-3 border border-border">
                            {dispute.buyerMessage || dispute.description}
                          </p>
                        </div>
                        {dispute.sellerResponse && (
                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              Seller's Response
                            </p>
                            <p className="text-sm text-foreground bg-card rounded-lg p-3 border border-border">
                              {dispute.sellerResponse}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor={`decision-${idStr}`}
                          className="text-xs font-semibold"
                        >
                          Admin Decision *
                        </Label>
                        <Textarea
                          id={`decision-${idStr}`}
                          value={decision}
                          onChange={(e) =>
                            setDecisions((p) => ({
                              ...p,
                              [idStr]: e.target.value,
                            }))
                          }
                          placeholder="Describe your decision and reasoning…"
                          rows={2}
                          data-ocid={`dispute-decision-input-${idStr}`}
                        />
                      </div>

                      <div className="flex gap-2 flex-wrap">
                        <Button
                          size="sm"
                          data-ocid={`approve-refund-btn-${idStr}`}
                          disabled={
                            resolveMutation.isPending || !decision.trim()
                          }
                          onClick={() =>
                            resolveMutation.mutate({
                              disputeId: dispute.id,
                              status: "approved",
                              adminDecision: decision.trim(),
                            })
                          }
                          className="gap-1 bg-green-600 hover:bg-green-700 text-white"
                        >
                          <CheckCircle className="h-3.5 w-3.5" /> Approve Refund
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          data-ocid={`reject-dispute-btn-${idStr}`}
                          disabled={
                            resolveMutation.isPending || !decision.trim()
                          }
                          onClick={() =>
                            resolveMutation.mutate({
                              disputeId: dispute.id,
                              status: "rejected",
                              adminDecision: decision.trim(),
                            })
                          }
                          className="gap-1 border-destructive/40 text-destructive hover:bg-destructive/10"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Reject Dispute
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Resolved Disputes */}
      {resolved.length > 0 && (
        <section>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground text-lg">
              Resolved Disputes
            </h3>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {resolved.length}
            </span>
          </div>
          <div
            className="overflow-x-auto rounded-xl border border-border"
            data-ocid="resolved-disputes-table"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Note
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Reason
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                    Outcome
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Admin Decision
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Resolved
                  </th>
                </tr>
              </thead>
              <tbody>
                {resolved.map((d) => (
                  <tr
                    key={d.id.toString()}
                    data-ocid="resolved-dispute-row"
                    className="border-b border-border/50 hover:bg-muted/20 last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      #{d.noteId.toString()}
                    </td>
                    <td className="px-4 py-3 text-xs">{d.reason}</td>
                    <td className="px-4 py-3 text-center">
                      <DisputeStatusBadge status={d.status} />
                    </td>
                    <td className="max-w-[200px] px-4 py-3">
                      <p className="truncate text-xs text-muted-foreground">
                        {d.adminDecision ?? "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {d.resolvedAt ? formatTs(d.resolvedAt) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-muted-foreground">
            {Number(totalDisputes)} disputes · Page {page} of {totalPages}
          </p>
          <PaginationControls
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}

// ─── Fraud Alerts Tab ─────────────────────────────────────────────────────────

function FraudAlertsTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();

  const { data: alerts = [], isLoading } = useQuery<FraudAlertPublic[]>({
    queryKey: ["admin-fraud-alerts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListFraudAlerts(null) as Promise<FraudAlertPublic[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  const resolveMutation = useMutation({
    mutationFn: async (alertId: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.adminResolveFraudAlert(alertId);
    },
    onSuccess: () => {
      toast.success("Fraud alert resolved");
      void qc.invalidateQueries({ queryKey: ["admin-fraud-alerts"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to resolve alert"),
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }, (_, i) => i).map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const unresolvedAlerts = alerts.filter((a) => !a.resolved);
  const resolvedAlerts = alerts.filter((a) => a.resolved);

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-rose-200 bg-rose-50/50 px-4 py-3 dark:border-rose-800/40 dark:bg-rose-900/10">
        <p className="text-sm text-rose-700 dark:text-rose-300 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          Fraud alerts are triggered when a seller has multiple disputes or
          suspicious patterns. Sellers with avg rating &lt;3.0 and ≥2 disputes
          are flagged automatically.
        </p>
      </div>

      {/* Active Alerts */}
      <section>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 dark:bg-rose-900/30">
            <ShieldAlert className="h-4 w-4 text-rose-600 dark:text-rose-400" />
          </div>
          <h3 className="font-semibold text-foreground text-lg">
            Active Fraud Alerts
          </h3>
          {unresolvedAlerts.length > 0 && (
            <span
              className="rounded-full bg-rose-100 px-2.5 py-0.5 text-sm font-bold text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
              data-ocid="fraud-alerts-count"
            >
              {unresolvedAlerts.length}
            </span>
          )}
        </div>

        {unresolvedAlerts.length === 0 ? (
          <div className="rounded-xl border border-border bg-muted/20 py-12 text-center">
            <ShieldCheck className="mx-auto mb-3 h-10 w-10 text-green-500 opacity-60" />
            <p className="font-medium text-foreground">
              No active fraud alerts
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              All sellers are in good standing
            </p>
          </div>
        ) : (
          <div
            className="overflow-x-auto rounded-xl border border-border"
            data-ocid="fraud-alerts-table"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Seller
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Reason
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                    Disputes
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Flagged On
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {unresolvedAlerts.map((alert) => (
                  <tr
                    key={alert.id.toString()}
                    data-ocid="fraud-alert-row"
                    className="border-b border-border/50 transition-colors hover:bg-muted/20 last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {shortPrincipal(alert.sellerId)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700 dark:bg-rose-900/20 dark:border-rose-700 dark:text-rose-400">
                        <AlertTriangle className="h-3 w-3" />
                        {alert.reason}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-700 dark:bg-rose-900/30 dark:text-rose-400">
                        {alert.disputeCount.toString()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {formatTs(alert.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        data-ocid={`resolve-fraud-alert-btn-${alert.id}`}
                        disabled={resolveMutation.isPending}
                        onClick={() => resolveMutation.mutate(alert.id)}
                        className="gap-1 border-green-300 text-green-700 hover:bg-green-50 dark:text-green-400 text-xs h-7 px-2"
                      >
                        <CheckCircle className="h-3 w-3" /> Resolve Alert
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Resolved Alerts */}
      {resolvedAlerts.length > 0 && (
        <section>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground text-lg">
              Resolved Alerts
            </h3>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {resolvedAlerts.length}
            </span>
          </div>
          <div
            className="overflow-x-auto rounded-xl border border-border"
            data-ocid="resolved-alerts-table"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Seller
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Reason
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                    Disputes
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Flagged On
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {resolvedAlerts.map((alert) => (
                  <tr
                    key={alert.id.toString()}
                    data-ocid="resolved-alert-row"
                    className="border-b border-border/50 hover:bg-muted/20 last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {shortPrincipal(alert.sellerId)}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {alert.reason}
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground">
                      {alert.disputeCount.toString()}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {formatTs(alert.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Badge
                        variant="outline"
                        className="border-green-300 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 text-xs gap-1"
                      >
                        <CheckCircle className="h-3 w-3" /> Resolved
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

// ─── Settings Tab ─────────────────────────────────────────────────────────────

function SettingsTab() {
  const { actor, isLoading: actorLoading } = useBackend();
  const qc = useQueryClient();
  const [rate, setRate] = useState("");
  const [rpKeyId, setRpKeyId] = useState("");
  const [rpKeySecret, setRpKeySecret] = useState("");
  const [rpWebhookSecret, setRpWebhookSecret] = useState("");

  const { data: settings } = useQuery<{
    commissionRate: bigint;
    maintenanceMode: boolean;
  } | null>({
    queryKey: ["platform-settings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlatformSettings();
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: razorpayConfigured } = useQuery<boolean>({
    queryKey: ["razorpay-configured"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isRazorpayConfigured();
    },
    enabled: !!actor && !actorLoading,
  });

  useEffect(() => {
    if (settings) setRate(settings.commissionRate.toString());
  }, [settings]);

  const updateRateMutation = useMutation({
    mutationFn: async (newRate: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.updateCommissionRate(newRate);
    },
    onSuccess: () => {
      toast.success("Commission rate updated");
      void qc.invalidateQueries({ queryKey: ["platform-settings"] });
      void qc.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: () => toast.error("Failed to update commission rate"),
  });

  const razorpayMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.setRazorpayConfig({
        keyId: rpKeyId.trim(),
        keySecret: rpKeySecret.trim(),
        webhookSecret: rpWebhookSecret.trim(),
      });
    },
    onSuccess: () => {
      toast.success("Razorpay configuration saved");
      setRpKeyId("");
      setRpKeySecret("");
      setRpWebhookSecret("");
      void qc.invalidateQueries({ queryKey: ["razorpay-configured"] });
    },
    onError: (e: Error) =>
      toast.error(e.message || "Failed to save Razorpay config"),
  });

  const handleSave = () => {
    const parsed = Number.parseInt(rate, 10);
    if (Number.isNaN(parsed) || parsed < 1 || parsed > 20) {
      toast.error("Rate must be between 1 and 20");
      return;
    }
    updateRateMutation.mutate(BigInt(parsed));
  };

  const handleRazorpaySave = () => {
    if (!rpKeyId.trim() || !rpKeySecret.trim() || !rpWebhookSecret.trim()) {
      toast.error("All Razorpay fields are required");
      return;
    }
    razorpayMutation.mutate();
  };

  return (
    <div className="max-w-lg space-y-6">
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Settings className="h-4 w-4 text-primary" />
            Commission Rate
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted/40 px-4 py-3">
            <p className="text-sm text-muted-foreground">
              Current rate:{" "}
              <span className="font-bold text-foreground">
                {settings ? `${settings.commissionRate.toString()}%` : "\u2014"}
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Platform takes this % from every sale. Seller receives the rest.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="commission-rate">New Rate (%)</Label>
            <div className="flex gap-3">
              <Input
                id="commission-rate"
                type="number"
                min={1}
                max={20}
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                placeholder="e.g. 5"
                className="max-w-[120px]"
                data-ocid="commission-rate-input"
              />
              <Button
                onClick={handleSave}
                disabled={updateRateMutation.isPending}
                data-ocid="save-commission-rate-btn"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
              >
                {updateRateMutation.isPending ? "Saving\u2026" : "Save"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Allowed range: 1%\u201320%
            </p>
          </div>
        </CardContent>
      </Card>

      {/* ── Razorpay Config ─────────────────────────────────────── */}
      <Card className="border border-border">
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <KeyRound className="h-4 w-4 text-primary" />
              Razorpay Configuration
            </CardTitle>
            {razorpayConfigured !== undefined && (
              <span
                data-ocid="razorpay-status-badge"
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                  razorpayConfigured
                    ? "border-green-200 bg-green-50 text-green-700 dark:bg-green-900/20 dark:border-green-700 dark:text-green-400"
                    : "border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:border-amber-700 dark:text-amber-400"
                }`}
              >
                {razorpayConfigured ? (
                  <>
                    <CheckCircle className="h-3 w-3" />
                    Razorpay: Configured
                  </>
                ) : (
                  <>
                    <Clock className="h-3 w-3" />
                    Not Configured
                  </>
                )}
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-blue-200 bg-blue-50/60 px-4 py-3 dark:border-blue-800/40 dark:bg-blue-900/10">
            <p className="text-xs text-blue-700 dark:text-blue-300">
              Enter your Razorpay API keys to enable real INR payments via UPI,
              cards, net banking, Paytm, PhonePe, and Google Pay. Keys are
              stored securely on the backend.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="rp-key-id" className="text-xs">
                Key ID <span className="text-destructive">*</span>
              </Label>
              <Input
                id="rp-key-id"
                type="text"
                placeholder="rzp_live_xxxxxxxxxxxx"
                value={rpKeyId}
                onChange={(e) => setRpKeyId(e.target.value)}
                className="font-mono text-sm"
                data-ocid="razorpay-key-id-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rp-key-secret" className="text-xs">
                Key Secret <span className="text-destructive">*</span>
              </Label>
              <Input
                id="rp-key-secret"
                type="password"
                placeholder="••••••••••••••••••••"
                value={rpKeySecret}
                onChange={(e) => setRpKeySecret(e.target.value)}
                className="font-mono text-sm"
                data-ocid="razorpay-key-secret-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rp-webhook-secret" className="text-xs">
                Webhook Secret <span className="text-destructive">*</span>
              </Label>
              <Input
                id="rp-webhook-secret"
                type="password"
                placeholder="••••••••••••••••••••"
                value={rpWebhookSecret}
                onChange={(e) => setRpWebhookSecret(e.target.value)}
                className="font-mono text-sm"
                data-ocid="razorpay-webhook-secret-input"
              />
            </div>
          </div>

          <Button
            onClick={handleRazorpaySave}
            disabled={razorpayMutation.isPending}
            data-ocid="save-razorpay-config-btn"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
          >
            {razorpayMutation.isPending
              ? "Saving\u2026"
              : "Save Razorpay Config"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { actor, isLoading: actorLoading } = useBackend();

  const { data: isAdmin, isLoading: adminCheckLoading } = useQuery<boolean>({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorLoading,
  });

  const { data: stats, isLoading: statsLoading } = useQuery<AdminStats | null>({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAdminStats() as Promise<AdminStats>;
    },
    enabled: !!actor && !actorLoading && isAdmin === true,
  });

  const { data: commissionRecords = [] } = useQuery<CommissionRecord[]>({
    queryKey: ["commission-records"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCommissionRecords() as Promise<CommissionRecord[]>;
    },
    enabled: !!actor && !actorLoading && isAdmin === true,
  });

  const { data: pendingNotes = [] } = useQuery<NotePublic[]>({
    queryKey: ["admin-pending-notes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingNotes() as Promise<NotePublic[]>;
    },
    enabled: !!actor && !actorLoading && isAdmin === true,
  });

  const { data: fraudAlerts = [] } = useQuery<FraudAlertPublic[]>({
    queryKey: ["admin-fraud-alerts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListFraudAlerts(null) as Promise<FraudAlertPublic[]>;
    },
    enabled: !!actor && !actorLoading && isAdmin === true,
  });

  useEffect(() => {
    if (!adminCheckLoading && !actorLoading && isAdmin === false) {
      void navigate({ to: "/" });
    }
  }, [isAdmin, adminCheckLoading, actorLoading, navigate]);

  if (actorLoading || adminCheckLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="space-y-3 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 animate-pulse text-primary" />
          <p className="text-sm text-muted-foreground">
            Verifying admin access…
          </p>
        </div>
      </div>
    );
  }

  if (isAdmin === false) return null;

  const pendingCount = stats?.pendingWithdrawals ?? 0n;
  const pendingNotesCount = pendingNotes.length;
  const unresolvedFraudCount = fraudAlerts.filter((a) => !a.resolved).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden border-b border-border bg-card">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-sm">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Admin Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage users, notes, withdrawals, and platform settings
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ── Stat Cards ───────────────────────────────────────────── */}
        {statsLoading || !stats ? (
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, i) => i).map((i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard
              label="Total Users"
              value={stats.totalUsers.toString()}
              icon={<Users className="h-5 w-5" />}
              gradient="bg-gradient-to-br from-blue-500 to-purple-600"
            />
            <StatCard
              label="Total Notes"
              value={stats.totalNotes.toString()}
              icon={<FileText className="h-5 w-5" />}
              gradient="bg-gradient-to-br from-purple-500 to-pink-600"
            />
            <StatCard
              label="Total Sales"
              value={stats.totalSales.toString()}
              icon={<TrendingUp className="h-5 w-5" />}
              gradient="bg-gradient-to-br from-indigo-500 to-blue-600"
            />
            <StatCard
              label="Commission Earned"
              value={`₹${stats.totalCommission.toString()}`}
              icon={<DollarSign className="h-5 w-5" />}
              gradient="bg-gradient-to-br from-violet-500 to-purple-700"
            />
            <StatCard
              label="Pending Withdrawals"
              value={pendingCount.toString()}
              icon={<Wallet className="h-5 w-5" />}
              gradient="bg-gradient-to-br from-amber-500 to-orange-600"
              badge={
                pendingCount > 0n
                  ? {
                      label: "Action required",
                      className:
                        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
                    }
                  : undefined
              }
            />
          </div>
        )}

        {/* ── Tabs ─────────────────────────────────────────────────── */}
        <Tabs defaultValue="overview" data-ocid="admin-tabs">
          <TabsList className="mb-6 h-auto flex-wrap rounded-xl bg-muted/60 p-1 gap-1">
            <TabsTrigger
              value="overview"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="approval-queue"
              data-ocid="admin-approval-queue-tab-trigger"
              className="relative rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
              Approval Queue
              {pendingNotesCount > 0 && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold leading-none text-white">
                  {pendingNotesCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="users"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Users
            </TabsTrigger>
            <TabsTrigger
              value="notes"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Notes
            </TabsTrigger>
            <TabsTrigger
              value="disputes"
              data-ocid="admin-disputes-tab-trigger"
              className="relative rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <Scale className="mr-1.5 h-3.5 w-3.5" />
              Disputes
            </TabsTrigger>
            <TabsTrigger
              value="fraud-alerts"
              data-ocid="admin-fraud-alerts-tab-trigger"
              className="relative rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <ShieldAlert className="mr-1.5 h-3.5 w-3.5" />
              Fraud Alerts
              {unresolvedFraudCount > 0 && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold leading-none text-white">
                  {unresolvedFraudCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="withdrawals"
              data-ocid="admin-withdrawals-tab-trigger"
              className="relative rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <Wallet className="mr-1.5 h-3.5 w-3.5" />
              Withdrawals
              {pendingCount > 0n && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold leading-none text-white">
                  {pendingCount.toString()}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Settings
            </TabsTrigger>
            <TabsTrigger
              value="coupons"
              data-ocid="admin-coupons-tab-trigger"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <Tag className="mr-1.5 h-3.5 w-3.5" />
              Coupons
            </TabsTrigger>
            <TabsTrigger
              value="payouts"
              data-ocid="admin-payouts-tab-trigger"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <TrendingUp className="mr-1.5 h-3.5 w-3.5" />
              Payout Schedule
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              data-ocid="admin-analytics-tab-trigger"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <BarChart3 className="mr-1.5 h-3.5 w-3.5" />
              Analytics
            </TabsTrigger>
            <TabsTrigger
              value="seller-verification"
              data-ocid="admin-seller-verification-tab-trigger"
              className="rounded-lg px-4 data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
              Seller Verification
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            {stats ? (
              <OverviewTab stats={stats} records={commissionRecords} />
            ) : (
              <div className="py-16 text-center text-muted-foreground">
                Loading overview…
              </div>
            )}
          </TabsContent>

          <TabsContent
            value="approval-queue"
            data-ocid="admin-approval-queue-tab"
          >
            <ApprovalQueueTab />
          </TabsContent>

          <TabsContent value="users" data-ocid="admin-users-tab">
            <UsersTab />
          </TabsContent>

          <TabsContent value="notes" data-ocid="admin-notes-tab">
            <NotesTab />
          </TabsContent>

          <TabsContent value="disputes" data-ocid="admin-disputes-tab">
            <DisputesTab />
          </TabsContent>

          <TabsContent value="fraud-alerts" data-ocid="admin-fraud-alerts-tab">
            <FraudAlertsTab />
          </TabsContent>

          <TabsContent value="withdrawals" data-ocid="admin-withdrawals-tab">
            <WithdrawalsTab />
          </TabsContent>

          <TabsContent value="settings" data-ocid="admin-settings-tab">
            <SettingsTab />
          </TabsContent>

          <TabsContent value="coupons" data-ocid="admin-coupons-tab">
            <CouponsTab />
          </TabsContent>

          <TabsContent value="payouts" data-ocid="admin-payouts-tab">
            <PayoutScheduleTab />
          </TabsContent>

          <TabsContent value="analytics" data-ocid="admin-analytics-tab">
            <AnalyticsTab stats={stats ?? null} />
          </TabsContent>

          <TabsContent
            value="seller-verification"
            data-ocid="admin-seller-verification-tab"
          >
            <SellerVerificationTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
