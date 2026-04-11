import type { NotePublic, SellerReputationPublic } from "@/backend";
import type { Backend } from "@/backend";
import { EmptyState } from "@/components/EmptyState";
import { NoteCard } from "@/components/NoteCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { useBackend } from "@/hooks/use-backend";
import {
  EXAM_TYPE_GROUPS,
  EXAM_TYPE_LABELS,
  type ExamType,
  SUBJECTS,
} from "@/types";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  School,
  Search,
  Shield,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SortOption = "newest" | "price-asc" | "price-desc" | "popular";
type BackendWithVerification = Backend & {
  isSellerVerified(userId: { toText: () => string }): Promise<boolean>;
};

const SORT_LABELS: Record<SortOption, string> = {
  newest: "Newest First",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  popular: "Most Popular",
};

const PAGE_SIZE = 20;

// ─── Buyer Protection Banner ────────────────────────────────────────────────

const TRUST_ITEMS = [
  {
    icon: CheckCircle2,
    label: "Admin-Verified Notes",
    desc: "Every note is reviewed before listing",
  },
  {
    icon: Shield,
    label: "Dispute & Refund Protection",
    desc: "Raise a dispute on any purchase",
  },
  {
    icon: Star,
    label: "Verified Seller Badges",
    desc: "Trusted sellers are clearly marked",
  },
];

