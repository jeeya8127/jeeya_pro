import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Download,
  HelpCircle,
  Mail,
  Search,
  Shield,
  ShoppingCart,
  Star,
  Tag,
  TrendingUp,
  Upload,
  UserPlus,
  Wallet,
} from "lucide-react";
import { type ElementType, useState } from "react";

const CONTACT_EMAIL = "notes4study02@gmail.com";

const buyerSteps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Sign up with Internet Identity — no password needed. Choose the Student or Buyer role to get started. It's free to join.",
  },
  {
    icon: Search,
    title: "Browse & Discover",
    description:
      "Explore notes by category: Exams (JEE, NEET, UPSC, GATE…), Courses (BTech, MBA, BCom…), College Notes, or use the search bar to find exactly what you need.",
  },
  {
    icon: ShoppingCart,
    title: "Purchase Securely",
    description:
      "Add wallet balance and purchase any note for just ₹9–₹99. All transactions are encrypted and processed through Stripe.",
  },
  {
    icon: BookOpen,
    title: "Access Instantly",
    description:
      "After purchase, notes appear in your Library. Open the secure viewer to read online. Your access never expires.",
  },
];

const sellerSteps = [
  {
    icon: UserPlus,
    title: "Register as Seller",
    description:
      "Create an account and choose the Teacher or Seller role. Your seller dashboard is activated immediately after sign-up.",
  },
  {
    icon: Upload,
    title: "Upload Your Notes",
    description:
      "Upload PDF, DOC, or image files. Add a title, subject, category, and detailed description. Tag the note to an exam, course, or college.",
  },
  {
    icon: Tag,
    title: "Set Your Price",
    description:
      "Price your notes between ₹9 and ₹99. Fair pricing leads to more sales. The platform takes a 5% commission; you keep 95%.",
  },
  {
    icon: TrendingUp,
    title: "Earn from Every Sale",
    description:
      "Earnings go directly to your in-platform wallet. Track your sales and earnings in real-time from your Seller Dashboard.",
  },
];

const features = [
  {
    icon: Wallet,
    title: "In-Platform Wallet",
    description:
      "Top up your wallet to buy notes, or earn into it by selling. Withdraw your balance when you're ready.",
  },
  {
    icon: Shield,
    title: "Secure Note Viewer",
    description:
      "All notes are read in a protected viewer — no downloads, no screenshots, watermarks applied automatically.",
  },
  {
    icon: Star,
    title: "Ratings & Reviews",
    description:
      "Only buyers who have purchased a note can leave ratings and reviews, ensuring genuine feedback.",
  },
  {
    icon: Download,
    title: "Instant Access",
    description:
      "Purchased notes are available forever in your library — access them anytime, on any device.",
  },
];

