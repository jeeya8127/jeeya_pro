import type { SellerReputationPublic } from "@/backend";
import { TrustBadge } from "@/backend";
import { cn } from "@/lib/utils";
import { Award, Shield, UserCheck } from "lucide-react";
import { useState } from "react";

interface TrustBadgeProps {
  trustScore: bigint;
  trustBadge: TrustBadge;
  showTooltip?: boolean;
  className?: string;
}

const BADGE_CONFIG: Record<
  TrustBadge,
  {
    label: string;
    icon: typeof Award;
    className: string;
    tooltipText: string;
  }
> = {
  [TrustBadge.trusted]: {
    label: "Trusted Seller",
    icon: Award,
    className: "badge-trusted-seller",
    tooltipText:
      "High-rated seller with strong sales history and few disputes.",
  },
  [TrustBadge.verified]: {
    label: "Verified",
    icon: Shield,
    className: "badge-verified-seller",
    tooltipText: "Verified seller — identity and credentials confirmed.",
  },
  [TrustBadge.newSeller]: {
    label: "New Seller",
    icon: UserCheck,
    className: "badge-new-seller",
    tooltipText: "New to the platform. Building their reputation.",
  },
};

export function TrustBadgeDisplay({
  trustScore,
  trustBadge,
  showTooltip = true,
  className,
}: TrustBadgeProps) {
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const config = BADGE_CONFIG[trustBadge] ?? BADGE_CONFIG[TrustBadge.newSeller];
  const Icon = config.icon;
  const score = Number(trustScore);

  return (
    <span
      className={cn("relative inline-flex items-center gap-1", className)}
      onMouseEnter={() => setTooltipVisible(true)}
      onMouseLeave={() => setTooltipVisible(false)}
      data-ocid="trust-badge"
    >
      <span className={config.className}>
        <Icon className="w-3 h-3" />
        {config.label}
        {score > 0 && (
          <span className="ml-0.5 font-mono text-[10px] opacity-80">
            {score}
          </span>
        )}
      </span>
      {showTooltip && tooltipVisible && (
        <span
          role="tooltip"
          className="badge-tooltip left-0 pointer-events-none"
          data-ocid="trust-badge-tooltip"
        >
          {config.tooltipText}
          {score > 0 && (
            <span className="block mt-0.5 opacity-70">
              Trust score: {score}/100
            </span>
          )}
        </span>
      )}
    </span>
  );
}

// Convenience wrapper that accepts a full SellerReputationPublic
export function SellerTrustBadge({
  reputation,
  showTooltip = true,
  className,
}: {
  reputation: SellerReputationPublic;
  showTooltip?: boolean;
  className?: string;
}) {
  return (
    <TrustBadgeDisplay
      trustScore={reputation.trustScore}
      trustBadge={reputation.trustBadge}
      showTooltip={showTooltip}
      className={className}
    />
  );
}
