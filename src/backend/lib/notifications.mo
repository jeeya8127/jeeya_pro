import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import NotifTypes "../types/notifications";

module {
  // Max notifications stored per user before oldest is dropped
  let MAX_PER_USER = 30;

  public type State = {
    notifications : List.List<NotifTypes.Notification>;
    var nextNotifId : Nat;
  };

  func toPublic(n : NotifTypes.Notification) : NotifTypes.NotifPublic {
    {
      id = n.id;
      userId = n.userId;
      notifType = n.notifType;
      title = n.title;
      message = n.message;
      isRead = n.isRead;
      createdAt = n.createdAt;
    };
  };

  // Creates a notification for a user; drops the oldest when over MAX_PER_USER.
  public func createNotification(
    state : State,
    userId : Common.UserId,
    notifType : NotifTypes.NotifType,
    title : Text,
    message : Text,
  ) {
    let id = state.nextNotifId;
    state.nextNotifId += 1;
    let notif : NotifTypes.Notification = {
      id;
      userId;
      notifType;
      title;
      message;
      var isRead = false;
      createdAt = Time.now();
    };
    state.notifications.add(notif);

    // Enforce per-user cap: if user has > MAX_PER_USER, drop their oldest
    let userCount = state.notifications.filter(func(n : NotifTypes.Notification) : Bool {
      n.userId == userId
    }).size();

    if (userCount > MAX_PER_USER) {
      // Find the id of the oldest notification for this user
      let oldestId = state.notifications.find(func(n : NotifTypes.Notification) : Bool {
        n.userId == userId
      });
      switch (oldestId) {
        case null {};
        case (?oldest) {
          let kept = state.notifications.filter(func(n : NotifTypes.Notification) : Bool {
            not (n.id == oldest.id and n.userId == userId)
          });
          state.notifications.clear();
          state.notifications.append(kept);
        };
      };
    };
  };

  // Returns all notifications for a user, most recent first.
  public func getNotifications(state : State, userId : Common.UserId) : [NotifTypes.NotifPublic] {
    let userNotifs = state.notifications.filter(func(n : NotifTypes.Notification) : Bool {
      n.userId == userId
    });
    let arr = userNotifs.toArray();
    arr.reverse().map(toPublic);
  };

  // Returns the count of unread notifications for a user.
  public func getUnreadCount(state : State, userId : Common.UserId) : Nat {
    state.notifications.filter(func(n : NotifTypes.Notification) : Bool {
      n.userId == userId and not n.isRead
    }).size();
  };

  // Marks a specific notification as read; only works if userId matches.
  public func markAsRead(state : State, notifId : Nat, userId : Common.UserId) {
    state.notifications.mapInPlace(func(n : NotifTypes.Notification) : NotifTypes.Notification {
      if (n.id == notifId and n.userId == userId) {
        n.isRead := true;
      };
      n;
    });
  };

  // Marks all notifications for a user as read.
  public func markAllRead(state : State, userId : Common.UserId) {
    state.notifications.mapInPlace(func(n : NotifTypes.Notification) : NotifTypes.Notification {
      if (n.userId == userId) {
        n.isRead := true;
      };
      n;
    });
  };

  // Deletes a notification by id; only works if userId matches.
  public func deleteNotification(state : State, notifId : Nat, userId : Common.UserId) {
    let kept = state.notifications.filter(func(n : NotifTypes.Notification) : Bool {
      not (n.id == notifId and n.userId == userId)
    });
    state.notifications.clear();
    state.notifications.append(kept);
  };

  // Sends a broadcast notification to all provided user ids.
  public func broadcastToAll(
    state : State,
    userIds : [Common.UserId],
    notifType : NotifTypes.NotifType,
    title : Text,
    message : Text,
  ) {
    for (userId in userIds.values()) {
      createNotification(state, userId, notifType, title, message);
    };
  };
};
