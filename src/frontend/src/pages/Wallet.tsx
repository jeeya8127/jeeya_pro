import { PaginationControls } from "@/components/PaginationControls";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/use-backend";
import type {
  BankAccountDetails,
  WalletPublic,
  WalletTransaction,
  WithdrawalRequest,
} from "@/types";
import { PayoutStatus, TxType, WithdrawalStatus } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  Building2,
  CheckCircle,
  Clock,
  CreditCard,
  Gift,
  History,
  IndianRupee,
  Info,
  Lock,
  ShoppingCart,
  TrendingUp,
  Wallet,
  XCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const QUICK_AMOUNTS = [100, 200, 500, 1000] as const;
const TX_PER_PAGE = 20;

function formatAmount(amount: bigint) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function formatDate(ts: bigint) {
  return new Date(Number(ts / 1_000_000n)).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isRazorpayTx(tx: WalletTransaction): boolean {
  return (
    tx.txType === TxType.TopUp &&
    (tx.description?.toLowerCase().includes("razorpay") ||
      tx.description?.toLowerCase().includes("rpay"))
  );
}

function txBadge(tx: WalletTransaction) {
  const isRzp = isRazorpayTx(tx);
  switch (tx.txType) {
    case TxType.TopUp:
      return (
        <div className="flex items-center gap-1.5 flex-wrap">
          <Badge className="bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 gap-1 text-xs">
            <ArrowDownLeft className="w-3 h-3" />
            Top-Up
          </Badge>
          {isRzp && (
            <Badge className="bg-blue-500/10 text-blue-700 border-blue-400/30 dark:text-blue-400 gap-1 text-xs">
              <CreditCard className="w-3 h-3" />
              Razorpay
            </Badge>
          )}
        </div>
      );
    case TxType.Earning:
      return (
        <Badge className="bg-teal-500/15 text-teal-700 border-teal-500/30 dark:text-teal-400 gap-1 text-xs">
          <TrendingUp className="w-3 h-3" />
          Earning
        </Badge>
      );
    case TxType.Purchase:
      return (
        <Badge className="bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-400 gap-1 text-xs">
          <ShoppingCart className="w-3 h-3" />
          Purchase
        </Badge>
      );
    case TxType.Withdrawal:
      return (
        <Badge className="bg-destructive/12 text-destructive border-destructive/25 gap-1 text-xs">
          <ArrowUpRight className="w-3 h-3" />
          Withdrawal
        </Badge>
      );
    case TxType.ReferralBonus:
      return (
        <Badge className="bg-purple-500/15 text-purple-700 border-purple-500/30 dark:text-purple-400 gap-1 text-xs">
          <Gift className="w-3 h-3" />
          Referral
        </Badge>
      );
    case TxType.FeaturedListing:
      return (
        <Badge className="bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-400 gap-1 text-xs">
          ⭐ Featured
        </Badge>
      );
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
}

function payoutStatusBadge(req: WithdrawalRequest) {
  const status = req.payoutStatus;
  switch (status) {
    case PayoutStatus.pending:
      return (
        <div className="space-y-0.5">
          <Badge className="bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-400 gap-1 text-xs">
            <Clock className="w-3 h-3" />
            Pending Approval
          </Badge>
        </div>
      );
    case PayoutStatus.processing:
      return (
        <div className="space-y-0.5">
          <Badge className="bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-400 gap-1 text-xs">
            <ArrowUpRight className="w-3 h-3" />
            Payment Processing
          </Badge>
          {req.payoutScheduledAt && (
            <p className="text-[10px] text-muted-foreground">
              Scheduled: {formatDate(req.payoutScheduledAt)}
            </p>
          )}
        </div>
      );
    case PayoutStatus.completed:
      return (
        <div className="space-y-0.5">
          <Badge className="bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 gap-1 text-xs">
            <CheckCircle className="w-3 h-3" />
            Paid
          </Badge>
          {req.payoutCompletedAt && (
            <p className="text-[10px] text-muted-foreground">
              {formatDate(req.payoutCompletedAt)}
            </p>
          )}
        </div>
      );
    case PayoutStatus.failed:
      return (
        <div className="space-y-0.5">
          <Badge className="bg-destructive/12 text-destructive border-destructive/25 gap-1 text-xs">
            <XCircle className="w-3 h-3" />
            Failed
          </Badge>
          {req.payoutFailureReason && (
            <p className="text-[10px] text-muted-foreground line-clamp-1">
              {req.payoutFailureReason}
            </p>
          )}
          <p className="text-[10px] text-muted-foreground">
            Refunded to wallet
          </p>
        </div>
      );
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
}

function withdrawalStatusBadge(status: WithdrawalStatus) {
  switch (status) {
    case WithdrawalStatus.pending:
      return (
        <Badge className="bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-400 gap-1 text-xs">
          <Clock className="w-3 h-3" />
          Pending
        </Badge>
      );
    case WithdrawalStatus.approved:
      return (
        <Badge className="bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 gap-1 text-xs">
          <CheckCircle className="w-3 h-3" />
          Approved
        </Badge>
      );
    case WithdrawalStatus.rejected:
      return (
        <Badge className="bg-destructive/12 text-destructive border-destructive/25 gap-1 text-xs">
          <XCircle className="w-3 h-3" />
          Rejected
        </Badge>
      );
  }
}

function isCredit(txType: TxType) {
  return (
    txType === TxType.TopUp ||
    txType === TxType.Earning ||
    txType === TxType.ReferralBonus
  );
}

function WalletSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-44 w-full rounded-2xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Skeleton className="h-56 rounded-xl" />
        <Skeleton className="h-56 rounded-xl" />
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

// ─── Bank Account Form ─────────────────────────────────────────────────────────

interface BankFormData {
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  confirmAccountNumber: string;
  ifscCode: string;
}

const EMPTY_BANK_FORM: BankFormData = {
  bankName: "",
  accountHolderName: "",
  accountNumber: "",
  confirmAccountNumber: "",
  ifscCode: "",
};

export function WalletPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { actor, isLoading: actorLoading } = useBackend();
  const queryClient = useQueryClient();

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [customTopUp, setCustomTopUp] = useState("");
  const [isTopping, setIsTopping] = useState(false);
  const [topUpLoadingIdx, setTopUpLoadingIdx] = useState<number | null>(null);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState(false);
  const [sessionConfirmed, setSessionConfirmed] = useState(false);
  const [bankForm, setBankForm] = useState<BankFormData>(EMPTY_BANK_FORM);
  const [bankErrors, setBankErrors] = useState<Partial<BankFormData>>({});
  const [txPage, setTxPage] = useState(1);
  const sessionProcessedRef = useRef(false);

  useEffect(() => {
    if (!identity) navigate({ to: "/login" });
  }, [identity, navigate]);

  const {
    data: wallet,
    isLoading: walletLoading,
    refetch: refetchWallet,
  } = useQuery<WalletPublic>({
    queryKey: ["wallet"],
    queryFn: async () => {
      if (!actor) throw new Error("Not ready");
      return actor.getMyWallet();
    },
    enabled: !!actor && !actorLoading,
  });

  // Paginated transaction history
  const { data: txPage_data, isLoading: txLoading } = useQuery<{
    items: WalletTransaction[];
    total: bigint;
    hasMore: boolean;
  }>({
    queryKey: ["transactions", txPage],
    queryFn: async () => {
      if (!actor) throw new Error("Not ready");
      const offset = (txPage - 1) * TX_PER_PAGE;
      return actor.getTransactionHistory(BigInt(offset), BigInt(TX_PER_PAGE));
    },
    enabled: !!actor && !actorLoading,
  });

  const transactions: WalletTransaction[] = txPage_data?.items ?? [];
  const txTotal = Number(txPage_data?.total ?? 0);
  const txTotalPages = Math.max(1, Math.ceil(txTotal / TX_PER_PAGE));

  const {
    data: withdrawalRequests = [],
    isLoading: withdrawalLoading,
    refetch: refetchWithdrawals,
  } = useQuery<WithdrawalRequest[]>({
    queryKey: ["myWithdrawals"],
    queryFn: async () => {
      if (!actor) throw new Error("Not ready");
      return actor.getMyWithdrawalRequests() as Promise<WithdrawalRequest[]>;
    },
    enabled: !!actor && !actorLoading,
  });

  // Handle Stripe return
  useEffect(() => {
    if (!actor || actorLoading || sessionProcessedRef.current) return;
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    if (!sessionId) return;

    sessionProcessedRef.current = true;
    const cleanUrl = window.location.pathname;
    window.history.replaceState({}, "", cleanUrl);

    (async () => {
      try {
        const result = await actor.confirmWalletTopUp(sessionId);
        if (result.__kind__ === "ok") {
          setSessionConfirmed(true);
          await refetchWallet();
          queryClient.invalidateQueries({ queryKey: ["transactions"] });
          toast.success(
            "Wallet top-up confirmed! Your balance has been updated.",
          );
        } else {
          const errMsg = (result as { __kind__: "err"; err: string }).err;
          if (errMsg.toLowerCase().includes("already")) {
            toast.info("This top-up was already processed.");
          } else {
            toast.error(`Top-up failed: ${errMsg}`);
          }
        }
      } catch {
        toast.error(
          "Could not confirm top-up. Please contact support if funds were deducted.",
        );
      }
    })();
  }, [actor, actorLoading, refetchWallet, queryClient]);

  const isLoading = walletLoading || actorLoading;

  async function handleStripeTopUp(amount: number, idx: number | null) {
    if (!actor || isTopping) return;
    if (amount < 100) {
      toast.error("Minimum top-up amount is ₹100.");
      return;
    }
    if (amount > 50000) {
      toast.error("Maximum top-up amount is ₹50,000.");
      return;
    }
    setIsTopping(true);
    if (idx !== null) setTopUpLoadingIdx(idx);
    try {
      const result = await actor.createWalletTopUpSession(BigInt(amount));
      if (result.__kind__ === "ok") {
        window.location.href = (
          result as { __kind__: "ok"; ok: { url: string; sessionId: string } }
        ).ok.url;
      } else {
        toast.error(
          `Could not initiate payment: ${(result as { __kind__: "err"; err: string }).err}`,
        );
      }
    } catch {
      toast.error("Payment setup failed. Please try again.");
    } finally {
      setIsTopping(false);
      setTopUpLoadingIdx(null);
    }
  }

  function validateBankForm(): boolean {
    const errors: Partial<BankFormData> = {};
    if (!bankForm.bankName.trim()) errors.bankName = "Bank name is required";
    if (!bankForm.accountHolderName.trim())
      errors.accountHolderName = "Account holder name is required";
    if (!bankForm.accountNumber.trim())
      errors.accountNumber = "Account number is required";
    else if (!/^\d{9,18}$/.test(bankForm.accountNumber))
      errors.accountNumber = "Enter a valid account number (9–18 digits)";
    if (bankForm.accountNumber !== bankForm.confirmAccountNumber)
      errors.confirmAccountNumber = "Account numbers do not match";
    if (!bankForm.ifscCode.trim()) errors.ifscCode = "IFSC code is required";
    else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bankForm.ifscCode))
      errors.ifscCode = "Invalid IFSC format (e.g. SBIN0001234)";
    setBankErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleWithdrawRequest(e: React.FormEvent) {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (!amount || amount <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }
    const balance = wallet ? Number(wallet.balance) : 0;
    if (amount > balance) {
      toast.error(`Insufficient balance. Available: ₹${balance}`);
      return;
    }
    if (!validateBankForm()) {
      toast.error("Please fill in all bank account details correctly.");
      return;
    }
    setShowWithdrawConfirm(true);
  }

  async function confirmWithdrawal() {
    if (!actor || isWithdrawing) return;
    const amount = Number(withdrawAmount);
    setIsWithdrawing(true);
    setShowWithdrawConfirm(false);
    const bankDetails: BankAccountDetails = {
      bankName: bankForm.bankName.trim(),
      accountHolderName: bankForm.accountHolderName.trim(),
      accountNumber: bankForm.accountNumber.trim(),
      ifscCode: bankForm.ifscCode.trim(),
    };
    try {
      const result = await actor.requestWithdrawal(BigInt(amount), bankDetails);
      if (result.__kind__ === "ok") {
        await refetchWallet();
        await refetchWithdrawals();
        queryClient.invalidateQueries({ queryKey: ["transactions"] });
        setWithdrawAmount("");
        setBankForm(EMPTY_BANK_FORM);
        setBankErrors({});
        toast.success("Withdrawal request submitted — pending admin approval.");
      } else {
        toast.error(
          `Withdrawal failed: ${(result as { __kind__: "err"; err: string }).err}`,
        );
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Withdrawal request failed.",
      );
    } finally {
      setIsWithdrawing(false);
    }
  }

  if (!identity) return null;
  if (isLoading) return <WalletSkeleton />;

  const balance = wallet ? Number(wallet.balance) : 0;
  const pendingAmount = withdrawalRequests
    .filter((r) => r.status === WithdrawalStatus.pending)
    .reduce((sum, r) => sum + Number(r.amount), 0);
  const sorted = [...transactions].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp),
  );
  const sortedWithdrawals = [...withdrawalRequests].sort(
    (a, b) => Number(b.requestedAt) - Number(a.requestedAt),
  );
  const withdrawAmt = Number(withdrawAmount);
  const feeAmount = withdrawAmt > 0 ? Math.ceil(withdrawAmt * 0.05) : 0;
  const payoutAmount = withdrawAmt > 0 ? withdrawAmt - feeAmount : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      {/* Info Banner */}
      <div
        className="flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3"
        data-ocid="wallet-info-banner"
      >
        <Info className="w-4 h-4 text-primary mt-0.5 shrink-0" />
        <p className="text-sm text-foreground/80 leading-relaxed">
          <span className="font-semibold text-foreground">
            Secure Payments:
          </span>{" "}
          Top-ups are processed via Stripe or Razorpay secure checkout.
          Withdrawals are reviewed and processed within{" "}
          <span className="font-medium">2–5 business days</span> after admin
          approval. A <span className="font-medium">5% platform fee</span> is
          deducted at the time of withdrawal approval.
        </p>
      </div>

      {sessionConfirmed && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
          <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Payment confirmed! Your wallet balance has been updated.
          </p>
        </div>
      )}

      {/* Hero Balance Card */}
      <div
        className="relative rounded-2xl overflow-hidden p-8 text-white shadow-lg"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.45 0.18 265) 0%, oklch(0.38 0.2 290) 50%, oklch(0.48 0.18 310) 100%)",
        }}
        data-ocid="wallet-balance-card"
      >
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full border border-white/10" />
        <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full border border-white/10" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full border border-white/10" />
        <div className="relative">
          <div className="flex items-center gap-2 text-white/70 text-sm font-medium mb-3">
            <Wallet className="w-4 h-4" />
            My Wallet Balance
          </div>
          <div className="flex items-end gap-2 mb-2">
            <IndianRupee className="w-8 h-8 text-white/80 mb-1" />
            <span className="text-6xl font-display font-bold tracking-tight">
              {balance.toLocaleString("en-IN")}
            </span>
          </div>
          {pendingAmount > 0 && (
            <div className="flex items-center gap-1.5 text-white/60 text-xs mb-4">
              <Lock className="w-3 h-3" />₹
              {pendingAmount.toLocaleString("en-IN")} locked in pending
              withdrawal
            </div>
          )}
          <div className="flex items-center gap-2 text-white/60 text-xs mt-2">
            <Clock className="w-3.5 h-3.5" />
            {wallet
              ? `Updated ${formatDate(wallet.lastUpdated)}`
              : "No updates yet"}
          </div>
        </div>
      </div>

      {/* Top-up + Withdraw */}
      <div className="grid grid-cols-1 gap-6">
        <Card className="border-border" data-ocid="wallet-topup-section">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
              Add Money
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Choose a preset amount or enter a custom amount to top up via
              Stripe:
            </p>
            <div className="grid grid-cols-4 gap-2">
              {QUICK_AMOUNTS.map((amt, idx) => (
                <Button
                  key={amt}
                  variant="outline"
                  className="font-semibold hover:bg-emerald-500/10 hover:border-emerald-500/40 hover:text-emerald-700 transition-smooth"
                  onClick={() => handleStripeTopUp(amt, idx)}
                  disabled={isTopping}
                  data-ocid={`wallet-topup-btn-${amt}`}
                >
                  {topUpLoadingIdx === idx ? (
                    <span className="animate-pulse text-xs">Redirecting…</span>
                  ) : (
                    `₹${amt}`
                  )}
                </Button>
              ))}
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="custom-topup"
                className="text-xs text-muted-foreground"
              >
                Custom amount (₹100 – ₹50,000)
              </Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                  <Input
                    id="custom-topup"
                    type="number"
                    min={100}
                    max={50000}
                    step={1}
                    value={customTopUp}
                    onChange={(e) => setCustomTopUp(e.target.value)}
                    placeholder="Enter amount"
                    className="pl-8 h-9 text-sm"
                    data-ocid="wallet-topup-custom-input"
                  />
                </div>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90 h-9"
                  onClick={() => handleStripeTopUp(Number(customTopUp), null)}
                  disabled={
                    isTopping || !customTopUp || Number(customTopUp) < 100
                  }
                  data-ocid="wallet-topup-custom-btn"
                >
                  {isTopping && !topUpLoadingIdx ? "…" : "Pay"}
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-1">
              <CreditCard className="w-3 h-3" />
              Powered by Stripe — all cards, UPI, net banking accepted
            </div>
          </CardContent>
        </Card>

        <Card className="border-border" data-ocid="wallet-withdraw-section">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <ArrowUpRight className="w-4 h-4 text-destructive" />
              Request Withdrawal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleWithdrawRequest} className="space-y-5">
              <div className="rounded-lg bg-muted/50 border border-border/60 px-3 py-2.5 text-xs text-muted-foreground space-y-1">
                <div className="flex items-center gap-1.5 font-medium text-foreground/70">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Admin approval required
                </div>
                <p>
                  5% platform fee is deducted upon approval. You receive 95% of
                  the requested amount.
                </p>
              </div>

              <div>
                <Label htmlFor="withdraw-amount" className="text-sm">
                  Amount (available: {formatAmount(wallet?.balance ?? 0n)})
                </Label>
                <div className="relative mt-1.5">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <Input
                    id="withdraw-amount"
                    type="number"
                    min={1}
                    max={balance}
                    step={1}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="pl-9"
                    data-ocid="wallet-withdraw-input"
                  />
                </div>
                {withdrawAmount && withdrawAmt > balance && (
                  <p className="text-destructive text-xs mt-1">
                    Amount exceeds available balance (₹{balance})
                  </p>
                )}
                {withdrawAmount &&
                  withdrawAmt > 0 &&
                  withdrawAmt <= balance && (
                    <p className="text-muted-foreground text-xs mt-1">
                      You will receive approx. ₹
                      {payoutAmount.toLocaleString("en-IN")} after 5% fee
                    </p>
                  )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary" />
                  <p className="text-sm font-semibold text-foreground">
                    Bank Account Details
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="bank-name" className="text-xs">
                      Bank Name *
                    </Label>
                    <Input
                      id="bank-name"
                      placeholder="e.g. State Bank of India"
                      value={bankForm.bankName}
                      onChange={(e) => {
                        setBankForm((f) => ({
                          ...f,
                          bankName: e.target.value,
                        }));
                        setBankErrors((e2) => ({ ...e2, bankName: undefined }));
                      }}
                      className={
                        bankErrors.bankName ? "border-destructive" : ""
                      }
                      data-ocid="bank-name-input"
                    />
                    {bankErrors.bankName && (
                      <p className="text-xs text-destructive">
                        {bankErrors.bankName}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="account-holder" className="text-xs">
                      Account Holder Name *
                    </Label>
                    <Input
                      id="account-holder"
                      placeholder="Full name as per bank"
                      value={bankForm.accountHolderName}
                      onChange={(e) => {
                        setBankForm((f) => ({
                          ...f,
                          accountHolderName: e.target.value,
                        }));
                        setBankErrors((e2) => ({
                          ...e2,
                          accountHolderName: undefined,
                        }));
                      }}
                      className={
                        bankErrors.accountHolderName ? "border-destructive" : ""
                      }
                      data-ocid="account-holder-input"
                    />
                    {bankErrors.accountHolderName && (
                      <p className="text-xs text-destructive">
                        {bankErrors.accountHolderName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="account-number" className="text-xs">
                      Account Number *
                    </Label>
                    <Input
                      id="account-number"
                      type="text"
                      inputMode="numeric"
                      placeholder="Enter account number"
                      value={bankForm.accountNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setBankForm((f) => ({ ...f, accountNumber: val }));
                        setBankErrors((e2) => ({
                          ...e2,
                          accountNumber: undefined,
                        }));
                      }}
                      className={
                        bankErrors.accountNumber ? "border-destructive" : ""
                      }
                      data-ocid="account-number-input"
                    />
                    {bankErrors.accountNumber && (
                      <p className="text-xs text-destructive">
                        {bankErrors.accountNumber}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="confirm-account-number" className="text-xs">
                      Confirm Account Number *
                    </Label>
                    <Input
                      id="confirm-account-number"
                      type="text"
                      inputMode="numeric"
                      placeholder="Re-enter account number"
                      value={bankForm.confirmAccountNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setBankForm((f) => ({
                          ...f,
                          confirmAccountNumber: val,
                        }));
                        setBankErrors((e2) => ({
                          ...e2,
                          confirmAccountNumber: undefined,
                        }));
                      }}
                      className={
                        bankErrors.confirmAccountNumber
                          ? "border-destructive"
                          : ""
                      }
                      data-ocid="confirm-account-number-input"
                    />
                    {bankErrors.confirmAccountNumber && (
                      <p className="text-xs text-destructive">
                        {bankErrors.confirmAccountNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="ifsc-code" className="text-xs">
                    IFSC Code *
                  </Label>
                  <Input
                    id="ifsc-code"
                    placeholder="e.g. SBIN0001234"
                    value={bankForm.ifscCode}
                    onChange={(e) => {
                      const val = e.target.value
                        .toUpperCase()
                        .replace(/[^A-Z0-9]/g, "")
                        .slice(0, 11);
                      setBankForm((f) => ({ ...f, ifscCode: val }));
                      setBankErrors((e2) => ({ ...e2, ifscCode: undefined }));
                    }}
                    className={`font-mono uppercase ${bankErrors.ifscCode ? "border-destructive" : ""}`}
                    data-ocid="ifsc-code-input"
                  />
                  <p className="text-xs text-muted-foreground">
                    Format: SBIN0001234 (4 letters + 0 + 6 alphanumeric)
                  </p>
                  {bankErrors.ifscCode && (
                    <p className="text-xs text-destructive">
                      {bankErrors.ifscCode}
                    </p>
                  )}
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                variant="destructive"
                disabled={
                  isWithdrawing ||
                  !withdrawAmount ||
                  withdrawAmt <= 0 ||
                  withdrawAmt > balance
                }
                data-ocid="wallet-withdraw-submit"
              >
                {isWithdrawing ? "Submitting…" : "Request Withdrawal"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Withdrawal Requests Table */}
      <Card className="border-border" data-ocid="wallet-withdrawal-requests">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <ArrowUpRight className="w-4 h-4 text-primary" />
            Withdrawal Requests
          </CardTitle>
        </CardHeader>
        <CardContent>
          {withdrawalLoading ? (
            <div className="space-y-3">
              {["w1", "w2", "w3"].map((k) => (
                <Skeleton key={k} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : sortedWithdrawals.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-10 text-center"
              data-ocid="withdrawals-empty-state"
            >
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                No withdrawal requests yet
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Your withdrawal history will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto -mx-2">
              <table className="w-full text-sm min-w-[680px]">
                <thead>
                  <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wide">
                    <th className="py-2 px-3 text-left font-medium">
                      Date Requested
                    </th>
                    <th className="py-2 px-3 text-right font-medium">Amount</th>
                    <th className="py-2 px-3 text-center font-medium">
                      Admin Status
                    </th>
                    <th className="py-2 px-3 text-center font-medium">
                      Payout Status
                    </th>
                    <th className="py-2 px-3 text-left font-medium">Bank</th>
                    <th className="py-2 px-3 text-right font-medium">
                      Final Payout
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedWithdrawals.map((req, i) => (
                    <tr
                      key={String(req.id)}
                      className={`border-b border-border/50 hover:bg-muted/40 transition-colors ${i % 2 === 0 ? "" : "bg-muted/20"}`}
                      data-ocid={`withdrawal-row-${i}`}
                    >
                      <td className="py-3 px-3 text-muted-foreground text-xs whitespace-nowrap">
                        {formatDate(req.requestedAt)}
                      </td>
                      <td className="py-3 px-3 text-right font-semibold tabular-nums">
                        {formatAmount(req.amount)}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {withdrawalStatusBadge(req.status)}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {payoutStatusBadge(req)}
                      </td>
                      <td className="py-3 px-3 text-xs text-muted-foreground">
                        {req.bankAccountDetails ? (
                          <div>
                            <p className="font-medium text-foreground">
                              {req.bankAccountDetails.bankName}
                            </p>
                            <p className="font-mono">
                              …{req.bankAccountDetails.accountNumber.slice(-4)}
                            </p>
                          </div>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                        {req.finalPayout != null ? (
                          formatAmount(req.finalPayout)
                        ) : req.status === WithdrawalStatus.rejected ? (
                          <span className="text-destructive text-xs">
                            Rejected
                          </span>
                        ) : (
                          "—"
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

      {/* Transaction History — paginated */}
      <Card className="border-border" data-ocid="wallet-transactions">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="w-4 h-4 text-primary" />
              Transaction History
            </CardTitle>
            {txTotal > 0 && (
              <span className="text-xs text-muted-foreground bg-muted/50 rounded-full px-2.5 py-0.5">
                {txTotal} transactions
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {txLoading ? (
            <div className="space-y-3">
              {["sk1", "sk2", "sk3", "sk4"].map((k) => (
                <Skeleton key={k} className="h-14 w-full rounded-lg" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 text-center"
              data-ocid="wallet-empty-state"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-3">
                <History className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-base font-semibold text-foreground">
                No transactions yet
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add money or purchase a note to see your history here.
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto -mx-2">
                <table className="w-full text-sm min-w-[500px]">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wide">
                      <th className="py-2 px-3 text-left font-medium">Date</th>
                      <th className="py-2 px-3 text-left font-medium">Type</th>
                      <th className="py-2 px-3 text-left font-medium">
                        Description
                      </th>
                      <th className="py-2 px-3 text-right font-medium">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.map((tx, i) => (
                      <tr
                        key={String(tx.id)}
                        className={`border-b border-border/50 hover:bg-muted/40 transition-colors ${i % 2 === 0 ? "" : "bg-muted/20"}`}
                        data-ocid={`wallet-tx-row-${i}`}
                      >
                        <td className="py-3 px-3 text-muted-foreground text-xs whitespace-nowrap">
                          {formatDate(tx.timestamp)}
                        </td>
                        <td className="py-3 px-3">{txBadge(tx)}</td>
                        <td className="py-3 px-3 text-foreground max-w-[180px] truncate">
                          {tx.description}
                        </td>
                        <td
                          className={`py-3 px-3 text-right font-semibold tabular-nums ${isCredit(tx.txType) ? "text-emerald-700 dark:text-emerald-400" : "text-destructive"}`}
                        >
                          {isCredit(tx.txType) ? "+" : "−"}
                          {formatAmount(tx.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {txTotalPages > 1 && (
                <PaginationControls
                  currentPage={txPage}
                  totalPages={txTotalPages}
                  onPageChange={(p) => {
                    setTxPage(p);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="mt-4"
                />
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Withdrawal Confirmation Modal */}
      <Dialog open={showWithdrawConfirm} onOpenChange={setShowWithdrawConfirm}>
        <DialogContent data-ocid="withdraw-confirm-modal">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ArrowUpRight className="w-5 h-5 text-destructive" />
              Confirm Withdrawal Request
            </DialogTitle>
            <DialogDescription className="pt-1">
              Please review the details before submitting your withdrawal
              request.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="rounded-xl bg-muted/50 border border-border p-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Requested amount</span>
                <span className="font-semibold">
                  ₹{withdrawAmt.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Platform fee (5%)</span>
                <span className="font-medium text-destructive">
                  − ₹{feeAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-semibold">
                  You will receive (approx.)
                </span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">
                  ₹{payoutAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-muted/30 border border-border p-3 text-xs space-y-1">
              <p className="font-semibold text-foreground flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-primary" />
                Bank Account
              </p>
              <p className="text-muted-foreground">
                {bankForm.bankName} — {bankForm.accountHolderName}
              </p>
              <p className="font-mono text-muted-foreground">
                Account: …{bankForm.accountNumber.slice(-4)} &nbsp;|&nbsp; IFSC:{" "}
                {bankForm.ifscCode}
              </p>
            </div>

            <div className="flex items-start gap-2 text-xs text-muted-foreground rounded-lg bg-amber-500/8 border border-amber-500/20 px-3 py-2.5">
              <Clock className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
              <span>
                Your request will be reviewed by the admin. Funds are
                transferred within <strong>2–5 business days</strong> after
                approval.
              </span>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowWithdrawConfirm(false)}
              data-ocid="withdraw-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmWithdrawal}
              disabled={isWithdrawing}
              data-ocid="withdraw-confirm-btn"
            >
              {isWithdrawing ? "Submitting…" : "Submit Request"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
