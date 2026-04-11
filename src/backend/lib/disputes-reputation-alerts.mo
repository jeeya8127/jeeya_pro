import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/disputes-reputation-alerts";
import PAR "../types/preview-ai-razorpay";

module {

  public type State = {
    disputes : Map.Map<Common.DisputeId, T.Dispute>;
    sellerReputations : Map.Map<Common.UserId, T.SellerReputation>;
    fraudAlerts : Map.Map<Common.FraudAlertId, T.FraudAlert>;
    noteRejections : List.List<T.NoteRejection>;
    var nextDisputeId : Common.DisputeId;
    var nextFraudAlertId : Common.FraudAlertId;
  };

  // ── Helpers ───────────────────────────────────────────────────────────────

  public func toDisputePublic(d : T.Dispute) : T.DisputePublic {
    {
      id = d.id;
      purchaseId = d.purchaseId;
      noteId = d.noteId;
      buyerId = d.buyerId;
      sellerId = d.sellerId;
      reason = d.reason;
      description = d.description;
      status = d.status;
      buyerMessage = d.buyerMessage;
      sellerResponse = d.sellerResponse;
      adminDecision = d.adminDecision;
      createdAt = d.createdAt;
      resolvedAt = d.resolvedAt;
    };
  };

  public func trustBadgeFromScore(score : Nat) : PAR.TrustBadge {
    if (score >= 80) #trusted
    else if (score >= 60) #verified
    else #newSeller;
  };

  public func toReputationPublic(r : T.SellerReputation) : T.SellerReputationPublic {
    let hasWarning = r.avgRating < 3.0 and r.disputeCount >= 2;
    {
      sellerId = r.sellerId;
      avgRating = r.avgRating;
      totalRatings = r.totalRatings;
      disputeCount = r.disputeCount;
      successfulDisputeCount = r.successfulDisputeCount;
      lastCalculated = r.lastCalculated;
      salesCount = r.salesCount;
      trustScore = r.trustScore;
      trustBadge = trustBadgeFromScore(r.trustScore);
      hasWarning;
    };
  };

  public func toFraudAlertPublic(a : T.FraudAlert) : T.FraudAlertPublic {
    {
      id = a.id;
      sellerId = a.sellerId;
      reason = a.reason;
      disputeCount = a.disputeCount;
      createdAt = a.createdAt;
      resolved = a.resolved;
    };
  };

  // ── Disputes ──────────────────────────────────────────────────────────────

  /// Create a new dispute (buyer only, one per purchase)
  public func createDispute(state : State, buyerId : Common.UserId, input : T.CreateDisputeInput, sellerId : Common.UserId) : T.Dispute {
    // Ensure no existing open dispute for this purchase
    let existing = state.disputes.values().find(func(d : T.Dispute) : Bool {
      d.purchaseId == input.purchaseId and d.status == #pending
    });
    switch (existing) {
      case (?_) Runtime.trap("An open dispute already exists for this purchase");
      case null {};
    };
    let id = state.nextDisputeId;
    state.nextDisputeId += 1;
    let dispute : T.Dispute = {
      id;
      purchaseId = input.purchaseId;
      noteId = input.noteId;
      buyerId;
      sellerId;
      reason = input.reason;
      description = input.description;
      var status = #pending;
      buyerMessage = input.buyerMessage;
      var sellerResponse = null;
      var adminDecision = null;
      createdAt = Time.now();
      var resolvedAt = null;
    };
    state.disputes.add(id, dispute);
    dispute;
  };

  /// Get a single dispute by id
  public func getDispute(state : State, disputeId : Common.DisputeId) : ?T.DisputePublic {
    switch (state.disputes.get(disputeId)) {
      case null null;
      case (?d) ?toDisputePublic(d);
    };
  };

  /// List all disputes — admin view
  public func listAllDisputes(state : State) : [T.DisputePublic] {
    state.disputes.values().map<T.Dispute, T.DisputePublic>(toDisputePublic).toArray();
  };

  /// List disputes raised by a buyer
  public func listDisputesByBuyer(state : State, buyerId : Common.UserId) : [T.DisputePublic] {
    state.disputes.values().filter(func(d : T.Dispute) : Bool {
      d.buyerId == buyerId
    }).map<T.Dispute, T.DisputePublic>(toDisputePublic).toArray();
  };

  /// List disputes involving a seller
  public func listDisputesBySeller(state : State, sellerId : Common.UserId) : [T.DisputePublic] {
    state.disputes.values().filter(func(d : T.Dispute) : Bool {
      d.sellerId == sellerId
    }).map<T.Dispute, T.DisputePublic>(toDisputePublic).toArray();
  };

  /// Seller responds to a dispute
  public func respondToDispute(state : State, sellerId : Common.UserId, disputeId : Common.DisputeId, response : Text) : Bool {
    switch (state.disputes.get(disputeId)) {
      case null false;
      case (?d) {
        if (d.sellerId != sellerId) return false;
        if (d.status != #pending) return false;
        d.sellerResponse := ?response;
        true;
      };
    };
  };

  /// Admin resolves a dispute — returns the dispute record so caller can apply wallet changes.
  /// Returns null if dispute not found or already resolved.
  public func resolveDispute(state : State, disputeId : Common.DisputeId, input : T.ResolveDisputeInput) : ?T.Dispute {
    switch (state.disputes.get(disputeId)) {
      case null null;
      case (?d) {
        if (d.status != #pending) return null;
        d.status := input.status;
        d.adminDecision := ?input.adminDecision;
        d.resolvedAt := ?Time.now();
        ?d;
      };
    };
  };

  // ── Seller Reputation ─────────────────────────────────────────────────────

  /// Get or initialise a seller's reputation record
  public func getOrInitReputation(state : State, sellerId : Common.UserId) : T.SellerReputation {
    switch (state.sellerReputations.get(sellerId)) {
      case (?r) r;
      case null {
        let r : T.SellerReputation = {
          sellerId;
          var avgRating = 0.0;
          var totalRatings = 0;
          var disputeCount = 0;
          var successfulDisputeCount = 0;
          var lastCalculated = Time.now();
          var salesCount = 0;
          var trustScore = 0;
        };
        state.sellerReputations.add(sellerId, r);
        r;
      };
    };
  };

  /// Update reputation after a new rating is added
  public func updateReputationRating(state : State, sellerId : Common.UserId, newRating : Float) {
    let r = getOrInitReputation(state, sellerId);
    let total = r.totalRatings + 1;
    r.avgRating := (r.avgRating * r.totalRatings.toFloat() + newRating) / total.toFloat();
    r.totalRatings := total;
    r.lastCalculated := Time.now();
  };

  /// Update reputation after a dispute is resolved.
  /// wasApproved=true means dispute resolved in buyer's favour (counts against seller).
  public func updateReputationDispute(state : State, sellerId : Common.UserId, wasApproved : Bool) {
    let r = getOrInitReputation(state, sellerId);
    r.disputeCount += 1;
    if (wasApproved) {
      r.successfulDisputeCount += 1;
    };
    r.lastCalculated := Time.now();
  };

  /// Get public reputation for a seller (includes hasWarning flag)
  public func getSellerReputationPublic(state : State, sellerId : Common.UserId) : T.SellerReputationPublic {
    let r = getOrInitReputation(state, sellerId);
    toReputationPublic(r);
  };

  /// Returns true when the seller should show a reputation warning
  /// Rule: avgRating < 3.0 AND disputeCount >= 2
  public func shouldShowReputationWarning(state : State, sellerId : Common.UserId) : Bool {
    switch (state.sellerReputations.get(sellerId)) {
      case null false;
      case (?r) r.avgRating < 3.0 and r.disputeCount >= 2;
    };
  };

  // ── Fraud Alerts ──────────────────────────────────────────────────────────

  /// Create a fraud alert for a seller (triggered by admin or automated threshold)
  public func createFraudAlert(state : State, sellerId : Common.UserId, reason : Text, disputeCount : Nat) : T.FraudAlert {
    let id = state.nextFraudAlertId;
    state.nextFraudAlertId += 1;
    let alert : T.FraudAlert = {
      id;
      sellerId;
      reason;
      disputeCount;
      createdAt = Time.now();
      var resolved = false;
    };
    state.fraudAlerts.add(id, alert);
    alert;
  };

  /// List fraud alerts — pass null for all, ?true for resolved only, ?false for unresolved only
  public func listFraudAlerts(state : State, resolvedOnly : ?Bool) : [T.FraudAlertPublic] {
    state.fraudAlerts.values().filter(func(a : T.FraudAlert) : Bool {
      switch (resolvedOnly) {
        case null true;
        case (?flag) a.resolved == flag;
      }
    }).map<T.FraudAlert, T.FraudAlertPublic>(toFraudAlertPublic).toArray();
  };

  /// Mark a fraud alert as resolved
  public func resolveFraudAlert(state : State, alertId : Common.FraudAlertId) : Bool {
    switch (state.fraudAlerts.get(alertId)) {
      case null false;
      case (?a) {
        a.resolved := true;
        true;
      };
    };
  };

  // ── Note Rejections ───────────────────────────────────────────────────────

  /// Record a note rejection (called when admin rejects a note)
  public func recordNoteRejection(state : State, noteId : Common.NoteId, reason : Text) {
    // Remove any previous rejection for this note before adding a new one
    let filtered = state.noteRejections.filter(func(r : T.NoteRejection) : Bool {
      r.noteId != noteId
    });
    state.noteRejections.clear();
    state.noteRejections.append(filtered);
    state.noteRejections.add({
      noteId;
      reason;
      rejectedAt = Time.now();
    });
  };

  /// Get rejection record for a specific note
  public func getNoteRejection(state : State, noteId : Common.NoteId) : ?T.NoteRejection {
    state.noteRejections.find(func(r : T.NoteRejection) : Bool {
      r.noteId == noteId
    });
  };

  // ── Pagination helpers ─────────────────────────────────────────────────────

  /// Paginate any array of disputes given offset/limit (max 100).
  func paginateDisputes(items : [T.DisputePublic], offset : Nat, limit : Nat) : {
    items : [T.DisputePublic];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    let total = items.size();
    let cap = if (limit > 100) 100 else if (limit == 0) 10 else limit;
    if (offset >= total) {
      return { items = []; total; offset; limit = cap; hasMore = false };
    };
    let endIdx = Nat.min(offset + cap, total);
    let slice = items.sliceToArray(offset, endIdx);
    { items = slice; total; offset; limit = cap; hasMore = endIdx < total };
  };

  /// Paginated list of disputes raised by a buyer
  public func listDisputesByBuyerPaginated(
    state : State,
    buyerId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : { items : [T.DisputePublic]; total : Nat; offset : Nat; limit : Nat; hasMore : Bool } {
    let all = state.disputes.values().filter(func(d : T.Dispute) : Bool {
      d.buyerId == buyerId
    }).map(toDisputePublic).toArray();
    paginateDisputes(all, offset, limit);
  };

  /// Paginated list of disputes against a seller
  public func listDisputesBySellerPaginated(
    state : State,
    sellerId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : { items : [T.DisputePublic]; total : Nat; offset : Nat; limit : Nat; hasMore : Bool } {
    let all = state.disputes.values().filter(func(d : T.Dispute) : Bool {
      d.sellerId == sellerId
    }).map(toDisputePublic).toArray();
    paginateDisputes(all, offset, limit);
  };

  /// Paginated list of all disputes — admin view
  public func listAllDisputesPaginated(
    state : State,
    offset : Nat,
    limit : Nat,
  ) : { items : [T.DisputePublic]; total : Nat; offset : Nat; limit : Nat; hasMore : Bool } {
    let all = state.disputes.values().map(toDisputePublic).toArray();
    paginateDisputes(all, offset, limit);
  };

  /// Increment salesCount for a seller's reputation (called after a purchase)
  public func incrementSalesCount(state : State, sellerId : Common.UserId) : () {
    let r = getOrInitReputation(state, sellerId);
    r.salesCount += 1;
    r.lastCalculated := Time.now();
  };
};