const faqs = [
  {
    q: "Is it free to join Notes4study?",
    a: "Yes, creating an account is completely free. You only pay when you purchase a note (₹9–₹99 per note).",
  },
  {
    q: "How do I add money to my wallet?",
    a: "Go to your Wallet page and choose a top-up amount. Payments are processed via Stripe — you can pay by card, UPI, or other supported methods.",
  },
  {
    q: "How much does the platform charge sellers?",
    a: "Notes4study takes a 5% platform commission on each sale. You receive 95% of the note price directly into your wallet.",
  },
  {
    q: "Can I download notes after purchasing?",
    a: "Notes are accessed through our secure, watermarked viewer to protect seller content. Downloading is not supported by default.",
  },
  {
    q: "What file formats are accepted for uploading?",
    a: "You can upload PDF, DOC/DOCX, and image files (PNG, JPG). PDF format is recommended for the best reading experience.",
  },
  {
    q: "Who can leave a review?",
    a: "Only buyers who have purchased and accessed a note can submit ratings and reviews. This ensures all feedback is genuine.",
  },
  {
    q: "What happens if I have a problem with a purchase?",
    a: `Contact us at ${CONTACT_EMAIL} within 7 days of purchase. See our Refund Policy for details on how we handle technical issues.`,
  },
  {
    q: "How do I withdraw my earnings?",
    a: "Go to your Wallet and use the Withdraw feature. Enter your bank or UPI details and the amount. Withdrawals are simulated in the current version; real payouts are planned.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-card hover:bg-muted/30 transition-smooth"
        data-ocid="faq-toggle"
        aria-expanded={open}
      >
        <span className="font-medium text-foreground text-sm sm:text-base">
          {q}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-4 pt-1 bg-card border-t border-border">
          <p className="text-sm text-foreground/70 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

function StepCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: ElementType;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <div className="relative flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 z-10 relative">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        {index < 3 && <div className="w-0.5 flex-1 bg-border mt-2 mb-0" />}
      </div>
      <div className="pb-8 last:pb-0 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold text-primary/60 uppercase tracking-wider">
            Step {index + 1}
          </span>
        </div>
        <h3 className="font-display font-semibold text-foreground mb-1">
          {title}
        </h3>
        <p className="text-sm text-foreground/70 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export function HowItWorksPage() {
  return (
    <div>
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/90 via-purple-600/80 to-blue-700/90 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 py-16 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium bg-white/20 backdrop-blur rounded-full px-3 py-1">
              Guide
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mb-3">
            How It Works
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl">
            Notes4study is the simplest way to buy high-quality study notes or
            earn by sharing your knowledge. Here's everything you need to know.
          </p>
        </div>
      </div>

      <div className="bg-background min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">
          {/* For Buyers & Sellers side by side */}
          <div className="grid sm:grid-cols-2 gap-8">
            {/* Buyers */}
            <div className="bg-card rounded-2xl border border-border shadow-subtle p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                    For Students
                  </p>
                  <h2 className="font-display font-bold text-foreground text-lg leading-tight">
                    Buying Notes
                  </h2>
                </div>
              </div>
              <div>
                {buyerSteps.map((step, i) => (
                  <StepCard key={step.title} {...step} index={i} />
                ))}
              </div>
              <Link
                to="/register"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium hover:bg-primary/90 transition-smooth w-full"
                data-ocid="hiw-buyer-cta"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Sellers */}
            <div className="bg-card rounded-2xl border border-border shadow-subtle p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Upload className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                    For Teachers
                  </p>
                  <h2 className="font-display font-bold text-foreground text-lg leading-tight">
                    Selling Notes
                  </h2>
                </div>
              </div>
              <div>
                {sellerSteps.map((step, i) => (
                  <StepCard key={step.title} {...step} index={i} />
                ))}
              </div>
              <Link
                to="/seller-dashboard"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-border bg-card text-foreground px-4 py-2.5 text-sm font-medium hover:bg-muted/40 transition-smooth w-full"
                data-ocid="hiw-seller-cta"
              >
                Seller Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Platform Features */}
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-6 text-center">
              Platform Features
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="bg-card rounded-2xl border border-border shadow-subtle p-5 flex gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1">
                        {f.title}
                      </h3>
                      <p className="text-sm text-foreground/70 leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Commission Callout */}
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 sm:p-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/15 mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h2 className="font-display font-bold text-xl text-foreground mb-2">
              Fair Commission Model
            </h2>
            <p className="text-foreground/70 text-sm sm:text-base max-w-lg mx-auto mb-4">
              For every note you sell, you keep{" "}
              <strong className="text-foreground">95% of the price</strong>. The
              platform retains a transparent{" "}
              <strong className="text-foreground">5% commission</strong> to
              cover infrastructure and operations. No hidden fees.
            </p>
            <div className="flex justify-center gap-6 text-center">
              <div>
                <p className="text-2xl font-display font-bold text-primary">
                  95%
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Seller Earnings
                </p>
              </div>
              <div className="w-px bg-border" />
              <div>
                <p className="text-2xl font-display font-bold text-muted-foreground">
                  5%
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Platform Fee
                </p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>

          {/* Contact footer */}
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 p-6 text-center">
            <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-display font-semibold text-foreground mb-1">
              Still have questions?
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Our support team is happy to help — reach out anytime.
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
