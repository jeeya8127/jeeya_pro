import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface CountdownTimerProps {
  /** expiresAt in nanoseconds (ICP timestamp) */
  expiresAt: bigint;
  onExpire?: () => void;
  className?: string;
}

function nsToMs(ns: bigint): number {
  return Number(ns / BigInt(1_000_000));
}

function formatTime(ms: number): string {
  if (ms <= 0) return "00:00";
  const totalSec = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSec / 60);
  const seconds = totalSec % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function CountdownTimer({
  expiresAt,
  onExpire,
  className,
}: CountdownTimerProps) {
  const expiresMs = nsToMs(expiresAt);
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, expiresMs - Date.now()),
  );
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (remaining <= 0) {
      onExpireRef.current?.();
      return;
    }
    const id = setInterval(() => {
      setRemaining(() => {
        const next = Math.max(0, expiresMs - Date.now());
        if (next <= 0) {
          clearInterval(id);
          onExpireRef.current?.();
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [expiresMs, remaining]);

  const isWarning = remaining > 0 && remaining < 60_000;
  const isExpired = remaining <= 0;

  return (
    <div
      className={cn("flex flex-col items-center gap-1.5", className)}
      data-ocid="countdown-timer"
      aria-label={
        isExpired
          ? "Preview expired"
          : `Preview expires in ${formatTime(remaining)}`
      }
      aria-live="polite"
    >
      <div
        className={
          isWarning
            ? "timer-badge-warning"
            : isExpired
              ? "timer-badge opacity-50"
              : "timer-badge"
        }
      >
        <span className="timer-text text-xs">
          {isExpired ? "00:00" : formatTime(remaining)}
        </span>
      </div>
      <span
        className={cn(
          "text-[10px] font-semibold tracking-wide uppercase",
          isExpired
            ? "text-muted-foreground"
            : isWarning
              ? "text-destructive"
              : "text-muted-foreground",
        )}
      >
        {isExpired ? "Expired" : isWarning ? "Expiring soon!" : "Preview"}
      </span>
    </div>
  );
}
