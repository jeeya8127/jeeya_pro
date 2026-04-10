import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import AdminTypes "../types/admin";
import NoteTypes "../types/notes";
import PurchaseTypes "../types/purchases";

module {
  // State owned and managed by the admin domain
  public type State = {
    // Mutable platform settings
    var commissionRate : Nat;        // default 5 (5%)
    var maintenanceMode : Bool;
    // Commission ledger: one record per completed sale
    commissionRecords : Map.Map<Common.PurchaseId, AdminTypes.CommissionRecord>;
    // Suspended user principals
    suspendedUsers : Map.Map<Common.UserId, Common.Timestamp>;
    // User join timestamps (written at registration time by auth flow)
    userJoinedAt : Map.Map<Common.UserId, Common.Timestamp>;
  };

  // Aggregate platform statistics across notes and purchases state
  public func getAdminStats(
    adminState : State,
    notes : Map.Map<Common.NoteId, NoteTypes.Note>,
    purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>,
    userCount : Nat,
    pendingWithdrawals : Nat,
  ) : AdminTypes.AdminStats {
    let totalNotes = notes.size();
    let totalSales = purchases.size();
    let totalRevenue = purchases.values().foldLeft(0, func(acc : Nat, p : PurchaseTypes.Purchase) : Nat {
      acc + p.paidAmount
    });
    let totalCommission = adminState.commissionRecords.values().foldLeft(0, func(acc : Nat, r : AdminTypes.CommissionRecord) : Nat {
      acc + r.commissionAmount
    });
    let suspendedCount = adminState.suspendedUsers.size();
    let activeUsers = if (userCount >= suspendedCount) (userCount - suspendedCount : Nat) else 0;
    {
      totalUsers = userCount;
      totalNotes;
      totalSales;
      totalRevenue;
      totalCommission;
      commissionRate = adminState.commissionRate;
      activeUsers;
      pendingWithdrawals;
    };
  };

  // List all registered users with admin view details (paginated)
  public func listAllUsers(
    adminState : State,
    accessControlState : AccessControl.AccessControlState,
    notes : Map.Map<Common.NoteId, NoteTypes.Note>,
    purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>,
    input : AdminTypes.ListUsersInput,
  ) : [AdminTypes.UserRecord] {
    // Collect all users from userRoles map
    let allUserEntries = accessControlState.userRoles.entries().toArray();
    let total = allUserEntries.size();
    if (input.offset >= total) return [];
    let end_ = Nat.min(input.offset + input.limit, total);
    let result = List.empty<AdminTypes.UserRecord>();
    var i = input.offset;
    while (i < end_) {
      let (userId, role) = allUserEntries[i];
      let userNoteCount = notes.values().filter(func(n : NoteTypes.Note) : Bool {
        n.sellerId == userId
      }).size();
      let userPurchaseCount = purchases.values().filter(func(p : PurchaseTypes.Purchase) : Bool {
        p.buyerId == userId
      }).size();
      let joinedAt = switch (adminState.userJoinedAt.get(userId)) {
        case (?t) t;
        case null 0;
      };
      let isSuspended = adminState.suspendedUsers.containsKey(userId);
      let roleText = switch (role) {
        case (#admin) "admin";
        case (#user) "user";
        case (#guest) "guest";
      };
      result.add({
        userId;
        role = roleText;
        notesCount = userNoteCount;
        purchasesCount = userPurchaseCount;
        joinedAt;
        isSuspended;
      });
      i += 1;
    };
    result.toArray();
  };

  // Mark a user as suspended (they cannot log in or transact)
  public func suspendUser(adminState : State, targetUserId : Common.UserId) : () {
    adminState.suspendedUsers.add(targetUserId, Time.now());
  };

  // Remove a user's suspension
  public func reinstateUser(adminState : State, targetUserId : Common.UserId) : () {
    adminState.suspendedUsers.remove(targetUserId);
  };

  // Check whether a user is currently suspended
  public func isSuspended(adminState : State, userId : Common.UserId) : Bool {
    adminState.suspendedUsers.containsKey(userId);
  };

  // Return the current platform settings
  public func getPlatformSettings(adminState : State) : AdminTypes.PlatformSettings {
    {
      commissionRate = adminState.commissionRate;
      maintenanceMode = adminState.maintenanceMode;
    };
  };

  // Update the commission rate; validates that new rate is in range 1–20
  public func updateCommissionRate(adminState : State, newRate : Nat) : AdminTypes.PlatformSettings {
    if (newRate < 1 or newRate > 20) {
      Runtime.trap("Commission rate must be between 1 and 20");
    };
    adminState.commissionRate := newRate;
    {
      commissionRate = adminState.commissionRate;
      maintenanceMode = adminState.maintenanceMode;
    };
  };

  // Record a commission entry when a sale completes
  public func recordCommission(
    adminState : State,
    purchaseId : Common.PurchaseId,
    noteId : Common.NoteId,
    sellerId : Common.UserId,
    buyerId : Common.UserId,
    saleAmount : Nat,
    recordedAt : Common.Timestamp,
  ) : AdminTypes.CommissionRecord {
    let commissionAmount = saleAmount * adminState.commissionRate / 100;
    let sellerAmount = if (saleAmount >= commissionAmount) (saleAmount - commissionAmount : Nat) else 0;
    let record : AdminTypes.CommissionRecord = {
      purchaseId;
      noteId;
      sellerId;
      buyerId;
      saleAmount;
      commissionAmount;
      sellerAmount;
      recordedAt;
    };
    adminState.commissionRecords.add(purchaseId, record);
    record;
  };

  // Return all commission records (admin view)
  public func getCommissionRecords(adminState : State) : [AdminTypes.CommissionRecord] {
    adminState.commissionRecords.values().toArray();
  };

  // Calculate how much commission to take on a given sale amount
  public func calculateCommission(adminState : State, saleAmount : Nat) : Nat {
    saleAmount * adminState.commissionRate / 100;
  };
};
