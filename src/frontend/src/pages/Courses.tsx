import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/use-backend";
import {
  EXAM_TYPE_COLORS,
  EXAM_TYPE_GROUPS,
  EXAM_TYPE_LABELS,
  ExamType,
} from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Search,
  Trophy,
} from "lucide-react";
import { useMemo, useState } from "react";

// ─── Course Descriptions ──────────────────────────────────────────────────────

const COURSE_DESCRIPTIONS: Partial<Record<ExamType, string>> = {
  [ExamType.BSc]: "Bachelor of Science — core sciences & applied programs",
  [ExamType.BTech]: "B.Tech/BE engineering across all branches",
  [ExamType.BCA]: "Bachelor of Computer Applications",
  [ExamType.BBA]: "Bachelor of Business Administration",
  [ExamType.BCom]: "Bachelor of Commerce — accounting & finance",
  [ExamType.BA]: "Bachelor of Arts — humanities, social sciences",
  [ExamType.BEd]: "Bachelor of Education — teacher training",
  [ExamType.BArch]: "Bachelor of Architecture",
  [ExamType.LLB]: "Bachelor of Laws — legal studies",
  [ExamType.MBBS]: "Medicine — clinical & pre-clinical subjects",
  [ExamType.BDS]: "Bachelor of Dental Surgery",
  [ExamType.BPharm]: "Bachelor of Pharmacy",
  [ExamType.Nursing]: "Nursing — GNM, BSc Nursing programs",
  [ExamType.HotelManagement]: "Hotel & hospitality management",
  [ExamType.FashionDesign]: "Fashion design & textile studies",
  [ExamType.MassCommunication]: "Journalism, PR & media studies",
  [ExamType.Animation]: "Animation, VFX & digital media",
  [ExamType.BElectricalEng]: "B.Tech Electrical Engineering",
  [ExamType.BMechanicalEng]: "B.Tech Mechanical Engineering",
  [ExamType.BCivilEng]: "B.Tech Civil Engineering",
  [ExamType.BChemicalEng]: "B.Tech Chemical Engineering",
  [ExamType.BAerospaceEng]: "B.Tech Aerospace Engineering",
  [ExamType.BAutomobileEng]: "B.Tech Automobile Engineering",
  [ExamType.BElectronicsEng]: "B.Tech Electronics Engineering",
  [ExamType.BITEng]: "B.Tech Information Technology",
  [ExamType.BBiotech]: "B.Tech Biotechnology",
  [ExamType.MSc]: "Master of Science — advanced sciences",
  [ExamType.MTech]: "M.Tech — advanced engineering programs",
  [ExamType.MBA]: "Master of Business Administration",
  [ExamType.MCA]: "Master of Computer Applications",
  [ExamType.MCom]: "Master of Commerce — finance & accounting",
  [ExamType.MA]: "Master of Arts — advanced humanities",
  [ExamType.MEd]: "Master of Education — advanced teacher training",
  [ExamType.LLM]: "Master of Laws — advanced legal specialization",
  [ExamType.MPharm]: "Master of Pharmacy",
  [ExamType.MElectricalEng]: "M.Tech Electrical Engineering",
  [ExamType.MMechanicalEng]: "M.Tech Mechanical Engineering",
  [ExamType.MCivilEng]: "M.Tech Civil Engineering",
};

// Course groups only (groups 4 and 5)
const UG_GROUP = EXAM_TYPE_GROUPS[4];
const PG_GROUP = EXAM_TYPE_GROUPS[5];
const COURSE_GROUPS = [UG_GROUP, PG_GROUP];

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function CourseCardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-2.5 shadow-subtle">
      <div className="flex items-start justify-between gap-2">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-4 w-12 rounded" />
      </div>
      <Skeleton className="h-3.5 w-full" />
      <Skeleton className="h-8 w-full rounded-lg" />
    </div>
  );
}

// ─── Course Card ──────────────────────────────────────────────────────────────

