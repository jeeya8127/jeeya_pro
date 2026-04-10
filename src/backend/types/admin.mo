import Common "common";

module {
  // Aggregated platform statistics for the admin dashboard
  public type AdminStats = {
    totalUsers : Nat;
    totalNotes : Nat;
    totalSales : Nat;
    totalRevenue : Nat;         // sum of all paidAmounts in rupees
    totalCommission : Nat;      // sum of all commission amounts collected
    commissionRate : Nat;       // current commission percentage (1–20)
    activeUsers : Nat;          // users not suspended
    pendingWithdrawals : Nat;   // count of withdrawal requests awaiting admin approval
  };

  // A view of a user as seen by the admin
  public type UserRecord = {
    userId : Common.UserId;
    role : Text;               // e.g. "user", "admin"
    notesCount : Nat;
    purchasesCount : Nat;
    joinedAt : Common.Timestamp;
    isSuspended : Bool;
  };

  // Platform-level settings controllable by admin
  public type PlatformSettings = {
    commissionRate : Nat;      // percentage: 1–20, default 5
    maintenanceMode : Bool;
  };

  // A single commission record stored per sale
  public type CommissionRecord = {
    purchaseId : Common.PurchaseId;
    noteId : Common.NoteId;
    sellerId : Common.UserId;
    buyerId : Common.UserId;
    saleAmount : Nat;
    commissionAmount : Nat;
    sellerAmount : Nat;
    recordedAt : Common.Timestamp;
  };

  // Input for paginated user listing
  public type ListUsersInput = {
    offset : Nat;
    limit : Nat;
  };
};
