import Common "common";

module {
  public type CommissionId = Nat;

  public type CommissionRecord = {
    id : CommissionId;
    noteId : Common.NoteId;
    buyerId : Common.UserId;
    sellerId : Common.UserId;
    saleAmount : Nat;
    commissionAmount : Nat;
    sellerAmount : Nat;
    timestamp : Common.Timestamp;
  };

  public type CommissionState = {
    var commissionRatePct : Nat;
  };
};
