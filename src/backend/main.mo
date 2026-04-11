import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";

import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import NotesMixin "mixins/notes-api";
import PurchasesMixin "mixins/purchases-api";
import FlagsMixin "mixins/flags-api";
import AdminMixin "mixins/admin-api";
import WalletMixin "mixins/wallet-api";
import RatingsMixin "mixins/ratings-api";
import ChatbotMixin "mixins/chatbot-api";
import ReferralMixin "mixins/referral-api";
import EarningsMixin "mixins/earnings-api";
import CouponsMixin "mixins/coupons-api";
import NotificationsMixin "mixins/notifications-api";
import DisputesMixin "mixins/disputes-reputation-alerts-api";
import PreviewAIMixin "mixins/preview-ai-razorpay-api";
import RazorpayMixin "mixins/razorpay-api";
import NotesLib "lib/notes";
import PurchasesLib "lib/purchases";
import FlagsLib "lib/flags";
import AdminLib "lib/admin";
import WalletLib "lib/wallet";
import RatingsLib "lib/ratings";
import ReferralLib "lib/referral";
import CouponsLib "lib/coupons";
import SecurityLib "lib/security";
import NotificationsLib "lib/notifications";
import DisputesLib "lib/disputes-reputation-alerts";
import PreviewAILib "lib/preview-ai-razorpay";
import Common "types/common";
import NoteTypes "types/notes";
import PurchaseTypes "types/purchases";
import FlagTypes "types/flags";
import AdminTypes "types/admin";
import WalletTypes "types/wallet";
import RatingTypes "types/ratings";
import ReferralTypes "types/referral";
import CouponTypes "types/coupons";
import DisputeTypes "types/disputes-reputation-alerts";
import PARTypes "types/preview-ai-razorpay";



actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage
  include MixinObjectStorage();

  // Shared state collections
  let notes = Map.empty<Common.NoteId, NoteTypes.Note>();
  let purchases = Map.empty<Common.PurchaseId, PurchaseTypes.Purchase>();
  let buyerPurchases = Map.empty<Common.UserId, List.List<Common.NoteId>>();
  let flags = Map.empty<Common.FlagReportId, FlagTypes.FlagReport>();

  // State bundles passed to lib/mixin functions
  let notesState : NotesLib.State = {
    notes;
    purchases;
    buyerPurchases;
    var nextNoteId = 1;
  };

  let purchasesState : PurchasesLib.State = {
    notes;
    purchases;
    buyerPurchases;
    var nextPurchaseId = 1;
  };

  let flagsState : FlagsLib.State = {
    notes;
    flags;
    var nextFlagId = 1;
  };

  // Admin state
  let adminState : AdminLib.State = {
    var commissionRate = 5;
    var maintenanceMode = false;
    commissionRecords = Map.empty<Common.PurchaseId, AdminTypes.CommissionRecord>();
    suspendedUsers = Map.empty<Common.UserId, Common.Timestamp>();
    userJoinedAt = Map.empty<Common.UserId, Common.Timestamp>();
  };

  // Wallet state — includes withdrawal request tracking, top-up session idempotency
  let walletState : WalletLib.State = {
    wallets = Map.empty<Common.UserId, WalletTypes.Wallet>();
    transactions = List.empty<WalletTypes.WalletTransaction>();
    withdrawalRequests = Map.empty<Common.WithdrawalRequestId, WalletTypes.WithdrawalRequest>();
    var nextTxId = 0;
    var nextWithdrawalId = 0;
    pendingTopUpSessions = Map.empty<Text, (Common.UserId, Nat)>();
    confirmedSessions = Set.empty<Text>();
  };

  // Ratings state
  let ratingsState : RatingsLib.State = {
    ratings = List.empty<RatingTypes.Rating>();
    var nextRatingId = 0;
  };

  // Referral state
  let referralState : ReferralLib.State = {
    referrals = List.empty<ReferralTypes.ReferralRecord>();
    codeToUser = Map.empty<Text, Common.UserId>();
    userToCode = Map.empty<Common.UserId, Text>();
    appliedReferrals = Map.empty<Common.UserId, Common.UserId>();
  };

  // Coupons state
  let couponsState : CouponsLib.State = {
    coupons = Map.empty<Common.CouponId, CouponTypes.CouponCode>();
    codeIndex = Map.empty<Text, Common.CouponId>();
    var nextCouponId = 0;
  };

  // Notifications state
  let notificationsState : NotificationsLib.State = {
    notifications = List.empty();
    var nextNotifId = 0;
  };

  // Verified sellers: UserId -> timestamp when verified
  let verifiedSellers = Map.empty<Common.UserId, Common.Timestamp>();

  // Security / rate limiting state — shared across sensitive operations
  let securityState : SecurityLib.State = SecurityLib.initState();

  // Disputes, reputation alerts, fraud alerts state
  let disputesState : DisputesLib.State = {
    disputes = Map.empty<Common.DisputeId, DisputeTypes.Dispute>();
    sellerReputations = Map.empty<Common.UserId, DisputeTypes.SellerReputation>();
    fraudAlerts = Map.empty<Common.FraudAlertId, DisputeTypes.FraudAlert>();
    noteRejections = List.empty<DisputeTypes.NoteRejection>();
    var nextDisputeId = 1;
    var nextFraudAlertId = 1;
  };

  // Preview, AI verification, and Razorpay state
  let parState : PreviewAILib.State = {
    previewSessions = Map.empty<Text, PARTypes.NotePreviewSession>();
    aiResults = Map.empty<Common.NoteId, PARTypes.AIVerificationResult>();
    razorpayOrders = Map.empty<Text, PARTypes.RazorpayOrder>();
    var razorpayConfig = null;
  };

  // Stripe configuration
  let stripeConfig = { var config : ?Stripe.StripeConfiguration = null };

  // Stripe: transform function required by HTTP outcalls infrastructure
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Stripe: check if Stripe is configured
  public query func isStripeConfigured() : async Bool {
    stripeConfig.config != null;
  };

  // Stripe: admin sets Stripe configuration
  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfig.config := ?config;
  };

  // Stripe: create a checkout session
  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    let config = switch (stripeConfig.config) {
      case (null) Runtime.trap("Stripe is not configured");
      case (?c) c;
    };
    await Stripe.createCheckoutSession(config, caller, items, successUrl, cancelUrl, transform);
  };

  // Stripe: get session payment status
  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    let config = switch (stripeConfig.config) {
      case (null) Runtime.trap("Stripe is not configured");
      case (?c) c;
    };
    await Stripe.getSessionStatus(config, sessionId, transform);
  };

  // Domain mixins
  include NotesMixin(accessControlState, notesState, walletState);
  include PurchasesMixin(accessControlState, notesState, purchasesState, stripeConfig, transform, walletState, adminState, couponsState, securityState, notificationsState, parState);
  include FlagsMixin(accessControlState, flagsState);
  include AdminMixin(accessControlState, adminState, notes, purchases, walletState, notificationsState, verifiedSellers, notesState, disputesState);
  include WalletMixin(accessControlState, walletState, stripeConfig, transform, securityState);
  include RatingsMixin(accessControlState, ratingsState, purchasesState, securityState, disputesState, parState);
  include ChatbotMixin(accessControlState, transform);
  include ReferralMixin(accessControlState, referralState, walletState, notificationsState);
  include EarningsMixin(accessControlState, walletState, adminState);
  include CouponsMixin(accessControlState, couponsState, notesState, notificationsState, walletState);
  include NotificationsMixin(accessControlState, notificationsState, walletState);
  include DisputesMixin(accessControlState, disputesState, notes, purchases, walletState, notificationsState, parState);
  include PreviewAIMixin(accessControlState, parState, notes, walletState, disputesState.sellerReputations, notificationsState, transform);
  include RazorpayMixin(accessControlState, parState, notesState, purchasesState, walletState, adminState, notificationsState, transform);
};
