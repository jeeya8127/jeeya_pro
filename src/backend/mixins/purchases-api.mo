import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import NoteTypes "../types/notes";
import PurchaseTypes "../types/purchases";
import CouponTypes "../types/coupons";
import NotesLib "../lib/notes";
import PurchasesLib "../lib/purchases";
import WalletLib "../lib/wallet";
import AdminLib "../lib/admin";
import CouponsLib "../lib/coupons";
import SecurityLib "../lib/security";
import NotificationsLib "../lib/notifications";
import PreviewAILib "../lib/preview-ai-razorpay";
import PAR "../types/preview-ai-razorpay";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notesState : NotesLib.State,
  purchasesState : PurchasesLib.State,
  stripeConfig : { var config : ?Stripe.StripeConfiguration },
  transform : shared query OutCall.TransformationInput -> async OutCall.TransformationOutput,
  walletState : WalletLib.State,
  adminState : AdminLib.State,
  couponsState : CouponsLib.State,
  securityState : SecurityLib.State,
  notificationsState : NotificationsLib.State,
  parState : PreviewAILib.State,
) {
  public query ({ caller }) func canViewNote(noteId : Common.NoteId) : async Bool {
    // Purchased access
    if (PurchasesLib.canViewNote(purchasesState, caller, noteId)) return true;
    // Preview access: approved note + active preview session
    let previewActive = PreviewAILib.isPreviewActive(parState, caller, noteId, Time.now());
    if (previewActive) {
      // Only allow preview for approved notes
      switch (purchasesState.notes.get(noteId)) {
        case null return false;
        case (?note) return note.isActive;
      };
    };
    false;
  };

  public query ({ caller }) func getMyPurchases() : async [PurchaseTypes.Purchase] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view purchases");
    };
    PurchasesLib.getMyPurchases(purchasesState, caller);
  };

  public query ({ caller }) func getEarnings() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view earnings");
    };
    PurchasesLib.getEarnings(purchasesState, caller);
  };

  // Wallet-direct purchase: deducts from buyer wallet, credits seller, records purchase.
  // Returns typed result variants so the frontend can show helpful messages.
  public shared ({ caller }) func purchaseNote(noteId : Common.NoteId) : async PurchaseTypes.PurchaseResult {
    // 1. Check buyer is authenticated (not anonymous)
    if (caller.isAnonymous()) return #insufficientBalance; // anonymous cannot purchase
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #insufficientBalance; // not a registered user
    };
    // 1b. Rate limit check
    if (not SecurityLib.checkRateLimit(securityState, caller)) {
      Runtime.trap("Rate limit exceeded: too many purchase attempts. Please wait before trying again.");
    };

    // 2. Check note exists and is approved/active
    let note = switch (NotesLib.getNoteById(notesState, noteId)) {
      case null return #noteNotFound;
      case (?n) n;
    };
    if (not note.isActive) return #notApproved;

    // 3. Check buyer != seller
    if (note.sellerId == caller) return #selfPurchase;

    // 4. Check buyer hasn't already purchased it
    if (PurchasesLib.canViewNote(purchasesState, caller, noteId)) return #alreadyPurchased;

    // 5. Check buyer wallet balance >= note price
    let balance = WalletLib.getBalance(walletState, caller);
    if (balance < note.price) return #insufficientBalance;

    // 6. Atomically: deduct full price from buyer wallet, credit seller (95%), record 5% commission, record purchase
    WalletLib.recordPurchaseDebit(walletState, caller, note.price, noteId);
    let sellerNet = WalletLib.recordEarningCredit(walletState, note.sellerId, note.price, noteId, adminState.commissionRate);
    let purchase = PurchasesLib.recordPurchase(purchasesState, caller, noteId, note.price, note.price, null, "");
    ignore AdminLib.recordCommission(adminState, purchase.id, noteId, note.sellerId, caller, note.price, Time.now());

    // 7. Notifications
    NotificationsLib.createNotification(
      notificationsState,
      caller,
      #purchaseConfirmed,
      "Purchase Confirmed",
      "You have successfully purchased \"" # note.title # "\" for \u{20B9}" # note.price.toText() # ".",
    );
    NotificationsLib.createNotification(
      notificationsState,
      note.sellerId,
      #noteSold,
      "Note Sold!",
      "Your note \"" # note.title # "\" was purchased. You earned \u{20B9}" # sellerNet.toText() # " (after 5% commission).",
    );
    NotificationsLib.createNotification(
      notificationsState,
      note.sellerId,
      #earningsCredited,
      "Earnings Credited",
      "\u{20B9}" # sellerNet.toText() # " has been added to your wallet for selling \"" # note.title # "\".",
    );

    #ok(purchase);
  };

  // Wallet-direct purchase with coupon code applied
  public shared ({ caller }) func purchaseWithCoupon(noteId : Common.NoteId, couponCode : Text) : async PurchaseTypes.PurchaseResult {
    // 1. Check buyer is authenticated (not anonymous)
    if (caller.isAnonymous()) return #insufficientBalance;
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #insufficientBalance;
    };
    // 1b. Rate limit check
    if (not SecurityLib.checkRateLimit(securityState, caller)) {
      Runtime.trap("Rate limit exceeded: too many purchase attempts. Please wait before trying again.");
    };

    // 2. Check note exists and is approved/active
    let note = switch (NotesLib.getNoteById(notesState, noteId)) {
      case null return #noteNotFound;
      case (?n) n;
    };
    if (not note.isActive) return #notApproved;

    // 3. Check buyer != seller
    if (note.sellerId == caller) return #selfPurchase;

    // 4. Check buyer hasn't already purchased it
    if (PurchasesLib.canViewNote(purchasesState, caller, noteId)) return #alreadyPurchased;

    // 5. Validate coupon and compute discounted price
    let validation = CouponsLib.validateCoupon(couponsState, couponCode, note.price);
    if (not validation.valid) return #couponInvalid(validation.message);
    let finalPrice = validation.finalPrice;

    // 6. Check buyer wallet balance >= discounted price
    let balance = WalletLib.getBalance(walletState, caller);
    if (balance < finalPrice) return #insufficientBalance;

    // 7. Apply coupon (increment usedCount)
    switch (CouponsLib.applyCoupon(couponsState, couponCode)) {
      case (#err(msg)) return #couponInvalid(msg);
      case (#ok) {};
    };

    // 8. Atomically: deduct discounted price, credit seller (95% of discounted price), record commission, record purchase
    WalletLib.recordPurchaseDebit(walletState, caller, finalPrice, noteId);
    let sellerNet = WalletLib.recordEarningCredit(walletState, note.sellerId, finalPrice, noteId, adminState.commissionRate);
    let purchase = PurchasesLib.recordPurchase(purchasesState, caller, noteId, finalPrice, note.price, ?couponCode, "");
    ignore AdminLib.recordCommission(adminState, purchase.id, noteId, note.sellerId, caller, finalPrice, Time.now());

    // 9. Notifications
    NotificationsLib.createNotification(
      notificationsState,
      caller,
      #purchaseConfirmed,
      "Purchase Confirmed",
      "You have successfully purchased \"" # note.title # "\" for \u{20B9}" # finalPrice.toText() # " (coupon applied).",
    );
    NotificationsLib.createNotification(
      notificationsState,
      note.sellerId,
      #noteSold,
      "Note Sold!",
      "Your note \"" # note.title # "\" was purchased with a coupon. You earned \u{20B9}" # sellerNet.toText() # " (after 5% commission).",
    );
    NotificationsLib.createNotification(
      notificationsState,
      note.sellerId,
      #earningsCredited,
      "Earnings Credited",
      "\u{20B9}" # sellerNet.toText() # " has been added to your wallet for selling \"" # note.title # "\".",
    );

    #ok(purchase);
  };

  // Initiates a Stripe checkout session for purchasing a note (legacy / top-up flow)
  public shared ({ caller }) func createNoteCheckoutSession(noteId : Common.NoteId, successUrl : Text, cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to purchase a note");
    };
    let note = switch (NotesLib.getNoteById(notesState, noteId)) {
      case (null) Runtime.trap("Note not found");
      case (?n) n;
    };
    if (not note.isActive) Runtime.trap("Note is not available for purchase");
    if (note.sellerId == caller) Runtime.trap("Cannot purchase your own note");

    let config = switch (stripeConfig.config) {
      case (null) Runtime.trap("Stripe is not configured");
      case (?c) c;
    };

    let item : Stripe.ShoppingItem = {
      currency = "inr";
      productName = note.title;
      productDescription = note.description;
      priceInCents = note.price * 100;
      quantity = 1;
    };

    await Stripe.createCheckoutSession(config, caller, [item], successUrl, cancelUrl, transform);
  };

  // Confirms a Stripe payment and records the purchase
  public shared func confirmPurchase(sessionId : Text, noteId : Common.NoteId) : async Bool {
    let config = switch (stripeConfig.config) {
      case (null) Runtime.trap("Stripe is not configured");
      case (?c) c;
    };

    let status = await Stripe.getSessionStatus(config, sessionId, transform);
    switch (status) {
      case (#failed(_)) false;
      case (#completed({ response = _; userPrincipal })) {
        let buyerText = switch (userPrincipal) {
          case (null) Runtime.trap("No buyer principal in session");
          case (?p) p;
        };
        let buyerId = Principal.fromText(buyerText);
        let note = switch (NotesLib.getNoteById(notesState, noteId)) {
          case (null) Runtime.trap("Note not found");
          case (?n) n;
        };
        // Idempotent: skip if already purchased
        if (PurchasesLib.canViewNote(purchasesState, buyerId, noteId)) {
          return true;
        };
        let purchase = PurchasesLib.recordPurchase(purchasesState, buyerId, noteId, note.price, note.price, null, sessionId);
        // Record wallet debit for buyer
        WalletLib.recordPurchaseDebit(walletState, buyerId, note.price, noteId);
        // Record wallet earning credit for seller (after commission)
        let sellerNet = WalletLib.recordEarningCredit(walletState, note.sellerId, note.price, noteId, adminState.commissionRate);
        // Record commission in admin ledger
        ignore AdminLib.recordCommission(adminState, purchase.id, noteId, note.sellerId, buyerId, note.price, Time.now());

        // Notifications
        NotificationsLib.createNotification(
          notificationsState,
          buyerId,
          #purchaseConfirmed,
          "Purchase Confirmed",
          "You have successfully purchased \"" # note.title # "\" for \u{20B9}" # note.price.toText() # ".",
        );
        NotificationsLib.createNotification(
          notificationsState,
          note.sellerId,
          #noteSold,
          "Note Sold!",
          "Your note \"" # note.title # "\" was purchased. You earned \u{20B9}" # sellerNet.toText() # " (after 5% commission).",
        );
        NotificationsLib.createNotification(
          notificationsState,
          note.sellerId,
          #earningsCredited,
          "Earnings Credited",
          "\u{20B9}" # sellerNet.toText() # " has been added to your wallet for selling \"" # note.title # "\".",
        );

        true;
      };
    };
  };
};
