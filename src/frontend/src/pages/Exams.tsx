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
  ClipboardList,
  FlaskConical,
  GraduationCap,
  Landmark,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";

// ─── Exam Descriptions ────────────────────────────────────────────────────────

const EXAM_DESCRIPTIONS: Partial<Record<ExamType, string>> = {
  [ExamType.JEE]: "Engineering entrance for IITs, NITs & more",
  [ExamType.NEET]: "Medical entrance for MBBS & BDS admissions",
  [ExamType.GATE]: "Graduate engineering entrance for PSUs & M.Tech",
  [ExamType.UPSC]: "Civil services for IAS, IPS, IFS officers",
  [ExamType.CAT]: "MBA entrance for IIMs and top B-schools",
  [ExamType.MAT]: "Management aptitude test for MBA programs",
  [ExamType.GMAT]: "Global management aptitude for MBA abroad",
  [ExamType.GRE]: "Graduate record exam for MS/PhD abroad",
  [ExamType.NDA]: "National Defence Academy entrance exam",
  [ExamType.CDS]: "Combined Defence Services entrance exam",
  [ExamType.CLAT]: "Common Law Admission Test for NLUs",
  [ExamType.AIIMS]: "AIIMS entrance for premier medical colleges",
  [ExamType.SSC]: "Staff Selection Commission for central govt jobs",
  [ExamType.Banking]: "IBPS/SBI PO, Clerk and SO examinations",
  [ExamType.Railway]: "RRB exams for Group D, NTPC & JE posts",
  [ExamType.Boards]: "Class 10 & 12 board examinations",
  [ExamType.International]: "SAT, GRE, TOEFL & global exams",
  [ExamType.UPPSC]: "Uttar Pradesh Public Service Commission",
  [ExamType.TNPSC]: "Tamil Nadu Public Service Commission",
  [ExamType.APPSC]: "Andhra Pradesh Public Service Commission",
  [ExamType.WBCS]: "West Bengal Civil Service examination",
  [ExamType.BPSC]: "Bihar Public Service Commission",
  [ExamType.RPSC]: "Rajasthan Public Service Commission",
  [ExamType.OPSC]: "Odisha Public Service Commission",
  [ExamType.CGPSC]: "Chhattisgarh Public Service Commission",
  [ExamType.MPSC]: "Maharashtra Public Service Commission",
  [ExamType.KPSC]: "Karnataka Public Service Commission",
  [ExamType.MPPSC]: "Madhya Pradesh Public Service Commission",
  [ExamType.JPSC]: "Jharkhand Public Service Commission",
  [ExamType.GPSC]: "Gujarat Public Service Commission",
  [ExamType.HPPSC]: "Himachal Pradesh Public Service Commission",
  [ExamType.PPSC]: "Punjab Public Service Commission",
  [ExamType.APSC]: "Assam Public Service Commission",
  [ExamType.JKPSC]: "Jammu & Kashmir Public Service Commission",
  [ExamType.UttarakhandPSC]: "Uttarakhand Public Service Commission",
  [ExamType.ManipurPSC]: "Manipur Public Service Commission",
  [ExamType.MeghalayaPSC]: "Meghalaya Public Service Commission",
  [ExamType.MizoramPSC]: "Mizoram Public Service Commission",
  [ExamType.NagalandPSC]: "Nagaland Public Service Commission",
  [ExamType.SikkimPSC]: "Sikkim Public Service Commission",
  [ExamType.TripuraPSC]: "Tripura Public Service Commission",
  [ExamType.GoaPSC]: "Goa Public Service Commission",
  [ExamType.HaryanaPSC]: "Haryana Public Service Commission",
  [ExamType.MHTCET]: "Maharashtra engineering & pharmacy entrance",
  [ExamType.WBJEE]: "West Bengal Joint Entrance Examination",
  [ExamType.KCET]: "Karnataka Common Entrance Test",
  [ExamType.KEAM]: "Kerala Engineering Architecture Medical exam",
  [ExamType.GUJCET]: "Gujarat Common Entrance Test",
  [ExamType.APEAMCET]: "AP Engineering & Medical combined entrance",
  [ExamType.TSEAMCET]: "Telangana Engineering & Medical entrance",
  [ExamType.OJEE]: "Odisha Joint Entrance Examination",
  [ExamType.TNEA]: "Tamil Nadu Engineering Admissions",
  [ExamType.UPSEE]: "Uttar Pradesh State Entrance Exam",
  [ExamType.JCECE]: "Jharkhand Combined Entrance Competitive Exam",
  [ExamType.BCECE]: "Bihar Combined Entrance Competitive Exam",
  [ExamType.CGPET]: "Chhattisgarh Pre Engineering Test",
  [ExamType.MPPET]: "Madhya Pradesh Pre Engineering Test",
  [ExamType.HPCET]: "Himachal Pradesh CET for engineering",
  [ExamType.JKCET]: "J&K Common Entrance Test",
  [ExamType.GCET]: "Goa Common Entrance Test",
  [ExamType.AssamCEE]: "Assam Combined Entrance Examination",
  [ExamType.HaryanaHSTES]: "Haryana State Technical Education entrance",
  [ExamType.MaharashtraBoard]: "Maharashtra HSC & SSC board exams",
  [ExamType.CBSEBoard]: "Central Board of Secondary Education",
  [ExamType.ICSEBoard]: "Indian Certificate of Secondary Education",
  [ExamType.StateBoardsClass10]: "All state board Class 10 exams",
  [ExamType.StateBoardsClass12]: "All state board Class 12 exams",
};

