import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/use-backend";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, GraduationCap, Search } from "lucide-react";
import { useMemo, useState } from "react";

function CollegeCardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-3 shadow-subtle">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
        <Skeleton className="h-5 w-3/4" />
      </div>
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-9 w-full rounded-lg mt-1" />
    </div>
  );
}

function CollegeCardSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }, (_, i) => (
        <CollegeCardSkeleton key={`college-skel-${i + 1}`} />
      ))}
    </div>
  );
}

interface CollegeCardProps {
  collegeName: string;
  noteCount: number;
}

function CollegeCard({ collegeName, noteCount }: CollegeCardProps) {
  const encodedName = encodeURIComponent(collegeName);
  const initials = collegeName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className="group rounded-xl border border-border bg-card p-5 flex flex-col gap-3 shadow-subtle hover:shadow-md hover:border-primary/30 transition-all duration-200"
      data-ocid="college-card"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20">
          <span className="text-sm font-bold text-primary font-display leading-none">
            {initials || <GraduationCap className="w-5 h-5" />}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h3
            className="font-semibold font-display text-foreground text-base leading-tight truncate"
            title={collegeName}
          >
            {collegeName}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {noteCount === 0
              ? "No notes yet"
              : noteCount === 1
                ? "1 note available"
                : `${noteCount} notes available`}
          </p>
        </div>
      </div>

      <Link
        to="/college-notes/$collegeName"
        params={{ collegeName: encodedName }}
        data-ocid="college-card-browse-link"
      >
        <Button
          variant="outline"
          size="sm"
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-200"
        >
          Browse Notes
          <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
        </Button>
      </Link>
    </div>
  );
}

export function CollegeNotesPage() {
  const { actor, isLoading: actorLoading } = useBackend();
  const [search, setSearch] = useState("");

  const { data: colleges, isLoading: collegesLoading } = useQuery<string[]>({
    queryKey: ["colleges"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getColleges();
    },
    enabled: !!actor && !actorLoading,
  });

  // Fetch note counts per college
  const { data: noteCounts, isLoading: countsLoading } = useQuery<
    Record<string, number>
  >({
    queryKey: ["college-note-counts", colleges],
    queryFn: async () => {
      if (!actor || !colleges || colleges.length === 0) return {};
      const entries = await Promise.all(
        colleges.map(async (college) => {
          const notes = await actor.listNotes({ collegeName: college });
          return [college, notes.length] as [string, number];
        }),
      );
      return Object.fromEntries(entries);
    },
    enabled: !!actor && !actorLoading && !!colleges && colleges.length > 0,
  });

  const isLoading = actorLoading || collegesLoading;

  const filteredColleges = useMemo(() => {
    if (!colleges) return [];
    if (!search.trim()) return colleges;
    const q = search.toLowerCase();
    return colleges.filter((c) => c.toLowerCase().includes(q));
  }, [colleges, search]);

  return (
    <div className="space-y-6 pb-10" data-ocid="college-notes-page">
      {/* Page header */}
      <div className="bg-card border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="h-6 w-6 text-primary" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-bold text-foreground leading-tight">
              College Notes
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Find notes from your college or school
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2 self-start sm:self-auto">
          <BookOpen className="h-3.5 w-3.5 flex-shrink-0" />
          <span>
            {isLoading ? "…" : (colleges?.length ?? 0)} college
            {colleges?.length !== 1 ? "s" : ""} listed
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="relative" data-ocid="college-search-input">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search colleges by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Loading state */}
      {isLoading && <CollegeCardSkeletonGrid />}

      {/* Empty state — no colleges at all */}
      {!isLoading && colleges?.length === 0 && (
        <EmptyState
          variant="custom"
          title="No colleges listed yet"
          description="Be the first to upload college notes!"
          actionLabel="Start Selling Notes"
          onAction={() => {
            window.location.href = "/seller-dashboard";
          }}
          data-ocid="college-notes-empty"
        />
      )}

      {/* Empty state — search found nothing */}
      {!isLoading &&
        colleges &&
        colleges.length > 0 &&
        filteredColleges.length === 0 && (
          <EmptyState
            variant="search"
            title="No colleges match your search"
            description={`No results for "${search}". Try a different name.`}
            actionLabel="Clear Search"
            onAction={() => setSearch("")}
            data-ocid="college-notes-search-empty"
          />
        )}

      {/* College grid */}
      {!isLoading && filteredColleges.length > 0 && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          data-ocid="college-notes-grid"
        >
          {filteredColleges.map((college) => (
            <CollegeCard
              key={college}
              collegeName={college}
              noteCount={countsLoading ? 0 : (noteCounts?.[college] ?? 0)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
