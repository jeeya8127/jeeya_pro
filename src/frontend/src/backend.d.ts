import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface RazorpayOrderPublic {
    status: RazorpayOrderStatus;
    noteId: NoteId;
    createdAt: Timestamp;
    orderId: string;
    currency: string;
    buyerId: UserId;
    amount: bigint;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type PurchaseResult = {
    __kind__: "ok";
    ok: Purchase;
} | {
    __kind__: "insufficientBalance";
    insufficientBalance: null;
} | {
    __kind__: "selfPurchase";
    selfPurchase: null;
} | {
    __kind__: "couponInvalid";
    couponInvalid: string;
} | {
    __kind__: "notApproved";
    notApproved: null;
} | {
    __kind__: "noteNotFound";
    noteNotFound: null;
} | {
    __kind__: "alreadyPurchased";
    alreadyPurchased: null;
};
export interface ReferralStats {
    totalBonusEarned: bigint;
    referralCode: string;
    totalReferrals: bigint;
    recentReferrals: Array<{
        joinDate: Timestamp;
        userId: UserId;
        name: string;
    }>;
    inviteLink: string;
}
export interface NoteFilter {
    subject?: string;
    pagination?: PaginationInput;
    collegeName?: string;
    featuredOnly?: boolean;
    maxPrice?: bigint;
    minPrice?: bigint;
    examType?: ExamType;
    courseType?: string;
}
export interface PlatformSettings {
    maintenanceMode: boolean;
    commissionRate: bigint;
}
export interface DisputePublic {
    id: DisputeId;
    status: DisputeStatus;
    buyerMessage: string;
    noteId: NoteId;
    createdAt: Timestamp;
    sellerResponse?: string;
    description: string;
    adminDecision?: string;
    buyerId: UserId;
    sellerId: UserId;
    purchaseId: PurchaseId;
    resolvedAt?: Timestamp;
    reason: DisputeReason;
}
export interface UpdateNoteInput {
    id: NoteId;
    title?: string;
    subject?: string;
    collegeName?: string;
    description?: string;
    isActive?: boolean;
    fileId?: ExternalBlob;
    price?: bigint;
    examType?: ExamType;
    courseType?: string;
}
export type TransactionId = bigint;
export interface BankAccountDetails {
    ifscCode: string;
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
}
export interface WalletPublic {
    balance: bigint;
    userId: UserId;
    lastUpdated: Timestamp;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface ListUsersInput {
    offset: bigint;
    limit: bigint;
}
export interface CreateDisputeInput {
    buyerMessage: string;
    noteId: NoteId;
    description: string;
    purchaseId: PurchaseId;
    reason: DisputeReason;
}
export interface EarningsPeriod {
    weekEnd: bigint;
    periodLabel: string;
    amount: bigint;
    weekStart: bigint;
}
export interface CouponValidationResult {
    finalPrice: bigint;
    valid: boolean;
    discountPercent: bigint;
    message: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type UserId = Principal;
export interface CommissionRecord {
    noteId: NoteId;
    recordedAt: Timestamp;
    sellerAmount: bigint;
    buyerId: UserId;
    commissionAmount: bigint;
    sellerId: UserId;
    purchaseId: PurchaseId;
    saleAmount: bigint;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface AdminStats {
    activeUsers: bigint;
    totalCommission: bigint;
    pendingWithdrawals: bigint;
    totalSales: bigint;
    totalNotes: bigint;
    totalUsers: bigint;
    commissionRate: bigint;
    totalRevenue: bigint;
}
export interface PaginationInput {
    offset: bigint;
    limit: bigint;
}
export interface ExamTypeLabel {
    displayName: string;
    category: string;
    examType: ExamType;
}
export interface CreateCouponInput {
    expiryTimestamp?: Timestamp;
    code: string;
    discountPercent: bigint;
    maxUses: bigint;
}
export interface WithdrawalRequest {
    id: WithdrawalRequestId;
    status: WithdrawalStatus;
    bankAccountDetails?: BankAccountDetails;
    payoutScheduledAt?: Timestamp;
    payoutStatus: PayoutStatus;
    payoutFailureReason?: string;
    payoutCompletedAt?: Timestamp;
    finalPayout?: bigint;
    userId: UserId;
    processedAt?: Timestamp;
    adminNote?: string;
    amount: bigint;
    requestedAt: Timestamp;
}
export interface FlagReportPublic {
    id: FlagReportId;
    resolved: boolean;
    noteId: NoteId;
    createdAt: Timestamp;
    reporterId: UserId;
    reason: string;
}
export interface FlagNoteInput {
    noteId: NoteId;
    reason: string;
}
export type Timestamp = bigint;
export interface ResolveDisputeInput {
    status: DisputeStatus;
    adminDecision: string;
    disputeId: DisputeId;
}
export type FlagReportId = bigint;
export interface SellerReputationPublic {
    totalRatings: bigint;
    lastCalculated: Timestamp;
    trustScore: bigint;
    disputeCount: bigint;
    successfulDisputeCount: bigint;
    trustBadge: TrustBadge;
    hasWarning: boolean;
    salesCount: bigint;
    sellerId: UserId;
    avgRating: number;
}
export interface WalletTransaction {
    id: TransactionId;
    userId: UserId;
    description: string;
    timestamp: Timestamp;
    txType: TxType;
    amount: bigint;
}
export interface UserRecord {
    purchasesCount: bigint;
    userId: UserId;
    notesCount: bigint;
    joinedAt: Timestamp;
    role: string;
    isSuspended: boolean;
}
export interface AIVerificationResult {
    flags: Array<string>;
    noteId: NoteId;
    relevanceScore: bigint;
    qualityScore: bigint;
    checkedAt: Timestamp;
    confidence: bigint;
    warningIssued: boolean;
    passed: boolean;
}
export interface CreateNoteInput {
    title: string;
    subject: string;
    collegeName?: string;
    description: string;
    fileId: ExternalBlob;
    price: bigint;
    examType: ExamType;
    courseType?: string;
}
export interface NotePreviewSession {
    startedAt: Timestamp;
    expiresAt: Timestamp;
    isExpired: boolean;
    noteId: NoteId;
    userId: UserId;
}
export type FraudAlertId = bigint;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type RatingId = bigint;
export interface Purchase {
    id: PurchaseId;
    couponCode?: string;
    originalPrice: bigint;
    noteId: NoteId;
    purchasedAt: Timestamp;
    buyerId: UserId;
    stripePaymentId: string;
    paidAmount: bigint;
}
export type CouponId = bigint;
export interface NotePublic {
    id: NoteId;
    title: string;
    subject: string;
    collegeName?: string;
    createdAt: Timestamp;
    rejectionReason?: string;
    description: string;
    isActive: boolean;
    approvalStatus: NoteApprovalStatus;
    fileId: ExternalBlob;
    isFeatured: boolean;
    featureExpiryTimestamp?: Timestamp;
    salesCount: bigint;
    sellerId: UserId;
    price: bigint;
    examType: ExamType;
    courseType?: string;
    flagged: boolean;
}
export type NoteId = bigint;
export interface CouponCodePublic {
    id: CouponId;
    expiryTimestamp?: Timestamp;
    code: string;
    createdAt: Timestamp;
    createdBy: UserId;
    usedCount: bigint;
    discountPercent: bigint;
    isActive: boolean;
    maxUses: bigint;
}
export type WithdrawalRequestId = bigint;
export type DisputeId = bigint;
export interface NoteRejection {
    noteId: NoteId;
    rejectedAt: Timestamp;
    reason: string;
}
export interface RatingPublic {
    id: RatingId;
    review: string;
    noteId: NoteId;
    createdAt: Timestamp;
    raterId: UserId;
    score: bigint;
}
export interface FraudAlertPublic {
    id: FraudAlertId;
    resolved: boolean;
    createdAt: Timestamp;
    disputeCount: bigint;
    sellerId: UserId;
    reason: string;
}
export interface EarningsTrend {
    totalEarned: bigint;
    periods: Array<EarningsPeriod>;
}
export interface CreateRatingInput {
    review: string;
    noteId: NoteId;
    score: bigint;
}
export interface NotifPublic {
    id: bigint;
    title: string;
    notifType: NotifType;
    userId: UserId;
    createdAt: Timestamp;
    isRead: boolean;
    message: string;
}
export type PurchaseId = bigint;
export interface RazorpayConfig {
    webhookSecret: string;
    keyId: string;
    keySecret: string;
}
export enum DisputeReason {
    plagiarized = "plagiarized",
    other = "other",
    notAsDescribed = "notAsDescribed",
    technicalIssues = "technicalIssues",
    poorQuality = "poorQuality"
}
export enum ExamType {
    BA = "BA",
    MA = "MA",
    BBA = "BBA",
    BCA = "BCA",
    BDS = "BDS",
    BEd = "BEd",
    BSc = "BSc",
    CAT = "CAT",
    CDS = "CDS",
    GRE = "GRE",
    JEE = "JEE",
    LLB = "LLB",
    LLM = "LLM",
    MAT = "MAT",
    MBA = "MBA",
    MCA = "MCA",
    MEd = "MEd",
    MSc = "MSc",
    NDA = "NDA",
    SSC = "SSC",
    BElectronicsEng = "BElectronicsEng",
    Banking = "Banking",
    MPharm = "MPharm",
    MElectricalEng = "MElectricalEng",
    BChemicalEng = "BChemicalEng",
    UPPSC = "UPPSC",
    UPSEE = "UPSEE",
    APSC = "APSC",
    BArch = "BArch",
    BCom = "BCom",
    BPSC = "BPSC",
    CLAT = "CLAT",
    BCECE = "BCECE",
    GATE = "GATE",
    GCET = "GCET",
    GMAT = "GMAT",
    GPSC = "GPSC",
    JPSC = "JPSC",
    KCET = "KCET",
    KEAM = "KEAM",
    KPSC = "KPSC",
    MBBS = "MBBS",
    MCom = "MCom",
    MPSC = "MPSC",
    NEET = "NEET",
    OJEE = "OJEE",
    OPSC = "OPSC",
    PPSC = "PPSC",
    RPSC = "RPSC",
    TNEA = "TNEA",
    BTech = "BTech",
    UPSC = "UPSC",
    WBCS = "WBCS",
    WBJEE = "WBJEE",
    CBSEBoard = "CBSEBoard",
    AssamCEE = "AssamCEE",
    BCivilEng = "BCivilEng",
    BMechanicalEng = "BMechanicalEng",
    StateBoardsClass10 = "StateBoardsClass10",
    StateBoardsClass12 = "StateBoardsClass12",
    TripuraPSC = "TripuraPSC",
    MizoramPSC = "MizoramPSC",
    Nursing = "Nursing",
    MCivilEng = "MCivilEng",
    MHTCET = "MHTCET",
    TSEAMCET = "TSEAMCET",
    ICSEBoard = "ICSEBoard",
    HaryanaPSC = "HaryanaPSC",
    GUJCET = "GUJCET",
    MassCommunication = "MassCommunication",
    MPPET = "MPPET",
    MPPSC = "MPPSC",
    BAerospaceEng = "BAerospaceEng",
    GoaPSC = "GoaPSC",
    Boards = "Boards",
    MTech = "MTech",
    TNPSC = "TNPSC",
    MaharashtraBoard = "MaharashtraBoard",
    NagalandPSC = "NagalandPSC",
    MeghalayaPSC = "MeghalayaPSC",
    UttarakhandPSC = "UttarakhandPSC",
    AIIMS = "AIIMS",
    APPSC = "APPSC",
    BITEng = "BITEng",
    HaryanaHSTES = "HaryanaHSTES",
    BBiotech = "BBiotech",
    HPCET = "HPCET",
    HPPSC = "HPPSC",
    BAutomobileEng = "BAutomobileEng",
    MMechanicalEng = "MMechanicalEng",
    BPharm = "BPharm",
    APEAMCET = "APEAMCET",
    SikkimPSC = "SikkimPSC",
    BElectricalEng = "BElectricalEng",
    CGPET = "CGPET",
    CGPSC = "CGPSC",
    JCECE = "JCECE",
    International = "International",
    JKCET = "JKCET",
    JKPSC = "JKPSC",
    FashionDesign = "FashionDesign",
    ManipurPSC = "ManipurPSC",
    Railway = "Railway",
    Animation = "Animation",
    HotelManagement = "HotelManagement"
}
export enum NoteApprovalStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum NotifType {
    noteRejected = "noteRejected",
    disputeFiled = "disputeFiled",
    withdrawalApproved = "withdrawalApproved",
    referralBonusApproved = "referralBonusApproved",
    withdrawalRejected = "withdrawalRejected",
    referralBonusPending = "referralBonusPending",
    noteSold = "noteSold",
    purchaseConfirmed = "purchaseConfirmed",
    newCoupon = "newCoupon",
    noteRemoved = "noteRemoved",
    disputeApproved = "disputeApproved",
    earningsCredited = "earningsCredited",
    noteApproved = "noteApproved",
    disputeRejected = "disputeRejected"
}
export enum PayoutStatus {
    pending = "pending",
    completed = "completed",
    processing = "processing",
    failed = "failed"
}
export enum RazorpayOrderStatus {
    created = "created",
    attempted = "attempted",
    paid = "paid",
    failed = "failed"
}
export enum TrustBadge {
    verified = "verified",
    trusted = "trusted",
    newSeller = "newSeller"
}
export enum TxType {
    ReferralBonus = "ReferralBonus",
    Withdrawal = "Withdrawal",
    TopUp = "TopUp",
    FeaturedListing = "FeaturedListing",
    Purchase = "Purchase",
    RazorpayTopUp = "RazorpayTopUp",
    Earning = "Earning"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    activateCoupon(couponId: CouponId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminCreateFraudAlert(sellerId: UserId, reason: string, disputeCount: bigint): Promise<FraudAlertPublic>;
    adminListAllDisputes(offset: bigint, limit: bigint): Promise<{
        total: bigint;
        hasMore: boolean;
        offset: bigint;
        limit: bigint;
        items: Array<DisputePublic>;
    }>;
    adminListFraudAlerts(resolvedOnly: boolean | null): Promise<Array<FraudAlertPublic>>;
    adminResolveDispute(input: ResolveDisputeInput): Promise<boolean>;
    adminResolveFraudAlert(alertId: FraudAlertId): Promise<boolean>;
    applyReferralCode(referrerCode: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    approveNote(noteId: NoteId): Promise<void>;
    approveReferralBonus(referrerId: UserId): Promise<void>;
    approveWithdrawal(requestId: WithdrawalRequestId): Promise<{
        __kind__: "ok";
        ok: WithdrawalRequest;
    } | {
        __kind__: "err";
        err: string;
    }>;
    askAITutor(question: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    canViewNote(noteId: NoteId): Promise<boolean>;
    confirmPurchase(sessionId: string, noteId: NoteId): Promise<boolean>;
    confirmWalletTopUp(sessionId: string): Promise<{
        __kind__: "ok";
        ok: WalletPublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createCoupon(input: CreateCouponInput): Promise<{
        __kind__: "ok";
        ok: CouponCodePublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createDispute(input: CreateDisputeInput, sellerId: UserId): Promise<DisputePublic>;
    createNote(input: CreateNoteInput): Promise<NotePublic>;
    createNoteCheckoutSession(noteId: NoteId, successUrl: string, cancelUrl: string): Promise<string>;
    createNotesBulk(inputs: Array<CreateNoteInput>): Promise<{
        __kind__: "ok";
        ok: Array<NotePublic>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createRating(input: CreateRatingInput): Promise<RatingPublic>;
    createRazorpayOrder(noteId: NoteId): Promise<RazorpayOrderPublic>;
    createWalletTopUpSession(amount: bigint): Promise<{
        __kind__: "ok";
        ok: {
            url: string;
            sessionId: string;
        };
    } | {
        __kind__: "err";
        err: string;
    }>;
    deactivateCoupon(couponId: CouponId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteMyNotification(notifId: bigint): Promise<void>;
    deleteNote(noteId: NoteId): Promise<void>;
    featureMyNote(noteId: NoteId): Promise<{
        __kind__: "ok";
        ok: NotePublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    flagNote(input: FlagNoteInput): Promise<FlagReportPublic>;
    getAIVerificationResult(noteId: NoteId): Promise<AIVerificationResult | null>;
    getAdminStats(): Promise<AdminStats>;
    getAllWithdrawals(): Promise<Array<WithdrawalRequest>>;
    getAverageRating(noteId: NoteId): Promise<bigint | null>;
    getCallerUserRole(): Promise<UserRole>;
    getColleges(): Promise<Array<string>>;
    getCommissionRecords(): Promise<Array<CommissionRecord>>;
    getDisputesAgainstMe(offset: bigint, limit: bigint): Promise<{
        total: bigint;
        hasMore: boolean;
        offset: bigint;
        limit: bigint;
        items: Array<DisputePublic>;
    }>;
    getEarningTransactions(): Promise<Array<WalletTransaction>>;
    getEarnings(): Promise<bigint>;
    getExamTypeLabels(): Promise<Array<ExamTypeLabel>>;
    getFeaturedNotes(): Promise<Array<NotePublic>>;
    getFlagReports(): Promise<Array<FlagReportPublic>>;
    getMyDisputes(offset: bigint, limit: bigint): Promise<{
        total: bigint;
        hasMore: boolean;
        offset: bigint;
        limit: bigint;
        items: Array<DisputePublic>;
    }>;
    getMyEarningsTrend(numWeeks: bigint): Promise<EarningsTrend>;
    getMyNotifications(): Promise<Array<NotifPublic>>;
    getMyPurchases(): Promise<Array<Purchase>>;
    getMyReferralStats(): Promise<ReferralStats>;
    getMyUnreadCount(): Promise<bigint>;
    getMyWallet(): Promise<WalletPublic>;
    getMyWithdrawalRequests(): Promise<Array<WithdrawalRequest>>;
    getNoteById(noteId: NoteId): Promise<NotePublic | null>;
    getNotePreviewSession(noteId: NoteId): Promise<NotePreviewSession | null>;
    getNoteRejection(noteId: NoteId): Promise<NoteRejection | null>;
    getNotesByCategory(examType: ExamType): Promise<Array<NotePublic>>;
    getNotesByCollege(collegeName: string): Promise<Array<NotePublic>>;
    getNotesByCourse(courseType: string): Promise<Array<NotePublic>>;
    getPayoutSchedule(): Promise<Array<WithdrawalRequest>>;
    getPendingNotes(): Promise<Array<NotePublic>>;
    getPendingWithdrawals(): Promise<Array<WithdrawalRequest>>;
    getPlatformEarningsTrend(numWeeks: bigint): Promise<EarningsTrend>;
    getPlatformSettings(): Promise<PlatformSettings>;
    getPublicActiveCoupons(): Promise<Array<{
        id: bigint;
        expiresAt?: bigint;
        code: string;
        discountPercent: bigint;
    }>>;
    getRatingsForNote(noteId: NoteId): Promise<Array<RatingPublic>>;
    getRazorpayOrder(orderId: string): Promise<RazorpayOrderPublic | null>;
    getSellerNotes(sellerId: UserId): Promise<Array<NotePublic>>;
    getSellerNotesPaginated(sellerId: UserId, offset: bigint, limit: bigint): Promise<{
        total: bigint;
        hasMore: boolean;
        offset: bigint;
        limit: bigint;
        items: Array<NotePublic>;
    }>;
    getSellerReputation(sellerId: UserId): Promise<SellerReputationPublic>;
    getSellerTrust(sellerId: UserId): Promise<SellerReputationPublic | null>;
    getSellerVerifiedAt(userId: UserId): Promise<Timestamp | null>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getTransactionHistory(offset: bigint | null, limit: bigint | null): Promise<{
        total: bigint;
        hasMore: boolean;
        offset: bigint;
        limit: bigint;
        items: Array<WalletTransaction>;
    }>;
    getUserByReferralCode(code: string): Promise<UserId | null>;
    isCallerAdmin(): Promise<boolean>;
    isNotePreviewActive(noteId: NoteId): Promise<boolean>;
    isRazorpayConfigured(): Promise<boolean>;
    isSellerVerified(userId: UserId): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listAllCoupons(): Promise<Array<CouponCodePublic>>;
    listAllUsers(input: ListUsersInput): Promise<Array<UserRecord>>;
    listMyNotes(): Promise<Array<NotePublic>>;
    listNotes(filter: NoteFilter): Promise<Array<NotePublic>>;
    listNotesPaginated(filter: NoteFilter, offset: bigint | null, limit: bigint | null): Promise<{
        total: bigint;
        hasMore: boolean;
        offset: bigint;
        limit: bigint;
        items: Array<NotePublic>;
    }>;
    listNotesWithAIFlags(input: PaginationInput): Promise<{
        total: bigint;
        hasMore: boolean;
        offset: bigint;
        limit: bigint;
        items: Array<AIVerificationResult>;
    }>;
    markAllNotificationsRead(): Promise<void>;
    markNoteFeatured(noteId: NoteId, isFeatured: boolean): Promise<void>;
    markNotificationRead(notifId: bigint): Promise<void>;
    markPayoutCompleted(withdrawalId: WithdrawalRequestId): Promise<{
        __kind__: "ok";
        ok: WithdrawalRequest;
    } | {
        __kind__: "err";
        err: string;
    }>;
    markPayoutFailed(withdrawalId: WithdrawalRequestId, reason: string): Promise<{
        __kind__: "ok";
        ok: WithdrawalRequest;
    } | {
        __kind__: "err";
        err: string;
    }>;
    purchaseNote(noteId: NoteId): Promise<PurchaseResult>;
    purchaseWithCoupon(noteId: NoteId, couponCode: string): Promise<PurchaseResult>;
    recalcSellerTrust(sellerId: UserId): Promise<void>;
    reinstateUser(targetUserId: UserId): Promise<void>;
    rejectNote(noteId: NoteId, reason: string): Promise<void>;
    rejectWithdrawal(requestId: WithdrawalRequestId, reason: string): Promise<{
        __kind__: "ok";
        ok: WithdrawalRequest;
    } | {
        __kind__: "err";
        err: string;
    }>;
    removeNote(noteId: NoteId): Promise<void>;
    reportFlag(input: FlagNoteInput): Promise<FlagReportPublic>;
    requestWithdrawal(amount: bigint, bankAccountDetails: BankAccountDetails | null): Promise<{
        __kind__: "ok";
        ok: WithdrawalRequest;
    } | {
        __kind__: "err";
        err: string;
    }>;
    resolveFlag(flagId: FlagReportId, approve: boolean): Promise<void>;
    resolveFlagReport(flagId: FlagReportId, approve: boolean): Promise<void>;
    respondToDispute(disputeId: DisputeId, response: string): Promise<boolean>;
    resubmitNote(noteId: NoteId): Promise<{
        __kind__: "ok";
        ok: NotePublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    sellerHasReputationWarning(sellerId: UserId): Promise<boolean>;
    sendBroadcastNotification(title: string, message: string): Promise<void>;
    setRazorpayConfig(config: RazorpayConfig): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    startNotePreview(noteId: NoteId): Promise<NotePreviewSession>;
    submitFlagReport(input: FlagNoteInput): Promise<FlagReportPublic>;
    suspendUser(targetUserId: UserId): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    unverifySeller(userId: UserId): Promise<void>;
    updateCommissionRate(newRate: bigint): Promise<PlatformSettings>;
    updateNote(input: UpdateNoteInput): Promise<NotePublic>;
    validateCoupon(code: string, noteId: NoteId): Promise<CouponValidationResult>;
    verifyNoteWithAI(noteId: NoteId): Promise<AIVerificationResult>;
    verifyRazorpayPayment(orderId: string, paymentId: string, razorpaySignature: string): Promise<boolean>;
    verifySeller(userId: UserId): Promise<void>;
}
