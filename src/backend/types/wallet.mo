import Common "common";

module {
  public type TransactionId = Nat;

  public type TxType = {
    #TopUp;
    #Withdrawal;
    #Purchase;
    #Earning;
    #ReferralBonus;
    #FeaturedListing;  // seller pays to feature their note
    #RazorpayTopUp;    // wallet top-up via Razorpay INR payment
  };

  public type WalletTransaction = {
    id : TransactionId;
    userId : Common.UserId;
    txType : TxType;
    amount : Nat;
    description : Text;
    timestamp : Common.Timestamp;
  };

  public type Wallet = {
    userId : Common.UserId;
    var balance : Nat;
    var lastUpdated : Common.Timestamp;
  };

  public type WalletPublic = {
    userId : Common.UserId;
    balance : Nat;
    lastUpdated : Common.Timestamp;
  };

  public type WithdrawalStatus = {
    #pending;
    #approved;
    #rejected;
  };

  // Payout status tracks the bank transfer lifecycle after admin approval
  public type PayoutStatus = {
    #pending;
    #processing;
    #completed;
    #failed;
  };

  // Bank account details provided by the user when requesting withdrawal
  public type BankAccountDetails = {
    bankName : Text;
    accountNumber : Text;
    ifscCode : Text;
    accountHolderName : Text;
  };

  // Withdrawal request submitted by a user, approved/rejected by admin.
  // finalPayout is set at approval time: amount minus 5% platform fee.
  // payoutScheduledAt is set when admin approves; payoutStatus tracks bank transfer.
  public type WithdrawalRequest = {
    id : Common.WithdrawalRequestId;
    userId : Common.UserId;
    amount : Nat;                     // requested gross amount in rupees
    status : WithdrawalStatus;
    requestedAt : Common.Timestamp;
    processedAt : ?Common.Timestamp;
    adminNote : ?Text;
    finalPayout : ?Nat;               // net amount after 5% platform fee, set on approval
    bankAccountDetails : ?BankAccountDetails;
    payoutStatus : PayoutStatus;
    payoutScheduledAt : ?Common.Timestamp;
    payoutCompletedAt : ?Common.Timestamp;
    payoutFailureReason : ?Text;
  };
};
