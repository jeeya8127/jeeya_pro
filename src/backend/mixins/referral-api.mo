import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import ReferralTypes "../types/referral";
import ReferralLib "../lib/referral";
import WalletLib "../lib/wallet";
import NotificationsLib "../lib/notifications";

mixin (
  accessControlState : AccessControl.AccessControlState,
  referralState : ReferralLib.State,
  walletState : WalletLib.State,
  notificationsState : NotificationsLib.State,
) {
  public query ({ caller }) func getMyReferralStats() : async ReferralTypes.ReferralStats {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ReferralLib.getReferralStats(caller, referralState);
  };

  public query func getUserByReferralCode(code : Text) : async ?Common.UserId {
    ReferralLib.validateReferralCode(code, referralState);
  };

  public shared ({ caller }) func applyReferralCode(referrerCode : Text) : async { #ok; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized: Must be logged in to apply a referral code");
    };
    if (ReferralLib.hasAppliedReferral(caller, referralState)) {
      return #err("You have already applied a referral code");
    };
    let referrerId = switch (ReferralLib.validateReferralCode(referrerCode, referralState)) {
      case (null) return #err("Invalid referral code");
      case (?id) id;
    };
    if (Principal.equal(referrerId, caller)) {
      return #err("You cannot use your own referral code");
    };
    ReferralLib.recordReferral(referrerId, caller, referralState);
    // Credit ₹10 (1000 paise) referral bonus to referrer wallet (pending admin approval)
    WalletLib.recordReferralBonus(walletState, referrerId, 1000, "Referral bonus (pending admin approval)");
    // Notify referrer that their bonus is pending admin approval
    NotificationsLib.createNotification(
      notificationsState,
      referrerId,
      #referralBonusPending,
      "Referral Bonus Pending",
      "A new user signed up using your referral code. Your \u{20B9}10 bonus is pending admin approval.",
    );
    #ok;
  };

  // Admin approves a referral bonus — sends confirmation notification to referrer
  public shared ({ caller }) func approveReferralBonus(referrerId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve referral bonuses");
    };
    NotificationsLib.createNotification(
      notificationsState,
      referrerId,
      #referralBonusApproved,
      "Referral Bonus Approved!",
      "Your referral bonus of \u{20B9}10 has been approved and credited to your wallet.",
    );
  };
};
