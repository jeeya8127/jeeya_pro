import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import NoteTypes "../types/notes";
import PurchaseTypes "../types/purchases";

module {
  public type State = {
    notes : Map.Map<Common.NoteId, NoteTypes.Note>;
    purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>;
    // buyer -> list of purchased noteIds
    buyerPurchases : Map.Map<Common.UserId, List.List<Common.NoteId>>;
    var nextNoteId : Nat;
  };

  public func toPublic(note : NoteTypes.Note) : NoteTypes.NotePublic {
    {
      id = note.id;
      title = note.title;
      subject = note.subject;
      examType = note.examType;
      description = note.description;
      price = note.price;
      fileId = note.fileId;
      sellerId = note.sellerId;
      createdAt = note.createdAt;
      salesCount = note.salesCount;
      isActive = note.isActive;
      flagged = note.flagged;
      collegeName = note.collegeName;
      courseType = note.courseType;
      isFeatured = note.isFeatured;
      featureExpiryTimestamp = note.featureExpiryTimestamp;
      approvalStatus = note.approvalStatus;
      rejectionReason = note.rejectionReason;
    };
  };

  // Check if a note is currently featured (active and not expired)
  func isCurrentlyFeatured(note : NoteTypes.Note) : Bool {
    if (not note.isFeatured) return false;
    switch (note.featureExpiryTimestamp) {
      case null true; // no expiry = featured indefinitely
      case (?expiry) Time.now() < expiry;
    };
  };

  public func listNotes(state : State, filter : NoteTypes.NoteFilter) : [NoteTypes.NotePublic] {
    let filtered = state.notes.values().filter(func(note) {
      note.isActive and
      (switch (filter.subject) {
        case (null) true;
        case (?s) note.subject == s;
      }) and
      (switch (filter.examType) {
        case (null) true;
        case (?e) note.examType == e;
      }) and
      (switch (filter.minPrice) {
        case (null) true;
        case (?mn) note.price >= mn;
      }) and
      (switch (filter.maxPrice) {
        case (null) true;
        case (?mx) note.price <= mx;
      }) and
      (switch (filter.collegeName) {
        case (null) true;
        case (?cn) note.collegeName == ?cn;
      }) and
      (switch (filter.courseType) {
        case (null) true;
        case (?ct) note.courseType == ?ct;
      }) and
      (switch (filter.featuredOnly) {
        case (null) true;
        case (?fo) if (fo) isCurrentlyFeatured(note) else true;
      })
    }).toArray();

    // Sort: featured notes first, then by createdAt descending
    let sorted = filtered.sort(func(a : NoteTypes.Note, b : NoteTypes.Note) : Order.Order {
      let aFeatured = isCurrentlyFeatured(a);
      let bFeatured = isCurrentlyFeatured(b);
      if (aFeatured and not bFeatured) return #less;    // a comes first
      if (not aFeatured and bFeatured) return #greater; // b comes first
      Int.compare(b.createdAt, a.createdAt); // newer first
    });

    sorted.map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic);
  };

  public func getNoteById(state : State, id : Common.NoteId) : ?NoteTypes.NotePublic {
    switch (state.notes.get(id)) {
      case (null) null;
      case (?note) ?toPublic(note);
    };
  };

  public func getSellerNotes(state : State, sellerId : Common.UserId) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.sellerId == sellerId and note.isActive
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  public func getNotesByCategory(state : State, examType : NoteTypes.ExamType) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.isActive and note.examType == examType
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  public func getNotesByCollege(state : State, collegeName : Text) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.isActive and note.collegeName == ?collegeName
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  public func getNotesByCourse(state : State, courseType : Text) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.isActive and note.courseType == ?courseType
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  public func getColleges(state : State) : [Text] {
    let seen = Map.empty<Text, Bool>();
    for (note in state.notes.values()) {
      switch (note.collegeName) {
        case (?cn) { seen.add(cn, true) };
        case null {};
      };
    };
    seen.keys().toArray().sort();
  };

  public func getExamTypeLabels() : [NoteTypes.ExamTypeLabel] {
    NoteTypes.examTypeLabels();
  };

  // Returns all active featured notes (isFeatured=true and not expired)
  public func getFeaturedNotes(state : State) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.isActive and isCurrentlyFeatured(note)
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  // Admin sets featured status on a note. When featuring, sets 30-day expiry.
  public func setFeatured(state : State, noteId : Common.NoteId, isFeatured : Bool) : { #ok : NoteTypes.NotePublic; #err : Text } {
    switch (state.notes.get(noteId)) {
      case null #err("Note not found");
      case (?note) {
        note.isFeatured := isFeatured;
        if (isFeatured) {
          // Set 30-day expiry (30 * 24 * 60 * 60 * 1_000_000_000 nanoseconds)
          let thirtyDaysNs : Common.Timestamp = 30 * 24 * 60 * 60 * 1_000_000_000;
          note.featureExpiryTimestamp := ?(Time.now() + thirtyDaysNs);
        } else {
          note.featureExpiryTimestamp := null;
        };
        #ok(toPublic(note));
      };
    };
  };

  // Returns true if the exam type belongs to a college/university course category
  func isCollegeNote(examType : NoteTypes.ExamType) : Bool {
    switch (examType) {
      case (#BSc or #BTech or #BCA or #BBA or #BCom or #BA or #BEd or #BArch
          or #LLB or #MBBS or #BDS or #BPharm or #Nursing or #HotelManagement
          or #FashionDesign or #MassCommunication or #Animation or #BElectricalEng
          or #BMechanicalEng or #BCivilEng or #BChemicalEng or #BAerospaceEng
          or #BAutomobileEng or #BElectronicsEng or #BITEng or #BBiotech
          or #MSc or #MTech or #MBA or #MCA or #MCom or #MA or #MEd or #LLM
          or #MPharm or #MElectricalEng or #MMechanicalEng or #MCivilEng) true;
      case (_) false;
    };
  };

  // Returns the maximum allowed price for a given exam type
  func priceTierMax(examType : NoteTypes.ExamType) : Nat {
    if (isCollegeNote(examType)) {
      9; // College notes are always fixed at ₹9
    } else {
      switch (examType) {
        // Top national competitive exams — max ₹79
        case (#UPSC or #JEE or #NEET or #GATE or #CAT or #GMAT or #GRE
            or #NDA or #CDS or #CLAT or #AIIMS or #MAT) 79;
        // State PSC / SSC / Banking / Railway — max ₹49
        case (#SSC or #Banking or #Railway
            or #UPPSC or #TNPSC or #APPSC or #WBCS or #BPSC or #RPSC
            or #OPSC or #CGPSC or #MPSC or #KPSC or #MPPSC or #JPSC
            or #GPSC or #HPPSC or #PPSC or #APSC or #JKPSC or #UttarakhandPSC
            or #ManipurPSC or #MeghalayaPSC or #MizoramPSC or #NagalandPSC
            or #SikkimPSC or #TripuraPSC or #GoaPSC or #HaryanaPSC) 49;
        // Default — max ₹79
        case (_) 79;
      };
    };
  };

  public func createNote(state : State, sellerId : Common.UserId, input : NoteTypes.CreateNoteInput) : NoteTypes.NotePublic {
    if (input.price < 9 or input.price > 79) {
      Runtime.trap("Price must be between 9 and 79 rupees");
    };
    if (isCollegeNote(input.examType) and input.price != 9) {
      Runtime.trap("College notes must be priced at exactly 9 rupees");
    };
    let maxAllowed = priceTierMax(input.examType);
    if (input.price > maxAllowed) {
      Runtime.trap("Price exceeds the maximum allowed for this exam category (" # maxAllowed.toText() # " rupees)");
    };
    let id = state.nextNoteId;
    state.nextNoteId += 1;
    let note : NoteTypes.Note = {
      id;
      var title = input.title;
      var subject = input.subject;
      var examType = input.examType;
      var description = input.description;
      var price = input.price;
      var fileId = input.fileId;
      sellerId;
      createdAt = Time.now();
      var salesCount = 0;
      var isActive = false;        // INACTIVE by default — requires admin approval
      var flagged = false;
      var collegeName = input.collegeName;
      var courseType = input.courseType;
      var isFeatured = false;
      var featureExpiryTimestamp = null;
      var approvalStatus = #pending; // must be approved by admin before visible
      var rejectionReason = null;
    };
    state.notes.add(id, note);
    toPublic(note);
  };

  public func updateNote(state : State, callerId : Common.UserId, input : NoteTypes.UpdateNoteInput) : NoteTypes.NotePublic {
    let note = switch (state.notes.get(input.id)) {
      case (null) Runtime.trap("Note not found");
      case (?n) n;
    };
    if (note.sellerId != callerId) {
      Runtime.trap("Unauthorized: Only the seller can update this note");
    };
    switch (input.title) { case (?t) { note.title := t }; case null {} };
    switch (input.subject) { case (?s) { note.subject := s }; case null {} };
    switch (input.examType) { case (?e) { note.examType := e }; case null {} };
    switch (input.description) { case (?d) { note.description := d }; case null {} };
    switch (input.price) {
      case (?p) {
        if (p < 9 or p > 79) Runtime.trap("Price must be between 9 and 79 rupees");
        let effectiveExamType = switch (input.examType) { case (?e) e; case null note.examType };
        if (isCollegeNote(effectiveExamType) and p != 9) {
          Runtime.trap("College notes must be priced at exactly 9 rupees");
        };
        let maxAllowed = priceTierMax(effectiveExamType);
        if (p > maxAllowed) {
          Runtime.trap("Price exceeds the maximum allowed for this exam category (" # maxAllowed.toText() # " rupees)");
        };
        note.price := p;
      };
      case null {};
    };
    switch (input.fileId) { case (?f) { note.fileId := f }; case null {} };
    switch (input.isActive) { case (?a) { note.isActive := a }; case null {} };
    switch (input.collegeName) { case (?cn) { note.collegeName := ?cn }; case null {} };
    switch (input.courseType) { case (?ct) { note.courseType := ?ct }; case null {} };
    toPublic(note);
  };

  public func deleteNote(state : State, callerId : Common.UserId, noteId : Common.NoteId) : () {
    let note = switch (state.notes.get(noteId)) {
      case (null) Runtime.trap("Note not found");
      case (?n) n;
    };
    if (note.sellerId != callerId) {
      Runtime.trap("Unauthorized: Only the seller can delete this note");
    };
    state.notes.remove(noteId);
  };

  public func getFlaggedNotes(state : State) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.flagged
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  // Seller: returns ALL notes by caller regardless of approvalStatus or isActive
  public func getMyNotes(state : State, sellerId : Common.UserId) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.sellerId == sellerId
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  // Admin: returns all notes with approvalStatus=#pending
  public func getPendingNotes(state : State) : [NoteTypes.NotePublic] {
    state.notes.values().filter(func(note) {
      note.approvalStatus == #pending
    }).map<NoteTypes.Note, NoteTypes.NotePublic>(toPublic).toArray();
  };

  // Seller: re-submit a rejected note for admin review
  public func resubmitNote(state : State, sellerId : Common.UserId, noteId : Common.NoteId) : { #ok : NoteTypes.NotePublic; #err : Text } {
    switch (state.notes.get(noteId)) {
      case null #err("Note not found");
      case (?note) {
        if (note.sellerId != sellerId) return #err("Unauthorized: Only the seller can resubmit this note");
        if (note.approvalStatus != #rejected) return #err("Only rejected notes can be resubmitted");
        note.approvalStatus := #pending;
        note.rejectionReason := null;
        note.isActive := false;
        #ok(toPublic(note));
      };
    };
  };

  // Paginated note listing — same filtering as listNotes but returns slice + metadata.
  public func listNotesPaginated(
    state : State,
    filter : NoteTypes.NoteFilter,
    offset : Nat,
    limit : Nat,
  ) : {
    items : [NoteTypes.NotePublic];
    total : Nat;
    offset : Nat;
    limit : Nat;
    hasMore : Bool;
  } {
    // Apply same filter logic as listNotes
    let filtered = state.notes.values().filter(func(note) {
      note.isActive and
      (switch (filter.subject) {
        case (null) true;
        case (?s) note.subject == s;
      }) and
      (switch (filter.examType) {
        case (null) true;
        case (?e) note.examType == e;
      }) and
      (switch (filter.minPrice) {
        case (null) true;
        case (?mn) note.price >= mn;
      }) and
      (switch (filter.maxPrice) {
        case (null) true;
        case (?mx) note.price <= mx;
      }) and
      (switch (filter.collegeName) {
        case (null) true;
        case (?cn) note.collegeName == ?cn;
      }) and
      (switch (filter.courseType) {
        case (null) true;
        case (?ct) note.courseType == ?ct;
      }) and
      (switch (filter.featuredOnly) {
        case (null) true;
        case (?fo) if (fo) isCurrentlyFeatured(note) else true;
      })
    }).toArray();

    // Sort: featured notes first, then by createdAt descending
    let sorted = filtered.sort(func(a : NoteTypes.Note, b : NoteTypes.Note) : Order.Order {
      let aFeatured = isCurrentlyFeatured(a);
      let bFeatured = isCurrentlyFeatured(b);
      if (aFeatured and not bFeatured) return #less;
      if (not aFeatured and bFeatured) return #greater;
      Int.compare(b.createdAt, a.createdAt);
    });

    let all = sorted.map(toPublic);
    let total = all.size();
    let cap = if (limit > 50) 50 else if (limit == 0) 20 else limit;

    if (offset >= total) {
      return { items = []; total; offset; limit = cap; hasMore = false };
    };
    let endIdx = Nat.min(offset + cap, total);
    let items = all.sliceToArray(offset, endIdx);
    { items; total; offset; limit = cap; hasMore = endIdx < total };
  };
};
