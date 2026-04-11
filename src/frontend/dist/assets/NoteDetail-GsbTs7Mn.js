import { g as createLucideIcon, u as useBackend, r as reactExports, j as jsxRuntimeExports, X, S as ShieldCheck, B as Button, M as LoaderCircle, Y as useParams, p as useNavigate, z as useInternetIdentity, e as useQuery, f as LoadingSkeleton, a as BookOpen, y as Separator, b as Lock, J as ue, Z as Wallet, A as useQueryClient, D as useMutation, H as Skeleton, L as Link, T as Tag, q as Input } from "./index-ND3BQj-c.js";
import { E as EmptyState } from "./EmptyState-E_xk-ULt.js";
import { E as ExamBadge } from "./ExamBadge-DWxeoPYp.js";
import { P as PriceTag } from "./PriceTag-Dz51qlgd.js";
import { C as CreditCard } from "./credit-card-CmM-GSNN.js";
import { S as SubjectBadge } from "./SubjectBadge-DrIi7hYZ.js";
import { S as SellerTrustBadge, A as Award } from "./TrustBadge-Bjtb2deT.js";
import { B as Badge } from "./badge-u0iYKme4.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-jq2mZNtg.js";
import { T as Textarea } from "./textarea-BAaK8trJ.js";
import { A as ArrowLeft } from "./arrow-left-Cu4QtR54.js";
import { U as Users } from "./users-D1cT9qXI.js";
import { S as Star } from "./star-BPDByswT.js";
import { E as Eye } from "./eye-B-pemwe0.js";
import { S as ShoppingCart } from "./shopping-cart-Cmtrczoz.js";
import { E as EyeOff } from "./eye-off-DmZQbWF2.js";
import { M as MessageSquare } from "./message-square-mV4YNkVu.js";
import { C as Clock } from "./clock-CK0lijXI.js";
import "./circle-alert-Bk1HXdMM.js";
import "./types-CKl132l6.js";
import "./user-check-xbgl0bgM.js";
import "./shield-IzpjypLe.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", key: "i9b6wo" }],
  ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }]
];
const Flag = createLucideIcon("flag", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
];
const Timer = createLucideIcon("timer", __iconNode);
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}
function RazorpayCheckout({
  noteId,
  noteTitle,
  amount,
  onSuccess,
  onClose
}) {
  const { actor } = useBackend();
  const [state, setState] = reactExports.useState({ status: "idle" });
  const onSuccessRef = reactExports.useRef(onSuccess);
  onSuccessRef.current = onSuccess;
  reactExports.useEffect(() => {
    handlePay();
  }, []);
  const handlePay = reactExports.useCallback(async () => {
    if (!actor) {
      setState({ status: "error", message: "Not connected. Please log in." });
      return;
    }
    try {
      setState({ status: "loading-script" });
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setState({
          status: "error",
          message: "Failed to load payment gateway. Check your connection."
        });
        return;
      }
      setState({ status: "creating-order" });
      const order = await actor.createRazorpayOrder(noteId);
      setState({ status: "opening-checkout" });
      const rzpKeyId = "";
      if (!rzpKeyId) {
        setState({
          status: "error",
          message: "Payment gateway is not configured. Please contact support."
        });
        return;
      }
      await new Promise((resolve, reject) => {
        const rzp = new window.Razorpay({
          key: rzpKeyId,
          amount: Number(order.amount),
          currency: order.currency,
          name: "Notes4study",
          description: noteTitle,
          order_id: order.orderId,
          modal: {
            ondismiss: () => reject(new Error("dismissed"))
          },
          theme: { color: "#4f46e5" },
          handler: async (response) => {
            setState({ status: "verifying" });
            try {
              const verified = await actor.verifyRazorpayPayment(
                response.razorpay_order_id,
                response.razorpay_payment_id,
                response.razorpay_signature
              );
              if (verified) {
                setState({ status: "success" });
                setTimeout(() => onSuccessRef.current(), 1200);
                resolve();
              } else {
                reject(new Error("Payment verification failed."));
              }
            } catch {
              reject(new Error("Verification error. Contact support."));
            }
          },
          prefill: {},
          config: {
            display: {
              blocks: {
                banks: {
                  name: "Pay via UPI, Cards, Net Banking",
                  instruments: [
                    { method: "upi" },
                    { method: "card" },
                    { method: "netbanking" },
                    {
                      method: "wallet",
                      wallets: ["paytm", "phonepe", "googlepay"]
                    }
                  ]
                }
              },
              sequence: ["block.banks"],
              preferences: { show_default_blocks: false }
            }
          }
        });
        rzp.open();
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Payment failed. Try again.";
      if (msg !== "dismissed") {
        setState({ status: "error", message: msg });
      } else {
        onClose();
      }
    }
  }, [actor, noteId, noteTitle, onClose]);
  const amountRs = Number(amount) / 100;
  const isLoading = [
    "loading-script",
    "creating-order",
    "opening-checkout",
    "verifying"
  ].includes(state.status);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "dialog",
    {
      open: true,
      className: "razorpay-modal",
      "aria-label": "Razorpay Payment",
      "data-ocid": "razorpay-checkout",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "razorpay-modal-content", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "razorpay-header mb-0", children: "Secure Payment" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "rounded-md p-1 text-muted-foreground hover:bg-muted transition-smooth",
              "aria-label": "Close payment",
              "data-ocid": "razorpay-close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "razorpay-form-group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "razorpay-label", children: "Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium line-clamp-2", children: noteTitle })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "razorpay-form-group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "razorpay-label", children: "Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-display font-bold text-primary", children: [
            "₹",
            amountRs
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4 text-xs text-muted-foreground bg-muted/40 rounded-md p-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-secondary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Secured by Razorpay — UPI, Cards, Net Banking, Paytm, PhonePe, Google Pay" })
        ] }),
        state.status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-md bg-destructive/10 border border-destructive/30 px-3 py-2 text-sm text-destructive", children: state.message }),
        state.status === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 rounded-md bg-secondary/10 border border-secondary/30 px-3 py-2 text-sm text-secondary font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
          "Payment successful! Opening your notes…"
        ] }),
        state.status === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "razorpay-button-pay",
            onClick: handlePay,
            "data-ocid": "razorpay-retry",
            children: "Retry Payment"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "razorpay-button-pay",
            disabled: isLoading || state.status === "success",
            onClick: handlePay,
            "data-ocid": "razorpay-pay-btn",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
              state.status === "verifying" ? "Verifying…" : "Opening Razorpay…"
            ] }) : state.status === "success" ? "Payment Confirmed!" : `Pay ₹${amountRs}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "razorpay-button-cancel",
            onClick: onClose,
            "data-ocid": "razorpay-cancel",
            children: "Cancel"
          }
        )
      ] })
    }
  );
}
const STAR_IDS = ["s1", "s2", "s3", "s4", "s5"];
function StarDisplay({
  score,
  size = "sm"
}) {
  const cls = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: STAR_IDS.map((sid, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      className: `${cls} ${i < score ? "fill-accent text-accent" : "text-muted-foreground/30"}`
    },
    sid
  )) });
}
function RatingHeader({
  average,
  count
}) {
  if (count === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { score: 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "No reviews yet" })
    ] });
  const display = average !== null ? average.toFixed(1) : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { score: average !== null ? Math.round(average) : 0 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground", children: [
      display,
      "/5"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
      "(",
      count,
      " ",
      count === 1 ? "review" : "reviews",
      ")"
    ] })
  ] });
}
function StarPicker({
  value,
  onChange
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex items-center gap-1 border-none p-0 m-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Star rating selector" }),
    [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "aria-label": `${n} star${n > 1 ? "s" : ""}`,
        onClick: () => onChange(n),
        onMouseEnter: () => setHovered(n),
        onMouseLeave: () => setHovered(0),
        className: "p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
        "data-ocid": `rating-star-${n}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Star,
          {
            className: `w-7 h-7 transition-colors ${n <= (hovered || value) ? "fill-accent text-accent" : "text-muted-foreground/30 hover:text-accent/50"}`
          }
        )
      },
      n
    )),
    value > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-sm font-medium text-muted-foreground", children: ["", "Poor", "Fair", "Good", "Great", "Excellent"][value] })
  ] });
}
function RatingWidget({
  noteId,
  canView,
  hasRated,
  userRatingScore,
  isLoggedIn
}) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const [score, setScore] = reactExports.useState(0);
  const [review, setReview] = reactExports.useState("");
  const createRating = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.createRating({ noteId, score: BigInt(score), review });
    },
    onSuccess: () => {
      ue.success("Rating submitted! Thank you for your feedback.");
      queryClient.invalidateQueries({
        queryKey: ["ratings", noteId.toString()]
      });
      queryClient.invalidateQueries({
        queryKey: ["avg-rating", noteId.toString()]
      });
      queryClient.invalidateQueries({
        queryKey: ["has-rated", noteId.toString()]
      });
    },
    onError: () => ue.error("Failed to submit rating. Please try again.")
  });
  if (!isLoggedIn)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/20 p-4 text-center text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 mx-auto mb-1.5 text-muted-foreground/60" }),
      "Sign in to leave a review"
    ] });
  if (!canView)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-muted/20 p-4 flex items-center gap-2.5 text-sm text-muted-foreground",
        "data-ocid": "rating-not-purchased",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4 flex-shrink-0 text-muted-foreground/60" }),
          "Purchase this note to leave a review"
        ]
      }
    );
  if (hasRated)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-secondary/20 bg-secondary/5 p-4 flex items-center gap-3",
        "data-ocid": "rating-already-rated",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-5 h-5 text-secondary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
              "You rated this note ",
              userRatingScore ?? "?",
              " star",
              userRatingScore !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Thanks for your feedback!" })
          ] })
        ]
      }
    );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card p-5 space-y-4",
      "data-ocid": "rating-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4 text-primary" }),
          "Write a Review"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Your rating" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarPicker, { value: score, onChange: setScore })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Review (optional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              placeholder: "Share your experience with this note — quality, clarity, usefulness…",
              value: review,
              onChange: (e) => setReview(e.target.value),
              rows: 3,
              className: "resize-none text-sm",
              "data-ocid": "rating-review-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
            disabled: score === 0 || createRating.isPending,
            onClick: () => createRating.mutate(),
            "data-ocid": "rating-submit",
            children: createRating.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" }),
              "Submitting…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 mr-1.5" }),
              "Submit Review"
            ] })
          }
        ),
        score === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center -mt-2", children: "Select a star rating to submit" })
      ]
    }
  );
}
function ReviewList({
  ratings,
  isLoading
}) {
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border p-4 space-y-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" })
        ]
      },
      n
    )) });
  if (ratings.length === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-dashed border-border p-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-8 h-8 text-muted-foreground/30 mx-auto mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No reviews yet. Be the first to review!" })
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "reviews-list", children: ratings.map((r) => {
    const raterShort = r.raterId.toText().slice(0, 6);
    const date = new Date(
      Number(r.createdAt / 1000000n)
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border border-border bg-card p-4 space-y-2",
        "data-ocid": "review-item",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary font-mono", children: raterShort.slice(0, 2).toUpperCase() }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground", children: [
                raterShort,
                "…"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { score: Number(r.score), size: "sm" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: date })
            ] })
          ] }),
          r.review.trim() && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: r.review })
        ]
      },
      r.id.toString()
    );
  }) });
}
function WatermarkPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative rounded-xl border border-border bg-muted/20 overflow-hidden",
      style: { userSelect: "none", WebkitUserSelect: "none" },
      "aria-label": "Blurred note preview — purchase to access full content",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "p-5 space-y-2.5 filter blur-sm pointer-events-none",
            "aria-hidden": true,
            children: [
              [80, 95, 70, 90, 60, 85, 75, 50, 88, 65].map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-2.5 rounded-full bg-foreground/20",
                  style: { width: `${w}%` }
                },
                `preview-line-${w}`
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 h-px bg-border" }),
              [55, 90, 70, 80, 45, 95, 60].map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-2.5 rounded-full bg-foreground/20",
                  style: { width: `${w}%` }
                },
                `preview-line2-${w}`
              ))
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-background/60 backdrop-blur-[2px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl px-5 py-4 flex flex-col items-center gap-2 shadow-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Preview Locked" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center max-w-[180px]", children: "Purchase this note to unlock the full content" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 flex items-center justify-center pointer-events-none select-none",
              "aria-hidden": true,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-display font-black text-primary/5 rotate-[-35deg] whitespace-nowrap uppercase tracking-widest", children: "Notes4study" })
            }
          )
        ] })
      ]
    }
  );
}
function CouponSection({
  noteId,
  couponCode,
  setCouponCode,
  couponResult,
  setCouponResult,
  originalPrice
}) {
  const { actor } = useBackend();
  const [isValidating, setIsValidating] = reactExports.useState(false);
  async function handleApply() {
    if (!actor || !couponCode.trim()) return;
    setIsValidating(true);
    try {
      const result = await actor.validateCoupon(
        couponCode.trim().toUpperCase(),
        noteId
      );
      setCouponResult(result);
      if (!result.valid) ue.error(result.message || "Invalid coupon code");
      else
        ue.success(`Coupon applied! ${Number(result.discountPercent)}% off`);
    } catch {
      ue.error("Failed to validate coupon");
      setCouponResult(null);
    } finally {
      setIsValidating(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-3.5 h-3.5" }),
      "Coupon Code"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Enter coupon code",
          value: couponCode,
          onChange: (e) => {
            setCouponCode(e.target.value.toUpperCase());
            if (couponResult) setCouponResult(null);
          },
          className: "h-9 text-sm uppercase font-mono",
          "data-ocid": "coupon-input"
        }
      ),
      (couponResult == null ? void 0 : couponResult.valid) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "h-9 px-3 text-xs text-destructive border-destructive/40 hover:bg-destructive/10",
          onClick: () => {
            setCouponCode("");
            setCouponResult(null);
          },
          children: "Clear"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "sm",
          variant: "outline",
          className: "h-9 px-3 text-xs",
          onClick: handleApply,
          disabled: isValidating || !couponCode.trim(),
          "data-ocid": "coupon-apply-btn",
          children: isValidating ? "…" : "Apply"
        }
      )
    ] }),
    couponResult && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `flex items-center gap-2 text-xs rounded-lg px-2.5 py-1.5 ${couponResult.valid ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400" : "bg-destructive/10 border border-destructive/20 text-destructive"}`,
        children: couponResult.valid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-3.5 h-3.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            Number(couponResult.discountPercent),
            "% off applied!",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "line-through opacity-60", children: [
              "₹",
              Number(originalPrice)
            ] }),
            " ",
            "→",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold", children: [
              "₹",
              Number(couponResult.finalPrice)
            ] })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "✗" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: couponResult.message })
        ] })
      }
    )
  ] });
}
function CheckoutModal({
  open,
  onClose,
  noteId,
  noteTitle,
  noteSubject,
  price,
  onPurchaseSuccess,
  walletBalance
}) {
  const { actor } = useBackend();
  const [isProcessing, setIsProcessing] = reactExports.useState(false);
  const [couponCode, setCouponCode] = reactExports.useState("");
  const [couponResult, setCouponResult] = reactExports.useState(null);
  const effectivePrice = (couponResult == null ? void 0 : couponResult.valid) ? couponResult.finalPrice : price;
  const hasEnoughBalance = walletBalance >= effectivePrice;
  async function handleConfirmPurchase() {
    if (!actor) return;
    setIsProcessing(true);
    try {
      const result = (couponResult == null ? void 0 : couponResult.valid) && couponCode ? await actor.purchaseWithCoupon(
        noteId,
        couponCode.trim().toUpperCase()
      ) : await actor.purchaseNote(noteId);
      if (result.__kind__ === "ok") {
        ue.success("Purchase successful! You can now access this note.");
        onPurchaseSuccess();
        onClose();
      } else if (result.__kind__ === "alreadyPurchased") {
        ue.info("You already own this note.");
        onPurchaseSuccess();
        onClose();
      } else if (result.__kind__ === "noteNotFound") {
        ue.error("Note not found.");
      } else if (result.__kind__ === "notApproved") {
        ue.error("This note is not yet approved for purchase.");
      } else if (result.__kind__ === "insufficientBalance") {
        ue.error(
          "Insufficient wallet balance. Please top up your wallet first."
        );
      } else if (result.__kind__ === "selfPurchase") {
        ue.error("You cannot purchase your own note.");
      } else if (result.__kind__ === "couponInvalid") {
        ue.error(`Coupon error: ${result.couponInvalid}`);
        setCouponResult(null);
        setCouponCode("");
      }
    } catch {
      ue.error("Purchase failed. Please try again.");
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", "data-ocid": "checkout-modal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Order Summary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-muted/20 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-snug line-clamp-2", children: noteTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: noteSubject })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${hasEnoughBalance ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400" : "bg-destructive/10 border border-destructive/20 text-destructive"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3.5 h-3.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Wallet balance:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold", children: [
                "₹",
                Number(walletBalance).toLocaleString("en-IN")
              ] }),
              !hasEnoughBalance && " — insufficient"
            ] }),
            !hasEnoughBalance && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/wallet",
                className: "ml-auto underline text-primary font-medium text-xs whitespace-nowrap",
                children: "Top Up →"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CouponSection,
        {
          noteId,
          couponCode,
          setCouponCode,
          couponResult,
          setCouponResult,
          originalPrice: price
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Note price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: (couponResult == null ? void 0 : couponResult.valid) ? "line-through text-muted-foreground" : "text-foreground",
              children: [
                "₹",
                Number(price)
              ]
            }
          )
        ] }),
        (couponResult == null ? void 0 : couponResult.valid) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-emerald-600 dark:text-emerald-400", children: [
            "Discount (",
            Number(couponResult.discountPercent),
            "%)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-emerald-600 dark:text-emerald-400 font-semibold", children: [
            "− ₹",
            Number(price) - Number(couponResult.finalPrice)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg text-primary", children: [
            "₹",
            Number(effectivePrice)
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-secondary/10 border border-secondary/20 p-3 space-y-1.5", children: [
        { icon: Wallet, text: "Paid from your Notes4study wallet" },
        { icon: Lock, text: "Instant access after payment" },
        { icon: EyeOff, text: "Protected, view-only access" }
      ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 text-xs text-foreground/80",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-secondary flex-shrink-0" }),
            text
          ]
        },
        text
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            className: "flex-1",
            onClick: handleClose,
            disabled: isProcessing,
            "data-ocid": "checkout-cancel",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold",
            onClick: handleConfirmPurchase,
            disabled: isProcessing || !hasEnoughBalance,
            "data-ocid": "checkout-confirm",
            children: isProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground animate-spin" }),
              "Processing…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4 mr-1.5" }),
              "Pay ₹",
              Number(effectivePrice)
            ] })
          }
        )
      ] })
    ] })
  ] }) });
}
function PreviewButton({
  noteId,
  onPreviewStarted
}) {
  const { actor } = useBackend();
  const [isStarting, setIsStarting] = reactExports.useState(false);
  const { data: existingSession } = useQuery({
    queryKey: ["preview-session", noteId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNotePreviewSession(noteId);
    },
    enabled: !!actor
  });
  const hasActivePreview = existingSession && !existingSession.isExpired;
  async function handleStartPreview() {
    if (!actor) {
      ue.error("Please sign in to preview this note.");
      return;
    }
    setIsStarting(true);
    try {
      await actor.startNotePreview(noteId);
      onPreviewStarted();
    } catch {
      ue.error("Could not start preview. Please try again.");
    } finally {
      setIsStarting(false);
    }
  }
  if (hasActivePreview) {
    const expiresAt = Number(existingSession.expiresAt / 1000000n);
    const minsLeft = Math.max(0, Math.ceil((expiresAt - Date.now()) / 6e4));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        className: "w-full border-primary/40 text-primary hover:bg-primary/5 font-medium",
        onClick: onPreviewStarted,
        "data-ocid": "note-detail-resume-preview",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "w-4 h-4 mr-2" }),
          "Resume Preview (",
          minsLeft,
          "m left)"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Button,
    {
      variant: "outline",
      className: "w-full border-primary/40 text-primary hover:bg-primary/5 font-medium",
      onClick: handleStartPreview,
      disabled: isStarting,
      "data-ocid": "note-detail-preview",
      children: isStarting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 rounded-full border-2 border-primary/30 border-t-primary animate-spin" }),
        "Starting…"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 mr-2" }),
        "Preview 5 min — Check Before Buying"
      ] })
    }
  );
}
function NoteDetailPage() {
  var _a;
  const { id } = useParams({ from: "/note/$id" });
  const navigate = useNavigate();
  const { actor, isLoading: actorLoading } = useBackend();
  const { identity } = useInternetIdentity();
  const noteId = BigInt(id);
  const [checkoutOpen, setCheckoutOpen] = reactExports.useState(false);
  const [razorpayOpen, setRazorpayOpen] = reactExports.useState(false);
  const [purchased, setPurchased] = reactExports.useState(false);
  const { data: note, isLoading } = useQuery({
    queryKey: ["note", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNoteById(noteId);
    },
    enabled: !!actor && !actorLoading
  });
  const { data: canViewRaw, refetch: refetchCanView } = useQuery({
    queryKey: ["can-view", id],
    queryFn: async () => {
      if (!actor) return false;
      return actor.canViewNote(noteId);
    },
    enabled: !!actor && !actorLoading
  });
  const canView = canViewRaw || purchased;
  const { data: walletData } = useQuery({
    queryKey: ["wallet"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyWallet();
    },
    enabled: !!actor && !actorLoading && !!identity
  });
  const walletBalance = (walletData == null ? void 0 : walletData.balance) ?? 0n;
  const { data: ratings, isLoading: ratingsLoading } = useQuery({
    queryKey: ["ratings", id],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRatingsForNote(noteId);
    },
    enabled: !!actor && !actorLoading
  });
  const { data: averageRatingRaw } = useQuery({
    queryKey: ["avg-rating", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAverageRating(noteId);
    },
    enabled: !!actor && !actorLoading
  });
  const { data: hasRated } = useQuery({
    queryKey: ["has-rated", id],
    queryFn: async () => {
      if (!actor || !identity) return false;
      const callerPrincipal = identity.getPrincipal().toText();
      const allRatings = await actor.getRatingsForNote(noteId);
      return allRatings.some((r) => r.raterId.toText() === callerPrincipal);
    },
    enabled: !!actor && !actorLoading
  });
  const { data: sellerReputation } = useQuery({
    queryKey: ["seller-reputation", (_a = note == null ? void 0 : note.sellerId) == null ? void 0 : _a.toText()],
    queryFn: async () => {
      if (!actor || !note) return null;
      return actor.getSellerTrust(note.sellerId);
    },
    enabled: !!actor && !actorLoading && !!note
  });
  function handlePurchaseSuccess() {
    setPurchased(true);
    void refetchCanView();
  }
  function handlePreviewStarted() {
    navigate({
      to: "/viewer/$id",
      params: { id },
      search: { preview: "true" }
    });
  }
  if (actorLoading || isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 max-w-3xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "detail" }) });
  if (!note)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: "error",
        title: "Note not found",
        description: "This note may have been removed or is no longer available.",
        actionLabel: "Back to Marketplace",
        onAction: () => navigate({ to: "/marketplace" })
      }
    ) });
  const ratingsList = (ratings ?? []).map((r) => ({
    id: r.id,
    noteId: r.noteId,
    raterId: r.raterId,
    score: r.score,
    review: r.review,
    createdAt: r.createdAt
  }));
  let averageRating = null;
  if (averageRatingRaw !== null && averageRatingRaw !== void 0) {
    const raw = Number(averageRatingRaw);
    averageRating = raw > 5 ? raw / 10 : raw;
  }
  const reviewCount = ratingsList.length;
  const userAlreadyRated = hasRated === true;
  const callerText = identity == null ? void 0 : identity.getPrincipal().toText();
  const userOwnRating = callerText ? ratingsList.find((r) => r.raterId.toText() === callerText) : void 0;
  const userRatingScore = userAlreadyRated ? Number((userOwnRating == null ? void 0 : userOwnRating.score) ?? 5) : void 0;
  const salesCount = Number(note.salesCount);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-4 md:p-6 max-w-4xl mx-auto",
        "data-ocid": "note-detail-page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/marketplace" }),
              className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-smooth mb-6",
              "data-ocid": "note-detail-back",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                "Back to Marketplace"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden shadow-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 flex-wrap mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExamBadge, { examType: note.examType }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SubjectBadge, { subject: note.subject }),
                    note.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-400/20 text-amber-700 border-amber-400/40 dark:text-amber-400 text-xs gap-1", children: "⭐ Featured" }),
                    note.flagged && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", children: "Flagged" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl md:text-2xl font-display font-bold text-foreground mb-3 leading-snug", children: note.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-blue-600 dark:text-blue-400 font-mono font-medium", children: [
                        note.sellerId.toText().slice(0, 12),
                        "…"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
                      salesCount,
                      " students purchased"
                    ] }),
                    sellerReputation && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-4" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SellerTrustBadge, { reputation: sellerReputation })
                    ] })
                  ] }),
                  sellerReputation && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg px-2.5 py-1.5 border border-border/60", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3.5 h-3.5 text-primary shrink-0" }),
                      "Trust Score:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground ml-0.5", children: [
                        Number(sellerReputation.trustScore),
                        "/100"
                      ] })
                    ] }),
                    sellerReputation.avgRating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg px-2.5 py-1.5 border border-border/60", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-accent fill-accent shrink-0" }),
                      "Avg rating:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground ml-0.5", children: sellerReputation.avgRating.toFixed(1) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg px-2.5 py-1.5 border border-border/60", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 text-secondary shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: Number(sellerReputation.salesCount) }),
                      " ",
                      "sales"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RatingHeader, { average: averageRating, count: reviewCount }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground mb-2 uppercase tracking-wide", children: "About this note" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: note.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [
                    { icon: Eye, label: "View-only access" },
                    { icon: Lock, label: "Copy-protected" },
                    { icon: BadgeCheck, label: "Verified seller" },
                    { icon: BookOpen, label: "Instant access" }
                  ].map(({ icon: Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 text-xs text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-secondary flex-shrink-0" }),
                        label
                      ]
                    },
                    label
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => ue.info(
                        "Report submitted — our team will review it within 24 hours."
                      ),
                      className: "flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-smooth",
                      "data-ocid": "note-detail-flag",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-3.5 h-3.5" }),
                        "Report this note"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Preview" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: "Blurred" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(WatermarkPreview, {})
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "ratings-section", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-base font-display font-semibold text-foreground flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 text-accent" }),
                    "Ratings & Reviews"
                  ] }),
                  reviewCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground bg-muted/50 rounded-full px-2.5 py-0.5", children: [
                    reviewCount,
                    " ",
                    reviewCount === 1 ? "review" : "reviews"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RatingWidget,
                  {
                    noteId,
                    canView: canView ?? false,
                    hasRated: userAlreadyRated,
                    userRatingScore,
                    isLoggedIn: !!actor
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewList, { ratings: ratingsList, isLoading: ratingsLoading })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-card sticky top-20 overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 border-b border-border bg-gradient-to-b from-muted/20 to-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5", children: "Price" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(PriceTag, { price: note.price, size: "lg" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "One-time payment · Instant access" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-3", children: [
                canView ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-secondary font-medium mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-4 h-4" }),
                    "You own this note"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      className: "w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold",
                      onClick: () => navigate({ to: "/viewer/$id", params: { id } }),
                      "data-ocid": "note-detail-read",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4 mr-2" }),
                        "Read Now"
                      ]
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11 text-base",
                      onClick: () => setCheckoutOpen(true),
                      "data-ocid": "note-detail-buy",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4 mr-2" }),
                        "Buy Now — ₹",
                        Number(note.price)
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      className: "w-full border-primary/40 text-primary hover:bg-primary/5 font-medium",
                      onClick: () => setRazorpayOpen(true),
                      "data-ocid": "note-detail-razorpay",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 mr-2" }),
                        "Pay with Razorpay (UPI / Card)"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PreviewButton,
                    {
                      noteId,
                      onPreviewStarted: handlePreviewStarted
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 pt-1", children: [
                  { icon: Wallet, text: "Pay from wallet balance" },
                  {
                    icon: CreditCard,
                    text: "Or pay via Razorpay (UPI, cards)"
                  },
                  { icon: EyeOff, text: "Protected, view-only" }
                ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 text-xs text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-secondary/70 flex-shrink-0" }),
                      text
                    ]
                  },
                  text
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                reviewCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-accent/5 border border-accent/15 p-3 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StarDisplay,
                    {
                      score: Math.round(averageRating ?? 0),
                      size: "sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: (averageRating == null ? void 0 : averageRating.toFixed(1)) ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    "· ",
                    reviewCount,
                    " reviews"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    "Exam:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: note.examType })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground mx-2", children: "·" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    "Subject:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: note.subject })
                  ] })
                ] })
              ] })
            ] }) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckoutModal,
      {
        open: checkoutOpen,
        onClose: () => setCheckoutOpen(false),
        noteId,
        noteTitle: note.title,
        noteSubject: note.subject,
        price: note.price,
        onPurchaseSuccess: handlePurchaseSuccess,
        walletBalance
      }
    ),
    razorpayOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RazorpayCheckout,
      {
        noteId,
        noteTitle: note.title,
        amount: note.price * 100n,
        onSuccess: () => {
          setRazorpayOpen(false);
          handlePurchaseSuccess();
          navigate({ to: "/viewer/$id", params: { id } });
        },
        onClose: () => setRazorpayOpen(false)
      }
    )
  ] });
}
export {
  NoteDetailPage
};
