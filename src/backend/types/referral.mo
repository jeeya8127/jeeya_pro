import Common "common";

module {
  public type ReferralCode = Text;

  public type ReferralRecord = {
    referrerId : Common.UserId;
    refereeId : Common.UserId;
    bonusAmount : Nat;
    timestamp : Common.Timestamp;
  };

  public type ReferralStats = {
    referralCode : Text;
    inviteLink : Text;
    totalReferrals : Nat;
    totalBonusEarned : Nat;
    recentReferrals : [{ name : Text; joinDate : Common.Timestamp; userId : Common.UserId }];
  };
};
