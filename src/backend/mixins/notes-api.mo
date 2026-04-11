import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Debug "mo:core/Debug";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import NoteTypes "../types/notes";
import WalletTypes "../types/wallet";
import NotesLib "../lib/notes";
import WalletLib "../lib/wallet";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notesState : NotesLib.State,
  walletState : WalletLib.State,
) {
  // Maximum allowed file size: 50 MB in bytes
  let MAX_FILE_SIZE_BYTES : Nat = 52_428_800;

  // Validates the uploaded file blob. Returns null on success, or an error message.
  // Checks: non-empty, size ≤ 50MB, magic bytes match a safe allowed type.
  func validateFileBlob(caller : Common.UserId, fileId : Blob) : ?Text {
    let size = fileId.size();
    if (size == 0) {
      let msg = "File upload rejected: empty file from caller " # caller.toText();
      Debug.print(msg);
      return ?"File must not be empty";
    };
    if (size > MAX_FILE_SIZE_BYTES) {
      let msg = "File upload rejected: file size " # size.toText() # " bytes exceeds 50MB limit from caller " # caller.toText();
      Debug.print(msg);
      return ?"File size exceeds the 50MB limit";
    };
    // Check magic bytes for allowed file types:
    // PDF: %PDF  = 0x25 0x50 0x44 0x46
    // JPEG:       = 0xFF 0xD8 0xFF
    // PNG:        = 0x89 0x50 0x4E 0x47
    // DOC (OLE2): = 0xD0 0xCF 0x11 0xE0
    // DOCX/ZIP:   = 0x50 0x4B (PK zip)
    // WEBP:       = RIFF header 0x52 0x49 0x46 0x46
    // Extract first 4 bytes from blob
    let bytes = fileId.vals();
    var b0 : Nat8 = 0;
    var b1 : Nat8 = 0;
    var b2 : Nat8 = 0;
    var b3 : Nat8 = 0;
    switch (bytes.next()) { case (?b) b0 := b; case null {} };
    switch (bytes.next()) { case (?b) b1 := b; case null {} };
    switch (bytes.next()) { case (?b) b2 := b; case null {} };
    switch (bytes.next()) { case (?b) b3 := b; case null {} };
    // Only validate if we have at least 2 bytes
    if (size >= 2) {
      // PDF: %PDF
      let isPdf = (b0 == 0x25 and b1 == 0x50 and b2 == 0x44 and b3 == 0x46);
      // JPEG: FF D8 FF
      let isJpeg = (b0 == 0xFF and b1 == 0xD8 and b2 == 0xFF);
      // PNG: 89 50 4E 47
      let isPng = (b0 == 0x89 and b1 == 0x50 and b2 == 0x4E and b3 == 0x47);
      // DOC (OLE2): D0 CF 11 E0
      let isDoc = (b0 == 0xD0 and b1 == 0xCF and b2 == 0x11 and b3 == 0xE0);
      // DOCX / ZIP (PK): 50 4B
      let isZip = (b0 == 0x50 and b1 == 0x4B);
      // RIFF (WEBP container): 52 49 46 46
      let isRiff = (b0 == 0x52 and b1 == 0x49 and b2 == 0x46 and b3 == 0x46);

      if (not (isPdf or isJpeg or isPng or isDoc or isZip or isRiff)) {
        let msg = "File upload rejected: disallowed file type from caller " # caller.toText();
        Debug.print(msg);
        return ?"File type not allowed. Allowed types: PDF, DOC, DOCX, JPG, PNG, WEBP";
      };
    };
    null; // validation passed
  };

  public query func listNotes(filter : NoteTypes.NoteFilter) : async [NoteTypes.NotePublic] {
    NotesLib.listNotes(notesState, filter);
  };

  // Paginated note listing — returns items slice + total + hasMore.
  // offset defaults to 0, limit defaults to 20 (max 50).
  public query func listNotesPaginated(
    filter : NoteTypes.NoteFilter,
    offset : ?Nat,
    limit : ?Nat,
  ) : async {
    items : [NoteTypes.NotePublic];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    let off = switch (offset) { case null 0; case (?o) o };
    let lim = switch (limit) { case null 20; case (?l) l };
    NotesLib.listNotesPaginated(notesState, filter, off, lim);
  };

  public query func getNoteById(noteId : Common.NoteId) : async ?NoteTypes.NotePublic {
    NotesLib.getNoteById(notesState, noteId);
  };

  public query func getNotesByCategory(examType : NoteTypes.ExamType) : async [NoteTypes.NotePublic] {
    NotesLib.getNotesByCategory(notesState, examType);
  };

  public query ({ caller }) func getSellerNotes(sellerId : Common.UserId) : async [NoteTypes.NotePublic] {
    NotesLib.getSellerNotes(notesState, sellerId);
  };

  // Paginated variant for seller notes.
  public query func getSellerNotesPaginated(
    sellerId : Common.UserId,
    offset : Nat,
    limit : Nat,
  ) : async {
    items : [NoteTypes.NotePublic];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    let all = NotesLib.getSellerNotes(notesState, sellerId);
    let total = all.size();
    let cap = if (limit > 50) 50 else if (limit == 0) 20 else limit;
    if (offset >= total) return { items = []; total; offset; limit = cap; hasMore = false };
    let endIdx = Nat.min(offset + cap, total);
    let items = all.sliceToArray(offset, endIdx);
    { items; total; offset; limit = cap; hasMore = endIdx < total };
  };

  public query func getNotesByCollege(collegeName : Text) : async [NoteTypes.NotePublic] {
    NotesLib.getNotesByCollege(notesState, collegeName);
  };

  public query func getNotesByCourse(courseType : Text) : async [NoteTypes.NotePublic] {
    NotesLib.getNotesByCourse(notesState, courseType);
  };

  public query func getColleges() : async [Text] {
    NotesLib.getColleges(notesState);
  };

  public query func getExamTypeLabels() : async [NoteTypes.ExamTypeLabel] {
    NotesLib.getExamTypeLabels();
  };

  public shared ({ caller }) func createNote(input : NoteTypes.CreateNoteInput) : async NoteTypes.NotePublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required: anonymous callers cannot upload notes");
    };
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create a note");
    };
    switch (validateFileBlob(caller, input.fileId)) {
      case (?err) Runtime.trap(err);
      case null {};
    };
    NotesLib.createNote(notesState, caller, input);
  };

  public shared ({ caller }) func updateNote(input : NoteTypes.UpdateNoteInput) : async NoteTypes.NotePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update a note");
    };
    NotesLib.updateNote(notesState, caller, input);
  };

  public shared ({ caller }) func deleteNote(noteId : Common.NoteId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to delete a note");
    };
    NotesLib.deleteNote(notesState, caller, noteId);
  };

  public shared ({ caller }) func createNotesBulk(inputs : [NoteTypes.CreateNoteInput]) : async { #ok : [NoteTypes.NotePublic]; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Authentication required: anonymous callers cannot upload notes");
    };
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized: Must be logged in to upload notes");
    };
    if (inputs.size() == 0) {
      return #err("At least one note is required");
    };
    if (inputs.size() > 10) {
      return #err("Maximum 10 notes per batch upload");
    };
    // Validate all inputs first before storing any
    for (input in inputs.values()) {
      if (input.price < 9 or input.price > 79) {
        return #err("Price must be between 9 and 79 rupees for note: " # input.title);
      };
      switch (validateFileBlob(caller, input.fileId)) {
        case (?err) return #err(err # " (note: " # input.title # ")");
        case null {};
      };
    };
    // All valid — create all notes
    let results = inputs.map(
      func(input : NoteTypes.CreateNoteInput) : NoteTypes.NotePublic {
        NotesLib.createNote(notesState, caller, input);
      }
    );
    #ok(results);
  };

  // Returns all currently active featured notes (isFeatured=true, not expired)
  public query func getFeaturedNotes() : async [NoteTypes.NotePublic] {
    NotesLib.getFeaturedNotes(notesState);
  };

  // Seller: list ALL their own notes including pending and rejected (with approvalStatus and rejectionReason)
  public shared query ({ caller }) func listMyNotes() : async [NoteTypes.NotePublic] {
    if (caller.isAnonymous()) return [];
    NotesLib.getMyNotes(notesState, caller);
  };

  // Seller: re-submit a rejected note for admin review
  public shared ({ caller }) func resubmitNote(noteId : Common.NoteId) : async { #ok : NoteTypes.NotePublic; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized: Must be logged in to resubmit a note");
    };
    NotesLib.resubmitNote(notesState, caller, noteId);
  };

  // Seller pays ₹49 from their wallet to feature their own note for 30 days
  public shared ({ caller }) func featureMyNote(noteId : Common.NoteId) : async { #ok : NoteTypes.NotePublic; #err : Text } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized: Must be logged in to feature a note");
    };
    // Verify caller owns the note
    let note = switch (NotesLib.getNoteById(notesState, noteId)) {
      case null return #err("Note not found");
      case (?n) n;
    };
    if (note.sellerId != caller) {
      return #err("Unauthorized: You can only feature your own notes");
    };
    // Deduct ₹49 from seller wallet
    let featuredCost = 49;
    switch (WalletLib.recordFeaturedListingDebit(walletState, caller, featuredCost, noteId)) {
      case (#err(msg)) return #err(msg);
      case (#ok) {};
    };
    // Mark note as featured for 30 days
    switch (NotesLib.setFeatured(notesState, noteId, true)) {
      case (#err(msg)) return #err(msg);
      case (#ok(updated)) #ok(updated);
    };
  };
};
