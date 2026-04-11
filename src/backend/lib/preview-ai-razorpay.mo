import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Float "mo:core/Float";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Common "../types/common";
import PAR "../types/preview-ai-razorpay";
import NoteTypes "../types/notes";
import DisputeTypes "../types/disputes-reputation-alerts";

module {
  // ── State ─────────────────────────────────────────────────────────────────

  public type State = {
    // Preview sessions — keyed by (userId, noteId) encoded as Text
    previewSessions : Map.Map<Text, PAR.NotePreviewSession>;

    // AI verification results keyed by NoteId
    aiResults : Map.Map<Common.NoteId, PAR.AIVerificationResult>;

    // Razorpay orders keyed by orderId (Text)
    razorpayOrders : Map.Map<Text, PAR.RazorpayOrder>;

    // Razorpay config (admin-set)
    var razorpayConfig : ?PAR.RazorpayConfig;
  };

  // 5 minutes in nanoseconds
  let PREVIEW_DURATION_NS : Int = 300_000_000_000;

  // ── Preview Session helpers ────────────────────────────────────────────────

  // Returns a session key string for (userId, noteId)
  public func sessionKey(userId : Common.UserId, noteId : Common.NoteId) : Text {
    userId.toText() # "#" # noteId.toText()
  };

  // Start a new 5-minute preview session for a buyer.
  // Returns the session, or existing non-expired session if one exists.
  public func startPreview(
    state : State,
    notes : Map.Map<Common.NoteId, NoteTypes.Note>,
    userId : Common.UserId,
    noteId : Common.NoteId,
    now : Common.Timestamp,
  ) : PAR.NotePreviewSession {
    // Verify note exists and is approved
    switch (notes.get(noteId)) {
      case null Runtime.trap("Note not found");
      case (?note) {
        if (not note.isActive) Runtime.trap("Note is not available for preview");
      };
    };

    let key = sessionKey(userId, noteId);

    // Return existing active session if present
    switch (state.previewSessions.get(key)) {
      case (?existing) {
        if (now < existing.expiresAt) return existing;
      };
      case null {};
    };

    // Create new session
    let session : PAR.NotePreviewSession = {
      noteId;
      userId;
      startedAt = now;
      expiresAt = now + PREVIEW_DURATION_NS;
      isExpired = false;
    };
    state.previewSessions.add(key, session);
    session;
  };

  // Check whether an existing session is still valid (not expired).
  public func isPreviewActive(
    state : State,
    userId : Common.UserId,
    noteId : Common.NoteId,
    now : Common.Timestamp,
  ) : Bool {
    let key = sessionKey(userId, noteId);
    switch (state.previewSessions.get(key)) {
      case null false;
      case (?session) now < session.expiresAt;
    };
  };

  // Get the current preview session for a user + note.
  public func getPreviewSession(
    state : State,
    userId : Common.UserId,
    noteId : Common.NoteId,
    now : Common.Timestamp,
  ) : ?PAR.NotePreviewSession {
    let key = sessionKey(userId, noteId);
    switch (state.previewSessions.get(key)) {
      case null null;
      case (?session) {
        let expired = now >= session.expiresAt;
        ?{
          session with
          isExpired = expired;
        };
      };
    };
  };

  // ── AI Verification ────────────────────────────────────────────────────────

  // Store an AI verification result (called after HTTP outcall returns).
  public func recordAIResult(
    state : State,
    result : PAR.AIVerificationResult,
  ) : () {
    state.aiResults.add(result.noteId, result);
  };

  // Get the latest AI result for a note.
  public func getAIResult(
    state : State,
    noteId : Common.NoteId,
  ) : ?PAR.AIVerificationResult {
    state.aiResults.get(noteId);
  };

  // ── Trust Score ────────────────────────────────────────────────────────────

  // Compute trust score from seller reputation.
  // Formula: min(100, (avgRating/5.0 * 40) + min(30, salesCount/100.0 * 30) + max(0, 30 - disputeFailRate * 30))
  // disputeFailRate = successfulDisputeCount / max(1, disputeCount)
  public func computeTrustScore(rep : DisputeTypes.SellerReputation) : Nat {
    let ratingScore = rep.avgRating / 5.0 * 40.0;
    let salesScore = Float.min(30.0, rep.salesCount.toFloat() / 100.0 * 30.0);
    let disputeDenom = Nat.max(1, rep.disputeCount);
    let disputeFailRate = rep.successfulDisputeCount.toFloat() / disputeDenom.toFloat();
    let disputeScore = Float.max(0.0, 30.0 - disputeFailRate * 30.0);
    let total = ratingScore + salesScore + disputeScore;
    let capped = Float.min(100.0, total);
    // Convert to Nat safely
    if (capped <= 0.0) return 0;
    capped.toInt().toNat();
  };

  // Derive TrustBadge from trustScore.
  public func trustBadgeFromScore(score : Nat) : PAR.TrustBadge {
    if (score >= 80) #trusted
    else if (score >= 60) #verified
    else #newSeller;
  };

  // Recompute and persist trust score for a seller.
  public func recalcTrustScore(
    _state : State,
    sellerReputations : Map.Map<Common.UserId, DisputeTypes.SellerReputation>,
    sellerId : Common.UserId,
    now : Common.Timestamp,
  ) : () {
    switch (sellerReputations.get(sellerId)) {
      case null {};
      case (?rep) {
        let score = computeTrustScore(rep);
        rep.trustScore := score;
        rep.lastCalculated := now;
      };
    };
  };

  // ── Razorpay ───────────────────────────────────────────────────────────────

  // Create a Razorpay order record (before calling external API).
  public func createOrder(
    state : State,
    orderId : Text,
    amount : Nat,
    noteId : Common.NoteId,
    buyerId : Common.UserId,
    now : Common.Timestamp,
  ) : PAR.RazorpayOrder {
    let order : PAR.RazorpayOrder = {
      orderId;
      amount;
      currency = "INR";
      noteId;
      buyerId;
      createdAt = now;
      var status = #created;
    };
    state.razorpayOrders.add(orderId, order);
    order;
  };

  // Update order status after payment confirmation.
  public func updateOrderStatus(
    state : State,
    orderId : Text,
    newStatus : PAR.RazorpayOrderStatus,
  ) : () {
    switch (state.razorpayOrders.get(orderId)) {
      case null {};
      case (?order) {
        order.status := newStatus;
      };
    };
  };

  // Get Razorpay order by orderId.
  public func getOrder(
    state : State,
    orderId : Text,
  ) : ?PAR.RazorpayOrder {
    state.razorpayOrders.get(orderId);
  };

  // Get public view of an order (no var fields).
  public func toPublicOrder(order : PAR.RazorpayOrder) : PAR.RazorpayOrderPublic {
    {
      orderId = order.orderId;
      amount = order.amount;
      currency = order.currency;
      noteId = order.noteId;
      buyerId = order.buyerId;
      createdAt = order.createdAt;
      status = order.status;
    };
  };

  // ── Pagination helper ──────────────────────────────────────────────────────

  // Paginate any array given offset/limit. Returns (items_slice, total, hasMore).
  public func paginate<T>(items : [T], input : PAR.PaginationInput) : ([T], Nat, Bool) {
    let total = items.size();
    let cap = if (input.limit > 100) 100 else input.limit;
    if (input.offset >= total) return ([], total, false);
    let endIdx = Nat.min(input.offset + cap, total);
    let slice = items.sliceToArray(input.offset, endIdx);
    let hasMore = endIdx < total;
    (slice, total, hasMore);
  };
};
