import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import T "../types/disputes-reputation-alerts";
import NoteTypes "../types/notes";
import PurchaseTypes "../types/purchases";
import Lib "../lib/disputes-reputation-alerts";
import WalletLib "../lib/wallet";
import NotificationsLib "../lib/notifications";
import PreviewAILib "../lib/preview-ai-razorpay";

mixin (
  accessControlState : AccessControl.AccessControlState,
  disputesState : Lib.State,
  notes : Map.Map<Common.NoteId, NoteTypes.Note>,
  purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>,
  walletState : WalletLib.State,
  notificationsState : NotificationsLib.State,
  parState : PreviewAILib.State,
) {

  // ── Buyer: File a dispute ─────────────────────────────────────────────────

  /// Buyer files a dispute against a purchase. One open dispute per purchase allowed.
  public shared ({ caller }) func createDispute(
    input : T.CreateDisputeInput,
    sellerId : Common.UserId,
  ) : async T.DisputePublic {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to file a dispute");
    };
    // Verify caller purchased this note
    let purchase = switch (purchases.get(input.purchaseId)) {
      case null Runtime.trap("Purchase not found");
      case (?p) p;
    };
    if (purchase.buyerId != caller) {
      Runtime.trap("Unauthorized: You did not make this purchase");
    };
    if (purchase.noteId != input.noteId) {
      Runtime.trap("Note ID does not match purchase record");
    };
    // Verify note exists and is active
    switch (notes.get(input.noteId)) {
      case null Runtime.trap("Note not found");
      case (?note) {
        if (not note.isActive) Runtime.trap("Cannot dispute an inactive note");
      };
    };
    let dispute = Lib.createDispute(disputesState, caller, input, sellerId);
    Lib.toDisputePublic(dispute);
  };

  /// Buyer views their own disputes (paginated)
  public shared query ({ caller }) func getMyDisputes(offset : Nat, limit : Nat) : async {
    items : [T.DisputePublic];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    if (caller.isAnonymous()) return { items = []; total = 0; offset; limit; hasMore = false };
    Lib.listDisputesByBuyerPaginated(disputesState, caller, offset, limit);
  };

  // ── Seller: Respond to a dispute ─────────────────────────────────────────

  /// Seller provides a response to a pending dispute against them
  public shared ({ caller }) func respondToDispute(
    disputeId : Common.DisputeId,
    response : Text,
  ) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    Lib.respondToDispute(disputesState, caller, disputeId, response);
  };

  /// Seller views disputes against their notes (paginated)
  public shared query ({ caller }) func getDisputesAgainstMe(offset : Nat, limit : Nat) : async {
    items : [T.DisputePublic];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    if (caller.isAnonymous()) return { items = []; total = 0; offset; limit; hasMore = false };
    Lib.listDisputesBySellerPaginated(disputesState, caller, offset, limit);
  };

  // ── Admin: Dispute management (manual review only, no auto-refund) ────────

  /// Admin lists all disputes across the platform (paginated)
  public shared query ({ caller }) func adminListAllDisputes(offset : Nat, limit : Nat) : async {
    items : [T.DisputePublic];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all disputes");
    };
    Lib.listAllDisputesPaginated(disputesState, offset, limit);
  };

  /// Admin resolves a dispute — sets status and records decision.
  /// If approved → credits buyer wallet and debits seller wallet the original purchase amount.
  /// If rejected → status updated only.
  /// Auto-triggers fraud alert if seller has 3+ approved disputes.
  public shared ({ caller }) func adminResolveDispute(
    input : T.ResolveDisputeInput,
  ) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can resolve disputes");
    };
    switch (Lib.resolveDispute(disputesState, input.disputeId, input)) {
      case null false;
      case (?d) {
        let wasApproved = input.status == #approved;
        // Update seller reputation and trust score
        Lib.updateReputationDispute(disputesState, d.sellerId, wasApproved);
        PreviewAILib.recalcTrustScore(parState, disputesState.sellerReputations, d.sellerId, Time.now());
        if (wasApproved) {
          // Find original purchase amount for this purchase
          let purchaseAmt = switch (purchases.get(d.purchaseId)) {
            case null 0;
            case (?p) p.paidAmount;
          };
          if (purchaseAmt > 0) {
            WalletLib.applyDisputeRefund(walletState, d.buyerId, d.sellerId, purchaseAmt, d.noteId);
          };
          // Notify buyer
          NotificationsLib.createNotification(
            notificationsState,
            d.buyerId,
            #disputeApproved,
            "Dispute Approved",
            "Your dispute has been approved. \u{20B9}" # purchaseAmt.toText() # " has been refunded to your wallet.",
          );
          // Notify seller
          NotificationsLib.createNotification(
            notificationsState,
            d.sellerId,
            #disputeApproved,
            "Dispute Resolved Against You",
            "A dispute for your note has been resolved in the buyer's favour. The purchase amount has been deducted from your wallet.",
          );
          // Auto fraud alert: if seller now has 3+ successful (approved) disputes
          let rep = Lib.getSellerReputationPublic(disputesState, d.sellerId);
          if (rep.successfulDisputeCount >= 3) {
            let _ = Lib.createFraudAlert(
              disputesState,
              d.sellerId,
              "Seller has " # rep.successfulDisputeCount.toText() # " approved disputes — automatic fraud alert triggered",
              rep.successfulDisputeCount,
            );
          };
        } else {
          // Notify buyer of rejection
          NotificationsLib.createNotification(
            notificationsState,
            d.buyerId,
            #disputeRejected,
            "Dispute Rejected",
            "Your dispute has been reviewed and rejected by the admin. Decision: " # input.adminDecision,
          );
        };
        true;
      };
    };
  };

  // ── Seller Reputation ─────────────────────────────────────────────────────

  /// Public: get a seller's reputation (includes hasWarning computed field)
  /// Warning is shown when avgRating < 3.0 AND disputeCount >= 2
  public query func getSellerReputation(sellerId : Common.UserId) : async T.SellerReputationPublic {
    Lib.getSellerReputationPublic(disputesState, sellerId);
  };

  /// Public: check if reputation warning should be shown for a seller
  public query func sellerHasReputationWarning(sellerId : Common.UserId) : async Bool {
    Lib.shouldShowReputationWarning(disputesState, sellerId);
  };

  // ── Admin: Fraud Alerts ───────────────────────────────────────────────────

  /// Admin creates a fraud alert for a seller
  public shared ({ caller }) func adminCreateFraudAlert(
    sellerId : Common.UserId,
    reason : Text,
    disputeCount : Nat,
  ) : async T.FraudAlertPublic {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create fraud alerts");
    };
    let alert = Lib.createFraudAlert(disputesState, sellerId, reason, disputeCount);
    Lib.toFraudAlertPublic(alert);
  };

  /// Admin lists fraud alerts (pass null for all, ?true for resolved only, ?false for unresolved only)
  public shared query ({ caller }) func adminListFraudAlerts(
    resolvedOnly : ?Bool,
  ) : async [T.FraudAlertPublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view fraud alerts");
    };
    Lib.listFraudAlerts(disputesState, resolvedOnly);
  };

  /// Admin resolves (dismisses) a fraud alert
  public shared ({ caller }) func adminResolveFraudAlert(
    alertId : Common.FraudAlertId,
  ) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can resolve fraud alerts");
    };
    Lib.resolveFraudAlert(disputesState, alertId);
  };

  // ── Note Approval Status ──────────────────────────────────────────────────

  /// Get the rejection record for a note (seller or admin)
  public shared query ({ caller }) func getNoteRejection(
    noteId : Common.NoteId,
  ) : async ?T.NoteRejection {
    if (caller.isAnonymous()) return null;
    Lib.getNoteRejection(disputesState, noteId);
  };
};
