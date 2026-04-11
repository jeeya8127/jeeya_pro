import type { AIVerificationResult } from "@/backend";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { useState } from "react";

interface AiScoreBadgeProps {
  qualityScore: bigint;
  relevanceScore: bigint;
  flags: string[];
  passed?: boolean;
  warningIssued?: boolean;
  className?: string;
}

function scoreClass(score: number): string {
  if (score < 40) return "score-low";
  if (score < 70) return "score-mid";
  return "score-high";
}

function scoreLabel(score: number): string {
  if (score < 40) return "Low";
  if (score < 70) return "Medium";
  return "High";
}

export function AiScoreBadge({
  qualityScore,
  relevanceScore,
  flags,
  passed = true,
  warningIssued = false,
  className,
}: AiScoreBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const quality = Number(qualityScore);
  const relevance = Number(relevanceScore);
  const avg = Math.round((quality + relevance) / 2);
  const hasFlags = flags.length > 0;

  return (
    <div
      className={cn("score-container relative", className)}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      data-ocid="ai-score-badge"
    >
      <div className={cn("score-badge", scoreClass(avg))}>
        <span className="text-base font-bold font-mono">{avg}</span>
      </div>
      <span className={cn("score-label", scoreClass(avg))}>
        {scoreLabel(avg)} Quality
      </span>

      {warningIssued && (
        <span className="inline-flex items-center gap-1 mt-1 text-xs text-destructive font-semibold">
          <AlertTriangle className="w-3 h-3" />
          Warning
        </span>
      )}

      {!warningIssued && passed && (
        <span className="inline-flex items-center gap-1 mt-1 text-xs text-[oklch(var(--score-high))] font-semibold">
          <CheckCircle2 className="w-3 h-3" />
          Passed
        </span>
      )}

      {showTooltip && (
        <div
          role="tooltip"
          className="badge-tooltip left-1/2 -translate-x-1/2 min-w-44 pointer-events-none"
          data-ocid="ai-score-tooltip"
        >
          <p className="font-semibold mb-1 flex items-center gap-1">
            <Info className="w-3 h-3" /> AI Verification Score
          </p>
          <div className="space-y-0.5 text-muted-foreground">
            <p>
              Quality:{" "}
              <span className="text-foreground font-mono">{quality}/100</span>
            </p>
            <p>
              Relevance:{" "}
              <span className="text-foreground font-mono">{relevance}/100</span>
            </p>
          </div>
          {hasFlags && (
            <div className="mt-1.5 border-t border-border pt-1.5">
              <p className="font-semibold text-destructive text-[10px] uppercase tracking-wide mb-1">
                Flags
              </p>
              <ul className="space-y-0.5">
                {flags.map((flag) => (
                  <li
                    key={flag}
                    className="flex items-center gap-1 text-[10px]"
                  >
                    <AlertTriangle className="w-2.5 h-2.5 text-destructive shrink-0" />
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Convenience wrapper for AIVerificationResult type
export function AiVerificationBadge({
  result,
  className,
}: {
  result: AIVerificationResult;
  className?: string;
}) {
  return (
    <AiScoreBadge
      qualityScore={result.qualityScore}
      relevanceScore={result.relevanceScore}
      flags={result.flags}
      passed={result.passed}
      warningIssued={result.warningIssued}
      className={className}
    />
  );
}
