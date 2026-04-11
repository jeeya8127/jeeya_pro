import type {
  backendInterface,
  ExamType,
  UserRole,
  NotePublic,
  Purchase,
  FlagReportPublic,
  StripeSessionStatus,
  TransformationOutput,
  RatingPublic,
  _ImmutableObjectStorageCreateCertificateResult,
  _ImmutableObjectStorageRefillResult,
  NotifPublic,
  DisputePublic,
  WalletTransaction,
  AIVerificationResult,
  NotePreviewSession,
  SellerReputationPublic,
  RazorpayOrderPublic,
} from "../backend";
import { NoteApprovalStatus, PayoutStatus, NotifType, TrustBadge, TxType, RazorpayOrderStatus } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

// WithdrawalStatus == NoteApprovalStatus (same enum values)
const WithdrawalStatus = NoteApprovalStatus;

const samplePrincipal = Principal.fromText("2vxsx-fae");

function makePaginatedResult<T>(items: T[]): {
  total: bigint;
  hasMore: boolean;
  offset: bigint;
  limit: bigint;
  items: T[];
} {
  return {
    items,
    total: BigInt(items.length),
    offset: BigInt(0),
    limit: BigInt(20),
    hasMore: false,
  };
}

function makeNote(id: number, title: string, subject: string, examType: string, price: number, salesCount: number, opts: Partial<NotePublic> = {}): NotePublic {
  return {
    id: BigInt(id),
    title,
    subject,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    description: `High-quality study notes for ${title}. Covers all important topics with clear explanations and practice questions.`,
    isActive: true,
    approvalStatus: NoteApprovalStatus.approved,
    fileId: { getBytes: async () => new Uint8Array(), getDirectURL: () => `https://example.com/file${id}`, withUploadProgress: () => ({} as unknown as import("../backend").ExternalBlob) } as unknown as import("../backend").ExternalBlob,
    salesCount: BigInt(salesCount),
    sellerId: samplePrincipal,
    price: BigInt(price),
    examType: examType as unknown as ExamType,
    flagged: false,
    isFeatured: false,
    ...opts,
  };
}

const sampleNote1 = makeNote(1, "JEE Advanced Physics - Complete Chapter Notes", "Physics", "JEE", 4900, 142, { isFeatured: true });
const sampleNote2 = makeNote(2, "NEET Biology - Cell Biology & Genetics", "Biology", "NEET", 6900, 89, { isFeatured: true });
const sampleNote3 = makeNote(3, "UPSC History - Modern India Complete Notes", "History", "UPSC", 9900, 213);
const sampleNote4 = makeNote(4, "GATE Computer Science - Data Structures", "Computer Science", "GATE", 4900, 67);
const sampleNote5 = makeNote(5, "Class 12 Boards Chemistry - Organic Chemistry", "Chemistry", "Boards", 2900, 304);
const sampleNote6 = makeNote(6, "SAT Math - Complete Problem Solving Guide", "Mathematics", "International", 7900, 55);
const collegeNote1 = makeNote(7, "Engineering Mathematics - Calculus & Linear Algebra", "Mathematics", "Boards", 5900, 178, { collegeName: "IIT Delhi" });
const collegeNote2 = makeNote(8, "Applied Physics - Waves, Optics & Quantum Mechanics", "Physics", "Boards", 3900, 94, { collegeName: "Mumbai University" });
const collegeNote3 = makeNote(9, "Microeconomics - Consumer Theory & Market Structures", "Economics", "Boards", 2900, 131, { collegeName: "Delhi University" });
const collegeNote4 = makeNote(10, "Object Oriented Programming with Java", "Computer Science", "Boards", 4900, 207, { collegeName: "Anna University" });
const collegeNote5 = makeNote(11, "Inorganic Chemistry - Coordination Compounds & d-Block", "Chemistry", "Boards", 3500, 62, { collegeName: "Bangalore University" });
const collegeNote6 = makeNote(12, "Digital Electronics & Logic Design", "Electronics", "Boards", 5500, 119, { collegeName: "BITS Pilani" });
const collegeNote7 = makeNote(13, "Indian History - Medieval Period & Mughal Empire", "History", "Boards", 1900, 88, { collegeName: "Delhi University" });
const collegeNote8 = makeNote(14, "Advanced Algorithms - Graph Theory & Dynamic Programming", "Computer Science", "International", 7900, 153, { collegeName: "IIT Delhi" });

