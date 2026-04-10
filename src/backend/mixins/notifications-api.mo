import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import WalletTypes "../types/wallet";
import NotifTypes "../types/notifications";
import NotificationsLib "../lib/notifications";
import WalletLib "../lib/wallet";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notificationsState : NotificationsLib.State,
  walletState : WalletLib.State,
) {
  // Returns all notifications for the caller (most recent first).
  public query ({ caller }) func getMyNotifications() : async [NotifTypes.NotifPublic] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    NotificationsLib.getNotifications(notificationsState, caller);
  };

  // Returns the count of unread notifications for the caller.
  public query ({ caller }) func getMyUnreadCount() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    NotificationsLib.getUnreadCount(notificationsState, caller);
  };

  // Marks a specific notification as read (caller can only mark their own).
  public shared ({ caller }) func markNotificationRead(notifId : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    NotificationsLib.markAsRead(notificationsState, notifId, caller);
  };

  // Marks all of the caller's notifications as read.
  public shared ({ caller }) func markAllNotificationsRead() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    NotificationsLib.markAllRead(notificationsState, caller);
  };

  // Deletes one of the caller's notifications.
  public shared ({ caller }) func deleteMyNotification(notifId : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    NotificationsLib.deleteNotification(notificationsState, notifId, caller);
  };

  // Admin-only: broadcast a #newCoupon notification to all registered users.
  public shared ({ caller }) func sendBroadcastNotification(title : Text, message : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can send broadcast notifications");
    };
    let allUserIds = walletState.wallets.keys().toArray();
    NotificationsLib.broadcastToAll(notificationsState, allUserIds, #newCoupon, title, message);
  };
};
