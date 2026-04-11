import type { Principal } from "@icp-sdk/core/principal";
import {
  ExamType,
  NoteApprovalStatus,
  PayoutStatus,
  RazorpayOrderStatus,
  TrustBadge,
  TxType,
  UserRole,
} from "./backend";

// WithdrawalStatus maps to the same enum as NoteApprovalStatus (pending/approved/rejected)
export const WithdrawalStatus = NoteApprovalStatus;
export type WithdrawalStatus = NoteApprovalStatus;

export {
  ExamType,
  NoteApprovalStatus,
  PayoutStatus,
  TrustBadge,
  TxType,
  UserRole,
  RazorpayOrderStatus,
};
export type { Principal };

// ─── Wallet Types ─────────────────────────────────────────────────────────────

export interface WalletPublic {
  userId: Principal;
  balance: bigint;
  lastUpdated: bigint;
}

export interface WalletTransaction {
  id: bigint;
  userId: Principal;
  txType: TxType;
  amount: bigint;
  description: string;
  timestamp: bigint;
}

export interface BankAccountDetails {
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
}

export interface WithdrawalRequest {
  id: bigint;
  userId: Principal;
  amount: bigint;
  status: WithdrawalStatus;
  requestedAt: bigint;
  processedAt?: bigint;
  adminNote?: string;
  finalPayout?: bigint;
  bankAccountDetails?: BankAccountDetails;
  payoutStatus: PayoutStatus;
  payoutScheduledAt?: bigint;
  payoutCompletedAt?: bigint;
  payoutFailureReason?: string;
}

export interface Note {
  id: bigint;
  title: string;
  subject: string;
  description: string;
  price: bigint;
  examType: ExamType;
  sellerId: Principal;
  isActive: boolean;
  salesCount: bigint;
  createdAt: bigint;
  flagged: boolean;
  collegeName?: string;
  courseType?: string;
  isFeatured: boolean;
  featureExpiryTimestamp?: bigint;
}

export interface Purchase {
  id: bigint;
  noteId: bigint;
  buyerId: Principal;
  paidAmount: bigint;
  originalPrice: bigint;
  purchasedAt: bigint;
  stripePaymentId: string;
  couponCode?: string;
}

export interface User {
  principal: Principal;
  role: UserRole;
}

export interface RatingPublic {
  id: bigint;
  noteId: bigint;
  raterId: Principal;
  score: bigint;
  review: string;
  createdAt: bigint;
}

export interface NoteFilter {
  subject?: string;
  examType?: ExamType;
  minPrice?: bigint;
  maxPrice?: bigint;
  searchQuery?: string;
  collegeName?: string;
  courseType?: string;
  featuredOnly?: boolean;
}

// ─── Coupon Types ─────────────────────────────────────────────────────────────

export interface CouponCodePublic {
  id: bigint;
  code: string;
  discountPercent: bigint;
  maxUses: bigint;
  usedCount: bigint;
  isActive: boolean;
  createdAt: bigint;
  createdBy: Principal;
  expiryTimestamp?: bigint;
}

export interface CouponValidationResult {
  valid: boolean;
  discountPercent: bigint;
  finalPrice: bigint;
  message: string;
}

export interface CreateCouponInput {
  code: string;
  discountPercent: bigint;
  maxUses: bigint;
  expiryTimestamp?: bigint;
}

// ─── PurchaseResult ───────────────────────────────────────────────────────────

export type PurchaseResult =
  | { __kind__: "ok"; ok: Purchase }
  | { __kind__: "alreadyPurchased"; alreadyPurchased: null }
  | { __kind__: "noteNotFound"; noteNotFound: null }
  | { __kind__: "notApproved"; notApproved: null }
  | { __kind__: "insufficientBalance"; insufficientBalance: null }
  | { __kind__: "selfPurchase"; selfPurchase: null }
  | { __kind__: "couponInvalid"; couponInvalid: string };

// ─── Earnings Trend Types ─────────────────────────────────────────────────────

export interface EarningsPeriod {
  weekStart: bigint;
  weekEnd: bigint;
  amount: bigint;
  periodLabel: string;
}

export interface EarningsTrend {
  periods: EarningsPeriod[];
  totalEarned: bigint;
}

// ─── Referral Types ───────────────────────────────────────────────────────────

