import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import WalletTypes "../types/wallet";

module {
  public type State = {
    wallets : Map.Map<Common.UserId, WalletTypes.Wallet>;
    transactions : List.List<WalletTypes.WalletTransaction>;
    withdrawalRequests : Map.Map<Common.WithdrawalRequestId, WalletTypes.WithdrawalRequest>;
    var nextTxId : WalletTypes.TransactionId;
    var nextWithdrawalId : Common.WithdrawalRequestId;
    // Pending top-up sessions: sessionId -> (userId, amountInRupees)
    pendingTopUpSessions : Map.Map<Text, (Common.UserId, Nat)>;
    // Already-confirmed session ids — prevents double-crediting
    confirmedSessions : Set.Set<Text>;
  };

  func getOrCreateWallet(state : State, userId : Common.UserId) : WalletTypes.Wallet {
    switch (state.wallets.get(userId)) {
      case (?w) w;
      case null {
        let w : WalletTypes.Wallet = {
          userId;
          var balance = 0;
          var lastUpdated = Time.now();
        };
        state.wallets.add(userId, w);
        w;
      };
    };
  };

  func addTransaction(state : State, userId : Common.UserId, txType : WalletTypes.TxType, amount : Nat, description : Text) {
    let id = state.nextTxId;
    state.nextTxId += 1;
    let tx : WalletTypes.WalletTransaction = {
      id;
      userId;
      txType;
      amount;
      description;
      timestamp = Time.now();
    };
    state.transactions.add(tx);
  };

  func toPublic(w : WalletTypes.Wallet) : WalletTypes.WalletPublic {
    { userId = w.userId; balance = w.balance; lastUpdated = w.lastUpdated };
  };

  public func topUp(state : State, userId : Common.UserId, amount : Nat) : WalletTypes.WalletPublic {
    if (amount == 0) Runtime.trap("Top-up amount must be greater than zero");
    let wallet = getOrCreateWallet(state, userId);
    wallet.balance += amount;
    wallet.lastUpdated := Time.now();
    addTransaction(state, userId, #TopUp, amount, "Wallet top-up of \u{20B9}" # amount.toText());
    toPublic(wallet);
  };

  // Basic IFSC format check: 4 uppercase letters + 0 + 6 alphanumeric chars (total 11)
  func isValidIfsc(ifsc : Text) : Bool {
    if (ifsc.size() != 11) return false;
    let chars = ifsc.toIter().toArray();
    // First 4 must be uppercase letters
    var i = 0;
    while (i < 4) {
      let c = chars[i];
      if (not (c >= 'A' and c <= 'Z')) return false;
      i += 1;
    };
    // 5th char must be '0'
    if (chars[4] != '0') return false;
    // Last 6 must be alphanumeric
    var j = 5;
    while (j < 11) {
      let c = chars[j];
      let isUpper = c >= 'A' and c <= 'Z';
      let isDigit = c >= '0' and c <= '9';
      if (not (isUpper or isDigit)) return false;
      j += 1;
    };
    true;
  };

  // Request a withdrawal — reserves balance and creates a pending request.
  // Returns error text if balance is insufficient or IFSC is invalid.
  public func requestWithdrawal(state : State, userId : Common.UserId, amount : Nat, bankAccountDetails : ?WalletTypes.BankAccountDetails) : { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    if (amount == 0) return #err("Withdrawal amount must be greater than zero");
    let wallet = getOrCreateWallet(state, userId);
    if (wallet.balance < amount) return #err("Insufficient balance");
    // Validate IFSC if bank details provided
    switch (bankAccountDetails) {
      case (?details) {
        if (not isValidIfsc(details.ifscCode)) {
          return #err("Invalid IFSC code. Must be 11 characters: 4 letters + 0 + 6 alphanumeric (e.g. SBIN0001234)");
        };
        if (details.accountNumber.size() == 0) return #err("Account number cannot be empty");
        if (details.accountHolderName.size() == 0) return #err("Account holder name cannot be empty");
        if (details.bankName.size() == 0) return #err("Bank name cannot be empty");
      };
      case null {};
    };
    // Reserve the balance immediately
    wallet.balance -= amount;
    wallet.lastUpdated := Time.now();
    let id = state.nextWithdrawalId;
    state.nextWithdrawalId += 1;
    let req : WalletTypes.WithdrawalRequest = {
      id;
      userId;
      amount;
      status = #pending;
      requestedAt = Time.now();
      processedAt = null;
      adminNote = null;
      finalPayout = null;
      bankAccountDetails;
      payoutStatus = #pending;
      payoutScheduledAt = null;
      payoutCompletedAt = null;
      payoutFailureReason = null;
    };
    state.withdrawalRequests.add(id, req);
    #ok(req);
  };

  // Admin approves a withdrawal request: deducts 5% platform fee from amount,
  // sets payoutStatus=#processing, payoutScheduledAt=now(), and records finalPayout.
  public func approveWithdrawal(state : State, requestId : Common.WithdrawalRequestId, commissionRatePct : Nat) : { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    switch (state.withdrawalRequests.get(requestId)) {
      case null #err("Withdrawal request not found");
      case (?req) {
        if (req.status != #pending) return #err("Withdrawal request is not pending");
        let commissionAmt = (req.amount * commissionRatePct) / 100;
        let payout = if (req.amount >= commissionAmt) (req.amount - commissionAmt : Nat) else 0;
        let updated : WalletTypes.WithdrawalRequest = {
          req with
          status = #approved;
          processedAt = ?Time.now();
          finalPayout = ?payout;
          adminNote = null;
          payoutStatus = #processing;
          payoutScheduledAt = ?Time.now();
        };
        state.withdrawalRequests.add(requestId, updated);
        addTransaction(state, req.userId, #Withdrawal, payout, "Withdrawal approved: \u{20B9}" # payout.toText() # " (after 5% fee)");
        #ok(updated);
      };
    };
  };

  // Admin rejects a withdrawal request: releases the reserved balance, sets status to #rejected.
  public func rejectWithdrawal(state : State, requestId : Common.WithdrawalRequestId, reason : Text) : { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    switch (state.withdrawalRequests.get(requestId)) {
      case null #err("Withdrawal request not found");
      case (?req) {
        if (req.status != #pending) return #err("Withdrawal request is not pending");
        // Refund the reserved balance
        let wallet = getOrCreateWallet(state, req.userId);
        wallet.balance += req.amount;
        wallet.lastUpdated := Time.now();
        let updated : WalletTypes.WithdrawalRequest = {
          req with
          status = #rejected;
          processedAt = ?Time.now();
          adminNote = ?reason;
          finalPayout = null;
        };
        state.withdrawalRequests.add(requestId, updated);
        #ok(updated);
      };
    };
  };

  // Admin marks a payout as completed (bank transfer confirmed).
  public func markPayoutCompleted(state : State, withdrawalId : Common.WithdrawalRequestId) : { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    switch (state.withdrawalRequests.get(withdrawalId)) {
      case null #err("Withdrawal request not found");
      case (?req) {
        if (req.payoutStatus != #processing) {
          return #err("Payout is not in processing state");
        };
        let updated : WalletTypes.WithdrawalRequest = {
          req with
          payoutStatus = #completed;
          payoutCompletedAt = ?Time.now();
        };
        state.withdrawalRequests.add(withdrawalId, updated);
        #ok(updated);
      };
    };
  };

  // Admin marks a payout as failed with a reason, and refunds the finalPayout to user's wallet.
  public func markPayoutFailed(state : State, withdrawalId : Common.WithdrawalRequestId, reason : Text) : { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    switch (state.withdrawalRequests.get(withdrawalId)) {
      case null #err("Withdrawal request not found");
      case (?req) {
        if (req.payoutStatus != #processing) {
          return #err("Payout is not in processing state");
        };
        let refundAmount = switch (req.finalPayout) {
          case null 0;
          case (?amt) amt;
        };
        // Refund the net payout amount back to the user's wallet
        if (refundAmount > 0) {
          let wallet = getOrCreateWallet(state, req.userId);
          wallet.balance += refundAmount;
          wallet.lastUpdated := Time.now();
          addTransaction(state, req.userId, #TopUp, refundAmount, "Payout failed — refunded \u{20B9}" # refundAmount.toText() # " to wallet");
        };
        let updated : WalletTypes.WithdrawalRequest = {
          req with
          payoutStatus = #failed;
          payoutFailureReason = ?reason;
        };
        state.withdrawalRequests.add(withdrawalId, updated);
        #ok(updated);
      };
    };
  };

  // Returns all withdrawal requests belonging to the given user.
  public func getWithdrawalRequestsByUser(state : State, userId : Common.UserId) : [WalletTypes.WithdrawalRequest] {
    state.withdrawalRequests.values().filter(func(r : WalletTypes.WithdrawalRequest) : Bool {
      r.userId == userId
    }).toArray();
  };

  // Returns all withdrawal requests with #pending status (admin view).
  public func getPendingWithdrawalRequests(state : State) : [WalletTypes.WithdrawalRequest] {
    state.withdrawalRequests.values().filter(func(r : WalletTypes.WithdrawalRequest) : Bool {
      r.status == #pending
    }).toArray();
  };

  // Returns all withdrawal requests in #processing payout state, sorted by payoutScheduledAt
  public func getPayoutSchedule(state : State) : [WalletTypes.WithdrawalRequest] {
    let processing = state.withdrawalRequests.values().filter(func(r : WalletTypes.WithdrawalRequest) : Bool {
      r.payoutStatus == #processing
    }).toArray();
    // Sort by payoutScheduledAt ascending (earlier scheduled first)
    processing.sort(func(a : WalletTypes.WithdrawalRequest, b : WalletTypes.WithdrawalRequest) : Order.Order {
      let aTime = switch (a.payoutScheduledAt) { case null 0; case (?t) t };
      let bTime = switch (b.payoutScheduledAt) { case null 0; case (?t) t };
      Int.compare(aTime, bTime);
    });
  };

  // Returns all withdrawal requests (admin view — all statuses).
  public func getAllWithdrawalRequests(state : State) : [WalletTypes.WithdrawalRequest] {
    state.withdrawalRequests.values().toArray();
  };

  public func recordPurchaseDebit(state : State, buyerId : Common.UserId, amount : Nat, noteId : Common.NoteId) : () {
    let wallet = getOrCreateWallet(state, buyerId);
    if (wallet.balance >= amount) {
      wallet.balance -= amount;
    };
    wallet.lastUpdated := Time.now();
    addTransaction(state, buyerId, #Purchase, amount, "Purchased note #" # noteId.toText());
  };

  // Records earnings for a seller after commission deduction. Returns the seller net amount.
  public func recordEarningCredit(state : State, sellerId : Common.UserId, amount : Nat, noteId : Common.NoteId, commissionRatePct : Nat) : Nat {
    let commissionAmt = (amount * commissionRatePct) / 100;
    let sellerNet = if (amount >= commissionAmt) (amount - commissionAmt : Nat) else 0;
    let wallet = getOrCreateWallet(state, sellerId);
    wallet.balance += sellerNet;
    wallet.lastUpdated := Time.now();
    addTransaction(state, sellerId, #Earning, sellerNet, "Earned from note #" # noteId.toText() # " (\u{20B9}" # sellerNet.toText() # " after 5% commission)");
    sellerNet;
  };

  public func getBalance(state : State, userId : Common.UserId) : Nat {
    switch (state.wallets.get(userId)) {
      case (?w) w.balance;
      case null 0;
    };
  };

  public func getWallet(state : State, userId : Common.UserId) : WalletTypes.WalletPublic {
    toPublic(getOrCreateWallet(state, userId));
  };

  public func getTransactionHistory(state : State, userId : Common.UserId) : [WalletTypes.WalletTransaction] {
    state.transactions.filter(func(tx) { tx.userId == userId }).toArray();
  };

  // Paginated transaction history for a user.
  public func getTransactionHistoryPaginated(
    state : State,
    userId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : {
    items : [WalletTypes.WalletTransaction];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    let all = state.transactions.filter(func(tx : WalletTypes.WalletTransaction) : Bool {
      tx.userId == userId
    }).toArray();
    // Return newest first (reverse)
    let reversed = all.reverse();
    let total = reversed.size();
    let cap = if (limit > 100) 100 else if (limit == 0) 20 else limit;
    if (offset >= total) {
      return { items = []; total; offset; limit = cap; hasMore = false };
    };
    let endIdx = Nat.min(offset + cap, total);
    let items = reversed.sliceToArray(offset, endIdx);
    { items; total; offset; limit = cap; hasMore = endIdx < total };
  };

  // Credit wallet via Razorpay payment (same as topUp but uses #RazorpayTopUp tx type)
  public func razorpayTopUp(state : State, userId : Common.UserId, amount : Nat) : WalletTypes.WalletPublic {
    if (amount == 0) Runtime.trap("Top-up amount must be greater than zero");
    let wallet = getOrCreateWallet(state, userId);
    wallet.balance += amount;
    wallet.lastUpdated := Time.now();
    addTransaction(state, userId, #RazorpayTopUp, amount, "Razorpay wallet top-up of \u{20B9}" # amount.toText());
    toPublic(wallet);
  };

  public func getEarningTransactions(state : State, userId : Common.UserId) : [WalletTypes.WalletTransaction] {
    state.transactions.filter(func(tx) { tx.userId == userId and tx.txType == #Earning }).toArray();
  };

  // Credits a referral bonus to a user's wallet with #ReferralBonus tx type
  public func recordReferralBonus(state : State, userId : Common.UserId, amount : Nat, description : Text) : () {
    let wallet = getOrCreateWallet(state, userId);
    wallet.balance += amount;
    wallet.lastUpdated := Time.now();
    addTransaction(state, userId, #ReferralBonus, amount, description);
  };

  // Credits a dispute refund to buyer's wallet and debits same amount from seller's wallet.
  // Used when admin approves a dispute. No extra commission deducted — buyer gets back the full purchase amount.
  public func applyDisputeRefund(state : State, buyerId : Common.UserId, sellerId : Common.UserId, amount : Nat, noteId : Common.NoteId) {
    // Credit buyer
    let buyerWallet = getOrCreateWallet(state, buyerId);
    buyerWallet.balance += amount;
    buyerWallet.lastUpdated := Time.now();
    addTransaction(state, buyerId, #TopUp, amount, "Dispute refund for note #" # noteId.toText() # ": \u{20B9}" # amount.toText() # " credited");
    // Debit seller — only if they have sufficient balance; if not, debit what's available
    let sellerWallet = getOrCreateWallet(state, sellerId);
    let deductAmt = Nat.min(amount, sellerWallet.balance);
    sellerWallet.balance -= deductAmt;
    sellerWallet.lastUpdated := Time.now();
    addTransaction(state, sellerId, #Purchase, deductAmt, "Dispute approved — \u{20B9}" # deductAmt.toText() # " deducted for note #" # noteId.toText());
  };

  // Records a featured listing debit from seller's wallet
  public func recordFeaturedListingDebit(state : State, sellerId : Common.UserId, amount : Nat, noteId : Common.NoteId) : { #ok; #err : Text } {
    let wallet = getOrCreateWallet(state, sellerId);
    if (wallet.balance < amount) return #err("Insufficient balance to feature note. Need \u{20B9}" # amount.toText());
    wallet.balance -= amount;
    wallet.lastUpdated := Time.now();
    addTransaction(state, sellerId, #FeaturedListing, amount, "Featured note #" # noteId.toText() # " for 30 days (\u{20B9}" # amount.toText() # ")");
    #ok;
  };
};
