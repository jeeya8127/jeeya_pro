import { Button } from "@/components/ui/button";
import { useBackend } from "@/hooks/use-backend";
import { CreditCard, Loader2, ShieldCheck, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: new (
      options: Record<string, unknown>,
    ) => { open: () => void };
  }
}

interface RazorpayCheckoutProps {
  noteId: bigint;
  noteTitle: string;
  amount: bigint;
  onSuccess: () => void;
  onClose: () => void;
}

type CheckoutState =
  | { status: "idle" }
  | { status: "loading-script" }
  | { status: "creating-order" }
  | { status: "opening-checkout" }
  | { status: "verifying" }
  | { status: "success" }
  | { status: "error"; message: string };

function loadRazorpayScript(): Promise<boolean> {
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

export function RazorpayCheckout({
  noteId,
  noteTitle,
  amount,
  onSuccess,
  onClose,
}: RazorpayCheckoutProps) {
  const { actor } = useBackend();
  const [state, setState] = useState<CheckoutState>({ status: "idle" });
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  // Auto-start on mount
  useEffect(() => {
    handlePay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePay = useCallback(async () => {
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
          message: "Failed to load payment gateway. Check your connection.",
        });
        return;
      }

      setState({ status: "creating-order" });
      const order = await actor.createRazorpayOrder(noteId);

      setState({ status: "opening-checkout" });

      // Key ID must be set via VITE_RAZORPAY_KEY_ID env var
      const rzpKeyId =
        (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined) ?? "";
      if (!rzpKeyId) {
        setState({
          status: "error",
          message: "Payment gateway is not configured. Please contact support.",
        });
        return;
      }

      await new Promise<void>((resolve, reject) => {
        const rzp = new window.Razorpay({
          key: rzpKeyId,
          amount: Number(order.amount),
          currency: order.currency,
          name: "Notes4study",
          description: noteTitle,
          order_id: order.orderId,
          modal: {
            ondismiss: () => reject(new Error("dismissed")),
          },
          theme: { color: "#4f46e5" },
          handler: async (response: {
            razorpay_payment_id: string;
            razorpay_order_id: string;
            razorpay_signature: string;
          }) => {
            setState({ status: "verifying" });
            try {
              const verified = await actor.verifyRazorpayPayment(
                response.razorpay_order_id,
                response.razorpay_payment_id,
                response.razorpay_signature,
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
                      wallets: ["paytm", "phonepe", "googlepay"],
                    },
                  ],
                },
              },
              sequence: ["block.banks"],
              preferences: { show_default_blocks: false },
            },
          },
        });
        rzp.open();
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Payment failed. Try again.";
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
    "verifying",
  ].includes(state.status);

  return (
    <dialog
      open
      className="razorpay-modal"
      aria-label="Razorpay Payment"
      data-ocid="razorpay-checkout"
    >
      <div className="razorpay-modal-content">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="razorpay-header mb-0">Secure Payment</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-muted-foreground hover:bg-muted transition-smooth"
            aria-label="Close payment"
            data-ocid="razorpay-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="razorpay-form-group">
          <p className="razorpay-label">Notes</p>
          <p className="text-sm text-foreground font-medium line-clamp-2">
            {noteTitle}
          </p>
        </div>

        <div className="razorpay-form-group">
          <p className="razorpay-label">Amount</p>
          <p className="text-2xl font-display font-bold text-primary">
            ₹{amountRs}
          </p>
        </div>

        <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground bg-muted/40 rounded-md p-2.5">
          <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
          <span>
            Secured by Razorpay — UPI, Cards, Net Banking, Paytm, PhonePe,
            Google Pay
          </span>
        </div>

        {state.status === "error" && (
          <div className="mb-4 rounded-md bg-destructive/10 border border-destructive/30 px-3 py-2 text-sm text-destructive">
            {state.message}
          </div>
        )}

        {state.status === "success" && (
          <div className="mb-4 rounded-md bg-secondary/10 border border-secondary/30 px-3 py-2 text-sm text-secondary font-semibold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Payment successful! Opening your notes…
          </div>
        )}

        {state.status === "error" ? (
          <button
            type="button"
            className="razorpay-button-pay"
            onClick={handlePay}
            data-ocid="razorpay-retry"
          >
            Retry Payment
          </button>
        ) : (
          <Button
            className="razorpay-button-pay"
            disabled={isLoading || state.status === "success"}
            onClick={handlePay}
            data-ocid="razorpay-pay-btn"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                {state.status === "verifying"
                  ? "Verifying…"
                  : "Opening Razorpay…"}
              </span>
            ) : state.status === "success" ? (
              "Payment Confirmed!"
            ) : (
              `Pay ₹${amountRs}`
            )}
          </Button>
        )}

        <button
          type="button"
          className="razorpay-button-cancel"
          onClick={onClose}
          data-ocid="razorpay-cancel"
        >
          Cancel
        </button>
      </div>
    </dialog>
  );
}