export interface ReferralStats {
  referralCode: string;
  inviteLink: string;
  totalReferrals: bigint;
  totalBonusEarned: bigint;
  recentReferrals: { name: string; joinDate: bigint; userId: Principal }[];
}

// ─── Admin Types ──────────────────────────────────────────────────────────────

export interface AdminStats {
  totalUsers: bigint;
  totalNotes: bigint;
  totalSales: bigint;
  totalRevenue: bigint;
  totalCommission: bigint;
  commissionRate: bigint;
  activeUsers: bigint;
  pendingWithdrawals?: bigint;
}

export interface UserRecord {
  userId: Principal;
  role: string;
  notesCount: bigint;
  purchasesCount: bigint;
  joinedAt: bigint;
  isSuspended: boolean;
}

export interface PlatformSettings {
  commissionRate: bigint;
  maintenanceMode: boolean;
}

export interface CommissionRecord {
  purchaseId: bigint;
  noteId: bigint;
  sellerId: Principal;
  buyerId: Principal;
  saleAmount: bigint;
  commissionAmount: bigint;
  sellerAmount: bigint;
  recordedAt: bigint;
}

// ─── Notification Types ───────────────────────────────────────────────────────

export interface Notification {
  id: bigint;
  userId: string;
  notifType: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: bigint;
}

// ─── New Feature Types ────────────────────────────────────────────────────────

export interface NotePreviewSession {
  noteId: bigint;
  userId: Principal;
  startedAt: bigint;
  expiresAt: bigint;
  isExpired: boolean;
}

export interface AIVerificationResult {
  noteId: bigint;
  checkedAt: bigint;
  relevanceScore: bigint;
  qualityScore: bigint;
  flags: string[];
  confidence: bigint;
  passed: boolean;
  warningIssued: boolean;
}

export interface SellerReputationPublic {
  sellerId: Principal;
  avgRating: number;
  totalRatings: bigint;
  salesCount: bigint;
  disputeCount: bigint;
  successfulDisputeCount: bigint;
  hasWarning: boolean;
  trustScore: bigint;
  trustBadge: TrustBadge;
  lastCalculated: bigint;
}

export interface RazorpayOrderPublic {
  orderId: string;
  amount: bigint;
  currency: string;
  noteId: bigint;
  buyerId: Principal;
  createdAt: bigint;
  status: RazorpayOrderStatus;
  keyId: string;
}

// ─── Paginated Result Types ───────────────────────────────────────────────────

export interface PaginatedNotesResult {
  items: import("./backend").NotePublic[];
  total: bigint;
  offset: bigint;
  limit: bigint;
  hasMore: boolean;
}

export interface PaginatedDisputeResult {
  items: import("./backend").DisputePublic[];
  total: bigint;
  offset: bigint;
  limit: bigint;
  hasMore: boolean;
}

export interface PaginatedTxResult {
  items: WalletTransaction[];
  total: bigint;
  offset: bigint;
  limit: bigint;
  hasMore: boolean;
}

// ─── Exam Type Labels ─────────────────────────────────────────────────────────

