import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import CouponTypes "../types/coupons";

module {
  public type State = {
    coupons : Map.Map<Common.CouponId, CouponTypes.CouponCode>;
    codeIndex : Map.Map<Text, Common.CouponId>; // code text -> coupon id for fast lookup
    var nextCouponId : Common.CouponId;
  };

  // Converts internal CouponCode to shared CouponCodePublic.
  public func toPublic(c : CouponTypes.CouponCode) : CouponTypes.CouponCodePublic {
    {
      id = c.id;
      code = c.code;
      discountPercent = c.discountPercent;
      maxUses = c.maxUses;
      usedCount = c.usedCount;
      isActive = c.isActive;
      expiryTimestamp = c.expiryTimestamp;
      createdBy = c.createdBy;
      createdAt = c.createdAt;
    };
  };

  // Validates that a coupon code string is alphanumeric only
  func isAlphanumeric(code : Text) : Bool {
    if (code.size() == 0) return false;
    for (c in code.toIter()) {
      let isUpper = c >= 'A' and c <= 'Z';
      let isLower = c >= 'a' and c <= 'z';
      let isDigit = c >= '0' and c <= '9';
      if (not (isUpper or isLower or isDigit)) return false;
    };
    true;
  };

  // Admin creates a new coupon code. Returns error if the code already exists.
  public func createCoupon(
    state : State,
    createdBy : Common.UserId,
    input : CouponTypes.CreateCouponInput,
  ) : { #ok : CouponTypes.CouponCodePublic; #err : Text } {
    if (not isAlphanumeric(input.code)) {
      return #err("Coupon code must be alphanumeric (letters and digits only)");
    };
    if (input.discountPercent < 1 or input.discountPercent > 90) {
      return #err("Discount percent must be between 1 and 90");
    };
    if (input.maxUses == 0) {
      return #err("maxUses must be at least 1");
    };
    if (state.codeIndex.containsKey(input.code)) {
      return #err("Coupon code already exists: " # input.code);
    };
    let id = state.nextCouponId;
    state.nextCouponId += 1;
    let coupon : CouponTypes.CouponCode = {
      id;
      code = input.code;
      discountPercent = input.discountPercent;
      maxUses = input.maxUses;
      var usedCount = 0;
      var isActive = true;
      expiryTimestamp = input.expiryTimestamp;
      createdBy;
      createdAt = Time.now();
    };
    state.coupons.add(id, coupon);
    state.codeIndex.add(input.code, id);
    #ok(toPublic(coupon));
  };

  // Admin deactivates a coupon by id (does not delete).
  public func deactivateCoupon(state : State, couponId : Common.CouponId) : { #ok; #err : Text } {
    switch (state.coupons.get(couponId)) {
      case null #err("Coupon not found");
      case (?coupon) {
        coupon.isActive := false;
        #ok;
      };
    };
  };

  // Admin re-activates a previously deactivated coupon.
  public func activateCoupon(state : State, couponId : Common.CouponId) : { #ok; #err : Text } {
    switch (state.coupons.get(couponId)) {
      case null #err("Coupon not found");
      case (?coupon) {
        coupon.isActive := true;
        #ok;
      };
    };
  };

  // Returns all coupons (admin view).
  public func listAllCoupons(state : State) : [CouponTypes.CouponCodePublic] {
    state.coupons.values().map<CouponTypes.CouponCode, CouponTypes.CouponCodePublic>(toPublic).toArray();
  };

  // Validates a coupon code against a note's price.
  // Returns discount details if valid; valid=false with message if not.
  public func validateCoupon(
    state : State,
    code : Text,
    notePrice : Nat,
  ) : CouponTypes.CouponValidationResult {
    let couponId = switch (state.codeIndex.get(code)) {
      case null {
        return { valid = false; discountPercent = 0; finalPrice = 0; message = "Coupon code not found" };
      };
      case (?id) id;
    };
    let coupon = switch (state.coupons.get(couponId)) {
      case null {
        return { valid = false; discountPercent = 0; finalPrice = 0; message = "Coupon not found" };
      };
      case (?c) c;
    };
    if (not coupon.isActive) {
      return { valid = false; discountPercent = 0; finalPrice = 0; message = "Coupon is not active" };
    };
    // Check expiry
    switch (coupon.expiryTimestamp) {
      case (?expiry) {
        if (Time.now() > expiry) {
          return { valid = false; discountPercent = 0; finalPrice = 0; message = "Coupon has expired" };
        };
      };
      case null {};
    };
    if (coupon.usedCount >= coupon.maxUses) {
      return { valid = false; discountPercent = 0; finalPrice = 0; message = "Coupon has reached its maximum usage limit" };
    };
    let discountAmount = (notePrice * coupon.discountPercent) / 100;
    let finalPrice = if (notePrice >= discountAmount) (notePrice - discountAmount : Nat) else 0;
    {
      valid = true;
      discountPercent = coupon.discountPercent;
      finalPrice;
      message = "Coupon applied: " # coupon.discountPercent.toText() # "% off";
    };
  };

  // Atomically marks a coupon as used (increments usedCount).
  // Returns error if the coupon is no longer valid at use time.
  public func applyCoupon(state : State, code : Text) : { #ok; #err : Text } {
    let couponId = switch (state.codeIndex.get(code)) {
      case null return #err("Coupon code not found");
      case (?id) id;
    };
    let coupon = switch (state.coupons.get(couponId)) {
      case null return #err("Coupon not found");
      case (?c) c;
    };
    if (not coupon.isActive) return #err("Coupon is not active");
    switch (coupon.expiryTimestamp) {
      case (?expiry) {
        if (Time.now() > expiry) return #err("Coupon has expired");
      };
      case null {};
    };
    if (coupon.usedCount >= coupon.maxUses) {
      return #err("Coupon has reached its maximum usage limit");
    };
    coupon.usedCount += 1;
    #ok;
  };
};
