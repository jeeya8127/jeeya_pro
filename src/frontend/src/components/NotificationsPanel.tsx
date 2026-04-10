import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/use-backend";
import type { Notification } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bell,
  CheckCheck,
  IndianRupee,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { type MouseEvent as ReactMouseEvent, useEffect, useRef } from "react";

interface NotificationsPanelProps {
  open: boolean;
  onClose: () => void;
}

function formatTime(ts: bigint): string {
  const now = Date.now();
  const created = Number(ts / 1_000_000n);
  const diffMs = now - created;
  const diffMins = Math.floor(diffMs / 60_000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins !== 1 ? "s" : ""} ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  const date = new Date(created);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function getNotifIcon(type: string) {
  if (type === "coupon" || type === "promo")
    return <Tag className="w-4 h-4 text-primary" />;
  if (type === "purchase" || type === "sale")
    return <ShoppingBag className="w-4 h-4 text-accent" />;
  if (
    type === "earning" ||
    type === "withdrawal" ||
    type === "referral" ||
    type === "payout"
  )
    return <IndianRupee className="w-4 h-4 text-green-500" />;
  return <Bell className="w-4 h-4 text-muted-foreground" />;
}

type NotifActor = {
  getMyNotifications: () => Promise<unknown[]>;
  getMyUnreadCount: () => Promise<bigint>;
  markNotificationRead: (id: bigint) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  deleteMyNotification: (id: bigint) => Promise<void>;
};

export function NotificationsPanel({ open, onClose }: NotificationsPanelProps) {
  const { actor: rawActor } = useBackend();
  const actor = rawActor as (typeof rawActor & NotifActor) | null;
  const queryClient = useQueryClient();
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handleClick(e: globalThis.MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onClose]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const { data: notifications, isLoading } = useQuery<Notification[]>({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getMyNotifications();
      return (raw as unknown[]).map((n) => {
        const item = n as Record<string, unknown>;
        return {
          id: item.id as bigint,
          userId: String(item.userId),
          notifType: String(item.notifType),
          title: String(item.title),
          message: String(item.message),
          isRead: Boolean(item.isRead),
          createdAt: item.createdAt as bigint,
        } satisfies Notification;
      });
    },
    enabled: !!actor && open,
    refetchOnWindowFocus: false,
  });

  const markRead = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) return;
      await actor.markNotificationRead(id);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const markAllRead = useMutation({
    mutationFn: async () => {
      if (!actor) return;
      await actor.markAllNotificationsRead();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notif-unread-count"] });
    },
  });

  const deleteNotif = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) return;
      await actor.deleteMyNotification(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notif-unread-count"] });
    },
  });

  if (!open) return null;

  const unreadCount = notifications?.filter((n) => !n.isRead).length ?? 0;

  return (
    <div
      ref={panelRef}
      aria-label="Notifications"
      aria-modal="true"
      className="absolute right-0 top-full mt-2 w-[360px] max-w-[calc(100vw-1rem)] z-[60] rounded-xl border border-border bg-card shadow-lg overflow-hidden"
      data-ocid="notifications-panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm text-foreground">
            Notifications
          </span>
          {unreadCount > 0 && (
            <span className="text-xs font-bold bg-primary text-primary-foreground rounded-full px-2 py-0.5 leading-none">
              {unreadCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-primary hover:text-primary/80"
              onClick={() => markAllRead.mutate()}
              disabled={markAllRead.isPending}
              data-ocid="notif-mark-all-read"
              aria-label="Mark all notifications as read"
            >
              <CheckCheck className="w-3.5 h-3.5 mr-1" />
              Mark all read
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground"
            onClick={onClose}
            aria-label="Close notifications"
          >
            <X className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* List */}
      <ScrollArea className="h-[380px]">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={`skeleton-notif-${i + 1}`} className="flex gap-3">
                <Skeleton className="w-8 h-8 rounded-full shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : !notifications || notifications.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-14 px-6 text-center gap-3"
            data-ocid="notif-empty-state"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <Bell className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="font-medium text-sm text-foreground">
              All caught up!
            </p>
            <p className="text-xs text-muted-foreground">
              You'll see purchase alerts, earnings, and coupon notifications
              here.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {notifications.map((notif) => (
              <NotificationItem
                key={String(notif.id)}
                notif={notif}
                onRead={() => {
                  if (!notif.isRead) markRead.mutate(notif.id);
                }}
                onDelete={(e) => {
                  e.stopPropagation();
                  deleteNotif.mutate(notif.id);
                }}
              />
            ))}
          </ul>
        )}
      </ScrollArea>
    </div>
  );
}

interface NotificationItemProps {
  notif: Notification;
  onRead: () => void;
  onDelete: (e: ReactMouseEvent<HTMLButtonElement>) => void;
}

function NotificationItem({ notif, onRead, onDelete }: NotificationItemProps) {
  return (
    <li
      className={`flex gap-3 px-4 py-3 transition-colors hover:bg-muted/40 group ${
        !notif.isRead ? "bg-primary/4" : ""
      }`}
      data-ocid={`notif-item-${String(notif.id)}`}
    >
      {/* Clickable area (icon + content) */}
      <button
        type="button"
        className="flex items-start gap-3 flex-1 min-w-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        onClick={onRead}
        aria-label={notif.isRead ? notif.title : `Unread: ${notif.title}`}
      >
        {/* Icon bubble */}
        <div
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            !notif.isRead ? "bg-primary/10" : "bg-muted"
          }`}
        >
          {getNotifIcon(notif.notifType)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p
              className={`text-sm leading-snug truncate ${
                !notif.isRead
                  ? "font-semibold text-foreground"
                  : "font-medium text-foreground/80"
              }`}
            >
              {notif.title}
            </p>
            <span className="text-[10px] text-muted-foreground whitespace-nowrap mt-0.5 shrink-0">
              {formatTime(notif.createdAt)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
            {notif.message}
          </p>
        </div>
      </button>

      {/* Unread dot + delete */}
      <div className="shrink-0 flex flex-col items-center justify-between gap-2 py-0.5">
        {!notif.isRead && (
          <span
            className="w-2 h-2 rounded-full bg-primary mt-1"
            aria-label="Unread"
          />
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-opacity"
          onClick={onDelete}
          aria-label="Delete notification"
          data-ocid={`notif-delete-${String(notif.id)}`}
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
    </li>
  );
}