function CourseCard({
  courseType,
  noteCount,
  countsLoading,
}: {
  courseType: ExamType;
  noteCount: number | undefined;
  countsLoading: boolean;
}) {
  const label = EXAM_TYPE_LABELS[courseType];
  const colorClass = EXAM_TYPE_COLORS[courseType];
  const description =
    COURSE_DESCRIPTIONS[courseType] ?? "Study notes & resources";

  return (
    <div
      className="group rounded-xl border border-border bg-card p-4 flex flex-col gap-2.5 shadow-subtle hover:shadow-md hover:border-primary/30 transition-all duration-200"
      data-ocid={`course-card-${courseType}`}
    >
      <div className="flex items-start justify-between gap-2 min-w-0">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border ${colorClass} truncate max-w-[70%]`}
        >
          {label}
        </span>
        <span className="text-xs text-muted-foreground shrink-0 tabular-nums">
          {countsLoading ? "…" : `${noteCount ?? 0}`}
          <span className="ml-0.5 hidden sm:inline"> notes</span>
        </span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">
        {description}
      </p>
      <Link to="/course/$courseType" params={{ courseType }}>
        <Button
          variant="outline"
          size="sm"
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-200 h-8 text-xs"
          data-ocid={`course-card-browse-${courseType}`}
        >
          Browse Notes
          <ArrowRight className="ml-1.5 h-3 w-3" />
        </Button>
      </Link>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function CoursesPage() {
  const { actor, isLoading: actorLoading } = useBackend();
  const [search, setSearch] = useState("");

  const allCourseTypes = useMemo(
    () => COURSE_GROUPS.flatMap((g) => g.types),
    [],
  );

  const { data: noteCounts, isLoading: countsLoading } = useQuery<
    Record<string, number>
  >({
    queryKey: ["course-note-counts"],
    queryFn: async () => {
      if (!actor) return {};
      const entries = await Promise.all(
        allCourseTypes.map(async (ct) => {
          const notes = await actor.listNotes({ examType: ct as ExamType });
          return [ct as string, notes.length] as [string, number];
        }),
      );
      return Object.fromEntries(entries);
    },
    enabled: !!actor && !actorLoading,
  });

  const totalNotes = noteCounts
    ? Object.values(noteCounts).reduce((a, b) => a + b, 0)
    : 0;

  const filteredGroups = useMemo(() => {
    if (!search.trim()) return COURSE_GROUPS;
    const q = search.toLowerCase();
    return COURSE_GROUPS.map((group) => ({
      ...group,
      types: group.types.filter(
        (ct) =>
          EXAM_TYPE_LABELS[ct].toLowerCase().includes(q) ||
          (COURSE_DESCRIPTIONS[ct] ?? "").toLowerCase().includes(q),
      ),
    })).filter((g) => g.types.length > 0);
  }, [search]);

  return (
    <div className="space-y-6 pb-10" data-ocid="courses-page">
      {/* Page Header */}
      <div className="bg-card border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="h-6 w-6 text-primary" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-bold text-foreground leading-tight">
              College Courses
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Study notes for UG and PG programs — BSc, BTech, MBA, MCom &amp;
              more
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2">
            <Trophy className="h-3.5 w-3.5" />
            <span>{allCourseTypes.length} programs</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{countsLoading ? "…" : totalNotes} notes</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative" data-ocid="courses-search-input">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search programs by name or description…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* No results */}
      {filteredGroups.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-muted-foreground" />
          </div>
          <h2 className="font-display font-semibold text-lg text-foreground mb-2">
            No programs match your search
          </h2>
          <p className="text-sm text-muted-foreground mb-5 max-w-sm">
            No results for &ldquo;{search}&rdquo;. Try a different name.
          </p>
          <Button variant="outline" onClick={() => setSearch("")}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Grouped Course Sections */}
      {filteredGroups.map((group, groupIdx) => (
        <section key={group.label} data-ocid={`course-group-${groupIdx}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
              {groupIdx === 0 ? (
                <GraduationCap className="w-5 h-5" />
              ) : (
                <Trophy className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2 className="font-display font-bold text-foreground text-lg leading-tight flex items-center gap-2">
                <span>{group.icon}</span>
                {group.label}
                <Badge variant="outline" className="text-xs font-normal">
                  {group.types.length} programs
                </Badge>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {actorLoading
              ? group.types
                  .slice(0, 4)
                  .map((ct) => <CourseCardSkeleton key={`skel-${ct}`} />)
              : group.types.map((ct) => (
                  <CourseCard
                    key={ct}
                    courseType={ct}
                    noteCount={noteCounts?.[ct as string]}
                    countsLoading={countsLoading}
                  />
                ))}
          </div>
        </section>
      ))}

      {/* CTA for sellers */}
      {!actorLoading && !search && (
        <div className="bg-muted/40 border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">
                Teaching or studying a course?
              </p>
              <p className="text-xs text-muted-foreground">
                Upload your notes and earn ₹9–₹99 per sale. Help thousands of
                students.
              </p>
            </div>
          </div>
          <Link to="/seller-dashboard" className="shrink-0">
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="courses-sell-cta"
            >
              Start Selling
              <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
