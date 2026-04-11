import Common "common";
import PAR "preview-ai-razorpay";

module {
  // ── Dispute ──────────────────────────────────────────────────────────────

  public type DisputeReason = {
    #poorQuality;
    #plagiarized;
    #notAsDescribed;
    #technicalIssues;
    #other;
  };

  public type DisputeStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type Dispute = {
    id : Common.DisputeId;
    purchaseId : Common.PurchaseId;
    noteId : Common.NoteId;
    buyerId : Common.UserId;
    sellerId : Common.UserId;
    reason : DisputeReason;
    description : Text;
    var status : DisputeStatus;
    buyerMessage : Text;
    var sellerResponse : ?Text;
    var adminDecision : ?Text;
    createdAt : Common.Timestamp;
    var resolvedAt : ?Common.Timestamp;
  };

  // Shared (API) version — no var fields
  public type DisputePublic = {
    id : Common.DisputeId;
    purchaseId : Common.PurchaseId;
    noteId : Common.NoteId;
    buyerId : Common.UserId;
    sellerId : Common.UserId;
    reason : DisputeReason;
    description : Text;
    status : DisputeStatus;
    buyerMessage : Text;
    sellerResponse : ?Text;
    adminDecision : ?Text;
    createdAt : Common.Timestamp;
    resolvedAt : ?Common.Timestamp;
  };

  public type CreateDisputeInput = {
    purchaseId : Common.PurchaseId;
    noteId : Common.NoteId;
    reason : DisputeReason;
    description : Text;
    buyerMessage : Text;
  };

  public type ResolveDisputeInput = {
    disputeId : Common.DisputeId;
    status : DisputeStatus; // #approved or #rejected
    adminDecision : Text;
  };

  // ── Seller Reputation ─────────────────────────────────────────────────────

  public type SellerReputation = {
    sellerId : Common.UserId;
    var avgRating : Float;
    var totalRatings : Nat;
    var disputeCount : Nat;
    var successfulDisputeCount : Nat; // disputes where status = #approved (buyer wins)
    var lastCalculated : Common.Timestamp;
    var salesCount : Nat;
    var trustScore : Nat; // 0–100; formula: min(100, avgRating/5*40 + min(30, salesCount/100*30) + max(0, 30 - disputeFailRate*30))
  };

  // Shared (API) version — no var fields
  public type SellerReputationPublic = {
    sellerId : Common.UserId;
    avgRating : Float;
    totalRatings : Nat;
    disputeCount : Nat;
    successfulDisputeCount : Nat;
    lastCalculated : Common.Timestamp;
    salesCount : Nat;
    trustScore : Nat;
    trustBadge : PAR.TrustBadge; // derived from trustScore
    hasWarning : Bool; // true when avgRating < 3.0 AND disputeCount >= 2
  };

  // ── Fraud Alert ───────────────────────────────────────────────────────────

  public type FraudAlert = {
    id : Common.FraudAlertId;
    sellerId : Common.UserId;
    reason : Text;
    disputeCount : Nat;
    createdAt : Common.Timestamp;
    var resolved : Bool;
  };

  // Shared (API) version — no var fields
  public type FraudAlertPublic = {
    id : Common.FraudAlertId;
    sellerId : Common.UserId;
    reason : Text;
    disputeCount : Nat;
    createdAt : Common.Timestamp;
    resolved : Bool;
  };

  // ── Note Approval ─────────────────────────────────────────────────────────

  public type NoteApprovalStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type NoteRejection = {
    noteId : Common.NoteId;
    reason : Text;
    rejectedAt : Common.Timestamp;
  };
};