export const EXAM_TYPE_LABELS: Record<ExamType, string> = {
  // Original
  [ExamType.JEE]: "JEE",
  [ExamType.GATE]: "GATE",
  [ExamType.NEET]: "NEET",
  [ExamType.UPSC]: "UPSC",
  [ExamType.Boards]: "Boards",
  [ExamType.International]: "International",
  // National Exams
  [ExamType.CAT]: "CAT",
  [ExamType.MAT]: "MAT",
  [ExamType.GMAT]: "GMAT",
  [ExamType.GRE]: "GRE",
  [ExamType.NDA]: "NDA",
  [ExamType.CDS]: "CDS",
  [ExamType.CLAT]: "CLAT",
  [ExamType.AIIMS]: "AIIMS",
  [ExamType.SSC]: "SSC",
  [ExamType.Banking]: "Banking",
  [ExamType.Railway]: "Railway",
  // State PSC
  [ExamType.UPPSC]: "UPPSC",
  [ExamType.TNPSC]: "TNPSC",
  [ExamType.APPSC]: "APPSC",
  [ExamType.WBCS]: "WBCS",
  [ExamType.BPSC]: "BPSC",
  [ExamType.RPSC]: "RPSC",
  [ExamType.OPSC]: "OPSC",
  [ExamType.CGPSC]: "CGPSC",
  [ExamType.MPSC]: "MPSC",
  [ExamType.KPSC]: "KPSC",
  [ExamType.MPPSC]: "MPPSC",
  [ExamType.JPSC]: "JPSC",
  [ExamType.GPSC]: "GPSC",
  [ExamType.HPPSC]: "HPPSC",
  [ExamType.PPSC]: "PPSC",
  [ExamType.APSC]: "APSC",
  [ExamType.JKPSC]: "JKPSC",
  [ExamType.UttarakhandPSC]: "Uttarakhand PSC",
  [ExamType.ManipurPSC]: "Manipur PSC",
  [ExamType.MeghalayaPSC]: "Meghalaya PSC",
  [ExamType.MizoramPSC]: "Mizoram PSC",
  [ExamType.NagalandPSC]: "Nagaland PSC",
  [ExamType.SikkimPSC]: "Sikkim PSC",
  [ExamType.TripuraPSC]: "Tripura PSC",
  [ExamType.GoaPSC]: "Goa PSC",
  [ExamType.HaryanaPSC]: "Haryana PSC",
  // State Engineering
  [ExamType.MHTCET]: "MHT-CET",
  [ExamType.WBJEE]: "WBJEE",
  [ExamType.KCET]: "KCET",
  [ExamType.KEAM]: "KEAM",
  [ExamType.GUJCET]: "GUJCET",
  [ExamType.APEAMCET]: "AP EAMCET",
  [ExamType.TSEAMCET]: "TS EAMCET",
  [ExamType.OJEE]: "OJEE",
  [ExamType.TNEA]: "TNEA",
  [ExamType.UPSEE]: "UPSEE",
  [ExamType.JCECE]: "JCECE",
  [ExamType.BCECE]: "BCECE",
  [ExamType.CGPET]: "CGPET",
  [ExamType.MPPET]: "MPPET",
  [ExamType.HPCET]: "HPCET",
  [ExamType.JKCET]: "JKCET",
  [ExamType.GCET]: "GCET",
  [ExamType.AssamCEE]: "Assam CEE",
  [ExamType.HaryanaHSTES]: "Haryana HSTES",
  // State Boards
  [ExamType.MaharashtraBoard]: "Maharashtra Board",
  [ExamType.CBSEBoard]: "CBSE Board",
  [ExamType.ICSEBoard]: "ICSE Board",
  [ExamType.StateBoardsClass10]: "State Board Class 10",
  [ExamType.StateBoardsClass12]: "State Board Class 12",
  // UG Courses
  [ExamType.BSc]: "BSc",
  [ExamType.BTech]: "BTech/BE",
  [ExamType.BCA]: "BCA",
  [ExamType.BBA]: "BBA",
  [ExamType.BCom]: "BCom",
  [ExamType.BA]: "BA",
  [ExamType.BEd]: "BEd",
  [ExamType.BArch]: "BArch",
  [ExamType.LLB]: "LLB",
  [ExamType.MBBS]: "MBBS",
  [ExamType.BDS]: "BDS",
  [ExamType.BPharm]: "BPharm",
  [ExamType.Nursing]: "Nursing",
  [ExamType.HotelManagement]: "Hotel Management",
  [ExamType.FashionDesign]: "Fashion Design",
  [ExamType.MassCommunication]: "Mass Communication",
  [ExamType.Animation]: "Animation",
  [ExamType.BElectricalEng]: "B.Electrical Eng",
  [ExamType.BMechanicalEng]: "B.Mechanical Eng",
  [ExamType.BCivilEng]: "B.Civil Eng",
  [ExamType.BChemicalEng]: "B.Chemical Eng",
  [ExamType.BAerospaceEng]: "B.Aerospace Eng",
  [ExamType.BAutomobileEng]: "B.Automobile Eng",
  [ExamType.BElectronicsEng]: "B.Electronics Eng",
  [ExamType.BITEng]: "B.IT Eng",
  [ExamType.BBiotech]: "B.Biotechnology",
  // PG Courses
  [ExamType.MSc]: "MSc",
  [ExamType.MTech]: "MTech",
  [ExamType.MBA]: "MBA",
  [ExamType.MCA]: "MCA",
  [ExamType.MCom]: "MCom",
  [ExamType.MA]: "MA",
  [ExamType.MEd]: "MEd",
  [ExamType.LLM]: "LLM",
  [ExamType.MPharm]: "MPharm",
  [ExamType.MElectricalEng]: "M.Electrical Eng",
  [ExamType.MMechanicalEng]: "M.Mechanical Eng",
  [ExamType.MCivilEng]: "M.Civil Eng",
};

