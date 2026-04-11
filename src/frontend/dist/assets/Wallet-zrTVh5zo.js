import { g as createLucideIcon, z as useInternetIdentity, p as useNavigate, u as useBackend, A as useQueryClient, r as reactExports, e as useQuery, J as ue, j as jsxRuntimeExports, Z as Wallet, I as IndianRupee, b as Lock, B as Button, q as Input, H as Skeleton, ak as PayoutStatus, al as TxType, d as Gift } from "./index-ND3BQj-c.js";
import { P as PaginationControls } from "./PaginationControls-B-8-clNh.js";
import { B as Badge } from "./badge-u0iYKme4.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DKnNNudf.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, e as DialogDescription, d as DialogFooter } from "./dialog-jq2mZNtg.js";
import { L as Label } from "./label-BqUyuVcc.js";
import { W as WithdrawalStatus } from "./types-CKl132l6.js";
import { I as Info } from "./info-C8pkqVc3.js";
import { C as CircleCheckBig } from "./circle-check-big-CFdv2LYB.js";
import { C as Clock } from "./clock-CK0lijXI.js";
import { C as CreditCard } from "./credit-card-CmM-GSNN.js";
import { C as CircleAlert } from "./circle-alert-Bk1HXdMM.js";
import { B as Building2 } from "./building-2-BWHeSVWa.js";
import { C as CircleX } from "./circle-x-BNgZ-g8R.js";
import { S as ShoppingCart } from "./shopping-cart-Cmtrczoz.js";
import { T as TrendingUp } from "./trending-up-BFOZhwE5.js";
import "./chevron-left-DF0GBQc-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M17 7 7 17", key: "15tmo1" }],
  ["path", { d: "M17 17H7V7", key: "1org7z" }]
];
const ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode);
const QUICK_AMOUNTS = [100, 200, 500, 1e3];
const TX_PER_PAGE = 20;
function formatAmount(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function isRazorpayTx(tx) {
  var _a, _b;
  return tx.txType === TxType.TopUp && (((_a = tx.description) == null ? void 0 : _a.toLowerCase().includes("razorpay")) || ((_b = tx.description) == null ? void 0 : _b.toLowerCase().includes("rpay")));
}
function txBadge(tx) {
  const isRzp = isRazorpayTx(tx);
  switch (tx.txType) {
    case TxType.TopUp:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "w-3 h-3" }),
          "Top-Up"
        ] }),
        isRzp && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-blue-500/10 text-blue-700 border-blue-400/30 dark:text-blue-400 gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3 h-3" }),
          "Razorpay"
        ] })
      ] });
    case TxType.Earning:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-teal-500/15 text-teal-700 border-teal-500/30 dark:text-teal-400 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3" }),
        "Earning"
      ] });
    case TxType.Purchase:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-400 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3 h-3" }),
        "Purchase"
      ] });
    case TxType.Withdrawal:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-destructive/12 text-destructive border-destructive/25 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-3 h-3" }),
        "Withdrawal"
      ] });
    case TxType.ReferralBonus:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-purple-500/15 text-purple-700 border-purple-500/30 dark:text-purple-400 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-3 h-3" }),
        "Referral"
      ] });
    case TxType.FeaturedListing:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-400 gap-1 text-xs", children: "⭐ Featured" });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", children: "Unknown" });
  }
}
function payoutStatusBadge(req) {
  const status = req.payoutStatus;
  switch (status) {
    case PayoutStatus.pending:
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-400 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
        "Pending Approval"
      ] }) });
    case PayoutStatus.processing:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-400 gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-3 h-3" }),
          "Payment Processing"
        ] }),
        req.payoutScheduledAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
          "Scheduled: ",
          formatDate(req.payoutScheduledAt)
        ] })
      ] });
    case PayoutStatus.completed:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
          "Paid"
        ] }),
        req.payoutCompletedAt && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: formatDate(req.payoutCompletedAt) })
      ] });
    case PayoutStatus.failed:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-destructive/12 text-destructive border-destructive/25 gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3" }),
          "Failed"
        ] }),
        req.payoutFailureReason && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground line-clamp-1", children: req.payoutFailureReason }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Refunded to wallet" })
      ] });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", children: "Unknown" });
  }
}
function withdrawalStatusBadge(status) {
  switch (status) {
    case WithdrawalStatus.pending:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-400 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
        "Pending"
      ] });
    case WithdrawalStatus.approved:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
        "Approved"
      ] });
    case WithdrawalStatus.rejected:
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-destructive/12 text-destructive border-destructive/25 gap-1 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3" }),
        "Rejected"
      ] });
  }
}
function isCredit(txType) {
  return txType === TxType.TopUp || txType === TxType.Earning || txType === TxType.ReferralBonus;
}
function WalletSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 rounded-xl" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" })
  ] });
}
const EMPTY_BANK_FORM = {
  bankName: "",
  accountHolderName: "",
  accountNumber: "",
  confirmAccountNumber: "",
  ifscCode: ""
};
function WalletPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { actor, isLoading: actorLoading } = useBackend();
  const queryClient = useQueryClient();
  const [withdrawAmount, setWithdrawAmount] = reactExports.useState("");
  const [customTopUp, setCustomTopUp] = reactExports.useState("");
  const [isTopping, setIsTopping] = reactExports.useState(false);
  const [topUpLoadingIdx, setTopUpLoadingIdx] = reactExports.useState(null);
  const [isWithdrawing, setIsWithdrawing] = reactExports.useState(false);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = reactExports.useState(false);
  const [sessionConfirmed, setSessionConfirmed] = reactExports.useState(false);
  const [bankForm, setBankForm] = reactExports.useState(EMPTY_BANK_FORM);
  const [bankErrors, setBankErrors] = reactExports.useState({});
  const [txPage, setTxPage] = reactExports.useState(1);
  const sessionProcessedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!identity) navigate({ to: "/login" });
  }, [identity, navigate]);
  const {
    data: wallet,
    isLoading: walletLoading,
    refetch: refetchWallet
  } = useQuery({
    queryKey: ["wallet"],
    queryFn: async () => {
      if (!actor) throw new Error("Not ready");
      return actor.getMyWallet();
    },
    enabled: !!actor && !actorLoading
  });
  const { data: txPage_data, isLoading: txLoading } = useQuery({
    queryKey: ["transactions", txPage],
    queryFn: async () => {
      if (!actor) throw new Error("Not ready");
      const offset = (txPage - 1) * TX_PER_PAGE;
      return actor.getTransactionHistory(BigInt(offset), BigInt(TX_PER_PAGE));
    },
    enabled: !!actor && !actorLoading
  });
  const transactions = (txPage_data == null ? void 0 : txPage_data.items) ?? [];
  const txTotal = Number((txPage_data == null ? void 0 : txPage_data.total) ?? 0);
  const txTotalPages = Math.max(1, Math.ceil(txTotal / TX_PER_PAGE));
  const {
    data: withdrawalRequests = [],
    isLoading: withdrawalLoading,
    refetch: refetchWithdrawals
  } = useQuery({
    queryKey: ["myWithdrawals"],
    queryFn: async () => {
      if (!actor) throw new Error("Not ready");
      return actor.getMyWithdrawalRequests();
    },
    enabled: !!actor && !actorLoading
  });
  reactExports.useEffect(() => {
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
          ue.success(
            "Wallet top-up confirmed! Your balance has been updated."
          );
        } else {
          const errMsg = result.err;
          if (errMsg.toLowerCase().includes("already")) {
            ue.info("This top-up was already processed.");
          } else {
            ue.error(`Top-up failed: ${errMsg}`);
          }
        }
      } catch {
        ue.error(
          "Could not confirm top-up. Please contact support if funds were deducted."
        );
      }
    })();
  }, [actor, actorLoading, refetchWallet, queryClient]);
  const isLoading = walletLoading || actorLoading;
  async function handleStripeTopUp(amount, idx) {
    if (!actor || isTopping) return;
    if (amount < 100) {
      ue.error("Minimum top-up amount is ₹100.");
      return;
    }
    if (amount > 5e4) {
      ue.error("Maximum top-up amount is ₹50,000.");
      return;
    }
    setIsTopping(true);
    if (idx !== null) setTopUpLoadingIdx(idx);
    try {
      const result = await actor.createWalletTopUpSession(BigInt(amount));
      if (result.__kind__ === "ok") {
        window.location.href = result.ok.url;
      } else {
        ue.error(
          `Could not initiate payment: ${result.err}`
        );
      }
    } catch {
      ue.error("Payment setup failed. Please try again.");
    } finally {
      setIsTopping(false);
      setTopUpLoadingIdx(null);
    }
  }
  function validateBankForm() {
    const errors = {};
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
  function handleWithdrawRequest(e) {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (!amount || amount <= 0) {
      ue.error("Please enter a valid amount.");
      return;
    }
    const balance2 = wallet ? Number(wallet.balance) : 0;
    if (amount > balance2) {
      ue.error(`Insufficient balance. Available: ₹${balance2}`);
      return;
    }
    if (!validateBankForm()) {
      ue.error("Please fill in all bank account details correctly.");
      return;
    }
    setShowWithdrawConfirm(true);
  }
  async function confirmWithdrawal() {
    if (!actor || isWithdrawing) return;
    const amount = Number(withdrawAmount);
    setIsWithdrawing(true);
    setShowWithdrawConfirm(false);
    const bankDetails = {
      bankName: bankForm.bankName.trim(),
      accountHolderName: bankForm.accountHolderName.trim(),
      accountNumber: bankForm.accountNumber.trim(),
      ifscCode: bankForm.ifscCode.trim()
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
        ue.success("Withdrawal request submitted — pending admin approval.");
      } else {
        ue.error(
          `Withdrawal failed: ${result.err}`
        );
      }
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Withdrawal request failed."
      );
    } finally {
      setIsWithdrawing(false);
    }
  }
  if (!identity) return null;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(WalletSkeleton, {});
  const balance = wallet ? Number(wallet.balance) : 0;
  const pendingAmount = withdrawalRequests.filter((r) => r.status === WithdrawalStatus.pending).reduce((sum, r) => sum + Number(r.amount), 0);
  const sorted = [...transactions].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp)
  );
  const sortedWithdrawals = [...withdrawalRequests].sort(
    (a, b) => Number(b.requestedAt) - Number(a.requestedAt)
  );
  const withdrawAmt = Number(withdrawAmount);
  const feeAmount = withdrawAmt > 0 ? Math.ceil(withdrawAmt * 0.05) : 0;
  const payoutAmount = withdrawAmt > 0 ? withdrawAmt - feeAmount : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3",
        "data-ocid": "wallet-info-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 text-primary mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/80 leading-relaxed", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Secure Payments:" }),
            " ",
            "Top-ups are processed via Stripe or Razorpay secure checkout. Withdrawals are reviewed and processed within",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "2–5 business days" }),
            " after admin approval. A ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "5% platform fee" }),
            " is deducted at the time of withdrawal approval."
          ] })
        ]
      }
    ),
    sessionConfirmed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-emerald-700 dark:text-emerald-400", children: "Payment confirmed! Your wallet balance has been updated." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative rounded-2xl overflow-hidden p-8 text-white shadow-lg",
        style: {
          background: "linear-gradient(135deg, oklch(0.45 0.18 265) 0%, oklch(0.38 0.2 290) 50%, oklch(0.48 0.18 310) 100%)"
        },
        "data-ocid": "wallet-balance-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-10 -right-10 w-48 h-48 rounded-full border border-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-4 -right-4 w-32 h-32 rounded-full border border-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-8 -left-8 w-40 h-40 rounded-full border border-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-white/70 text-sm font-medium mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4" }),
              "My Wallet Balance"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-8 h-8 text-white/80 mb-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-6xl font-display font-bold tracking-tight", children: balance.toLocaleString("en-IN") })
            ] }),
            pendingAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-white/60 text-xs mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
              "₹",
              pendingAmount.toLocaleString("en-IN"),
              " locked in pending withdrawal"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-white/60 text-xs mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
              wallet ? `Updated ${formatDate(wallet.lastUpdated)}` : "No updates yet"
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", "data-ocid": "wallet-topup-section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "w-4 h-4 text-emerald-600" }),
          "Add Money"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Choose a preset amount or enter a custom amount to top up via Stripe:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: QUICK_AMOUNTS.map((amt, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "font-semibold hover:bg-emerald-500/10 hover:border-emerald-500/40 hover:text-emerald-700 transition-smooth",
              onClick: () => handleStripeTopUp(amt, idx),
              disabled: isTopping,
              "data-ocid": `wallet-topup-btn-${amt}`,
              children: topUpLoadingIdx === idx ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse text-xs", children: "Redirecting…" }) : `₹${amt}`
            },
            amt
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "custom-topup",
                className: "text-xs text-muted-foreground",
                children: "Custom amount (₹100 – ₹50,000)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "custom-topup",
                    type: "number",
                    min: 100,
                    max: 5e4,
                    step: 1,
                    value: customTopUp,
                    onChange: (e) => setCustomTopUp(e.target.value),
                    placeholder: "Enter amount",
                    className: "pl-8 h-9 text-sm",
                    "data-ocid": "wallet-topup-custom-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  className: "bg-primary hover:bg-primary/90 h-9",
                  onClick: () => handleStripeTopUp(Number(customTopUp), null),
                  disabled: isTopping || !customTopUp || Number(customTopUp) < 100,
                  "data-ocid": "wallet-topup-custom-btn",
                  children: isTopping && !topUpLoadingIdx ? "…" : "Pay"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3 h-3" }),
            "Powered by Stripe — all cards, UPI, net banking accepted"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", "data-ocid": "wallet-withdraw-section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4 text-destructive" }),
          "Request Withdrawal"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleWithdrawRequest, className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/50 border border-border/60 px-3 py-2.5 text-xs text-muted-foreground space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 font-medium text-foreground/70", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5" }),
              "Admin approval required"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "5% platform fee is deducted upon approval. You receive 95% of the requested amount." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "withdraw-amount", className: "text-sm", children: [
              "Amount (available: ",
              formatAmount((wallet == null ? void 0 : wallet.balance) ?? 0n),
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "withdraw-amount",
                  type: "number",
                  min: 1,
                  max: balance,
                  step: 1,
                  value: withdrawAmount,
                  onChange: (e) => setWithdrawAmount(e.target.value),
                  placeholder: "Enter amount",
                  className: "pl-9",
                  "data-ocid": "wallet-withdraw-input"
                }
              )
            ] }),
            withdrawAmount && withdrawAmt > balance && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-destructive text-xs mt-1", children: [
              "Amount exceeds available balance (₹",
              balance,
              ")"
            ] }),
            withdrawAmount && withdrawAmt > 0 && withdrawAmt <= balance && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mt-1", children: [
              "You will receive approx. ₹",
              payoutAmount.toLocaleString("en-IN"),
              " after 5% fee"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Bank Account Details" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bank-name", className: "text-xs", children: "Bank Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "bank-name",
                    placeholder: "e.g. State Bank of India",
                    value: bankForm.bankName,
                    onChange: (e) => {
                      setBankForm((f) => ({
                        ...f,
                        bankName: e.target.value
                      }));
                      setBankErrors((e2) => ({ ...e2, bankName: void 0 }));
                    },
                    className: bankErrors.bankName ? "border-destructive" : "",
                    "data-ocid": "bank-name-input"
                  }
                ),
                bankErrors.bankName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: bankErrors.bankName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "account-holder", className: "text-xs", children: "Account Holder Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "account-holder",
                    placeholder: "Full name as per bank",
                    value: bankForm.accountHolderName,
                    onChange: (e) => {
                      setBankForm((f) => ({
                        ...f,
                        accountHolderName: e.target.value
                      }));
                      setBankErrors((e2) => ({
                        ...e2,
                        accountHolderName: void 0
                      }));
                    },
                    className: bankErrors.accountHolderName ? "border-destructive" : "",
                    "data-ocid": "account-holder-input"
                  }
                ),
                bankErrors.accountHolderName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: bankErrors.accountHolderName })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "account-number", className: "text-xs", children: "Account Number *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "account-number",
                    type: "text",
                    inputMode: "numeric",
                    placeholder: "Enter account number",
                    value: bankForm.accountNumber,
                    onChange: (e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setBankForm((f) => ({ ...f, accountNumber: val }));
                      setBankErrors((e2) => ({
                        ...e2,
                        accountNumber: void 0
                      }));
                    },
                    className: bankErrors.accountNumber ? "border-destructive" : "",
                    "data-ocid": "account-number-input"
                  }
                ),
                bankErrors.accountNumber && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: bankErrors.accountNumber })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "confirm-account-number", className: "text-xs", children: "Confirm Account Number *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "confirm-account-number",
                    type: "text",
                    inputMode: "numeric",
                    placeholder: "Re-enter account number",
                    value: bankForm.confirmAccountNumber,
                    onChange: (e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setBankForm((f) => ({
                        ...f,
                        confirmAccountNumber: val
                      }));
                      setBankErrors((e2) => ({
                        ...e2,
                        confirmAccountNumber: void 0
                      }));
                    },
                    className: bankErrors.confirmAccountNumber ? "border-destructive" : "",
                    "data-ocid": "confirm-account-number-input"
                  }
                ),
                bankErrors.confirmAccountNumber && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: bankErrors.confirmAccountNumber })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ifsc-code", className: "text-xs", children: "IFSC Code *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "ifsc-code",
                  placeholder: "e.g. SBIN0001234",
                  value: bankForm.ifscCode,
                  onChange: (e) => {
                    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 11);
                    setBankForm((f) => ({ ...f, ifscCode: val }));
                    setBankErrors((e2) => ({ ...e2, ifscCode: void 0 }));
                  },
                  className: `font-mono uppercase ${bankErrors.ifscCode ? "border-destructive" : ""}`,
                  "data-ocid": "ifsc-code-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Format: SBIN0001234 (4 letters + 0 + 6 alphanumeric)" }),
              bankErrors.ifscCode && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: bankErrors.ifscCode })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              className: "w-full",
              variant: "destructive",
              disabled: isWithdrawing || !withdrawAmount || withdrawAmt <= 0 || withdrawAmt > balance,
              "data-ocid": "wallet-withdraw-submit",
              children: isWithdrawing ? "Submitting…" : "Request Withdrawal"
            }
          )
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", "data-ocid": "wallet-withdrawal-requests", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4 text-primary" }),
        "Withdrawal Requests"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: withdrawalLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["w1", "w2", "w3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, k)) }) : sortedWithdrawals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-10 text-center",
          "data-ocid": "withdrawals-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-5 h-5 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "No withdrawal requests yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Your withdrawal history will appear here." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[680px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border text-muted-foreground text-xs uppercase tracking-wide", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-medium", children: "Date Requested" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-right font-medium", children: "Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-center font-medium", children: "Admin Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-center font-medium", children: "Payout Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-medium", children: "Bank" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-right font-medium", children: "Final Payout" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sortedWithdrawals.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: `border-b border-border/50 hover:bg-muted/40 transition-colors ${i % 2 === 0 ? "" : "bg-muted/20"}`,
            "data-ocid": `withdrawal-row-${i}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-muted-foreground text-xs whitespace-nowrap", children: formatDate(req.requestedAt) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-semibold tabular-nums", children: formatAmount(req.amount) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-center", children: withdrawalStatusBadge(req.status) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-center", children: payoutStatusBadge(req) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-xs text-muted-foreground", children: req.bankAccountDetails ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: req.bankAccountDetails.bankName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono", children: [
                  "…",
                  req.bankAccountDetails.accountNumber.slice(-4)
                ] })
              ] }) : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right font-semibold tabular-nums text-emerald-700 dark:text-emerald-400", children: req.finalPayout != null ? formatAmount(req.finalPayout) : req.status === WithdrawalStatus.rejected ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive text-xs", children: "Rejected" }) : "—" })
            ]
          },
          String(req.id)
        )) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", "data-ocid": "wallet-transactions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-4 h-4 text-primary" }),
          "Transaction History"
        ] }),
        txTotal > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground bg-muted/50 rounded-full px-2.5 py-0.5", children: [
          txTotal,
          " transactions"
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["sk1", "sk2", "sk3", "sk4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-12 text-center",
          "data-ocid": "wallet-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-6 h-6 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: "No transactions yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Add money or purchase a note to see your history here." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[500px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border text-muted-foreground text-xs uppercase tracking-wide", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-medium", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-medium", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-medium", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-right font-medium", children: "Amount" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: `border-b border-border/50 hover:bg-muted/40 transition-colors ${i % 2 === 0 ? "" : "bg-muted/20"}`,
              "data-ocid": `wallet-tx-row-${i}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-muted-foreground text-xs whitespace-nowrap", children: formatDate(tx.timestamp) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3", children: txBadge(tx) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-foreground max-w-[180px] truncate", children: tx.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "td",
                  {
                    className: `py-3 px-3 text-right font-semibold tabular-nums ${isCredit(tx.txType) ? "text-emerald-700 dark:text-emerald-400" : "text-destructive"}`,
                    children: [
                      isCredit(tx.txType) ? "+" : "−",
                      formatAmount(tx.amount)
                    ]
                  }
                )
              ]
            },
            String(tx.id)
          )) })
        ] }) }),
        txTotalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          PaginationControls,
          {
            currentPage: txPage,
            totalPages: txTotalPages,
            onPageChange: (p) => {
              setTxPage(p);
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
            className: "mt-4"
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showWithdrawConfirm, onOpenChange: setShowWithdrawConfirm, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "withdraw-confirm-modal", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-5 h-5 text-destructive" }),
          "Confirm Withdrawal Request"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { className: "pt-1", children: "Please review the details before submitting your withdrawal request." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/50 border border-border p-4 space-y-2.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Requested amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
              "₹",
              withdrawAmt.toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Platform fee (5%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-destructive", children: [
              "− ₹",
              feeAmount.toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-2 flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "You will receive (approx.)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-emerald-700 dark:text-emerald-400", children: [
              "₹",
              payoutAmount.toLocaleString("en-IN")
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/30 border border-border p-3 text-xs space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-3.5 h-3.5 text-primary" }),
            "Bank Account"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
            bankForm.bankName,
            " — ",
            bankForm.accountHolderName
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-muted-foreground", children: [
            "Account: …",
            bankForm.accountNumber.slice(-4),
            "  |  IFSC:",
            " ",
            bankForm.ifscCode
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 text-xs text-muted-foreground rounded-lg bg-amber-500/8 border border-amber-500/20 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Your request will be reviewed by the admin. Funds are transferred within ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "2–5 business days" }),
            " after approval."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setShowWithdrawConfirm(false),
            "data-ocid": "withdraw-cancel-btn",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "destructive",
            onClick: confirmWithdrawal,
            disabled: isWithdrawing,
            "data-ocid": "withdraw-confirm-btn",
            children: isWithdrawing ? "Submitting…" : "Submit Request"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  WalletPage
};