const allNotes: NotePublic[] = [
  sampleNote1, sampleNote2, sampleNote3, sampleNote4, sampleNote5, sampleNote6,
  collegeNote1, collegeNote2, collegeNote3, collegeNote4, collegeNote5, collegeNote6, collegeNote7, collegeNote8,
];

function mockWithdrawal(id: bigint, amount: bigint, status: typeof WithdrawalStatus[keyof typeof WithdrawalStatus]): import("../backend").WithdrawalRequest {
  return {
    id,
    userId: samplePrincipal,
    amount,
    status,
    requestedAt: BigInt(Date.now()) * BigInt(1000000),
    payoutStatus: PayoutStatus.pending,
  };
}

function mockDispute(id: number): DisputePublic {
  return {
    id: BigInt(id),
    status: NoteApprovalStatus.pending as unknown as DisputePublic["status"],
    buyerMessage: "The notes were not as described.",
    noteId: BigInt(1),
    createdAt: BigInt(Date.now() - 86400000 * id) * BigInt(1000000),
    description: "The notes lacked detail on important topics.",
    buyerId: samplePrincipal,
    sellerId: samplePrincipal,
    purchaseId: BigInt(id),
    reason: "notAsDescribed" as unknown as import("../backend").DisputeReason,
  };
}

function mockTx(id: number, txType: TxType, amount: number, description: string): WalletTransaction {
  return {
    id: BigInt(id),
    userId: samplePrincipal,
    txType,
    amount: BigInt(amount),
    description,
    timestamp: BigInt(Date.now() - 86400000 * id) * BigInt(1000000),
  };
}

const mockSellerReputation: SellerReputationPublic = {
  totalRatings: BigInt(24),
  lastCalculated: BigInt(Date.now()) * BigInt(1000000),
  trustScore: BigInt(87),
  disputeCount: BigInt(1),
  successfulDisputeCount: BigInt(0),
  trustBadge: TrustBadge.trusted,
  hasWarning: false,
  salesCount: BigInt(142),
  sellerId: samplePrincipal,
  avgRating: 4.7,
};

