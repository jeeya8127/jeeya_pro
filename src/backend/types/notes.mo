import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";
import PAR "preview-ai-razorpay";

module {
  public type ExamType = {
    // Existing categories (unchanged)
    #JEE;
    #NEET;
    #UPSC;
    #GATE;
    #Boards;
    #International;
    // National Competitive Exams
    #CAT;
    #MAT;
    #GMAT;
    #GRE;
    #NDA;
    #CDS;
    #CLAT;
    #AIIMS;
    #SSC;      // SSC CGL/CHSL/MTS/CPO combined
    #Banking;  // IBPS/SBI/RBI combined
    #Railway;  // RRB NTPC/Group D/JE/ALP combined
    // State PSC Exams
    #UPPSC;
    #TNPSC;
    #APPSC;
    #WBCS;
    #BPSC;
    #RPSC;
    #OPSC;
    #CGPSC;
    #MPSC;
    #KPSC;
    #MPPSC;
    #JPSC;
    #GPSC;
    #HPPSC;
    #PPSC;
    #APSC;
    #JKPSC;
    #UttarakhandPSC;
    #ManipurPSC;
    #MeghalayaPSC;
    #MizoramPSC;
    #NagalandPSC;
    #SikkimPSC;
    #TripuraPSC;
    #GoaPSC;
    #HaryanaPSC;
    // State Engineering Entrance Exams
    #MHTCET;
    #WBJEE;
    #KCET;
    #KEAM;
    #GUJCET;
    #APEAMCET;
    #TSEAMCET;
    #OJEE;
    #TNEA;
    #UPSEE;
    #JCECE;
    #BCECE;
    #CGPET;
    #MPPET;
    #HPCET;
    #JKCET;
    #GCET;
    #AssamCEE;
    #HaryanaHSTES;
    // State Boards
    #MaharashtraBoard;
    #CBSEBoard;
    #ICSEBoard;
    #StateBoardsClass10;
    #StateBoardsClass12;
    // Undergraduate Courses
    #BSc;
    #BTech;
    #BCA;
    #BBA;
    #BCom;
    #BA;
    #BEd;
    #BArch;
    #LLB;
    #MBBS;
    #BDS;
    #BPharm;
    #Nursing;
    #HotelManagement;
    #FashionDesign;
    #MassCommunication;
    #Animation;
    #BElectricalEng;
    #BMechanicalEng;
    #BCivilEng;
    #BChemicalEng;
    #BAerospaceEng;
    #BAutomobileEng;
    #BElectronicsEng;
    #BITEng;
    #BBiotech;
    // Postgraduate Courses
    #MSc;
    #MTech;
    #MBA;
    #MCA;
    #MCom;
    #MA;
    #MEd;
    #LLM;
    #MPharm;
    #MElectricalEng;
    #MMechanicalEng;
    #MCivilEng;
  };

  // Human-readable label for each ExamType
  public type ExamTypeLabel = {
    examType : ExamType;
    displayName : Text;
    category : Text; // e.g. "National Exam", "State PSC", "UG Course", etc.
  };

  public func examTypeLabels() : [ExamTypeLabel] {
    [
      // Existing
      { examType = #JEE; displayName = "JEE (Joint Entrance Exam)"; category = "National Engineering" },
      { examType = #NEET; displayName = "NEET (Medical Entrance)"; category = "National Medical" },
      { examType = #UPSC; displayName = "UPSC Civil Services"; category = "National PSC" },
      { examType = #GATE; displayName = "GATE"; category = "National Engineering PG" },
      { examType = #Boards; displayName = "Board Exams"; category = "Board" },
      { examType = #International; displayName = "International Exams"; category = "International" },
      // National Competitive
      { examType = #CAT; displayName = "CAT (MBA Entrance)"; category = "National Competitive" },
      { examType = #MAT; displayName = "MAT (Management Aptitude)"; category = "National Competitive" },
      { examType = #GMAT; displayName = "GMAT"; category = "National Competitive" },
      { examType = #GRE; displayName = "GRE"; category = "National Competitive" },
      { examType = #NDA; displayName = "NDA (National Defence Academy)"; category = "Defence" },
      { examType = #CDS; displayName = "CDS (Combined Defence Services)"; category = "Defence" },
      { examType = #CLAT; displayName = "CLAT (Law Entrance)"; category = "National Competitive" },
      { examType = #AIIMS; displayName = "AIIMS"; category = "National Medical" },
      { examType = #SSC; displayName = "SSC (CGL/CHSL/MTS/CPO)"; category = "Government Jobs" },
      { examType = #Banking; displayName = "Banking (IBPS/SBI/RBI)"; category = "Government Jobs" },
      { examType = #Railway; displayName = "Railway (RRB NTPC/Group D/JE/ALP)"; category = "Government Jobs" },
      // State PSC
      { examType = #UPPSC; displayName = "UPPSC"; category = "State PSC" },
      { examType = #TNPSC; displayName = "TNPSC"; category = "State PSC" },
      { examType = #APPSC; displayName = "APPSC"; category = "State PSC" },
      { examType = #WBCS; displayName = "WBCS"; category = "State PSC" },
      { examType = #BPSC; displayName = "BPSC"; category = "State PSC" },
      { examType = #RPSC; displayName = "RPSC"; category = "State PSC" },
      { examType = #OPSC; displayName = "OPSC"; category = "State PSC" },
      { examType = #CGPSC; displayName = "CGPSC"; category = "State PSC" },
      { examType = #MPSC; displayName = "MPSC"; category = "State PSC" },
      { examType = #KPSC; displayName = "KPSC"; category = "State PSC" },
      { examType = #MPPSC; displayName = "MPPSC"; category = "State PSC" },
      { examType = #JPSC; displayName = "JPSC"; category = "State PSC" },
      { examType = #GPSC; displayName = "GPSC"; category = "State PSC" },
      { examType = #HPPSC; displayName = "HPPSC"; category = "State PSC" },
      { examType = #PPSC; displayName = "PPSC"; category = "State PSC" },
      { examType = #APSC; displayName = "APSC"; category = "State PSC" },
      { examType = #JKPSC; displayName = "JKPSC"; category = "State PSC" },
      { examType = #UttarakhandPSC; displayName = "Uttarakhand PSC"; category = "State PSC" },
      { examType = #ManipurPSC; displayName = "Manipur PSC"; category = "State PSC" },
      { examType = #MeghalayaPSC; displayName = "Meghalaya PSC"; category = "State PSC" },
      { examType = #MizoramPSC; displayName = "Mizoram PSC"; category = "State PSC" },
      { examType = #NagalandPSC; displayName = "Nagaland PSC"; category = "State PSC" },
      { examType = #SikkimPSC; displayName = "Sikkim PSC"; category = "State PSC" },
      { examType = #TripuraPSC; displayName = "Tripura PSC"; category = "State PSC" },
      { examType = #GoaPSC; displayName = "Goa PSC"; category = "State PSC" },
      { examType = #HaryanaPSC; displayName = "Haryana PSC"; category = "State PSC" },
      // State Engineering Entrances
      { examType = #MHTCET; displayName = "MHT CET"; category = "State Engineering" },
      { examType = #WBJEE; displayName = "WBJEE"; category = "State Engineering" },
      { examType = #KCET; displayName = "KCET"; category = "State Engineering" },
      { examType = #KEAM; displayName = "KEAM"; category = "State Engineering" },
      { examType = #GUJCET; displayName = "GUJCET"; category = "State Engineering" },
      { examType = #APEAMCET; displayName = "AP EAMCET"; category = "State Engineering" },
      { examType = #TSEAMCET; displayName = "TS EAMCET"; category = "State Engineering" },
      { examType = #OJEE; displayName = "OJEE"; category = "State Engineering" },
      { examType = #TNEA; displayName = "TNEA"; category = "State Engineering" },
      { examType = #UPSEE; displayName = "UPSEE / AKTU"; category = "State Engineering" },
      { examType = #JCECE; displayName = "JCECE"; category = "State Engineering" },
      { examType = #BCECE; displayName = "BCECE"; category = "State Engineering" },
      { examType = #CGPET; displayName = "CG PET"; category = "State Engineering" },
      { examType = #MPPET; displayName = "MP PET"; category = "State Engineering" },
      { examType = #HPCET; displayName = "HP CET"; category = "State Engineering" },
      { examType = #JKCET; displayName = "JKCET"; category = "State Engineering" },
      { examType = #GCET; displayName = "GCET (Goa)"; category = "State Engineering" },
      { examType = #AssamCEE; displayName = "Assam CEE"; category = "State Engineering" },
      { examType = #HaryanaHSTES; displayName = "Haryana HSTES"; category = "State Engineering" },
      // State Boards
      { examType = #MaharashtraBoard; displayName = "Maharashtra State Board"; category = "State Board" },
      { examType = #CBSEBoard; displayName = "CBSE Board"; category = "State Board" },
      { examType = #ICSEBoard; displayName = "ICSE Board"; category = "State Board" },
      { examType = #StateBoardsClass10; displayName = "State Boards — Class 10"; category = "State Board" },
      { examType = #StateBoardsClass12; displayName = "State Boards — Class 12"; category = "State Board" },
      // UG Courses
      { examType = #BSc; displayName = "BSc"; category = "UG Course" },
      { examType = #BTech; displayName = "BTech / BE"; category = "UG Course" },
      { examType = #BCA; displayName = "BCA"; category = "UG Course" },
      { examType = #BBA; displayName = "BBA"; category = "UG Course" },
      { examType = #BCom; displayName = "BCom"; category = "UG Course" },
      { examType = #BA; displayName = "BA"; category = "UG Course" },
      { examType = #BEd; displayName = "BEd"; category = "UG Course" },
      { examType = #BArch; displayName = "BArch"; category = "UG Course" },
      { examType = #LLB; displayName = "LLB"; category = "UG Course" },
      { examType = #MBBS; displayName = "MBBS"; category = "UG Course" },
      { examType = #BDS; displayName = "BDS"; category = "UG Course" },
      { examType = #BPharm; displayName = "BPharm"; category = "UG Course" },
      { examType = #Nursing; displayName = "Nursing"; category = "UG Course" },
      { examType = #HotelManagement; displayName = "Hotel Management"; category = "UG Course" },
      { examType = #FashionDesign; displayName = "Fashion Design"; category = "UG Course" },
      { examType = #MassCommunication; displayName = "Mass Communication & Journalism"; category = "UG Course" },
      { examType = #Animation; displayName = "Animation & Multimedia"; category = "UG Course" },
      { examType = #BElectricalEng; displayName = "BTech — Electrical Engineering"; category = "UG Course" },
      { examType = #BMechanicalEng; displayName = "BTech — Mechanical Engineering"; category = "UG Course" },
      { examType = #BCivilEng; displayName = "BTech — Civil Engineering"; category = "UG Course" },
      { examType = #BChemicalEng; displayName = "BTech — Chemical Engineering"; category = "UG Course" },
      { examType = #BAerospaceEng; displayName = "BTech — Aerospace Engineering"; category = "UG Course" },
      { examType = #BAutomobileEng; displayName = "BTech — Automobile Engineering"; category = "UG Course" },
      { examType = #BElectronicsEng; displayName = "BTech — Electronics Engineering"; category = "UG Course" },
      { examType = #BITEng; displayName = "BTech — IT Engineering"; category = "UG Course" },
      { examType = #BBiotech; displayName = "BTech — Biotechnology"; category = "UG Course" },
      // PG Courses
      { examType = #MSc; displayName = "MSc"; category = "PG Course" },
      { examType = #MTech; displayName = "MTech / ME"; category = "PG Course" },
      { examType = #MBA; displayName = "MBA"; category = "PG Course" },
      { examType = #MCA; displayName = "MCA"; category = "PG Course" },
      { examType = #MCom; displayName = "MCom"; category = "PG Course" },
      { examType = #MA; displayName = "MA"; category = "PG Course" },
      { examType = #MEd; displayName = "MEd"; category = "PG Course" },
      { examType = #LLM; displayName = "LLM"; category = "PG Course" },
      { examType = #MPharm; displayName = "MPharm"; category = "PG Course" },
      { examType = #MElectricalEng; displayName = "MTech — Electrical Engineering"; category = "PG Course" },
      { examType = #MMechanicalEng; displayName = "MTech — Mechanical Engineering"; category = "PG Course" },
      { examType = #MCivilEng; displayName = "MTech — Civil Engineering"; category = "PG Course" },
    ]
  };

  // Note approval lifecycle: all new notes start as #pending and require admin approval
  public type NoteApprovalStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type Note = {
    id : Common.NoteId;
    var title : Text;
    var subject : Text;
    var examType : ExamType;
    var description : Text;
    var price : Nat; // 9–79 rupees
    var fileId : Storage.ExternalBlob;
    sellerId : Common.UserId;
    createdAt : Common.Timestamp;
    var salesCount : Nat;
    var isActive : Bool;       // false until admin approves; set to true on approval
    var flagged : Bool;
    var collegeName : ?Text;   // optional college name, free text
    var courseType : ?Text;    // optional course sub-category (e.g. "Computer Science")
    var isFeatured : Bool;             // whether the note is promoted in listings
    var featureExpiryTimestamp : ?Common.Timestamp; // null = not featured; set = featured until this time
    var approvalStatus : NoteApprovalStatus; // tracks admin review state
    var rejectionReason : ?Text;             // populated when approvalStatus = #rejected
  };

  // Shared (API) version — no var fields
  public type NotePublic = {
    id : Common.NoteId;
    title : Text;
    subject : Text;
    examType : ExamType;
    description : Text;
    price : Nat;
    fileId : Storage.ExternalBlob;
    sellerId : Common.UserId;
    createdAt : Common.Timestamp;
    salesCount : Nat;
    isActive : Bool;
    flagged : Bool;
    collegeName : ?Text;
    courseType : ?Text;
    isFeatured : Bool;
    featureExpiryTimestamp : ?Common.Timestamp;
    approvalStatus : NoteApprovalStatus;
    rejectionReason : ?Text;
  };

  public type NoteFilter = {
    subject : ?Text;
    examType : ?ExamType;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    collegeName : ?Text;
    courseType : ?Text;
    featuredOnly : ?Bool; // if true, only return currently featured notes
    pagination : ?PAR.PaginationInput; // optional pagination for 70k-user scalability
  };

  public type CreateNoteInput = {
    title : Text;
    subject : Text;
    examType : ExamType;
    description : Text;
    price : Nat;
    fileId : Storage.ExternalBlob;
    collegeName : ?Text;
    courseType : ?Text;
  };

  public type UpdateNoteInput = {
    id : Common.NoteId;
    title : ?Text;
    subject : ?Text;
    examType : ?ExamType;
    description : ?Text;
    price : ?Nat;
    fileId : ?Storage.ExternalBlob;
    isActive : ?Bool;
    collegeName : ?Text;
    courseType : ?Text;
  };
};
