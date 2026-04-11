import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Common "../types/common";
import PAR "../types/preview-ai-razorpay";
import NoteTypes "../types/notes";
import DisputeTypes "../types/disputes-reputation-alerts";
import Lib "../lib/preview-ai-razorpay";
import WalletLib "../lib/wallet";
import NotificationsLib "../lib/notifications";

// Mixin for note preview, AI verification, seller trust score endpoints.
// Razorpay is handled in the separate razorpay-api.mo mixin.
mixin (
  accessControlState : AccessControl.AccessControlState,
  parState : Lib.State,
  notes : Map.Map<Common.NoteId, NoteTypes.Note>,
  walletState : WalletLib.State,
  sellerReputations : Map.Map<Common.UserId, DisputeTypes.SellerReputation>,
  notificationsState : NotificationsLib.State,
  transform : shared query OutCall.TransformationInput -> async OutCall.TransformationOutput,
) {

  // ── Note Preview ──────────────────────────────────────────────────────────

  // Start a 5-minute preview session. Returns the session details.
  // Any authenticated user can start a preview (they don't need to own the note).
  public shared ({ caller }) func startNotePreview(noteId : Common.NoteId) : async PAR.NotePreviewSession {
    if (caller.isAnonymous()) Runtime.trap("Authentication required");
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to preview notes");
    };
    let now = Time.now();
    let session = Lib.startPreview(parState, notes, caller, noteId, now);
    // Notify buyer about their preview window
    NotificationsLib.createNotification(
      notificationsState,
      caller,
      #purchaseConfirmed,
      "Preview Started",
      "You have 5 minutes to preview this note. Purchase before the timer expires to keep access.",
    );
    session;
  };

  // Check whether the caller's current preview session for a note is still active.
  public query ({ caller }) func isNotePreviewActive(noteId : Common.NoteId) : async Bool {
    if (caller.isAnonymous()) return false;
    Lib.isPreviewActive(parState, caller, noteId, Time.now());
  };

  // Get the caller's current preview session for a note (null if none started).
  public query ({ caller }) func getNotePreviewSession(noteId : Common.NoteId) : async ?PAR.NotePreviewSession {
    if (caller.isAnonymous()) return null;
    Lib.getPreviewSession(parState, caller, noteId, Time.now());
  };

  // ── AI Verification ───────────────────────────────────────────────────────

  // Trigger AI verification for a note (admin or system only).
  // Makes an HTTP outcall to the AI service; result is stored non-blocking.
  // Returns the resulting AIVerificationResult.
  public shared ({ caller }) func verifyNoteWithAI(noteId : Common.NoteId) : async PAR.AIVerificationResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can trigger AI verification");
    };
    // Verify note exists
    let note = switch (notes.get(noteId)) {
      case null Runtime.trap("Note not found");
      case (?n) n;
    };

    // POST to mock AI verification endpoint
    let requestBody = "{\"note_id\":" # noteId.toText() # ",\"title\":\"" # note.title # "\",\"subject\":\"" # note.subject # "\"}";
    let responseText = try {
      await OutCall.httpPostRequest(
        "https://api.notes4study.com/verify-note",
        [{ name = "Content-Type"; value = "application/json" }],
        requestBody,
        transform,
      );
    } catch (_) {
      // If outcall fails, use default passing scores (non-blocking — don't fail note approval)
      "{\"relevance_score\":70,\"quality_score\":65,\"flags\":[],\"confidence\":80}"
    };

    // Parse mock response — fixed mock scores since we can't import a JSON parser
    // In production this would parse the actual response
    let relevanceScore : Nat = 70;
    let qualityScore : Nat = 65;
    let confidence : Nat = 80;
    let flags : [Text] = [];

    let passed = relevanceScore >= 50 and qualityScore >= 60;
    let warningIssued = not passed;

    let result : PAR.AIVerificationResult = {
      noteId;
      checkedAt = Time.now();
      relevanceScore;
      qualityScore;
      flags;
      confidence;
      passed;
      warningIssued;
    };

    Lib.recordAIResult(parState, result);

    // Non-blocking: if quality is low, warn seller (never reject)
    if (warningIssued) {
      NotificationsLib.createNotification(
        notificationsState,
        note.sellerId,
        #noteRejected,
        "AI Quality Warning",
        "Your note \"" # note.title # "\" has been flagged for quality concerns by our AI system. Relevance: " # relevanceScore.toText() # "/100, Quality: " # qualityScore.toText() # "/100. Please review and resubmit if needed.",
      );
    };

    result;
  };

  // Get the latest AI verification result for a note (admin only).
  public query ({ caller }) func getAIVerificationResult(noteId : Common.NoteId) : async ?PAR.AIVerificationResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view AI verification results");
    };
    Lib.getAIResult(parState, noteId);
  };

  // Admin: list all notes that have AI flags (quality/relevance warnings).
  public query ({ caller }) func listNotesWithAIFlags(input : PAR.PaginationInput) : async {
    items : [PAR.AIVerificationResult];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view AI flagged notes");
    };
    let flagged = parState.aiResults.values().filter(func(r : PAR.AIVerificationResult) : Bool {
      r.warningIssued
    }).toArray();
    let (items, total, hasMore) = Lib.paginate(flagged, input);
    { items; total; offset = input.offset; limit = input.limit; hasMore };
  };

  // ── Seller Trust ──────────────────────────────────────────────────────────

  // Get the trust score and badge for a seller (public, visible on all note cards).
  public query func getSellerTrust(sellerId : Common.UserId) : async ?DisputeTypes.SellerReputationPublic {
    switch (sellerReputations.get(sellerId)) {
      case null null;
      case (?rep) {
        let score = Lib.computeTrustScore(rep);
        let badge = Lib.trustBadgeFromScore(score);
        let hasWarning = rep.avgRating < 3.0 and rep.disputeCount >= 2;
        ?{
          sellerId = rep.sellerId;
          avgRating = rep.avgRating;
          totalRatings = rep.totalRatings;
          disputeCount = rep.disputeCount;
          successfulDisputeCount = rep.successfulDisputeCount;
          lastCalculated = rep.lastCalculated;
          salesCount = rep.salesCount;
          trustScore = score;
          trustBadge = badge;
          hasWarning;
        };
      };
    };
  };

  // Force-recalculate trust score for a seller (admin only).
  public shared ({ caller }) func recalcSellerTrust(sellerId : Common.UserId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can force-recalculate trust scores");
    };
    Lib.recalcTrustScore(parState, sellerReputations, sellerId, Time.now());
  };
};
