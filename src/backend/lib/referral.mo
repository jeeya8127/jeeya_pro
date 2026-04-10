import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Common "../types/common";
import ReferralTypes "../types/referral";

module {
  public type State = {
    referrals : List.List<ReferralTypes.ReferralRecord>;
    // Map from referral code (Text) -> UserId
    codeToUser : Map.Map<Text, Common.UserId>;
    // Map from UserId -> referral code
    userToCode : Map.Map<Common.UserId, Text>;
    // Track who has already used a referral code (refereeId -> referrerId)
    appliedReferrals : Map.Map<Common.UserId, Common.UserId>;
  };

  let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  // Deterministic 8-char uppercase alphanumeric code from principal text + salt
  public func generateReferralCode(userId : Common.UserId, state : State) : Text {
    // Return existing code if already generated
    switch (state.userToCode.get(userId)) {
      case (?code) return code;
      case null {};
    };
    let salt = "N4S_REF_2026";
    let raw = userId.toText() # salt;
    let alphabetChars = alphabet.toIter().toArray();
    let alphabetSize = alphabetChars.size();
    // Fold all chars into a seed value
    var seed : Nat = 2166136261; // FNV offset basis
    for (c in raw.toIter()) {
      let cv = Text.fromChar(c).size();
      seed := ((seed * 16777619) + cv) % 4294967296;
    };
    // Generate 8 characters
    var code = "";
    var i = 0;
    while (i < 8) {
      let idx = seed % alphabetSize;
      code := code # Text.fromChar(alphabetChars[idx]);
      seed := (seed * 1664525 + 1013904223) % 4294967296;
      i += 1;
    };
    // Handle collision: if code is taken, keep advancing seed
    var finalCode = code;
    var attempts = 0;
    while (state.codeToUser.containsKey(finalCode) and attempts < 100) {
      seed := (seed * 1664525 + 1013904223) % 4294967296;
      var newCode = "";
      var j = 0;
      while (j < 8) {
        let idx = seed % alphabetSize;
        newCode := newCode # Text.fromChar(alphabetChars[idx]);
        seed := (seed * 1664525 + 1013904223) % 4294967296;
        j += 1;
      };
      finalCode := newCode;
      attempts += 1;
    };
    state.codeToUser.add(finalCode, userId);
    state.userToCode.add(userId, finalCode);
    finalCode;
  };

  public func validateReferralCode(code : Text, state : State) : ?Common.UserId {
    state.codeToUser.get(code);
  };

  public func recordReferral(referrerId : Common.UserId, refereeId : Common.UserId, state : State) : () {
    let record : ReferralTypes.ReferralRecord = {
      referrerId;
      refereeId;
      bonusAmount = 1000; // ₹10 in paise
      timestamp = Time.now();
    };
    state.referrals.add(record);
    state.appliedReferrals.add(refereeId, referrerId);
  };

  public func getReferralStats(userId : Common.UserId, state : State) : ReferralTypes.ReferralStats {
    let code = generateReferralCode(userId, state);
    let inviteLink = "https://notes4study.app/join?ref=" # code;
    let myReferrals = state.referrals.filter(func(r) { r.referrerId == userId });
    let totalReferrals = myReferrals.size();
    let totalBonusEarned = totalReferrals * 1000;
    // Recent 10 referrals (most recent last in list)
    let allMyReferrals = myReferrals.toArray();
    let total = allMyReferrals.size();
    let recentCount = if (total > 10) 10 else total;
    let startIdx : Int = (total : Int) - (recentCount : Int);
    let recent = allMyReferrals.sliceToArray(startIdx, total);
    let recentReferrals = recent.map(
      func(r : ReferralTypes.ReferralRecord) : { name : Text; joinDate : Common.Timestamp; userId : Common.UserId } {
        {
          name = r.refereeId.toText();
          joinDate = r.timestamp;
          userId = r.refereeId;
        };
      }
    );
    {
      referralCode = code;
      inviteLink;
      totalReferrals;
      totalBonusEarned;
      recentReferrals;
    };
  };

  public func hasAppliedReferral(userId : Common.UserId, state : State) : Bool {
    state.appliedReferrals.containsKey(userId);
  };
};