// ─── Exam Type Colors ─────────────────────────────────────────────────────────

const COLOR_PRIMARY = "bg-primary/10 text-primary border-primary/20";
const COLOR_SECONDARY = "bg-secondary/10 text-secondary border-secondary/20";
const COLOR_ACCENT = "bg-accent/10 text-accent border-accent/20";
const COLOR_MUTED = "bg-muted text-muted-foreground border-border";
const COLOR_ORANGE =
  "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800";
const COLOR_TEAL =
  "bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/20 dark:text-teal-400 dark:border-teal-800";
const COLOR_VIOLET =
  "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-900/20 dark:text-violet-400 dark:border-violet-800";
const COLOR_ROSE =
  "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800";

export const EXAM_TYPE_COLORS: Record<ExamType, string> = {
  [ExamType.JEE]: COLOR_PRIMARY,
  [ExamType.GATE]: COLOR_SECONDARY,
  [ExamType.NEET]: COLOR_ACCENT,
  [ExamType.UPSC]: COLOR_PRIMARY,
  [ExamType.Boards]: COLOR_SECONDARY,
  [ExamType.International]: COLOR_MUTED,
  [ExamType.CAT]: COLOR_ORANGE,
  [ExamType.MAT]: COLOR_ORANGE,
  [ExamType.GMAT]: COLOR_ORANGE,
  [ExamType.GRE]: COLOR_ORANGE,
  [ExamType.NDA]: COLOR_ROSE,
  [ExamType.CDS]: COLOR_ROSE,
  [ExamType.CLAT]: COLOR_TEAL,
  [ExamType.AIIMS]: COLOR_ACCENT,
  [ExamType.SSC]: COLOR_PRIMARY,
  [ExamType.Banking]: COLOR_SECONDARY,
  [ExamType.Railway]: COLOR_SECONDARY,
  [ExamType.UPPSC]: COLOR_VIOLET,
  [ExamType.TNPSC]: COLOR_VIOLET,
  [ExamType.APPSC]: COLOR_VIOLET,
  [ExamType.WBCS]: COLOR_VIOLET,
  [ExamType.BPSC]: COLOR_VIOLET,
  [ExamType.RPSC]: COLOR_VIOLET,
  [ExamType.OPSC]: COLOR_VIOLET,
  [ExamType.CGPSC]: COLOR_VIOLET,
  [ExamType.MPSC]: COLOR_VIOLET,
  [ExamType.KPSC]: COLOR_VIOLET,
  [ExamType.MPPSC]: COLOR_VIOLET,
  [ExamType.JPSC]: COLOR_VIOLET,
  [ExamType.GPSC]: COLOR_VIOLET,
  [ExamType.HPPSC]: COLOR_VIOLET,
  [ExamType.PPSC]: COLOR_VIOLET,
  [ExamType.APSC]: COLOR_VIOLET,
  [ExamType.JKPSC]: COLOR_VIOLET,
  [ExamType.UttarakhandPSC]: COLOR_VIOLET,
  [ExamType.ManipurPSC]: COLOR_VIOLET,
  [ExamType.MeghalayaPSC]: COLOR_VIOLET,
  [ExamType.MizoramPSC]: COLOR_VIOLET,
  [ExamType.NagalandPSC]: COLOR_VIOLET,
  [ExamType.SikkimPSC]: COLOR_VIOLET,
  [ExamType.TripuraPSC]: COLOR_VIOLET,
  [ExamType.GoaPSC]: COLOR_VIOLET,
  [ExamType.HaryanaPSC]: COLOR_VIOLET,
  [ExamType.MHTCET]: COLOR_TEAL,
  [ExamType.WBJEE]: COLOR_TEAL,
  [ExamType.KCET]: COLOR_TEAL,
  [ExamType.KEAM]: COLOR_TEAL,
  [ExamType.GUJCET]: COLOR_TEAL,
  [ExamType.APEAMCET]: COLOR_TEAL,
  [ExamType.TSEAMCET]: COLOR_TEAL,
  [ExamType.OJEE]: COLOR_TEAL,
  [ExamType.TNEA]: COLOR_TEAL,
  [ExamType.UPSEE]: COLOR_TEAL,
  [ExamType.JCECE]: COLOR_TEAL,
  [ExamType.BCECE]: COLOR_TEAL,
  [ExamType.CGPET]: COLOR_TEAL,
  [ExamType.MPPET]: COLOR_TEAL,
  [ExamType.HPCET]: COLOR_TEAL,
  [ExamType.JKCET]: COLOR_TEAL,
  [ExamType.GCET]: COLOR_TEAL,
  [ExamType.AssamCEE]: COLOR_TEAL,
  [ExamType.HaryanaHSTES]: COLOR_TEAL,
  [ExamType.MaharashtraBoard]: COLOR_ORANGE,
  [ExamType.CBSEBoard]: COLOR_ORANGE,
  [ExamType.ICSEBoard]: COLOR_ORANGE,
  [ExamType.StateBoardsClass10]: COLOR_ORANGE,
  [ExamType.StateBoardsClass12]: COLOR_ORANGE,
  [ExamType.BSc]: COLOR_PRIMARY,
  [ExamType.BTech]: COLOR_PRIMARY,
  [ExamType.BCA]: COLOR_PRIMARY,
  [ExamType.BBA]: COLOR_PRIMARY,
  [ExamType.BCom]: COLOR_PRIMARY,
  [ExamType.BA]: COLOR_PRIMARY,
  [ExamType.BEd]: COLOR_PRIMARY,
  [ExamType.BArch]: COLOR_PRIMARY,
  [ExamType.LLB]: COLOR_TEAL,
  [ExamType.MBBS]: COLOR_ACCENT,
  [ExamType.BDS]: COLOR_ACCENT,
  [ExamType.BPharm]: COLOR_ACCENT,
  [ExamType.Nursing]: COLOR_ACCENT,
  [ExamType.HotelManagement]: COLOR_ROSE,
  [ExamType.FashionDesign]: COLOR_ROSE,
  [ExamType.MassCommunication]: COLOR_ROSE,
  [ExamType.Animation]: COLOR_ROSE,
  [ExamType.BElectricalEng]: COLOR_SECONDARY,
  [ExamType.BMechanicalEng]: COLOR_SECONDARY,
  [ExamType.BCivilEng]: COLOR_SECONDARY,
  [ExamType.BChemicalEng]: COLOR_SECONDARY,
  [ExamType.BAerospaceEng]: COLOR_SECONDARY,
  [ExamType.BAutomobileEng]: COLOR_SECONDARY,
  [ExamType.BElectronicsEng]: COLOR_SECONDARY,
  [ExamType.BITEng]: COLOR_SECONDARY,
  [ExamType.BBiotech]: COLOR_ACCENT,
  [ExamType.MSc]: COLOR_PRIMARY,
  [ExamType.MTech]: COLOR_PRIMARY,
  [ExamType.MBA]: COLOR_ORANGE,
  [ExamType.MCA]: COLOR_PRIMARY,
  [ExamType.MCom]: COLOR_PRIMARY,
  [ExamType.MA]: COLOR_PRIMARY,
  [ExamType.MEd]: COLOR_PRIMARY,
  [ExamType.LLM]: COLOR_TEAL,
  [ExamType.MPharm]: COLOR_ACCENT,
  [ExamType.MElectricalEng]: COLOR_SECONDARY,
  [ExamType.MMechanicalEng]: COLOR_SECONDARY,
  [ExamType.MCivilEng]: COLOR_SECONDARY,
};

