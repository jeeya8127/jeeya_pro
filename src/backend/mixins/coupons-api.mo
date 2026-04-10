import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import CouponTypes "../types/coupons";
import NotesLib "../lib/notes";
import CouponsLib "../lib/coupons";
import NotificationsLib "../lib/notifications";
import WalletLib "../lib/wallet";

mixin (
  accessControlState : AccessControl.AccessControlState,
  couponsState : CouponsLib.State,
  notesState : NotesLib.State,
  notificationsState : NotificationsLib.State,
  walletState : WalletLib.State,
) {
  // Public query: homepage "Top Coupons" section — returns up to 10 active, non-expired coupons.
  // Only exposes safe fields: id, code, discountPercent, expiresAt.
  // No auth required — read-only.
  public query func getPublicActiveCoupons() : async [{ id : Nat; code : Text; discountPercent : Nat; expiresAt : ?Int }] {
    let now = Time.now();
    couponsState.coupons.values()
      .filter(func(c : CouponTypes.CouponCode) : Bool {
        if (not c.isActive) return false;
        switch (c.expiryTimestamp) {
          case (?expiry) expiry > now;
          case null true;
        };
      })
      .take(10)
      .map<CouponTypes.CouponCode, { id : Nat; code : Text; discountPercent : Nat; expiresAt : ?Int }>(
        func(c : CouponTypes.CouponCode) : { id : Nat; code : Text; discountPercent : Nat; expiresAt : ?Int } {
          { id = c.id; code = c.code; discountPercent = c.discountPercent; expiresAt = c.expiryTimestamp };
        }
      )
      .toArray();
  };

  // Admin creates a coupon code; broadcasts a #newCoupon notification to all users.
  public shared ({ caller }) func createCoupon(input : CouponTypes.CreateCouponInput) : async { #ok : CouponTypes.CouponCodePublic; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create coupons");
    };
    let result = CouponsLib.createCoupon(couponsState, caller, input);
    switch (result) {
      case (#ok(coupon)) {
        // Broadcast to all users who have a wallet
        let allUserIds = walletState.wallets.keys().toArray();
        NotificationsLib.broadcastToAll(
          notificationsState,
          allUserIds,
          #newCoupon,
          "New Coupon Available!",
          "Use code \"" # coupon.code # "\" to get " # coupon.discountPercent.toText() # "% off your next purchase.",
        );
      };
      case (#err(_)) {};
    };
    result;
  };

  // Admin deactivates a coupon
  public shared ({ caller }) func deactivateCoupon(couponId : Common.CouponId) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can deactivate coupons");
    };
    CouponsLib.deactivateCoupon(couponsState, couponId);
  };

  // Admin activates a coupon
  public shared ({ caller }) func activateCoupon(couponId : Common.CouponId) : async { #ok; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can activate coupons");
    };
    CouponsLib.activateCoupon(couponsState, couponId);
  };

  // Admin lists all coupons
  public query ({ caller }) func listAllCoupons() : async [CouponTypes.CouponCodePublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list coupons");
    };
    CouponsLib.listAllCoupons(couponsState);
  };

  // Buyer validates a coupon against a specific note before purchasing
  public query func validateCoupon(code : Text, noteId : Common.NoteId) : async CouponTypes.CouponValidationResult {
    let notePrice = switch (NotesLib.getNoteById(notesState, noteId)) {
      case null {
        return { valid = false; discountPercent = 0; finalPrice = 0; message = "Note not found" };
      };
      case (?note) note.price;
    };
    CouponsLib.validateCoupon(couponsState, code, notePrice);
  };
};
