import {
  Cookie,
  Database,
  Eye,
  Info,
  Mail,
  Share2,
  Shield,
  UserCheck,
} from "lucide-react";
import type { ElementType } from "react";

const LAST_UPDATED = "April 2026";
const CONTACT_EMAIL = "notes4study02@gmail.com";

type Section = {
  id: string;
  icon: ElementType;
  title: string;
  bullets?: string[];
  paras?: string[];
  footer?: string;
};

const sections: Section[] = [
  {
    id: "data-collection",
    icon: Database,
    title: "Data We Collect",
    paras: [
      "When you create an account or use Notes4study, we may collect the following information:",
    ],
    bullets: [
      "Account Information: Your Internet Identity principal, username, role (student/teacher/professional), and profile preferences.",
      "Purchase History: Records of notes you have purchased, payment transaction IDs, and download timestamps.",
      "Uploaded Content: Notes and associated metadata (title, subject, category, price, description) that you upload as a seller.",
      "Usage Data: Pages visited, search queries, note previews, and interaction patterns to improve platform experience.",
      "Wallet Transactions: Credit and debit records tied to your in-platform wallet balance.",
    ],
  },
  {
    id: "data-use",
    icon: Eye,
    title: "How We Use Your Data",
    paras: [
      "We use collected information strictly for the following purposes:",
    ],
    bullets: [
      "Service Delivery: To process purchases, manage your wallet, and provide access to purchased notes.",
      "Platform Security: To detect fraud, prevent abuse, and enforce our Terms & Conditions.",
      "Communication: To send transaction confirmations, purchase receipts, and important platform notifications.",
      "Improvements: Aggregate, anonymized usage data helps us improve search, recommendations, and overall platform quality.",
      "Legal Compliance: To fulfill any legally mandated reporting or disclosure obligations.",
    ],
  },
  {
    id: "data-storage",
    icon: Shield,
    title: "Data Storage & Security",
    paras: [
      "Notes4study is built on a secure, decentralized infrastructure designed for tamper-resistance and high availability. Your data benefits from cryptographic integrity and distributed redundancy — ensuring it remains protected and accessible.",
      "All sensitive operations are authenticated through a privacy-preserving system that does not expose your personal identity. We do not store raw passwords. Access to platform data is role-restricted and regularly reviewed.",
    ],
  },
  {
    id: "data-sharing",
    icon: Share2,
    title: "Data Sharing",
    paras: [
      "Your personal data is never sold, rented, or traded to third parties for marketing or commercial purposes. Data may be shared in the following limited cases:",
    ],
    bullets: [
      "Legal Requirements: When required by law, court order, or government authority.",
      "Payment Processors: Transaction amounts and identifiers are shared with our payment gateway (Stripe) solely to process payments. Stripe's own privacy policy governs their use of this data.",
      "Service Partners: Only if you explicitly grant permission for third-party integrations.",
    ],
    footer:
      "We do not use advertising networks or sell behavioral data to data brokers.",
  },
  {
    id: "user-rights",
    icon: UserCheck,
    title: "Your Rights",
    paras: ["You have the following rights regarding your personal data:"],
    bullets: [
      "Access: You may request a summary of data associated with your account by contacting us.",
      "Correction: You may update your account details directly within your profile settings.",
      "Deletion: You may request deletion of your account and associated personal data by emailing us. Note that transaction records may be retained for legal compliance periods.",
      "Portability: You may request a copy of your purchase history and uploaded notes metadata.",
    ],
    get footer() {
      return `To exercise any of these rights, contact us at ${CONTACT_EMAIL}.`;
    },
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "Cookies & Tracking",
    paras: [
      "Notes4study does not use third-party tracking cookies, advertising pixels, or cross-site tracking technologies. The platform is stateless by design — session state is managed through Internet Identity, not traditional browser cookies.",
      "No behavioral advertising is conducted on this platform. We do not fingerprint browsers or track users across external websites.",
    ],
  },
  {
    id: "third-party-links",
    icon: Info,
    title: "Third-Party Links",
    paras: [
      "Notes4study may contain links to external resources or references to third-party services (such as payment gateways). We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party services you interact with through our platform.",
    ],
  },
];

export function PrivacyPolicyPage() {
  return (
    <div>
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/90 via-purple-600/80 to-blue-700/90 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 py-16 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium bg-white/20 backdrop-blur rounded-full px-3 py-1">
              Legal
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mb-3">
            Privacy Policy
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl">
            Your privacy matters to us. This policy explains how Notes4study
            collects, uses, and protects your personal information.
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
          <div className="mb-8 p-4 rounded-xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-sm text-foreground/80">
              We are committed to protecting your data. Questions?{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-primary font-medium hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  className="bg-card rounded-2xl border border-border shadow-subtle overflow-hidden"
                >
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-muted/30">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <h2 className="font-display font-semibold text-foreground text-base sm:text-lg">
                      {section.title}
                    </h2>
                  </div>
                  <div className="px-6 py-5 space-y-3">
                    {section.paras?.map((para) => (
                      <p
                        key={para.slice(0, 40)}
                        className="text-sm sm:text-base text-foreground/75 leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 mt-2">
                        {section.bullets.map((bullet) => {
                          const colonIdx = bullet.indexOf(":");
                          const label =
                            colonIdx > -1 ? bullet.slice(0, colonIdx) : null;
                          const rest =
                            colonIdx > -1 ? bullet.slice(colonIdx) : bullet;
                          return (
                            <li
                              key={bullet.slice(0, 40)}
                              className="flex items-start gap-2 text-sm text-foreground/75"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                              <span>
                                {label && (
                                  <strong className="text-foreground font-semibold">
                                    {label}
                                  </strong>
                                )}
                                {rest}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                    {section.footer && (
                      <p className="text-sm text-foreground/70 leading-relaxed pt-1">
                        {section.footer}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer contact */}
          <div className="mt-12 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 text-center">
            <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-display font-semibold text-foreground mb-1">
              Privacy Questions?
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Contact our team for any data-related requests or concerns.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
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
