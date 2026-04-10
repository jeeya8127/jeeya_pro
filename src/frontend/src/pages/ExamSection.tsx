import type { NotePublic } from "@/backend";
import { NoteCard } from "@/components/NoteCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useBackend } from "@/hooks/use-backend";
import { EXAM_TYPE_COLORS, EXAM_TYPE_LABELS, ExamType } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  FlaskConical,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";

type SortOption = "newest" | "price-asc" | "price-desc" | "popular";

const SORT_LABELS: Record<SortOption, string> = {
  newest: "Newest First",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  popular: "Most Popular",
};

function sortNotes(notes: NotePublic[], sort: SortOption): NotePublic[] {
  return [...notes].sort((a, b) => {
    if (sort === "newest") return Number(b.createdAt - a.createdAt);
    if (sort === "price-asc") return Number(a.price - b.price);
    if (sort === "price-desc") return Number(b.price - a.price);
    if (sort === "popular") return Number(b.salesCount - a.salesCount);
    return 0;
  });
}

function NoteSkeletonGrid() {
  const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
      {SKELETON_IDS.map((id) => (
        <div
          key={id}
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
      ))}
    </div>
  );
}

// ─── Exam descriptions (brief) ────────────────────────────────────────────────

const EXAM_LONG_DESCRIPTIONS: Partial<Record<ExamType, string>> = {
  [ExamType.JEE]:
    "Joint Entrance Examination for admission to IITs, NITs, IIITs and other engineering colleges.",
  [ExamType.NEET]:
    "National Eligibility cum Entrance Test for MBBS, BDS and other medical courses across India.",
  [ExamType.GATE]:
    "Graduate Aptitude Test in Engineering for M.Tech admissions and PSU recruitment.",
  [ExamType.UPSC]:
    "Union Public Service Commission exam for civil services including IAS, IPS, IFS.",
  [ExamType.CAT]:
    "Common Admission Test for MBA admissions at IIMs and leading business schools.",
  [ExamType.SSC]:
    "Staff Selection Commission exams for Group B and C posts in central government.",
  [ExamType.Banking]:
    "IBPS and SBI exams for Probationary Officers, Clerks and Specialist Officers.",
  [ExamType.Railway]:
    "Railway Recruitment Board exams for Group D, NTPC, JE and other railway posts.",
  [ExamType.NDA]:
    "National Defence Academy exam for admission to Army, Navy and Air Force wings.",
  [ExamType.CDS]:
    "Combined Defence Services exam for Indian Military, Naval and Air Force Academies.",
  [ExamType.CLAT]:
    "Common Law Admission Test for National Law Universities across India.",
  [ExamType.AIIMS]:
    "AIIMS entrance examination for MBBS admissions at AIIMS institutes.",
};