export const mockBackend: backendInterface = {
  assignCallerUserRole: async (_user, _role) => undefined,
  canViewNote: async (_noteId) => true,
  confirmPurchase: async (_sessionId, _noteId) => true,
  createCheckoutSession: async (_items, _successUrl, _cancelUrl) => "mock_session_id_123",
  createNote: async (input) => ({
    id: BigInt(99),
    title: input.title,
    subject: input.subject,
    collegeName: input.collegeName,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    description: input.description,
    isActive: true,
    approvalStatus: NoteApprovalStatus.pending,
    fileId: input.fileId,
    salesCount: BigInt(0),
    sellerId: samplePrincipal,
    price: input.price,
    examType: input.examType,
    flagged: false,
    isFeatured: false,
  }),
  deleteNote: async (_noteId) => undefined,
  flagNote: async (input) => ({
    id: BigInt(1),
    resolved: false,
    noteId: input.noteId,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    reporterId: samplePrincipal,
    reason: input.reason,
  }),
  getCallerUserRole: async () => "user" as unknown as UserRole,
  getColleges: async () => {
    const colleges = allNotes
      .map(n => n.collegeName)
      .filter((c): c is string => typeof c === "string" && c.length > 0);
    return [...new Set(colleges)];
  },
  getEarnings: async () => BigInt(125400),
  getFlagReports: async () => [],
  getMyPurchases: async (): Promise<Purchase[]> => [
    {
      id: BigInt(1),
      noteId: BigInt(1),
      purchasedAt: BigInt(Date.now()) * BigInt(1000000),
      buyerId: samplePrincipal,
      stripePaymentId: "pi_mock_123",
      paidAmount: BigInt(4900),
      originalPrice: BigInt(4900),
    },
  ],
  getNoteById: async (noteId) => allNotes.find(n => n.id === noteId) ?? null,
  getNotesByCategory: async (examType) => allNotes.filter(n => n.examType === examType),
  getNotesByCollege: async (collegeName) => allNotes.filter(n => n.collegeName === collegeName),
  getSellerNotes: async (_sellerId) => [sampleNote1, sampleNote4],
  getStripeSessionStatus: async (_sessionId): Promise<StripeSessionStatus> => ({
    __kind__: "completed",
    completed: { userPrincipal: samplePrincipal.toText(), response: "paid" },
  }),
  isCallerAdmin: async () => false,
  isStripeConfigured: async () => true,
  listNotes: async (filter) => {
    return allNotes.filter(n => {
      if (filter.examType && n.examType !== filter.examType) return false;
      if (filter.subject && !n.subject.toLowerCase().includes(filter.subject.toLowerCase())) return false;
      if (filter.collegeName && n.collegeName !== filter.collegeName) return false;
      if (filter.minPrice !== undefined && n.price < filter.minPrice) return false;
      if (filter.maxPrice !== undefined && n.price > filter.maxPrice) return false;
      if (filter.featuredOnly && !n.isFeatured) return false;
      return true;
    });
  },
  purchaseNote: async (_noteId) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(Date.now()),
      noteId: _noteId,
      purchasedAt: BigInt(Date.now()) * BigInt(1000000),
      buyerId: samplePrincipal,
      stripePaymentId: "",
      paidAmount: BigInt(4900),
      originalPrice: BigInt(4900),
    },
  }),
  purchaseWithCoupon: async (_noteId, _couponCode) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(Date.now()),
      noteId: _noteId,
      couponCode: _couponCode,
      purchasedAt: BigInt(Date.now()) * BigInt(1000000),
      buyerId: samplePrincipal,
      stripePaymentId: "",
      paidAmount: BigInt(3920),
      originalPrice: BigInt(4900),
    },
  }),
  validateCoupon: async (code, _noteId) => ({
    valid: code.length >= 4,
    discountPercent: BigInt(20),
    finalPrice: BigInt(3920),
    message: code.length >= 4 ? "Valid coupon" : "Invalid coupon code",
  }),
  reportFlag: async (input) => ({
    id: BigInt(2),
    resolved: false,
    noteId: input.noteId,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    reporterId: samplePrincipal,
    reason: input.reason,
  }),
  resolveFlag: async (_flagId, _approve) => undefined,
  resolveFlagReport: async (_flagId, _approve) => undefined,
  setStripeConfiguration: async (_config) => undefined,
  submitFlagReport: async (input) => ({
    id: BigInt(3),
    resolved: false,
    noteId: input.noteId,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    reporterId: samplePrincipal,
    reason: input.reason,
  }),
  transform: async (input): Promise<TransformationOutput> => ({
    status: input.response.status,
    body: input.response.body,
    headers: input.response.headers,
  }),
  _immutableObjectStorageBlobsAreLive: async (_hashes: Array<Uint8Array>): Promise<Array<boolean>> => [],
  _immutableObjectStorageBlobsToDelete: async (): Promise<Array<Uint8Array>> => [],
  _immutableObjectStorageConfirmBlobDeletion: async (_blobs: Array<Uint8Array>): Promise<void> => undefined,
  _immutableObjectStorageCreateCertificate: async (_blobHash: string): Promise<_ImmutableObjectStorageCreateCertificateResult> => ({
    method: "mock",
    blob_hash: _blobHash,
  }),
  _immutableObjectStorageRefillCashier: async (_refillInformation): Promise<_ImmutableObjectStorageRefillResult> => ({
    success: true,
    topped_up_amount: BigInt(0),
  }),
  _immutableObjectStorageUpdateGatewayPrincipals: async (): Promise<void> => undefined,
  _initializeAccessControl: async (): Promise<void> => undefined,
  getExamTypeLabels: async () => [],
  getNotesByCourse: async (courseType) => allNotes.filter(n => n.courseType === courseType),
  updateNote: async (input) => {
    const note = allNotes.find(n => n.id === input.id) ?? sampleNote1;
    return {
      ...note,
      title: input.title ?? note.title,
      subject: input.subject ?? note.subject,
      collegeName: input.collegeName ?? note.collegeName,
      description: input.description ?? note.description,
      isActive: input.isActive ?? note.isActive,
      fileId: input.fileId ?? note.fileId,
      price: input.price ?? note.price,
      examType: input.examType ?? note.examType,
    };
  },
  // ── Ratings ─────────────────────────────────────────────────────────────────
  createRating: async (input): Promise<RatingPublic> => ({
    id: BigInt(1),
    noteId: input.noteId,
    raterId: samplePrincipal,
    score: input.score,
    review: input.review,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
  }),
  getRatingsForNote: async (_noteId): Promise<Array<RatingPublic>> => [
    {
      id: BigInt(1),
      noteId: _noteId,
      raterId: samplePrincipal,
      score: BigInt(5),
      review: "Very detailed and well-organized notes. Helped me a lot in my exam preparation!",
      createdAt: BigInt(Date.now() - 86400000) * BigInt(1000000),
    },
    {
      id: BigInt(2),
      noteId: _noteId,
      raterId: Principal.fromText("rrkah-fqaaa-aaaaa-aaaaq-cai"),
      score: BigInt(4),
      review: "Good coverage of topics. A few diagrams would make it even better.",
      createdAt: BigInt(Date.now() - 172800000) * BigInt(1000000),
    },
  ],
  getAverageRating: async (_noteId): Promise<bigint | null> => BigInt(45),
  // ── Admin ────────────────────────────────────────────────────────────────────
  approveNote: async (_noteId) => undefined,
  getAdminStats: async () => ({
    activeUsers: BigInt(120),
    totalCommission: BigInt(50000),
    totalSales: BigInt(500),
    totalNotes: BigInt(80),
    totalUsers: BigInt(150),
    commissionRate: BigInt(5),
    totalRevenue: BigInt(1000000),
    pendingWithdrawals: BigInt(3),
  }),
  getCommissionRecords: async () => [],
  getMyWallet: async () => ({
    balance: BigInt(100000),
    userId: samplePrincipal,
    lastUpdated: BigInt(Date.now()) * BigInt(1000000),
  }),
  getPlatformSettings: async () => ({
    maintenanceMode: false,
    commissionRate: BigInt(5),
  }),
  getTransactionHistory: async (_offset, _limit) => makePaginatedResult<WalletTransaction>([
    mockTx(1, TxType.Purchase, -4900, "Purchased: JEE Advanced Physics"),
    mockTx(2, TxType.TopUp, 10000, "Wallet top-up via Stripe"),
    mockTx(3, TxType.Earning, 4655, "Sale of NEET Biology notes"),
    mockTx(4, TxType.RazorpayTopUp, 20000, "Wallet top-up via Razorpay"),
    mockTx(5, TxType.ReferralBonus, 1000, "Referral bonus from Priya Sharma"),
  ]),
  listAllUsers: async (_input) => [],
  reinstateUser: async (_userId) => undefined,
  removeNote: async (_noteId) => undefined,
  suspendUser: async (_userId) => undefined,
  createWalletTopUpSession: async (amount) => ({
    __kind__: "ok" as const,
    ok: {
      sessionId: `mock_session_${Date.now()}`,
      url: `${window.location.origin}/wallet?session_id=mock_session_${Date.now()}_amount_${amount}`,
    },
  }),
  confirmWalletTopUp: async (_sessionId) => ({
    __kind__: "ok" as const,
    ok: {
      balance: BigInt(200000),
      userId: samplePrincipal,
      lastUpdated: BigInt(Date.now()) * BigInt(1000000),
    },
  }),
  requestWithdrawal: async (amount, _bankDetails) => ({
    __kind__: "ok" as const,
    ok: mockWithdrawal(BigInt(1), amount, WithdrawalStatus.pending),
  }),
  getMyWithdrawalRequests: async () => [],
  updateCommissionRate: async (_rate) => ({
    maintenanceMode: false,
    commissionRate: _rate,
  }),
  askAITutor: async (_question) => ({
    __kind__: "ok" as const,
    ok: "This is a mock AI tutor response. In production, the AI will answer your study questions here.",
  }),
  getEarningTransactions: async () => [],
  // ── Bulk Upload ───────────────────────────────────────────────────────────────
  createNotesBulk: async (inputs) => ({
    __kind__: "ok" as const,
    ok: inputs.map((input, idx) => ({
      id: BigInt(200 + idx),
      title: input.title,
      subject: input.subject,
      collegeName: input.collegeName,
      courseType: input.courseType,
      createdAt: BigInt(Date.now()) * BigInt(1000000),
      description: input.description,
      isActive: true,
      approvalStatus: NoteApprovalStatus.pending,
      fileId: input.fileId,
      salesCount: BigInt(0),
      sellerId: samplePrincipal,
      price: input.price,
      examType: input.examType,
      flagged: false,
      isFeatured: false,
    })),
  }),
  // ── Earnings Trend ────────────────────────────────────────────────────────────
  getMyEarningsTrend: async (numWeeks) => {
    const weeks = Number(numWeeks);
    const periods = Array.from({ length: Math.min(weeks, 12) }, (_, i) => {
      const weekStart = BigInt(Date.now() - (weeks - i) * 7 * 24 * 60 * 60 * 1000) * BigInt(1000000);
      const weekEnd = BigInt(Date.now() - (weeks - i - 1) * 7 * 24 * 60 * 60 * 1000) * BigInt(1000000);
      const weekDate = new Date(Date.now() - (weeks - i) * 7 * 24 * 60 * 60 * 1000);
      const month = weekDate.toLocaleString("en-IN", { month: "short" });
      const day = weekDate.getDate();
      return { weekStart, weekEnd, amount: BigInt(Math.floor(Math.random() * 2000 + 500)), periodLabel: `${month} ${day}` };
    });
    return { periods, totalEarned: periods.reduce((sum, p) => sum + p.amount, BigInt(0)) };
  },
  getPlatformEarningsTrend: async (numWeeks) => {
    const weeks = Number(numWeeks);
    const baseAmounts = [4200, 6800, 5100, 9300, 7600, 11200, 8400, 13500, 10800, 15200, 12700, 17800,
                         4900, 7400, 6200, 10100, 8700, 12500, 9600, 14800, 11300, 16400, 13900, 19200];
    const count = Math.min(weeks, 24);
    const periods = Array.from({ length: count }, (_, i) => {
      const weeksAgo = count - i;
      const weekStart = BigInt(Date.now() - weeksAgo * 7 * 24 * 60 * 60 * 1000) * BigInt(1000000);
      const weekEnd = BigInt(Date.now() - (weeksAgo - 1) * 7 * 24 * 60 * 60 * 1000) * BigInt(1000000);
      const weekDate = new Date(Date.now() - weeksAgo * 7 * 24 * 60 * 60 * 1000);
      const month = weekDate.toLocaleString("en-IN", { month: "short" });
      const day = weekDate.getDate();
      return { weekStart, weekEnd, amount: BigInt(baseAmounts[i % baseAmounts.length] ?? 5000), periodLabel: `${month} ${day}` };
    });
    return { periods, totalEarned: periods.reduce((sum, p) => sum + p.amount, BigInt(0)) };
  },
  // ── Referral ──────────────────────────────────────────────────────────────────
  getMyReferralStats: async () => ({
    referralCode: "NOTES2024",
    inviteLink: "https://notes4study.app/ref/NOTES2024",
    totalReferrals: BigInt(3),
    totalBonusEarned: BigInt(150),
    recentReferrals: [
      { name: "Priya Sharma", joinDate: BigInt(Date.now() - 86400000 * 3) * BigInt(1000000), userId: samplePrincipal },
      { name: "Rahul Verma", joinDate: BigInt(Date.now() - 86400000 * 7) * BigInt(1000000), userId: samplePrincipal },
      { name: "Ananya Singh", joinDate: BigInt(Date.now() - 86400000 * 14) * BigInt(1000000), userId: samplePrincipal },
    ],
  }),
  getUserByReferralCode: async (_code) => null,
  applyReferralCode: async (_code) => ({ __kind__: "ok" as const, ok: null }),
  // ── Admin Withdrawals ─────────────────────────────────────────────────────────
  getAllWithdrawals: async () => [],
  getPendingWithdrawals: async () => [],
  approveWithdrawal: async (_requestId) => ({
    __kind__: "ok" as const,
    ok: {
      ...mockWithdrawal(_requestId, BigInt(1000), WithdrawalStatus.approved),
      processedAt: BigInt(Date.now()) * BigInt(1000000),
      finalPayout: BigInt(950),
      payoutStatus: PayoutStatus.processing,
    },
  }),
  rejectWithdrawal: async (_requestId, _reason) => ({
    __kind__: "ok" as const,
    ok: {
      ...mockWithdrawal(_requestId, BigInt(1000), WithdrawalStatus.rejected),
      processedAt: BigInt(Date.now()) * BigInt(1000000),
      adminNote: _reason,
      payoutStatus: PayoutStatus.failed,
    },
  }),
  // ── Featured Notes ────────────────────────────────────────────────────────────
  getFeaturedNotes: async () => allNotes.filter(n => n.isFeatured),
  featureMyNote: async (noteId) => {
    const note = allNotes.find(n => n.id === noteId) ?? sampleNote1;
    return { __kind__: "ok" as const, ok: { ...note, isFeatured: true } };
  },
  markNoteFeatured: async (_noteId, _isFeatured) => undefined,
  // ── Coupon Management ─────────────────────────────────────────────────────────
  createCoupon: async (input) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(Date.now()),
      code: input.code,
      discountPercent: input.discountPercent,
      maxUses: input.maxUses,
      usedCount: BigInt(0),
      isActive: true,
      createdAt: BigInt(Date.now()) * BigInt(1000000),
      createdBy: samplePrincipal,
      expiryTimestamp: input.expiryTimestamp,
    },
  }),
  deactivateCoupon: async (_couponId) => ({ __kind__: "ok" as const, ok: null }),
  activateCoupon: async (_couponId) => ({ __kind__: "ok" as const, ok: null }),
  listAllCoupons: async () => [
    {
      id: BigInt(1),
      code: "SAVE20",
      discountPercent: BigInt(20),
      maxUses: BigInt(100),
      usedCount: BigInt(14),
      isActive: true,
      createdAt: BigInt(Date.now() - 86400000 * 3) * BigInt(1000000),
      createdBy: samplePrincipal,
    },
    {
      id: BigInt(2),
      code: "FIRSTBUY",
      discountPercent: BigInt(15),
      maxUses: BigInt(50),
      usedCount: BigInt(50),
      isActive: false,
      createdAt: BigInt(Date.now() - 86400000 * 10) * BigInt(1000000),
      createdBy: samplePrincipal,
    },
  ],
  // ── Payout Schedule ───────────────────────────────────────────────────────────
  getPayoutSchedule: async () => [],
  markPayoutCompleted: async (id) => ({
    __kind__: "ok" as const,
    ok: { ...mockWithdrawal(id, BigInt(950), WithdrawalStatus.approved), payoutStatus: PayoutStatus.completed, payoutCompletedAt: BigInt(Date.now()) * BigInt(1000000) },
  }),
  markPayoutFailed: async (id, _reason) => ({
    __kind__: "ok" as const,
    ok: { ...mockWithdrawal(id, BigInt(950), WithdrawalStatus.approved), payoutStatus: PayoutStatus.failed, payoutFailureReason: _reason },
  }),
  // ── Public Active Coupons ─────────────────────────────────────────────────────
  getPublicActiveCoupons: async () => [
    { id: BigInt(1), code: "SAVE20", discountPercent: BigInt(20) },
    { id: BigInt(3), code: "STUDY10", discountPercent: BigInt(10) },
  ],
  // ── Note checkout session (legacy) ────────────────────────────────────────────
  createNoteCheckoutSession: async (_noteId, _successUrl, _cancelUrl) => "https://checkout.stripe.com/mock",
  // ── Notifications ─────────────────────────────────────────────────────────────
  getMyNotifications: async (): Promise<Array<NotifPublic>> => [
    {
      id: BigInt(1),
      title: "Purchase Confirmed",
      message: "Your purchase of JEE Advanced Physics notes was successful.",
      notifType: NotifType.purchaseConfirmed,
      userId: samplePrincipal,
      createdAt: BigInt(Date.now() - 3600000) * BigInt(1000000),
      isRead: false,
    },
    {
      id: BigInt(2),
      title: "Note Sold",
      message: "Your NEET Biology notes were purchased by a student.",
      notifType: NotifType.noteSold,
      userId: samplePrincipal,
      createdAt: BigInt(Date.now() - 7200000) * BigInt(1000000),
      isRead: true,
    },
  ],
  getMyUnreadCount: async () => BigInt(1),
  markNotificationRead: async (_notifId) => undefined,
  markAllNotificationsRead: async () => undefined,
  deleteMyNotification: async (_notifId) => undefined,
  sendBroadcastNotification: async (_title, _message) => undefined,
  // ── Referral Bonus Approval ───────────────────────────────────────────────────
  approveReferralBonus: async (_referrerId) => undefined,
  // ── Seller Verification ───────────────────────────────────────────────────────
  isSellerVerified: async (_userId) => false,
  getSellerVerifiedAt: async (_userId) => null,
  verifySeller: async (_userId) => undefined,
  unverifySeller: async (_userId) => undefined,
  // ── Note Approval Queue ────────────────────────────────────────────────────────
  getPendingNotes: async () => [],
  rejectNote: async (_noteId, _reason) => undefined,
  // ── Disputes ─────────────────────────────────────────────────────────────────
  adminListAllDisputes: async (_offset, _limit) => makePaginatedResult<DisputePublic>([
    mockDispute(1),
    mockDispute(2),
  ]),
  adminResolveDispute: async (_input) => true,
  // ── Dispute (buyer/seller) ────────────────────────────────────────────────────
  createDispute: async (_input, _sellerId) => mockDispute(1),
  getDisputesAgainstMe: async (_offset, _limit) => makePaginatedResult<DisputePublic>([mockDispute(2)]),
  getMyDisputes: async (_offset, _limit) => makePaginatedResult<DisputePublic>([mockDispute(1)]),
  respondToDispute: async (_disputeId, _response) => true,
  // ── Note Rejection / Resubmission ─────────────────────────────────────────────
  getNoteRejection: async (_noteId) => null,
  resubmitNote: async (_noteId) => ({ __kind__: "err" as const, err: "Mock" }),
  listMyNotes: async () => allNotes.filter((n) => n.sellerId === samplePrincipal),
  sellerHasReputationWarning: async (_sellerId) => false,
  // ── Fraud Alerts ─────────────────────────────────────────────────────────────
  adminCreateFraudAlert: async (_sellerId, _reason, _disputeCount) => ({
    id: BigInt(1),
    sellerId: samplePrincipal,
    reason: _reason,
    disputeCount: _disputeCount,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    resolved: false,
  }),
  adminListFraudAlerts: async (_resolvedOnly) => [],
  adminResolveFraudAlert: async (_alertId) => true,
  // ── Seller Reputation ─────────────────────────────────────────────────────────
  getSellerReputation: async (_sellerId) => ({
    totalRatings: BigInt(0),
    lastCalculated: BigInt(Date.now()) * BigInt(1000000),
    disputeCount: BigInt(0),
    successfulDisputeCount: BigInt(0),
    hasWarning: false,
    sellerId: samplePrincipal,
    avgRating: 5.0,
    trustScore: BigInt(50),
    trustBadge: TrustBadge.newSeller,
    salesCount: BigInt(0),
  }),
  // ── New: Seller Trust ─────────────────────────────────────────────────────────
  getSellerTrust: async (_sellerId) => mockSellerReputation,
  recalcSellerTrust: async (_sellerId) => undefined,
  // ── New: Note Preview ─────────────────────────────────────────────────────────
  startNotePreview: async (noteId): Promise<NotePreviewSession> => ({
    noteId,
    userId: samplePrincipal,
    startedAt: BigInt(Date.now()) * BigInt(1000000),
    expiresAt: BigInt(Date.now() + 5 * 60 * 1000) * BigInt(1000000),
    isExpired: false,
  }),
  isNotePreviewActive: async (_noteId) => false,
  getNotePreviewSession: async (_noteId): Promise<NotePreviewSession | null> => null,
  // ── New: AI Verification ──────────────────────────────────────────────────────
  verifyNoteWithAI: async (noteId): Promise<AIVerificationResult> => ({
    noteId,
    checkedAt: BigInt(Date.now()) * BigInt(1000000),
    relevanceScore: BigInt(82),
    qualityScore: BigInt(78),
    flags: [],
    confidence: BigInt(90),
    passed: true,
    warningIssued: false,
  }),
  getAIVerificationResult: async (_noteId): Promise<AIVerificationResult | null> => ({
    noteId: _noteId,
    checkedAt: BigInt(Date.now() - 86400000) * BigInt(1000000),
    relevanceScore: BigInt(82),
    qualityScore: BigInt(78),
    flags: [],
    confidence: BigInt(90),
    passed: true,
    warningIssued: false,
  }),
  listNotesWithAIFlags: async (_input) => makePaginatedResult<AIVerificationResult>([]),
  // ── New: Razorpay ─────────────────────────────────────────────────────────────
  setRazorpayConfig: async (_config) => undefined,
  isRazorpayConfigured: async () => true,
  createRazorpayOrder: async (noteId): Promise<RazorpayOrderPublic> => ({
    orderId: `order_mock_${Date.now()}`,
    amount: BigInt(4900),
    currency: "INR",
    noteId,
    buyerId: samplePrincipal,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    status: RazorpayOrderStatus.created,
  }),
  verifyRazorpayPayment: async (_orderId, _paymentId, _signature) => true,
  getRazorpayOrder: async (_orderId): Promise<RazorpayOrderPublic | null> => null,
  // ── New: Paginated Notes ──────────────────────────────────────────────────────
  listNotesPaginated: async (filter, _offset, _limit) => {
    const filtered = allNotes.filter(n => {
      if (filter.examType && n.examType !== filter.examType) return false;
      if (filter.subject && !n.subject.toLowerCase().includes(filter.subject.toLowerCase())) return false;
      if (filter.collegeName && n.collegeName !== filter.collegeName) return false;
      if (filter.minPrice !== undefined && n.price < filter.minPrice) return false;
      if (filter.maxPrice !== undefined && n.price > filter.maxPrice) return false;
      if (filter.featuredOnly && !n.isFeatured) return false;
      return true;
    });
    return makePaginatedResult<NotePublic>(filtered);
  },
  getSellerNotesPaginated: async (_sellerId, _offset, _limit) =>
    makePaginatedResult<NotePublic>([sampleNote1, sampleNote4]),
};
