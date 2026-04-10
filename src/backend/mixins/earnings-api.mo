import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import EarningsTypes "../types/earnings";
import EarningsLib "../lib/earnings";
import WalletLib "../lib/wallet";
import AdminLib "../lib/admin";

mixin (
  accessControlState : AccessControl.AccessControlState,
  walletState : WalletLib.State,
  adminState : AdminLib.State,
) {
  public shared ({ caller }) func getMyEarningsTrend(numWeeks : Nat) : async EarningsTypes.EarningsTrend {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let txHistory = WalletLib.getTransactionHistory(walletState, caller);
    EarningsLib.getSellerEarningsTrend(caller, numWeeks, txHistory);
  };

  public shared ({ caller }) func getPlatformEarningsTrend(numWeeks : Nat) : async EarningsTypes.EarningsTrend {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Admin access required");
    };
    let commRecords = AdminLib.getCommissionRecords(adminState);
    EarningsLib.getPlatformEarningsTrend(numWeeks, commRecords);
  };
};