export function ExamSectionPage() {
  const { examType: rawExamType } = useParams({ strict: false }) as {
    examType?: string;
  };
  const navigate = useNavigate();

  const examType = (rawExamType as ExamType) ?? ExamType.JEE;
  const examLabel = EXAM_TYPE_LABELS[examType] ?? rawExamType ?? "Exam";
  const examColorClass = EXAM_TYPE_COLORS[examType] ?? "";
  const examDescription =
    EXAM_LONG_DESCRIPTIONS[examType] ??
    `Comprehensive study notes and resources for ${examLabel}.`;

  const { actor } = useBackend();

  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([9, 99]);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const {
    data: notes,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["exam-section-notes", examType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotes({ examType });
    },
    enabled: !!actor && !!examType,
  });

  const filteredNotes = useCallback(() => {
    if (!notes) return [];
    const q = search.toLowerCase();
    const filtered = notes.filter((note) => {
      if (
        q &&
        !note.title.toLowerCase().includes(q) &&
        !note.subject.toLowerCase().includes(q)
      )
        return false;
      const price = Number(note.price);
      if (price < priceRange[0] || price > priceRange[1]) return false;
      return true;
    });
    return sortNotes(filtered, sortBy);
  }, [notes, search, priceRange, sortBy]);

  const results = filteredNotes();
  const hasFilters =
    !!search ||
    priceRange[0] !== 9 ||
    priceRange[1] !== 99 ||
    sortBy !== "newest";

  function clearFilters() {
    setSearch("");
    setPriceRange([9, 99]);
    setSortBy("newest");
  }

  return (
    <div className="min-h-full bg-background" data-ocid="exam-section-page">
      {/* Page header band */}
      <div className="bg-card border-b border-border px-4 md:px-8 py-5">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4 flex-wrap"
          aria-label="Breadcrumb"
          data-ocid="exam-section-breadcrumb"
        >
          <Link to="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link to="/exams" className="hover:text-primary transition-colors">
            Exams
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-foreground font-medium">{examLabel}</span>
        </nav>

        {/* Title row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
              <FlaskConical className="w-5 h-5 text-secondary" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h1
                  className="font-display font-bold text-xl md:text-2xl text-foreground"
                  data-ocid="exam-section-title"
                >
                  {examLabel} Notes
                </h1>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border ${examColorClass}`}
                >
                  {examLabel}
                </span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xl">
                {examDescription}
              </p>
            </div>
          </div>

          {/* Back link */}
          <Button
            variant="ghost"
            size="sm"
            className="shrink-0 gap-1.5 text-muted-foreground hover:text-foreground"
            onClick={() => navigate({ to: "/exams" })}
            data-ocid="exam-section-back"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">All Exams</span>
          </Button>
        </div>
      </div>

      {/* Controls bar */}
      <div className="bg-background px-4 md:px-8 py-4 border-b border-border/50">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes by title or subject…"
              className="pl-9 h-9"
              data-ocid="exam-section-search"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Price range */}
          <div className="flex items-center gap-3 bg-card border border-border rounded-lg px-3 py-2 min-w-[200px] flex-1 max-w-xs">
            <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
              ₹{priceRange[0]}–₹{priceRange[1]}
            </span>
            <Slider
              min={9}
              max={99}
              step={1}
              value={priceRange}
              onValueChange={(v) => setPriceRange(v as [number, number])}
              data-ocid="exam-section-price-slider"
              className="flex-1"
            />
          </div>

          {/* Sort */}
          <Select
            value={sortBy}
            onValueChange={(v) => setSortBy(v as SortOption)}
          >
            <SelectTrigger
              className="w-44 h-9 text-sm shrink-0"
              data-ocid="exam-section-sort"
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

          {hasFilters && (
            <button
              type="button"
              className="text-xs text-primary hover:underline flex items-center gap-1 whitespace-nowrap"
              onClick={clearFilters}
              data-ocid="exam-section-clear-filters"
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          )}
        </div>

        {/* Results count */}
        <div className="mt-3 text-sm text-muted-foreground">
          {isLoading ? (
            <span className="animate-pulse">Loading notes…</span>
          ) : (
            <>
              <span className="font-semibold text-foreground">
                {results.length}
              </span>{" "}
              {results.length === 1 ? "note" : "notes"} found
            </>
          )}
        </div>
      </div>

      {/* Notes grid */}
      <div className="px-4 md:px-8 py-6" data-ocid="exam-section-content">
        {isLoading ? (
          <NoteSkeletonGrid />
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
              <BookOpen className="w-7 h-7 text-destructive" />
            </div>
            <h2 className="font-display font-semibold text-lg text-foreground mb-2">
              Failed to load notes
            </h2>
            <p className="text-sm text-muted-foreground mb-5 max-w-sm">
              Something went wrong while fetching {examLabel} notes. Please try
              again.
            </p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </div>
        ) : results.length === 0 && notes && notes.length > 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Search className="w-7 h-7 text-muted-foreground" />
            </div>
            <h2 className="font-display font-semibold text-lg text-foreground mb-2">
              No matching notes
            </h2>
            <p className="text-sm text-muted-foreground mb-5 max-w-sm">
              No notes match your current filters. Try adjusting your search or
              price range.
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        ) : results.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="exam-section-empty"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-5">
              <FlaskConical className="w-8 h-8 text-secondary" />
            </div>
            <h2 className="font-display font-bold text-xl text-foreground mb-3">
              No notes yet for {examLabel}
            </h2>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Be the first to upload quality study notes for{" "}
              <span className="font-semibold text-foreground">{examLabel}</span>
              . Help fellow students and earn ₹9–₹99 per sale!
            </p>
            <Link to="/seller-dashboard">
              <Button
                className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                data-ocid="exam-section-sell-cta"
              >
                <Plus className="w-4 h-4" />
                Upload Notes for {examLabel}
              </Button>
            </Link>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4"
            data-ocid="exam-section-grid"
          >
            {results.map((note) => (
              <NoteCard
                key={note.id.toString()}
                note={note}
                data-ocid={`exam-section-note-${note.id}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