// ─── Exam Type Groups ─────────────────────────────────────────────────────────

export interface ExamGroup {
  label: string;
  icon: string;
  types: ExamType[];
}

export const EXAM_TYPE_GROUPS: ExamGroup[] = [
  {
    label: "National Exams",
    icon: "🏛️",
    types: [
      ExamType.JEE,
      ExamType.NEET,
      ExamType.UPSC,
      ExamType.GATE,
      ExamType.CAT,
      ExamType.MAT,
      ExamType.GMAT,
      ExamType.GRE,
      ExamType.NDA,
      ExamType.CDS,
      ExamType.CLAT,
      ExamType.AIIMS,
      ExamType.SSC,
      ExamType.Banking,
      ExamType.Railway,
      ExamType.Boards,
      ExamType.International,
    ],
  },
  {
    label: "State PSC Exams",
    icon: "🗺️",
    types: [
      ExamType.UPPSC,
      ExamType.TNPSC,
      ExamType.APPSC,
      ExamType.WBCS,
      ExamType.BPSC,
      ExamType.RPSC,
      ExamType.OPSC,
      ExamType.CGPSC,
      ExamType.MPSC,
      ExamType.KPSC,
      ExamType.MPPSC,
      ExamType.JPSC,
      ExamType.GPSC,
      ExamType.HPPSC,
      ExamType.PPSC,
      ExamType.APSC,
      ExamType.JKPSC,
      ExamType.UttarakhandPSC,
      ExamType.ManipurPSC,
      ExamType.MeghalayaPSC,
      ExamType.MizoramPSC,
      ExamType.NagalandPSC,
      ExamType.SikkimPSC,
      ExamType.TripuraPSC,
      ExamType.GoaPSC,
      ExamType.HaryanaPSC,
    ],
  },
  {
    label: "State Engineering Exams",
    icon: "⚙️",
    types: [
      ExamType.MHTCET,
      ExamType.WBJEE,
      ExamType.KCET,
      ExamType.KEAM,
      ExamType.GUJCET,
      ExamType.APEAMCET,
      ExamType.TSEAMCET,
      ExamType.OJEE,
      ExamType.TNEA,
      ExamType.UPSEE,
      ExamType.JCECE,
      ExamType.BCECE,
      ExamType.CGPET,
      ExamType.MPPET,
      ExamType.HPCET,
      ExamType.JKCET,
      ExamType.GCET,
      ExamType.AssamCEE,
      ExamType.HaryanaHSTES,
    ],
  },
  {
    label: "State Board Exams",
    icon: "📋",
    types: [
      ExamType.MaharashtraBoard,
      ExamType.CBSEBoard,
      ExamType.ICSEBoard,
      ExamType.StateBoardsClass10,
      ExamType.StateBoardsClass12,
    ],
  },
  {
    label: "Undergraduate Courses",
    icon: "🎓",
    types: [
      ExamType.BSc,
      ExamType.BTech,
      ExamType.BCA,
      ExamType.BBA,
      ExamType.BCom,
      ExamType.BA,
      ExamType.BEd,
      ExamType.BArch,
      ExamType.LLB,
      ExamType.MBBS,
      ExamType.BDS,
      ExamType.BPharm,
      ExamType.Nursing,
      ExamType.HotelManagement,
      ExamType.FashionDesign,
      ExamType.MassCommunication,
      ExamType.Animation,
      ExamType.BElectricalEng,
      ExamType.BMechanicalEng,
      ExamType.BCivilEng,
      ExamType.BChemicalEng,
      ExamType.BAerospaceEng,
      ExamType.BAutomobileEng,
      ExamType.BElectronicsEng,
      ExamType.BITEng,
      ExamType.BBiotech,
    ],
  },
  {
    label: "Postgraduate Courses",
    icon: "🏆",
    types: [
      ExamType.MSc,
      ExamType.MTech,
      ExamType.MBA,
      ExamType.MCA,
      ExamType.MCom,
      ExamType.MA,
      ExamType.MEd,
      ExamType.LLM,
      ExamType.MPharm,
      ExamType.MElectricalEng,
      ExamType.MMechanicalEng,
      ExamType.MCivilEng,
    ],
  },
];

export const SUBJECTS = [
  "Physics",
  "Chemistry",
  "Biology",
  "Mathematics",
  "History",
  "Geography",
  "Economics",
  "Political Science",
  "English",
  "Computer Science",
  "Engineering",
  "Medical",
  "Law",
  "Management",
  "Accounting",
  "Statistics",
  "Electronics",
  "Mechanical",
  "Civil",
  "Chemical",
  "Aerospace",
  "Biotechnology",
  "Agriculture",
  "Architecture",
  "Education",
  "Psychology",
  "Sociology",
  "Public Administration",
];
