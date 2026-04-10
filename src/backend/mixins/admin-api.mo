import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import AdminTypes "../types/admin";
import NoteTypes "../types/notes";
import PurchaseTypes "../types/purchases";
import WalletTypes "../types/wallet";
import AdminLib "../lib/admin";
import WalletLib "../lib/wallet";
import NotesLib "../lib/notes";
import NotificationsLib "../lib/notifications";
import DisputesLib "../lib/disputes-reputation-alerts";

mixin (
  accessControlState : AccessControl.AccessControlState,
  adminState : AdminLib.State,
  notes : Map.Map<Common.NoteId, NoteTypes.Note>,
  purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>,
  walletState : WalletLib.State,
  notificationsState : NotificationsLib.State,
  verifiedSellers : Map.Map<Common.UserId, Common.Timestamp>,
  notesState : NotesLib.State,
  disputesState : DisputesLib.State,
) {
  // Return aggregated platform stats (admin only)
  public query ({ caller }) func getAdminStats() : async AdminTypes.AdminStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view platform stats");
    };
    let userCount = accessControlState.userRoles.size();
    let pendingWithdrawals = WalletLib.getPendingWithdrawalRequests(walletState).size();
    AdminLib.getAdminStats(adminState, notes, purchases, userCount, pendingWithdrawals);
  };

  // Return paginated list of all registered users (admin only)
  public query ({ caller }) func listAllUsers(input : AdminTypes.ListUsersInput) : async [AdminTypes.UserRecord] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list users");
    };
    AdminLib.listAllUsers(adminState, accessControlState, notes, purchases, input);
  };

  // Suspend a user account (admin only)
  public shared ({ caller }) func suspendUser(targetUserId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can suspend users");
    };
    AdminLib.suspendUser(adminState, targetUserId);
  };

  // Reinstate a previously suspended user (admin only)
  public shared ({ caller }) func reinstateUser(targetUserId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reinstate users");
    };
    AdminLib.reinstateUser(adminState, targetUserId);
  };

  // Approve a note — sets isActive = true, approvalStatus = #approved (admin only)
  public shared ({ caller }) func approveNote(noteId : Common.NoteId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve notes");
    };
    switch (notes.get(noteId)) {
      case (null) Runtime.trap("Note not found");
      case (?note) {
        note.isActive := true;
        note.approvalStatus := #approved;
        note.rejectionReason := null;
        // Notify the note author
        NotificationsLib.createNotification(
          notificationsState,
          note.sellerId,
          #noteApproved,
          "Note Approved",
          "Your note \"" # note.title # "\" has been approved and is now live on the marketplace.",
        );
      };
    };
  };

  // Reject a note — sets isActive = false, approvalStatus = #rejected, records reason (admin only)
  public shared ({ caller }) func rejectNote(noteId : Common.NoteId, reason : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reject notes");
    };
    switch (notes.get(noteId)) {
      case (null) Runtime.trap("Note not found");
      case (?note) {
        note.isActive := false;
        note.approvalStatus := #rejected;
        note.rejectionReason := ?reason;
        // Record rejection in disputes/reputation state for tracking
        DisputesLib.recordNoteRejection(disputesState, noteId, reason);
        // Notify the seller
        NotificationsLib.createNotification(
          notificationsState,
          note.sellerId,
          #noteRejected,
          "Note Rejected",
          "Your note \"" # note.title # "\" was rejected. Reason: " # reason # ". You can update and resubmit it.",
        );
      };
    };
  };

  // Get all pending notes awaiting admin review (admin only)
  public shared query ({ caller }) func getPendingNotes() : async [NoteTypes.NotePublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view pending notes");
    };
    NotesLib.getPendingNotes(notesState);
  };

  // Remove a note — sets isActive = false (admin only)
  public shared ({ caller }) func removeNote(noteId : Common.NoteId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove notes");
    };
    switch (notes.get(noteId)) {
      case (null) Runtime.trap("Note not found");
      case (?note) {
        note.isActive := false;
        // Notify the note author
        NotificationsLib.createNotification(
          notificationsState,
          note.sellerId,
          #noteRemoved,
          "Note Removed",
          "Your note \"" # note.title # "\" has been removed from the marketplace by an admin.",
        );
      };
    };
  };

  // Mark or unmark a note as featured (admin only). Sets 30-day expiry when featuring.
  public shared ({ caller }) func markNoteFeatured(noteId : Common.NoteId, isFeatured : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can feature notes");
    };
    switch (notes.get(noteId)) {
      case (null) Runtime.trap("Note not found");
      case (?note) {
        note.isFeatured := isFeatured;
        if (isFeatured) {
          let thirtyDaysNs : Common.Timestamp = 30 * 24 * 60 * 60 * 1_000_000_000;
          note.featureExpiryTimestamp := ?(Time.now() + thirtyDaysNs);
        } else {
          note.featureExpiryTimestamp := null;
        };
      };
    };
  };

  // Return current platform settings (admin only)
  public query ({ caller }) func getPlatformSettings() : async AdminTypes.PlatformSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view platform settings");
    };
    AdminLib.getPlatformSettings(adminState);
  };

  // Update the commission rate (1–20); returns updated settings (admin only)
  public shared ({ caller }) func updateCommissionRate(newRate : Nat) : async AdminTypes.PlatformSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update commission rate");
    };
    AdminLib.updateCommissionRate(adminState, newRate);
  };

  // Return all commission records collected by the platform (admin only)
  public query ({ caller }) func getCommissionRecords() : async [AdminTypes.CommissionRecord] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view commission records");
    };
    AdminLib.getCommissionRecords(adminState);
  };

  // Return all pending withdrawal requests (admin only)
  public query ({ caller }) func getPendingWithdrawals() : async [WalletTypes.WithdrawalRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view pending withdrawals");
    };
    WalletLib.getPendingWithdrawalRequests(walletState);
  };

  // Return all withdrawal requests — all statuses (admin only)
  public query ({ caller }) func getAllWithdrawals() : async [WalletTypes.WithdrawalRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all withdrawals");
    };
    WalletLib.getAllWithdrawalRequests(walletState);
  };

  // Approve a withdrawal: deducts 5% platform fee, records transaction, schedules payout (admin only)
  public shared ({ caller }) func approveWithdrawal(requestId : Common.WithdrawalRequestId) : async { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve withdrawals");
    };
    let result = WalletLib.approveWithdrawal(walletState, requestId, adminState.commissionRate);
    switch (result) {
      case (#ok(req)) {
        let payout = switch (req.finalPayout) {
          case (?p) p;
          case null req.amount;
        };
        NotificationsLib.createNotification(
          notificationsState,
          req.userId,
          #withdrawalApproved,
          "Withdrawal Approved",
          "Your withdrawal of \u{20B9}" # req.amount.toText() # " has been approved. You will receive \u{20B9}" # payout.toText() # " after platform fee.",
        );
      };
      case (#err(_)) {};
    };
    result;
  };

  // Reject a withdrawal request with an admin reason (admin only)
  public shared ({ caller }) func rejectWithdrawal(requestId : Common.WithdrawalRequestId, reason : Text) : async { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reject withdrawals");
    };
    let result = WalletLib.rejectWithdrawal(walletState, requestId, reason);
    switch (result) {
      case (#ok(req)) {
        NotificationsLib.createNotification(
          notificationsState,
          req.userId,
          #withdrawalRejected,
          "Withdrawal Rejected",
          "Your withdrawal request of \u{20B9}" # req.amount.toText() # " was rejected. Reason: " # reason # ". Your balance has been refunded.",
        );
      };
      case (#err(_)) {};
    };
    result;
  };

  // Mark a payout as completed (bank transfer confirmed) (admin only)
  public shared ({ caller }) func markPayoutCompleted(withdrawalId : Common.WithdrawalRequestId) : async { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can mark payouts as completed");
    };
    WalletLib.markPayoutCompleted(walletState, withdrawalId);
  };

  // Mark a payout as failed with a reason (admin only)
  public shared ({ caller }) func markPayoutFailed(withdrawalId : Common.WithdrawalRequestId, reason : Text) : async { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can mark payouts as failed");
    };
    WalletLib.markPayoutFailed(walletState, withdrawalId, reason);
  };

  // Returns all withdrawal requests with #processing payout status, sorted by scheduled time (admin only)
  public query ({ caller }) func getPayoutSchedule() : async [WalletTypes.WithdrawalRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view payout schedule");
    };
    WalletLib.getPayoutSchedule(walletState);
  };

  // Grant verified-seller badge to a user (admin only)
  public shared ({ caller }) func verifySeller(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can verify sellers");
    };
    verifiedSellers.add(userId, Time.now());
  };

  // Revoke verified-seller badge from a user (admin only)
  public shared ({ caller }) func unverifySeller(userId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can unverify sellers");
    };
    verifiedSellers.remove(userId);
  };

  // Public query: check whether a seller has the verified badge
  public query func isSellerVerified(userId : Common.UserId) : async Bool {
    verifiedSellers.containsKey(userId);
  };

  // Public query: return the timestamp when a seller was verified (null if not verified)
  public query func getSellerVerifiedAt(userId : Common.UserId) : async ?Common.Timestamp {
    verifiedSellers.get(userId);
  };
};
