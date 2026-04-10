import Map "mo:core/Map";
import List "mo:core/List";
import NoteTypes "types/notes";
import NotifTypes "types/notifications";
import PurchaseTypes "types/purchases";
import FlagTypes "types/flags";
import Common "types/common";

// Migration: adds approvalStatus + rejectionReason to Note and extends NotifType
// with dispute/rejection variants.
module {

  // ── Old types (inlined from previous stable signature) ───────────────────

  type OldExamType = {
    #JEE; #NEET; #UPSC; #GATE; #Boards; #International;
    #CAT; #MAT; #GMAT; #GRE; #NDA; #CDS; #CLAT; #AIIMS; #SSC; #Banking; #Railway;
    #UPPSC; #TNPSC; #APPSC; #WBCS; #BPSC; #RPSC; #OPSC; #CGPSC; #MPSC; #KPSC;
    #MPPSC; #JPSC; #GPSC; #HPPSC; #PPSC; #APSC; #JKPSC; #UttarakhandPSC;
    #ManipurPSC; #MeghalayaPSC; #MizoramPSC; #NagalandPSC; #SikkimPSC;
    #TripuraPSC; #GoaPSC; #HaryanaPSC;
    #MHTCET; #WBJEE; #KCET; #KEAM; #GUJCET; #APEAMCET; #TSEAMCET; #OJEE; #TNEA;
    #UPSEE; #JCECE; #BCECE; #CGPET; #MPPET; #HPCET; #JKCET; #GCET; #AssamCEE;
    #HaryanaHSTES;
    #MaharashtraBoard; #CBSEBoard; #ICSEBoard; #StateBoardsClass10; #StateBoardsClass12;
    #BSc; #BTech; #BCA; #BBA; #BCom; #BA; #BEd; #BArch; #LLB; #MBBS; #BDS; #BPharm;
    #Nursing; #HotelManagement; #FashionDesign; #MassCommunication; #Animation;
    #BElectricalEng; #BMechanicalEng; #BCivilEng; #BChemicalEng; #BAerospaceEng;
    #BAutomobileEng; #BElectronicsEng; #BITEng; #BBiotech;
    #MSc; #MTech; #MBA; #MCA; #MCom; #MA; #MEd; #LLM; #MPharm;
    #MElectricalEng; #MMechanicalEng; #MCivilEng;
  };

  type OldNote = {
    id : Common.NoteId;
    var title : Text;
    var subject : Text;
    var examType : OldExamType;
    var description : Text;
    var price : Nat;
    var fileId : Blob;
    sellerId : Common.UserId;
    createdAt : Common.Timestamp;
    var salesCount : Nat;
    var isActive : Bool;
    var flagged : Bool;
    var collegeName : ?Text;
    var courseType : ?Text;
    var isFeatured : Bool;
    var featureExpiryTimestamp : ?Common.Timestamp;
  };

  type OldNotifType = {
    #newCoupon;
    #noteSold;
    #purchaseConfirmed;
    #earningsCredited;
    #withdrawalApproved;
    #withdrawalRejected;
    #noteApproved;
    #noteRemoved;
    #referralBonusPending;
    #referralBonusApproved;
  };

  type OldNotification = {
    id : Nat;
    userId : Common.UserId;
    notifType : OldNotifType;
    title : Text;
    message : Text;
    var isRead : Bool;
    createdAt : Common.Timestamp;
  };

  // ── Old actor state ───────────────────────────────────────────────────────

  type OldActor = {
    notes : Map.Map<Common.NoteId, OldNote>;
    notesState : {
      notes : Map.Map<Common.NoteId, OldNote>;
      purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>;
      buyerPurchases : Map.Map<Common.UserId, List.List<Common.NoteId>>;
      var nextNoteId : Nat;
    };
    purchasesState : {
      notes : Map.Map<Common.NoteId, OldNote>;
      purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>;
      buyerPurchases : Map.Map<Common.UserId, List.List<Common.NoteId>>;
      var nextPurchaseId : Nat;
    };
    flagsState : {
      notes : Map.Map<Common.NoteId, OldNote>;
      flags : Map.Map<Common.FlagReportId, FlagTypes.FlagReport>;
      var nextFlagId : Nat;
    };
    notificationsState : {
      notifications : List.List<OldNotification>;
      var nextNotifId : Nat;
    };
  };

  // ── New actor state ───────────────────────────────────────────────────────

  type NewActor = {
    notes : Map.Map<Common.NoteId, NoteTypes.Note>;
    notesState : {
      notes : Map.Map<Common.NoteId, NoteTypes.Note>;
      purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>;
      buyerPurchases : Map.Map<Common.UserId, List.List<Common.NoteId>>;
      var nextNoteId : Nat;
    };
    purchasesState : {
      notes : Map.Map<Common.NoteId, NoteTypes.Note>;
      purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>;
      buyerPurchases : Map.Map<Common.UserId, List.List<Common.NoteId>>;
      var nextPurchaseId : Nat;
    };
    flagsState : {
      notes : Map.Map<Common.NoteId, NoteTypes.Note>;
      flags : Map.Map<Common.FlagReportId, FlagTypes.FlagReport>;
      var nextFlagId : Nat;
    };
    notificationsState : {
      notifications : List.List<NotifTypes.Notification>;
      var nextNotifId : Nat;
    };
  };

  // ── Helpers ───────────────────────────────────────────────────────────────

  func upgradeNote(old : OldNote) : NoteTypes.Note {
    {
      id = old.id;
      var title = old.title;
      var subject = old.subject;
      var examType = old.examType;
      var description = old.description;
      var price = old.price;
      var fileId = old.fileId;
      sellerId = old.sellerId;
      createdAt = old.createdAt;
      var salesCount = old.salesCount;
      var isActive = old.isActive;
      var flagged = old.flagged;
      var collegeName = old.collegeName;
      var courseType = old.courseType;
      var isFeatured = old.isFeatured;
      var featureExpiryTimestamp = old.featureExpiryTimestamp;
      var approvalStatus = #approved; // existing notes were live → treat as approved
      var rejectionReason = null;
    };
  };

  func upgradeNoteMap(old : Map.Map<Common.NoteId, OldNote>) : Map.Map<Common.NoteId, NoteTypes.Note> {
    old.map<Common.NoteId, OldNote, NoteTypes.Note>(func(_id, n) { upgradeNote(n) });
  };

  func upgradeNotification(old : OldNotification) : NotifTypes.Notification {
    {
      id = old.id;
      userId = old.userId;
      notifType = old.notifType; // old values are a subset of new NotifType — safe cast
      title = old.title;
      message = old.message;
      var isRead = old.isRead;
      createdAt = old.createdAt;
    };
  };

  // ── Entry point ───────────────────────────────────────────────────────────

  public func run(old : OldActor) : NewActor {
    let newNotes = upgradeNoteMap(old.notes);

    let newNotesState = {
      notes = upgradeNoteMap(old.notesState.notes);
      purchases = old.notesState.purchases;
      buyerPurchases = old.notesState.buyerPurchases;
      var nextNoteId = old.notesState.nextNoteId;
    };

    let newPurchasesState = {
      notes = upgradeNoteMap(old.purchasesState.notes);
      purchases = old.purchasesState.purchases;
      buyerPurchases = old.purchasesState.buyerPurchases;
      var nextPurchaseId = old.purchasesState.nextPurchaseId;
    };

    let newFlagsState = {
      notes = upgradeNoteMap(old.flagsState.notes);
      flags = old.flagsState.flags;
      var nextFlagId = old.flagsState.nextFlagId;
    };

    let newNotifList = List.empty<NotifTypes.Notification>();
    for (n in old.notificationsState.notifications.values()) {
      newNotifList.add(upgradeNotification(n));
    };

    let newNotificationsState = {
      notifications = newNotifList;
      var nextNotifId = old.notificationsState.nextNotifId;
    };

    {
      notes = newNotes;
      notesState = newNotesState;
      purchasesState = newPurchasesState;
      flagsState = newFlagsState;
      notificationsState = newNotificationsState;
    };
  };
};