function BuyerProtectionBanner() {
  return (
    <section
      className="rounded-xl border border-blue-200 bg-blue-50/60 dark:border-blue-800/60 dark:bg-blue-950/30 px-4 py-3.5 mb-5"
      data-ocid="buyer-protection-banner"
      aria-label="Buyer Protection"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 border border-blue-200 dark:border-blue-700 flex items-center justify-center mt-0.5">
          <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-1.5">
            Buyer Protection — Shop with Confidence
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {TRUST_ITEMS.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                  {label}
                </span>
                <span className="text-xs text-blue-500 dark:text-blue-400 hidden sm:inline">
                  — {desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Pagination Controls ─────────────────────────────────────────────────────

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  pageSize: number;
}

function PaginationControls({
  page,
  totalPages,
  totalCount,
  onPageChange,
  pageSize,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalCount);

  // Generate page number buttons — show up to 5 around current
  type PageEntry =
    | { type: "page"; num: number }
    | { type: "ellipsis"; id: string };
  const pages: PageEntry[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push({ type: "page", num: i });
  } else {
    pages.push({ type: "page", num: 1 });
    if (page > 3) pages.push({ type: "ellipsis", id: "start" });
    for (
      let i = Math.max(2, page - 1);
      i <= Math.min(totalPages - 1, page + 1);
      i++
    ) {
      pages.push({ type: "page", num: i });
    }
    if (page < totalPages - 2) pages.push({ type: "ellipsis", id: "end" });
    pages.push({ type: "page", num: totalPages });
  }

  return (
    <div
      className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 pt-5 border-t border-border"
      data-ocid="pagination-controls"
    >
      <p className="text-sm text-muted-foreground order-2 sm:order-1">
        Showing{" "}
        <span className="font-semibold text-foreground">{startItem}</span>–
        <span className="font-semibold text-foreground">{endItem}</span> of{" "}
        <span className="font-semibold text-foreground">{totalCount}</span>{" "}
        notes
      </p>

      <div className="flex items-center gap-1 order-1 sm:order-2">
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          data-ocid="pagination-prev"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        {pages.map((entry) =>
          entry.type === "ellipsis" ? (
            <span
              key={`ellipsis-${entry.id}`}
              className="w-8 h-8 flex items-center justify-center text-sm text-muted-foreground"
            >
              …
            </span>
          ) : (
            <Button
              key={entry.num}
              variant={entry.num === page ? "default" : "outline"}
              size="sm"
              className="h-8 w-8 p-0 text-xs"
              onClick={() => onPageChange(entry.num)}
              aria-label={`Page ${entry.num}`}
              aria-current={entry.num === page ? "page" : undefined}
              data-ocid={`pagination-page-${entry.num}`}
            >
              {entry.num}
            </Button>
          ),
        )}

        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          data-ocid="pagination-next"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

// ─── Filter Panel ────────────────────────────────────────────────────────────

interface FilterPanelProps {
  selectedExam: ExamType | "all" | "college";
  setSelectedExam: (v: ExamType | "all" | "college") => void;
  selectedSubjects: string[];
  toggleSubject: (s: string) => void;
  priceRange: [number, number];
  setPriceRange: (v: [number, number]) => void;
  featuredOnly: boolean;
  setFeaturedOnly: (v: boolean) => void;
  hasFilters: boolean;
  clearFilters: () => void;
}

function FilterPanel({
  selectedExam,
  setSelectedExam,
  selectedSubjects,
  toggleSubject,
  priceRange,
  setPriceRange,
  featuredOnly,
  setFeaturedOnly,
  hasFilters,
  clearFilters,
}: FilterPanelProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>(
    "National Exams",
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-sm text-foreground">
          Filters
        </h3>
        {hasFilters && (
          <button
            type="button"
            className="text-xs text-primary hover:underline"
            onClick={clearFilters}
            data-ocid="filter-clear-all"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Featured toggle */}
      <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-400/10 border border-amber-400/20">
        <Checkbox
          id="featured-only"
          checked={featuredOnly}
          onCheckedChange={(checked) => setFeaturedOnly(checked === true)}
          data-ocid="filter-featured-only"
        />
        <Label
          htmlFor="featured-only"
          className="text-sm cursor-pointer flex items-center gap-1.5"
        >
          <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-400" />
          Featured Only
        </Label>
      </div>

      {/* All / College shortcuts */}
      <div className="space-y-0.5">
        <button
          type="button"
          onClick={() => setSelectedExam("all")}
          data-ocid="filter-exam-all"
          className={`w-full text-left text-sm px-2.5 py-1.5 rounded-md transition-smooth ${
            selectedExam === "all"
              ? "bg-primary/10 text-primary font-semibold"
              : "text-foreground/70 hover:bg-muted hover:text-foreground"
          }`}
        >
          All Categories
        </button>
        <button
          type="button"
          onClick={() => setSelectedExam("college")}
          data-ocid="filter-exam-college"
          className={`w-full text-left text-sm px-2.5 py-1.5 rounded-md transition-smooth flex items-center gap-1.5 ${
            selectedExam === "college"
              ? "bg-violet-100 text-violet-700 font-semibold dark:bg-violet-900/30 dark:text-violet-400"
              : "text-foreground/70 hover:bg-muted hover:text-foreground"
          }`}
        >
          <School className="w-3.5 h-3.5 flex-shrink-0" />
          College Notes
        </button>
      </div>

      <Separator />

      {/* Grouped exam types */}
      <div className="space-y-1">
        {EXAM_TYPE_GROUPS.map((group) => (
          <div key={group.label}>
            <button
              type="button"
              className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-smooth"
              onClick={() =>
                setExpandedGroup(
                  expandedGroup === group.label ? null : group.label,
                )
              }
            >
              <span className="flex items-center gap-1.5">
                <span>{group.icon}</span>
                {group.label}
              </span>
              <span className="text-muted-foreground/60">
                {expandedGroup === group.label ? "▲" : "▼"}
              </span>
            </button>
            {expandedGroup === group.label && (
              <div className="ml-2 mt-0.5 space-y-0.5 max-h-48 overflow-y-auto">
                {group.types.map((exam) => (
                  <button
                    key={exam}
                    type="button"
                    onClick={() => setSelectedExam(exam)}
                    data-ocid={`filter-exam-${exam}`}
                    className={`w-full text-left text-xs px-2.5 py-1 rounded-md transition-smooth ${
                      selectedExam === exam
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-foreground/70 hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {EXAM_TYPE_LABELS[exam]}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Price Range
        </p>
        <Slider
          min={9}
          max={79}
          step={1}
          value={priceRange}
          onValueChange={(v) => setPriceRange(v as [number, number])}
          data-ocid="filter-price-slider"
          className="mb-2"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-medium text-foreground">₹{priceRange[0]}</span>
          <span className="font-medium text-foreground">₹{priceRange[1]}</span>
        </div>
      </div>

      <Separator />

      {/* Subjects */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Subject
        </p>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {SUBJECTS.slice(0, 12).map((subject) => (
            <div key={subject} className="flex items-center gap-2">
              <Checkbox
                id={`subject-${subject}`}
                checked={selectedSubjects.includes(subject)}
                onCheckedChange={() => toggleSubject(subject)}
                data-ocid={`filter-subject-${subject.toLowerCase().replace(/\s+/g, "-")}`}
              />
              <Label
                htmlFor={`subject-${subject}`}
                className="text-sm cursor-pointer leading-none"
              >
                {subject}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Quick-tab groups
const QUICK_TABS = [
  { key: "all" as const, label: "All", icon: BookOpen },
  { key: "national" as const, label: "National Exams", icon: FlaskConical },
  { key: "state" as const, label: "State Exams", icon: School },
  { key: "courses" as const, label: "Courses", icon: GraduationCap },
];

const QUICK_TAB_EXAMS: Record<string, ExamType[]> = {
  national: EXAM_TYPE_GROUPS[0].types,
  state: [
    ...EXAM_TYPE_GROUPS[1].types,
    ...EXAM_TYPE_GROUPS[2].types,
    ...EXAM_TYPE_GROUPS[3].types,
  ],
  courses: [...EXAM_TYPE_GROUPS[4].types, ...EXAM_TYPE_GROUPS[5].types],
};

// ─── Memoized NoteCard wrapper ────────────────────────────────────────────────

interface MemoNoteCardProps {
  note: NotePublic;
  sellerVerified: boolean;
  sellerReputation: SellerReputationPublic | null;
  onPreview: (noteId: bigint) => void;
  "data-ocid"?: string;
}

const MemoNoteCard = memo(function MemoNoteCard({
  note,
  sellerVerified,
  sellerReputation,
  onPreview,
  "data-ocid": dataOcid,
}: MemoNoteCardProps) {
  return (
    <NoteCard
      note={note}
      sellerVerified={sellerVerified}
      sellerReputation={sellerReputation}
      onPreview={onPreview}
      data-ocid={dataOcid}
    />
  );
});

// ─── Loading skeleton grid ────────────────────────────────────────────────────

function NotesGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
      {(["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"] as const).map(
        (sk) => (
          <div
            key={sk}
            className="rounded-xl border border-border bg-card p-4 space-y-3 shadow-subtle animate-pulse"
          >
            <div className="flex gap-2">
              <div className="h-5 w-16 rounded-full bg-muted" />
              <div className="h-5 w-20 rounded-md bg-muted" />
            </div>
            <div className="h-4 w-4/5 rounded bg-muted" />
            <div className="h-3 w-full rounded bg-muted" />
            <div className="h-3 w-3/4 rounded bg-muted" />
            <div className="flex items-center justify-between pt-3 border-t border-border/50">
              <div className="h-6 w-12 rounded bg-muted" />
              <div className="h-8 w-24 rounded-lg bg-muted" />
            </div>
          </div>
        ),
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function MarketplacePage() {
  const { actor } = useBackend();
  const extActor = actor as BackendWithVerification | null;
  const navigate = useNavigate();
  const featuredStripRef = useRef<HTMLDivElement>(null);

  // Read page from URL search params — fallback gracefully if search not in route schema
  const searchParams =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
  const urlPage = Number(searchParams.get("page") ?? "1");
  const [page, setPageState] = useState<number>(
    Number.isFinite(urlPage) && urlPage >= 1 ? urlPage : 1,
  );

  const [search, setSearch] = useState("");
  const [selectedExam, setSelectedExam] = useState<
    ExamType | "all" | "college"
  >("all");
  const [activeQuickTab, setActiveQuickTab] = useState<string>("all");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([9, 79]);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);

  // Sync page state → URL without full navigation
  function setPage(p: number) {
    setPageState(p);
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(p));
    window.history.pushState({}, "", url.toString());
  }

  // Reset to page 1 on any filter change
  function resetPage() {
    setPageState(1);
    const url = new URL(window.location.href);
    url.searchParams.set("page", "1");
    window.history.pushState({}, "", url.toString());
  }

  function handleSetExam(v: ExamType | "all" | "college") {
    if (v === "college") {
      void navigate({ to: "/college-notes" });
      return;
    }
    setSelectedExam(v);
    setActiveQuickTab("all");
    resetPage();
  }

  function handleQuickTab(tab: string) {
    setActiveQuickTab(tab);
    setSelectedExam("all");
    resetPage();
  }

  // Paginated notes query
  const {
    data: notesResult,
    isLoading,
    error,
  } = useQuery({
    queryKey: [
      "notes-paginated",
      selectedExam,
      selectedSubjects,
      activeQuickTab,
      featuredOnly,
      page,
    ],
    queryFn: async () => {
      if (!actor) return { items: [], total: 0n, hasMore: false };
      const examFilter =
        selectedExam !== "all" && selectedExam !== "college"
          ? (selectedExam as import("@/backend").ExamType)
          : undefined;

      const offset = BigInt((page - 1) * PAGE_SIZE);
      const limit = BigInt(PAGE_SIZE);

      return actor.listNotesPaginated(
        {
          examType: examFilter,
          subject:
            selectedSubjects.length === 1 ? selectedSubjects[0] : undefined,
          featuredOnly: featuredOnly || undefined,
        },
        offset,
        limit,
      );
    },
    enabled: !!actor,
    placeholderData: (prev) => prev,
  });

  const notes =
    (notesResult as { items: NotePublic[]; total: bigint } | undefined)
      ?.items ?? [];
  const totalCount = Number(
    (notesResult as { total: bigint } | undefined)?.total ?? 0n,
  );

  // Client-side filter (search + price + quick-tab) and sort on current page
  const filteredNotes = useCallback(() => {
    const q = search.toLowerCase();
    const tabExams =
      activeQuickTab !== "all" ? QUICK_TAB_EXAMS[activeQuickTab] : null;

    const filtered = notes.filter((note) => {
      if (
        q &&
        !note.title.toLowerCase().includes(q) &&
        !note.subject.toLowerCase().includes(q)
      )
        return false;
      const price = Number(note.price);
      if (price < priceRange[0] * 100 || price > priceRange[1] * 100)
        return false;
      if (
        selectedSubjects.length > 0 &&
        !selectedSubjects.includes(note.subject)
      )
        return false;
      if (tabExams && !tabExams.includes(note.examType)) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "newest") return Number(b.createdAt - a.createdAt);
      if (sortBy === "price-asc") return Number(a.price - b.price);
      if (sortBy === "price-desc") return Number(b.price - a.price);
      if (sortBy === "popular") return Number(b.salesCount - a.salesCount);
      return 0;
    });
  }, [notes, search, priceRange, selectedSubjects, sortBy, activeQuickTab]);

  const results = filteredNotes();

  // Compute pagination
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  // Featured notes strip
  const { data: featuredNotes = [], isLoading: featuredLoading } = useQuery({
    queryKey: ["featured-notes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedNotes();
    },
    enabled: !!actor,
  });

  // Verified sellers map
  const { data: verifiedSellersMap = {} } = useQuery<Record<string, boolean>>({
    queryKey: [
      "verified-sellers-map",
      notes.map((n) => n.sellerId.toText()).join(","),
    ],
    queryFn: async () => {
      if (!extActor || !notes.length) return {};
      const uniqueSellers = [...new Set(notes.map((n) => n.sellerId.toText()))];
      const results = await Promise.all(
        uniqueSellers.map(async (sellerText) => {
          try {
            const note = notes.find((n) => n.sellerId.toText() === sellerText);
            if (!note) return [sellerText, false] as [string, boolean];
            const verified = await extActor.isSellerVerified(note.sellerId);
            return [sellerText, verified] as [string, boolean];
          } catch {
            return [sellerText, false] as [string, boolean];
          }
        }),
      );
      return Object.fromEntries(results);
    },
    enabled: !!extActor && !!notes.length,
    staleTime: 60_000,
  });

  // Seller reputations map
  const { data: sellerReputationsMap = {} } = useQuery<
    Record<string, SellerReputationPublic>
  >({
    queryKey: [
      "seller-reputations-map",
      notes.map((n) => n.sellerId.toText()).join(","),
    ],
    queryFn: async () => {
      if (!actor || !notes.length) return {};
      const uniqueSellers = [...new Set(notes.map((n) => n.sellerId.toText()))];
      const reps = await Promise.all(
        uniqueSellers.map(async (sellerText) => {
          try {
            const note = notes.find((n) => n.sellerId.toText() === sellerText);
            if (!note) return null;
            const reputation = await actor.getSellerReputation(note.sellerId);
            return [sellerText, reputation] as [string, SellerReputationPublic];
          } catch {
            return null;
          }
        }),
      );
      const valid = reps.filter(
        (r): r is [string, SellerReputationPublic] => r !== null,
      );
      return Object.fromEntries(valid);
    },
    enabled: !!actor && !!notes.length,
    staleTime: 60_000,
  });

  const toggleSubject = useCallback((subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject],
    );
    setPageState(1);
    const url = new URL(window.location.href);
    url.searchParams.set("page", "1");
    window.history.pushState({}, "", url.toString());
  }, []);

  function clearFilters() {
    setSelectedExam("all");
    setActiveQuickTab("all");
    setSelectedSubjects([]);
    setSearch("");
    setPriceRange([9, 79]);
    setSortBy("newest");
    setFeaturedOnly(false);
    resetPage();
  }

  const hasFilters =
    selectedExam !== "all" ||
    activeQuickTab !== "all" ||
    selectedSubjects.length > 0 ||
    !!search ||
    priceRange[0] !== 9 ||
    priceRange[1] !== 79 ||
    featuredOnly;

  // Handle preview button: call startNotePreview then navigate
  const handlePreview = useCallback(
    async (noteId: bigint) => {
      if (!actor) {
        void navigate({ to: "/login" });
        return;
      }
      try {
        await actor.startNotePreview(noteId);
      } catch {
        // Preview may already be active — proceed anyway
      }
      void navigate({
        to: "/viewer/$id",
        params: { id: noteId.toString() },
        search: { preview: "true" },
      });
    },
    [actor, navigate],
  );

  return (
    <div className="flex min-h-full">
      {/* Sidebar filters — desktop */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-card py-6 px-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
        <FilterPanel
          selectedExam={selectedExam}
          setSelectedExam={handleSetExam}
          selectedSubjects={selectedSubjects}
          toggleSubject={toggleSubject}
          priceRange={priceRange}
          setPriceRange={(v) => {
            setPriceRange(v);
            resetPage();
          }}
          featuredOnly={featuredOnly}
          setFeaturedOnly={(v) => {
            setFeaturedOnly(v);
            resetPage();
          }}
          hasFilters={hasFilters}
          clearFilters={clearFilters}
        />
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0 p-4 md:p-6">
        {/* Page header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-5 h-5 text-primary" />
            <h1 className="font-display font-bold text-xl text-foreground">
              Browse Notes
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Discover high-quality study notes for JEE, NEET, UPSC, GATE, State
            Exams, UG &amp; PG Courses and more
          </p>
        </div>

        {/* Buyer Protection Banner */}
        <BuyerProtectionBanner />

        {/* Quick Exam Filter Chips */}
        <div
          className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none"
          data-ocid="marketplace-exam-chips"
          aria-label="Filter by exam type"
        >
          {[
            { label: "JEE", exam: "JEE" as ExamType, emoji: "⚡" },
            { label: "NEET", exam: "NEET" as ExamType, emoji: "🩺" },
            { label: "UPSC", exam: "UPSC" as ExamType, emoji: "🏛️" },
            { label: "GATE", exam: "GATE" as ExamType, emoji: "🔬" },
            { label: "SSC", exam: "SSC" as ExamType, emoji: "📋" },
            { label: "Banking", exam: "Banking" as ExamType, emoji: "🏦" },
            { label: "CAT", exam: "CAT" as ExamType, emoji: "💼" },
            { label: "Boards", exam: "Boards" as ExamType, emoji: "📚" },
          ].map(({ label, exam, emoji }) => (
            <button
              key={exam}
              type="button"
              onClick={() => handleSetExam(exam)}
              data-ocid={`exam-chip-${exam.toLowerCase()}`}
              className={`flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth whitespace-nowrap ${
                selectedExam === exam
                  ? "bg-primary text-primary-foreground border-primary shadow-subtle"
                  : "bg-card text-foreground/70 border-border hover:bg-primary/8 hover:text-primary hover:border-primary/30"
              }`}
            >
              <span aria-hidden="true">{emoji}</span>
              {label}
            </button>
          ))}
        </div>

        {/* Featured Notes Strip */}
        {!featuredLoading && featuredNotes.length > 0 && (
          <div className="mb-6" data-ocid="featured-notes-strip">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Featured Notes
              </h2>
              <span className="text-xs text-muted-foreground bg-amber-400/10 border border-amber-400/20 rounded-full px-2 py-0.5">
                {featuredNotes.length} promoted
              </span>
            </div>
            <div
              ref={featuredStripRef}
              className="flex gap-3 overflow-x-auto pb-2 scrollbar-none"
            >
              {featuredNotes.slice(0, 8).map((note) => (
                <div
                  key={note.id.toString()}
                  className="min-w-[220px] max-w-[220px] shrink-0"
                >
                  <MemoNoteCard
                    note={note}
                    sellerVerified={
                      verifiedSellersMap[note.sellerId.toText()] === true
                    }
                    sellerReputation={
                      sellerReputationsMap[note.sellerId.toText()] ?? null
                    }
                    onPreview={handlePreview}
                    data-ocid={`featured-note-${note.id}`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick filter tabs */}
        <div
          className="flex gap-2 overflow-x-auto pb-1 mb-4 scrollbar-none"
          data-ocid="marketplace-quick-tabs"
        >
          {QUICK_TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => handleQuickTab(key)}
              data-ocid={`marketplace-qtab-${key}`}
              className={`flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth whitespace-nowrap ${
                activeQuickTab === key && selectedExam === "all"
                  ? "bg-primary text-primary-foreground border-primary shadow-subtle"
                  : "bg-card text-foreground/70 border-border hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
          {/* Featured quick tab */}
          <button
            type="button"
            onClick={() => {
              setFeaturedOnly(!featuredOnly);
              resetPage();
            }}
            data-ocid="marketplace-tab-featured"
            className={`flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth whitespace-nowrap ${
              featuredOnly
                ? "bg-amber-400/20 text-amber-700 border-amber-400/40 dark:text-amber-400"
                : "bg-card text-foreground/70 border-border hover:bg-amber-400/10 hover:text-amber-700 hover:border-amber-400/30"
            }`}
          >
            <Star
              className={`w-3.5 h-3.5 ${featuredOnly ? "fill-amber-500 text-amber-500" : ""}`}
            />
            Featured
          </button>
          <button
            type="button"
            onClick={() => handleSetExam("college")}
            data-ocid="marketplace-tab-college"
            className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth whitespace-nowrap bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 text-violet-700 border-violet-200 hover:from-violet-500/20 hover:to-fuchsia-500/20 dark:text-violet-400 dark:border-violet-800"
          >
            <School className="w-3.5 h-3.5" />
            College Notes
          </button>
        </div>

        {/* Active exam filter pill */}
        {(selectedExam !== "all" || featuredOnly) && (
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-xs text-muted-foreground">Filtering by:</span>
            {selectedExam !== "all" && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full">
                {EXAM_TYPE_LABELS[selectedExam as ExamType]}
                <button
                  type="button"
                  onClick={() => setSelectedExam("all")}
                  aria-label="Remove filter"
                  className="ml-0.5 hover:text-primary/60"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {featuredOnly && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-400/15 text-amber-700 border border-amber-400/30 px-2.5 py-1 rounded-full dark:text-amber-400">
                ⭐ Featured only
                <button
                  type="button"
                  onClick={() => setFeaturedOnly(false)}
                  aria-label="Remove featured filter"
                  className="ml-0.5 hover:opacity-60"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Search + sort + mobile filter */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <div className="relative flex-1 min-w-[200px] max-w-xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                resetPage();
              }}
              placeholder="Search notes by exam, subject, or topic..."
              className="pl-10 h-10 text-sm bg-background border-input focus:border-primary focus:ring-primary/20"
              data-ocid="marketplace-search"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  resetPage();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <Select
            value={sortBy}
            onValueChange={(v) => {
              setSortBy(v as SortOption);
              resetPage();
            }}
          >
            <SelectTrigger
              className="w-44 h-9 text-sm"
              data-ocid="marketplace-sort"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(SORT_LABELS) as SortOption[]).map((s) => (
                <SelectItem key={s} value={s}>
                  {SORT_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Mobile filter sheet */}
          <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden h-9 gap-1.5"
                data-ocid="marketplace-filter-toggle"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {hasFilters && (
                  <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                    !
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] overflow-y-auto">
              <SheetHeader className="mb-4">
                <SheetTitle className="font-display">Filter Notes</SheetTitle>
              </SheetHeader>
              <FilterPanel
                selectedExam={selectedExam}
                setSelectedExam={handleSetExam}
                selectedSubjects={selectedSubjects}
                toggleSubject={toggleSubject}
                priceRange={priceRange}
                setPriceRange={(v) => {
                  setPriceRange(v);
                  resetPage();
                }}
                featuredOnly={featuredOnly}
                setFeaturedOnly={(v) => {
                  setFeaturedOnly(v);
                  resetPage();
                }}
                hasFilters={hasFilters}
                clearFilters={clearFilters}
              />
              <div className="mt-6">
                <Button
                  className="w-full"
                  onClick={() => setMobileFiltersOpen(false)}
                  data-ocid="marketplace-filter-apply"
                >
                  Show {isLoading ? "…" : results.length} Results
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Results count bar */}
        <div className="flex items-center justify-between mb-4">
          <p
            className="text-sm text-muted-foreground"
            data-ocid="results-count"
          >
            {isLoading ? (
              <span className="animate-pulse">Loading notes…</span>
            ) : (
              <>
                <span className="font-semibold text-foreground">
                  {totalCount}
                </span>{" "}
                notes found
                {totalCount > 0 && (
                  <span className="ml-2 text-xs">
                    · Showing {Math.min((page - 1) * PAGE_SIZE + 1, totalCount)}
                    –{Math.min(page * PAGE_SIZE, totalCount)}
                  </span>
                )}
              </>
            )}
          </p>
          {hasFilters && !isLoading && (
            <button
              type="button"
              className="text-xs text-primary hover:underline flex items-center gap-1"
              onClick={clearFilters}
              data-ocid="marketplace-clear-filters"
            >
              <X className="w-3 h-3" />
              Clear filters
            </button>
          )}
        </div>

        {/* Notes grid */}
        {isLoading ? (
          <NotesGridSkeleton />
        ) : error ? (
          <EmptyState
            variant="error"
            onAction={() => window.location.reload()}
            data-ocid="marketplace-error"
          />
        ) : results.length === 0 ? (
          <EmptyState
            variant="search"
            onAction={clearFilters}
            data-ocid="marketplace-empty"
          />
        ) : (
          <>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4"
              data-ocid="marketplace-grid"
            >
              {results.map((note) => (
                <MemoNoteCard
                  key={note.id.toString()}
                  note={note}
                  sellerVerified={
                    verifiedSellersMap[note.sellerId.toText()] === true
                  }
                  sellerReputation={
                    sellerReputationsMap[note.sellerId.toText()] ?? null
                  }
                  onPreview={handlePreview}
                  data-ocid={`marketplace-note-${note.id}`}
                />
              ))}
            </div>

            {/* Pagination */}
            <PaginationControls
              page={page}
              totalPages={totalPages}
              totalCount={totalCount}
              onPageChange={setPage}
              pageSize={PAGE_SIZE}
            />
          </>
        )}
      </div>
    </div>
  );
}
