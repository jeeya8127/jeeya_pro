import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  MessageSquare,
  RefreshCcw,
  XCircle,
} from "lucide-react";

const LAST_UPDATED = "April 2026";
const CONTACT_EMAIL = "notes4study02@gmail.com";

const steps = [
  {
    step: "01",
    icon: Mail,
    title: "Contact Us",
    description: `Email ${CONTACT_EMAIL} with subject line "Refund Request – [Order ID]" within 7 days of purchase.`,
  },
  {
    step: "02",
    icon: MessageSquare,
    title: "Describe the Issue",
    description:
      "Include your transaction ID, the note title, and a clear description of the technical problem you encountered.",
  },
  {
    step: "03",
    icon: Clock,
    title: "Review Period",
    description:
      "Our team will investigate the issue and respond within 2 business days with a decision or follow-up questions.",
  },
  {
    step: "04",
    icon: CheckCircle,
    title: "Resolution",
    description:
      "Approved refunds are credited to your Notes4study wallet within 5 business days and can be used for future purchases.",
  },
];

const eligibleReasons = [
  "Content was completely inaccessible after purchase due to a platform error",
  "The note file was corrupted or unreadable upon delivery",
  "Duplicate charge occurred for the same note",
  "Wrong note was delivered due to a platform bug",
];

const ineligibleReasons = [
  "Change of mind after purchase",
  "Content did not match personal expectations (not a technical fault)",
  "Already read or downloaded the note",
  "Request submitted more than 7 days after purchase",
  "Account suspension due to policy violations",
];

export function RefundPolicyPage() {
  return (
    <div>
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/90 via-purple-600/80 to-blue-700/90 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 py-16 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
              <RefreshCcw className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium bg-white/20 backdrop-blur rounded-full px-3 py-1">
              Legal
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mb-3">
            Refund Policy
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl">
            Understand our refund process for digital purchases on Notes4study.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/70">
            <span>Last Updated: {LAST_UPDATED}</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-smooth underline underline-offset-2"
            >
              <Mail className="w-4 h-4" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-background min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* General policy note */}
          <div className="mb-8 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground text-sm mb-1">
                Digital Goods — No Standard Refunds
              </p>
              <p className="text-sm text-foreground/70">
                As Notes4study sells digital goods (study notes and documents),
                all sales are <strong>final by default</strong>. Refunds are
                only granted in cases of verified technical failures as
                described below.
              </p>
            </div>
          </div>

          {/* Eligible / Ineligible */}
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="bg-card rounded-2xl border border-border shadow-subtle overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-green-500/5">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                <h2 className="font-display font-semibold text-foreground">
                  Eligible for Refund
                </h2>
              </div>
              <ul className="px-5 py-4 space-y-3">
                {eligibleReasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-2 text-sm text-foreground/75"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-2xl border border-border shadow-subtle overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-destructive/5">
                <XCircle className="w-5 h-5 text-destructive shrink-0" />
                <h2 className="font-display font-semibold text-foreground">
                  Not Eligible for Refund
                </h2>
              </div>
              <ul className="px-5 py-4 space-y-3">
                {ineligibleReasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-2 text-sm text-foreground/75"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* How to request */}
          <div className="mb-10">
            <h2 className="font-display font-bold text-xl text-foreground mb-6">
              How to Request a Refund
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.step}
                    className="bg-card rounded-2xl border border-border shadow-subtle p-5 flex gap-4"
                  >
                    <div className="shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-primary/60 uppercase tracking-wider">
                        Step {s.step}
                      </span>
                      <h3 className="font-display font-semibold text-foreground mt-0.5 mb-1">
                        {s.title}
                      </h3>
                      <p className="text-sm text-foreground/70 leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-10 bg-card rounded-2xl border border-border shadow-subtle p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h2 className="font-display font-semibold text-foreground">
                Resolution Timeline
              </h2>
            </div>
            <div className="space-y-3">
              {[
                {
                  label: "Acknowledgement",
                  time: "Within 24 hours",
                  note: "We confirm receipt of your refund request.",
                },
                {
                  label: "Investigation",
                  time: "1–2 business days",
                  note: "Our team verifies the technical issue.",
                },
                {
                  label: "Decision",
                  time: "2–3 business days",
                  note: "You are notified of approval or rejection.",
                },
                {
                  label: "Credit Issued",
                  time: "Up to 5 business days",
                  note: "Approved refunds appear in your wallet.",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-border last:border-b-0"
                >
                  <span className="font-medium text-foreground text-sm w-32 shrink-0">
                    {row.label}
                  </span>
                  <span className="badge-verified">{row.time}</span>
                  <span className="text-sm text-muted-foreground">
                    {row.note}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer contact */}
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 text-center">
            <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-display font-semibold text-foreground mb-1">
              Need a Refund?
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Send your request with your transaction ID within 7 days of
              purchase.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Refund Request`}
              className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-smooth"
            >
              <Mail className="w-4 h-4" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
