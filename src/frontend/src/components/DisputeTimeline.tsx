import type { DisputePublic } from "@/backend";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Clock,
  MessageSquare,
  Scale,
  XCircle,
} from "lucide-react";

interface DisputeTimelineProps {
  dispute: DisputePublic;
  className?: string;
}

interface TimelineEvent {
  key: string;
  label: string;
  description: string;
  timestamp: bigint | undefined;
  icon: typeof Clock;
  nodeClass: string;
  active: boolean;
}

function formatTs(ns: bigint): string {
  return new Date(Number(ns / BigInt(1_000_000))).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusLabel(status: DisputePublic["status"]): string {
  const s = String(status).toLowerCase();
  if (s === "approved") return "Resolved — Buyer Wins";
  if (s === "rejected") return "Rejected — Seller Wins";
  if (s === "responded") return "Seller Responded";
  if (s === "admin_review") return "Admin Reviewing";
  return "Under Review";
}

export function DisputeTimeline({ dispute, className }: DisputeTimelineProps) {
  const statusStr = String(dispute.status).toLowerCase();
  const isResolved = statusStr === "approved";
  const isRejected = statusStr === "rejected";
  const isDone = isResolved || isRejected;

  const events: TimelineEvent[] = [
    {
      key: "filed",
      label: "Dispute Filed",
      description: dispute.description || dispute.buyerMessage,
      timestamp: dispute.createdAt,
      icon: Clock,
      nodeClass: "timeline-node-open",
      active: true,
    },
    {
      key: "seller-response",
      label: "Seller Responded",
      description: dispute.sellerResponse ?? "",
      timestamp: dispute.sellerResponse ? dispute.createdAt : undefined,
      icon: MessageSquare,
      nodeClass: "timeline-node-open",
      active: !!dispute.sellerResponse,
    },
    {
      key: "admin-review",
      label: "Admin Review",
      description: dispute.adminDecision ?? "Awaiting admin review.",
      timestamp: isDone ? dispute.resolvedAt : undefined,
      icon: Scale,
      nodeClass: isDone
        ? isResolved
          ? "timeline-node-resolved"
          : "timeline-node-rejected"
        : "timeline-node-open",
      active: isDone,
    },
    {
      key: "resolved",
      label: isDone ? statusLabel(dispute.status) : "Resolution Pending",
      description: isDone
        ? (dispute.adminDecision ?? "Decision recorded.")
        : "Outcome will appear once the admin resolves the dispute.",
      timestamp: dispute.resolvedAt,
      icon: isDone ? (isResolved ? CheckCircle2 : XCircle) : Clock,
      nodeClass: isDone
        ? isResolved
          ? "timeline-node-resolved"
          : "timeline-node-rejected"
        : "timeline-node timeline-node-open opacity-40",
      active: isDone,
    },
  ];

  return (
    <div
      className={cn("timeline-container", className)}
      data-ocid="dispute-timeline"
    >
      {events.map((event, idx) => {
        const Icon = event.icon;
        const isLast = idx === events.length - 1;
        return (
          <div key={event.key} className="timeline-item relative">
            {/* Vertical line */}
            {!isLast && <span className="timeline-line" />}
            {/* Node */}
            <div
              className={cn(
                "timeline-node",
                event.nodeClass,
                !event.active && "opacity-30",
              )}
            />
            {/* Content */}
            <div className="timeline-content">
              <div className="flex items-center gap-1.5">
                <Icon
                  className={cn(
                    "w-3.5 h-3.5 shrink-0",
                    !event.active && "opacity-30",
                  )}
                />
                <span className="timeline-status">{event.label}</span>
              </div>
              {event.timestamp && (
                <p className="timeline-date">{formatTs(event.timestamp)}</p>
              )}
              {event.description && event.active && (
                <p className="timeline-description">{event.description}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
