import Common "common";

module {
  // A discount coupon created by admins
  public type CouponCode = {
    id : Common.CouponId;
    code : Text;                  // unique human-readable code, e.g. "NOTES20"
    discountPercent : Nat;        // percentage off the note price (1–100)
    maxUses : Nat;                // 0 = unlimited
    var usedCount : Nat;          // number of times the coupon has been used
    var isActive : Bool;
    expiryTimestamp : ?Common.Timestamp; // null = never expires
    createdBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  // Shared (API) version — no var fields
  public type CouponCodePublic = {
    id : Common.CouponId;
    code : Text;
    discountPercent : Nat;
    maxUses : Nat;
    usedCount : Nat;
    isActive : Bool;
    expiryTimestamp : ?Common.Timestamp;
    createdBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  // Result returned by validateCoupon
  public type CouponValidationResult = {
    valid : Bool;
    discountPercent : Nat;
    finalPrice : Nat;   // price after discount applied (0 if invalid)
    message : Text;
  };

  // Input for creating a coupon (admin)
  public type CreateCouponInput = {
    code : Text;
    discountPercent : Nat;
    maxUses : Nat;            // 0 = unlimited
    expiryTimestamp : ?Common.Timestamp;
  };
};
