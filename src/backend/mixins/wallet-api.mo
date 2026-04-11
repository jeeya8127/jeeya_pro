import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import WalletTypes "../types/wallet";
import WalletLib "../lib/wallet";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  walletState : WalletLib.State,
  stripeConfig : { var config : ?Stripe.StripeConfiguration },
  transform : shared query OutCall.TransformationInput -> async OutCall.TransformationOutput,
  securityState : SecurityLib.State,
) {
  public query ({ caller }) func getMyWallet() : async WalletTypes.WalletPublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view wallet");
    };
    WalletLib.getWallet(walletState, caller);
  };

  // Creates a real Stripe checkout session to top up the caller's wallet.
  // Amount must be between ₹100 and ₹50000. Returns { sessionId; url } for client-side redirect.
  public shared ({ caller }) func createWalletTopUpSession(amount : Nat) : async { #ok : { sessionId : Text; url : Text }; #err : Text } {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to top up wallet");
    };
    if (not SecurityLib.checkRateLimit(securityState, caller)) {
      Runtime.trap("Rate limit exceeded: too many requests. Please wait before trying again.");
    };
    if (amount < 100) return #err("Minimum top-up amount is \u{20B9}100");
    if (amount > 50000) return #err("Maximum top-up amount is \u{20B9}50,000");
    let config = switch (stripeConfig.config) {
      case (null) return #err("Stripe is not configured");
      case (?c) c;
    };
    let item : Stripe.ShoppingItem = {
      currency = "inr";
      productName = "Notes4study Wallet Top-Up";
      productDescription = "Add \u{20B9}" # amount.toText() # " to your Notes4study wallet";
      priceInCents = amount * 100;
      quantity = 1;
    };
    try {
      let sessionUrl = await Stripe.createCheckoutSession(config, caller, [item], "", "", transform);
      // Store the session so we can recover the amount at confirmation time
      walletState.pendingTopUpSessions.add(sessionUrl, (caller, amount));
      #ok({ sessionId = sessionUrl; url = sessionUrl });
    } catch (_) {
      #err("Failed to create Stripe session. Please try again.");
    };
  };

  // Verifies a completed Stripe session and credits the wallet exactly once.
  // Prevents double-crediting via the confirmedSessions set.
  public shared ({ caller }) func confirmWalletTopUp(sessionId : Text) : async { #ok : WalletTypes.WalletPublic; #err : Text } {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to confirm top-up");
    };
    if (sessionId.size() == 0) return #err("Session ID cannot be empty");
    // Idempotency: reject already-confirmed sessions
    if (walletState.confirmedSessions.contains(sessionId)) {
      return #ok(WalletLib.getWallet(walletState, caller));
    };
    let config = switch (stripeConfig.config) {
      case (null) return #err("Stripe is not configured");
      case (?c) c;
    };
    let status = await Stripe.getSessionStatus(config, sessionId, transform);
    switch (status) {
      case (#failed(_)) #err("Payment failed or was cancelled");
      case (#completed({ response = _; userPrincipal })) {
        let payerText = switch (userPrincipal) {
          case (null) return #err("No user principal in session");
          case (?p) p;
        };
        let payerId = Principal.fromText(payerText);
        if (payerId != caller) return #err("Session does not belong to the caller");
        // Look up the amount stored at session creation time
        let amount = switch (walletState.pendingTopUpSessions.get(sessionId)) {
          case (null) return #err("Session not found — please contact support");
          case (?(uid, amt)) {
            if (uid != caller) return #err("Session does not belong to the caller");
            amt;
          };
        };
        // Mark session as consumed before crediting (prevents race re-entry)
        walletState.confirmedSessions.add(sessionId);
        walletState.pendingTopUpSessions.remove(sessionId);
        let wallet = WalletLib.topUp(walletState, caller, amount);
        #ok(wallet);
      };
    };
  };

  // User submits a withdrawal request with bank account details.
  // Admin must approve before funds are released. Balance is reserved immediately; 5% fee deducted on approval.
  public shared ({ caller }) func requestWithdrawal(amount : Nat, bankAccountDetails : ?WalletTypes.BankAccountDetails) : async { #ok : WalletTypes.WithdrawalRequest; #err : Text } {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to request withdrawal");
    };
    WalletLib.requestWithdrawal(walletState, caller, amount, bankAccountDetails);
  };

  // Returns all withdrawal requests submitted by the caller.
  public query ({ caller }) func getMyWithdrawalRequests() : async [WalletTypes.WithdrawalRequest] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view withdrawal requests");
    };
    WalletLib.getWithdrawalRequestsByUser(walletState, caller);
  };

  public query ({ caller }) func getTransactionHistory(offset : ?Nat, limit : ?Nat) : async {
    items : [WalletTypes.WalletTransaction];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view transactions");
    };
    let off = switch (offset) { case null 0; case (?o) o };
    let lim = switch (limit) { case null 20; case (?l) l };
    WalletLib.getTransactionHistoryPaginated(walletState, caller, off, lim);
  };

  public query ({ caller }) func getEarningTransactions() : async [WalletTypes.WalletTransaction] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view earning transactions");
    };
    WalletLib.getEarningTransactions(walletState, caller);
  };
};