// Only exam groups (groups 0-3), not course groups
const EXAM_ONLY_GROUPS = EXAM_TYPE_GROUPS.slice(0, 4);

const GROUP_ICONS = [
  <Landmark className="w-5 h-5" key="national" />,
  <ClipboardList className="w-5 h-5" key="psc" />,
  <FlaskConical className="w-5 h-5" key="eng" />,
  <BookOpen className="w-5 h-5" key="board" />,
];

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function ExamCardSkeleton() {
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

// ─── Exam Card ────────────────────────────────────────────────────────────────

function ExamCard({
  examType,
  noteCount,
  countsLoading,
}: {
  examType: ExamType;
  noteCount: number | undefined;
  countsLoading: boolean;
}) {
  const label = EXAM_TYPE_LABELS[examType];
  const colorClass = EXAM_TYPE_COLORS[examType];
  const description = EXAM_DESCRIPTIONS[examType] ?? "Study notes & resources";

  return (
    <div
      className="group rounded-xl border border-border bg-card p-4 flex flex-col gap-2.5 shadow-subtle hover:shadow-md hover:border-primary/30 transition-all duration-200"
      data-ocid={`exam-card-${examType}`}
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
      <Link to="/exam/$examType" params={{ examType }}>
        <Button
          variant="outline"
          size="sm"
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-200 h-8 text-xs"
          data-ocid={`exam-card-browse-${examType}`}
        >
          Browse Notes
          <ArrowRight className="ml-1.5 h-3 w-3" />
        </Button>
      </Link>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function ExamsPage() {
  const { actor, isLoading: actorLoading } = useBackend();
  const [search, setSearch] = useState("");

  const allExamTypes = useMemo(
    () => EXAM_ONLY_GROUPS.flatMap((g) => g.types),
    [],
  );

  const { data: noteCounts, isLoading: countsLoading } = useQuery<
    Record<string, number>
  >({
    queryKey: ["exam-note-counts"],
    queryFn: async () => {
      if (!actor) return {};
      const entries = await Promise.all(
        allExamTypes.map(async (et) => {
          const notes = await actor.listNotes({ examType: et as ExamType });
          return [et as string, notes.length] as [string, number];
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
    if (!search.trim()) return EXAM_ONLY_GROUPS;
    const q = search.toLowerCase();
    return EXAM_ONLY_GROUPS.map((group) => ({
      ...group,
      types: group.types.filter(
        (et) =>
          EXAM_TYPE_LABELS[et].toLowerCase().includes(q) ||
          (EXAM_DESCRIPTIONS[et] ?? "").toLowerCase().includes(q),
      ),
    })).filter((g) => g.types.length > 0);
  }, [search]);

  return (
    <div className="space-y-6 pb-10" data-ocid="exams-page">
      {/* Page Header */}
      <div className="bg-card border border-border rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="h-12 w-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center flex-shrink-0">
            <FlaskConical className="h-6 w-6 text-secondary" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-bold text-foreground leading-tight">
              Competitive Exams
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Notes for national exams, state PSC, engineering &amp; board exams
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2">
            <ClipboardList className="h-3.5 w-3.5" />
            <span>{allExamTypes.length} exams</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{countsLoading ? "…" : totalNotes} notes</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative" data-ocid="exams-search-input">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search exams by name or description…"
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
            No exams match your search
          </h2>
          <p className="text-sm text-muted-foreground mb-5 max-w-sm">
            No results for &ldquo;{search}&rdquo;. Try a different name.
          </p>
          <Button variant="outline" onClick={() => setSearch("")}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Grouped Exam Sections */}
      {filteredGroups.map((group, groupIdx) => (
        <section key={group.label} data-ocid={`exam-group-${groupIdx}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
              {GROUP_ICONS[groupIdx] ?? <BookOpen className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="font-display font-bold text-foreground text-lg leading-tight flex items-center gap-2">
                <span>{group.icon}</span>
                {group.label}
                <Badge variant="outline" className="text-xs font-normal">
                  {group.types.length} exams
                </Badge>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {actorLoading
              ? group.types
                  .slice(0, 4)
                  .map((et) => <ExamCardSkeleton key={`skel-${et}`} />)
              : group.types.map((et) => (
                  <ExamCard
                    key={et}
                    examType={et}
                    noteCount={noteCounts?.[et as string]}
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
            <div className="w-9 h-9 rounded-xl bg-secondary/10 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">
                Don&apos;t see notes for your exam?
              </p>
              <p className="text-xs text-muted-foreground">
                Be the first to upload study notes and earn ₹9–₹99 per sale.
              </p>
            </div>
          </div>
          <Link to="/seller-dashboard" className="shrink-0">
            <Button
              size="sm"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              data-ocid="exams-sell-cta"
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
