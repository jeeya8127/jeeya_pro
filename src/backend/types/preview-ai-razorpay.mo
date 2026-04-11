import Common "common";

module {
  // ── Note Preview Session ──────────────────────────────────────────────────
  // Buyers get a 5-minute timed preview of a note before purchasing.
  // 5 minutes in nanoseconds = 300_000_000_000

  public type NotePreviewSession = {
    noteId : Common.NoteId;
    userId : Common.UserId;
    startedAt : Common.Timestamp;
    expiresAt : Common.Timestamp; // startedAt + 300_000_000_000
    isExpired : Bool;
  };

  // ── AI Verification Result ────────────────────────────────────────────────
  // Non-blocking AI check: never rejects notes, only issues seller warnings.

  public type AIVerificationResult = {
    noteId : Common.NoteId;
    checkedAt : Common.Timestamp;
    relevanceScore : Nat; // 0–100
    qualityScore : Nat;   // 0–100
    flags : [Text];       // e.g. "low_quality", "irrelevant", "duplicate", "spam"
    confidence : Nat;     // 0–100
    passed : Bool;        // true if both relevanceScore >= 50 AND qualityScore >= 50
    warningIssued : Bool; // true if a warning was sent to the seller
  };

  // ── Trust Badge ───────────────────────────────────────────────────────────
  // Computed from trustScore: >=80 = #trusted, >=60 = #verified, else = #newSeller

  public type TrustBadge = {
    #trusted;
    #verified;
    #newSeller;
  };

  // ── Razorpay ──────────────────────────────────────────────────────────────

  public type RazorpayOrderStatus = {
    #created;
    #attempted;
    #paid;
    #failed;
  };

  public type RazorpayOrder = {
    orderId : Text;
    amount : Nat;      // in paise (1 INR = 100 paise)
    currency : Text;   // "INR"
    noteId : Common.NoteId;
    buyerId : Common.UserId;
    createdAt : Common.Timestamp;
    var status : RazorpayOrderStatus;
  };

  // Shared (API) version — no var fields
  public type RazorpayOrderPublic = {
    orderId : Text;
    amount : Nat;
    currency : Text;
    noteId : Common.NoteId;
    buyerId : Common.UserId;
    createdAt : Common.Timestamp;
    status : RazorpayOrderStatus;
  };

  public type RazorpayConfig = {
    keyId : Text;
    keySecret : Text;
    webhookSecret : Text;
  };

  // ── Pagination ────────────────────────────────────────────────────────────

  public type PaginationInput = {
    offset : Nat;
    limit : Nat; // max 100 per page for 70k-user scalability
  };

  // Generic paginated result wrapper used across all list endpoints.
  // T must be a shared type (no var fields).
  public type PaginatedNotes = {
    items : [Text]; // placeholder — callers use domain-specific variants below
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  };
};
