import Common "common";

module {
  public type NotifType = {
    #newCoupon;
    #noteSold;
    #purchaseConfirmed;
    #earningsCredited;
    #withdrawalApproved;
    #withdrawalRejected;
    #noteApproved;
    #noteRemoved;
    #referralBonusPending;
    #referralBonusApproved;
    #disputeApproved;
    #disputeRejected;
    #disputeFiled;
    #noteRejected;
  };

  public type Notification = {
    id : Nat;
    userId : Common.UserId;
    notifType : NotifType;
    title : Text;
    message : Text;
    var isRead : Bool;
    createdAt : Common.Timestamp;
  };

  // Public (shared-safe) version returned to callers
  public type NotifPublic = {
    id : Nat;
    userId : Common.UserId;
    notifType : NotifType;
    title : Text;
    message : Text;
    isRead : Bool;
    createdAt : Common.Timestamp;
  };
};
