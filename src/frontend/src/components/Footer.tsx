import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";

const FOOTER_LINKS = [
  {
    heading: "Platform",
    items: [
      { label: "Marketplace", to: "/marketplace" },
      { label: "Sell Notes", to: "/seller-dashboard" },
      { label: "My Library", to: "/my-notes" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About", to: "/" },
      { label: "How It Works", to: "/how-it-works" },
      { label: "Contact", to: "/" },
    ],
  },
  {
    heading: "Legal",
    items: [
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Refund Policy", to: "/refund" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link
              to="/"
              className="flex items-center gap-2 mb-3 hover:opacity-80 transition-smooth"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                Notes<span className="text-accent">4</span>Study
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Buy and sell high-quality study notes for JEE, NEET, GATE, UPSC,
              and more. ₹9–₹79 per subject.
            </p>
          </div>

          {/* Link groups */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.heading}>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                {group.heading}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-sm text-foreground/70 hover:text-primary transition-smooth"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>
            © {year}{" "}
            <span className="font-semibold text-foreground">Notes4study</span>.
            All rights reserved.
          </p>
          <p className="text-xs">
            Prices in INR · Secure payments via Razorpay &amp; Stripe
          </p>
        </div>
      </div>
    </footer>
  );
}
