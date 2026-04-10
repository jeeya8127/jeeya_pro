import Common "common";

module {
  public type Purchase = {
    id : Common.PurchaseId;
    noteId : Common.NoteId;
    buyerId : Common.UserId;
    paidAmount : Nat;       // actual amount paid (after coupon discount)
    originalPrice : Nat;    // note's listed price before discount
    couponCode : ?Text;     // applied coupon code, if any
    purchasedAt : Common.Timestamp;
    stripePaymentId : Text; // empty string for wallet-direct purchases
  };

  // Result variants for purchaseNote (wallet-direct flow)
  public type PurchaseResult = {
    #ok : Purchase;
    #alreadyPurchased;
    #noteNotFound;
    #notApproved;
    #insufficientBalance;
    #selfPurchase;
    #couponInvalid : Text;
  };

  public type PurchaseNoteInput = {
    noteId : Common.NoteId;
    stripePaymentId : Text;
  };
};
