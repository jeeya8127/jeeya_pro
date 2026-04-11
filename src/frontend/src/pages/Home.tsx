import type { NotePublic } from "@/backend";
import { ExamBadge } from "@/components/ExamBadge";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { NoteCard } from "@/components/NoteCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useBackend } from "@/hooks/use-backend";
import type { CouponCodePublic } from "@/types";
import { ExamType } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  GraduationCap,
  IndianRupee,
  Lock,
  School,
  Search,
  ShieldCheck,
  Star,
  Tag,
  TrendingUp,
  Upload,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const TRUST_BADGES = [
  {
    icon: Users,
    value: "50,000+",
    label: "Students",
    sub: "Active learners",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: BookOpen,
    value: "10,000+",
    label: "Notes",
    sub: "Ready to study",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: ShieldCheck,
    value: "500+",
    label: "Verified Sellers",
    sub: "Quality assured",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Lock,
    value: "SSL",
    label: "Secure Payments",
    sub: "Bank-grade encryption",
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

const FEATURED_CATEGORIES = [
  {
    title: "Competitive Exams",
    description: "JEE, NEET, UPSC, GATE",
    link: "/exams",
    emoji: "🏆",
    gradient: "from-blue-600 to-indigo-600",
    ocid: "cat-exams",
  },
  {
    title: "College Courses",
    description: "BTech, MBA, BSc & more",
    link: "/courses",
    emoji: "🎓",
    gradient: "from-violet-600 to-purple-600",
    ocid: "cat-courses",
  },
  {
    title: "College Notes",
    description: "All colleges",
    link: "/college-notes",
    emoji: "🏫",
    gradient: "from-fuchsia-600 to-pink-600",
    ocid: "cat-college-notes",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: GraduationCap,
    title: "Create Account / Login",
    description: "Sign up with secure authentication — instant and free.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    step: "02",
    icon: Search,
    title: "Browse & Buy",
    description: "Find notes for your exam or course starting from ₹9 only.",
    color: "from-violet-500 to-purple-500",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Sell & Earn",
    description: "Upload your notes and earn 95% of every sale you make.",
    color: "from-fuchsia-500 to-pink-500",
  },
];

const ANIMATED_STATS = [
  { value: "50,000+", label: "Students", icon: Users },
  { value: "10,000+", label: "Notes", icon: BookOpen },
  { value: "₹1 Cr+", label: "Earned by Sellers", icon: IndianRupee },
  { value: "4.8★", label: "Average Rating", icon: Star },
];

const TESTIMONIALS = [
  {
    quote:
      "These UPSC notes saved me 3 months of preparation. The structured content is exactly what I needed.",
    name: "Priya S.",
    role: "UPSC Aspirant",
    stars: 5,
    avatar: "PS",
  },
  {
    quote:
      "JEE Organic Chemistry notes were a lifesaver! Detailed with solved examples. Totally worth ₹49.",
    name: "Rahul M.",
    role: "JEE Advanced Student",
    stars: 5,
    avatar: "RM",
  },
  {
    quote:
      "I uploaded my BTech notes and earned ₹4,000 in a month. The platform is super easy to use.",
    name: "Ananya K.",
    role: "BTech CSE, 3rd Year",
    stars: 5,
    avatar: "AK",
  },
];

const EXAM_CATEGORIES = [
  {
    type: ExamType.JEE,
    count: "1,200+",
    description: "Engineering entrance",
    emoji: "⚡",
    color: "from-blue-500/10 to-indigo-500/10 border-blue-200",
  },
  {
    type: ExamType.NEET,
    count: "980+",
    description: "Medical entrance",
    emoji: "🩺",
    color: "from-green-500/10 to-emerald-500/10 border-green-200",
  },
  {
    type: ExamType.GATE,
    count: "640+",
    description: "Graduate engineering",
    emoji: "🔬",
    color: "from-purple-500/10 to-violet-500/10 border-purple-200",
  },
  {
    type: ExamType.UPSC,
    count: "820+",
    description: "Civil services",
    emoji: "🏛️",
    color: "from-amber-500/10 to-orange-500/10 border-amber-200",
  },
  {
    type: ExamType.Boards,
    count: "1,500+",
    description: "Class 10 & 12",
    emoji: "📚",
    color: "from-rose-500/10 to-pink-500/10 border-rose-200",
  },
  {
    type: ExamType.International,
    count: "420+",
    description: "SAT, GRE & more",
    emoji: "🌍",
    color: "from-cyan-500/10 to-teal-500/10 border-cyan-200",
  },
];

const TOP_COURSES = [
  {
    type: ExamType.BTech,
    label: "BTech/BE",
    description: "All branches",
    emoji: "⚙️",
    color: "from-blue-500/10 to-indigo-500/10 border-blue-200",
  },
  {
    type: ExamType.BSc,
    label: "BSc",
    description: "Sciences & math",
    emoji: "🔬",
    color: "from-green-500/10 to-teal-500/10 border-green-200",
  },
  {
    type: ExamType.MBA,
    label: "MBA",
    description: "Business & mgmt",
    emoji: "💼",
    color: "from-amber-500/10 to-orange-500/10 border-amber-200",
  },
  {
    type: ExamType.MCom,
    label: "MCom",
    description: "Commerce & finance",
    emoji: "📊",
    color: "from-purple-500/10 to-violet-500/10 border-purple-200",
  },
  {
    type: ExamType.BCA,
    label: "BCA",
    description: "Computer applications",
    emoji: "💻",
    color: "from-cyan-500/10 to-sky-500/10 border-cyan-200",
  },
  {
    type: ExamType.BCom,
    label: "BCom",
    description: "Commerce & accounting",
    emoji: "📚",
    color: "from-rose-500/10 to-pink-500/10 border-rose-200",
  },
];

const MOCK_NOTES = [
  {
    id: "m1",
    title: "JEE Advanced – Organic Chemistry Complete",
    subject: "Chemistry",
    examType: ExamType.JEE,
    price: 49,
    sales: 312,
    seller: "Rahul S.",
    description:
      "Comprehensive handwritten notes covering all JEE Advanced topics with solved examples and reaction mechanisms.",
  },
  {
    id: "m2",
    title: "NEET Biology – Human Physiology Vol. 1",
    subject: "Biology",
    examType: ExamType.NEET,
    price: 39,
    sales: 278,
    seller: "Priya M.",
    description:
      "Detailed typed notes for Human Physiology. Includes diagrams, flowcharts and NCERT alignments.",
  },
  {
    id: "m3",
    title: "UPSC Polity – Indian Constitution Simplified",
    subject: "Political Science",
    examType: ExamType.UPSC,
    price: 79,
    sales: 189,
    seller: "Amit K.",
    description:
      "Structured notes for UPSC Prelims and Mains. Covers all Articles, Amendments and landmark judgements.",
  },
  {
    id: "m4",
    title: "GATE CS – Data Structures & Algorithms",
    subject: "Computer Science",
    examType: ExamType.GATE,
    price: 59,
    sales: 143,
    seller: "Shreya P.",
    description:
      "Algorithm analysis, tree traversals, sorting, hashing – everything for GATE CS preparation.",
  },
  {
    id: "m5",
    title: "Class 12 Maths – Calculus & Vectors",
    subject: "Mathematics",
    examType: ExamType.Boards,
    price: 29,
    sales: 421,
    seller: "Vikram T.",
    description:
      "CBSE-aligned notes with step-by-step solutions. Perfect for boards and JEE Mains.",
  },
  {
    id: "m6",
    title: "SAT Math – Complete Prep Guide 2024",
    subject: "Mathematics",
    examType: ExamType.International,
    price: 69,
    sales: 98,
    seller: "Ananya R.",
    description:
      "All SAT math topics with practice questions, tips and strategies for scoring 750+.",
  },
];

// ─── Scroll Animation Hook ───────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Top Coupons Section ─────────────────────────────────────────────────────

function CouponCard({ coupon }: { coupon: CouponCodePublic }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const expiryDate = coupon.expiryTimestamp
    ? new Date(Number(coupon.expiryTimestamp / 1_000_000n)).toLocaleDateString(
        "en-IN",
        { day: "numeric", month: "short", year: "numeric" },
      )
    : null;

  return (
    <div
      data-ocid={`coupon-card-${coupon.code}`}
      className="group relative rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-smooth overflow-hidden flex flex-col"
    >
      {/* Discount badge ribbon */}
      <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-black px-3 py-1 rounded-bl-xl rounded-tr-xl">
        {Number(coupon.discountPercent)}% OFF
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2 mt-1">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Tag className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-medium">
              Promo Code
            </p>
            <p className="text-base font-display font-black text-foreground tracking-widest uppercase truncate">
              {coupon.code}
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Save{" "}
          <strong className="text-primary">
            {Number(coupon.discountPercent)}%
          </strong>{" "}
          on your purchase
        </p>
        {expiryDate && (
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block shrink-0" />
            Expires {expiryDate}
          </p>
        )}
        <div className="text-xs text-muted-foreground">
          {Number(coupon.usedCount)} / {Number(coupon.maxUses)} uses
        </div>
      </div>
      <div className="px-4 pb-4 pt-2 border-t border-border/60">
        <button
          type="button"
          onClick={handleCopy}
          data-ocid={`coupon-copy-${coupon.code}`}
          className="w-full flex items-center justify-center gap-2 h-9 rounded-lg border border-primary/30 bg-primary/5 text-primary text-sm font-semibold hover:bg-primary/10 transition-smooth active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Code
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function TopCouponsSection() {
  const { actor, isLoading } = useBackend();
  const { data: coupons, isLoading: couponsLoading } = useQuery<
    CouponCodePublic[]
  >({
    queryKey: ["public-coupons"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        const all = await actor.listAllCoupons();
        const now = BigInt(Date.now()) * 1_000_000n;
        return all
          .filter(
            (c) =>
              c.isActive &&
              Number(c.usedCount) < Number(c.maxUses) &&
              (!c.expiryTimestamp || c.expiryTimestamp > now),
          )
          .slice(0, 6);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isLoading,
  });

  const activeCoupons = coupons ?? [];

  return (
    <section
      className="bg-muted/30 border-b border-border py-14 md:py-18"
      data-ocid="top-coupons-section"
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-3"
            >
              🎟️ Limited Offers
            </Badge>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
              Top Coupons &amp; Deals
            </h2>
            <p className="text-muted-foreground max-w-md">
              Use these promo codes at checkout for instant savings on your next
              purchase.
            </p>
          </div>
          <Link to="/marketplace">
            <Button
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/5 font-medium shrink-0"
              data-ocid="coupons-browse-btn"
            >
              Browse Notes <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </AnimatedSection>

        {couponsLoading || isLoading ? (
          <LoadingSkeleton variant="card" count={3} />
        ) : activeCoupons.length === 0 ? (
          <AnimatedSection>
            <div className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Tag className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-base font-semibold text-foreground">
                Check back soon for deals!
              </p>
              <p className="text-sm text-muted-foreground max-w-xs">
                New coupon codes are added regularly. Follow us to stay updated
                on the latest discounts.
              </p>
            </div>
          </AnimatedSection>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeCoupons.map((coupon, i) => (
              <AnimatedSection key={coupon.code} delay={i * 80}>
                <CouponCard coupon={coupon} />
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Featured Notes Section ──────────────────────────────────────────────────

function FeaturedNotesSection() {
  const { actor, isLoading } = useBackend();
  const { data: notes, isLoading: notesLoading } = useQuery<NotePublic[]>({
    queryKey: ["featured-notes"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.listNotes({});
      return results.slice(0, 6);
    },
    enabled: !!actor && !isLoading,
  });
  const loading = isLoading || notesLoading;

  return (
    <section className="bg-background py-14 md:py-20 border-b border-border">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-3"
            >
              ✨ Trending Now
            </Badge>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
              Featured Notes
            </h2>
            <p className="text-muted-foreground max-w-md">
              Top-rated study materials chosen by our editorial team this week.
            </p>
          </div>
          <Link to="/marketplace">
            <Button
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/5 font-medium"
              data-ocid="home-view-all-notes"
            >
              View All Notes <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </AnimatedSection>
        {loading ? (
          <LoadingSkeleton variant="card" count={6} />
        ) : notes && notes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {notes.map((note, i) => (
              <AnimatedSection key={note.id.toString()} delay={i * 80}>
                <NoteCard note={note} />
              </AnimatedSection>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MOCK_NOTES.map((mock, i) => (
              <AnimatedSection key={mock.id} delay={i * 80}>
                <MockNoteCard {...mock} />
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function MockNoteCard({
  id,
  title,
  subject,
  examType,
  price,
  sales,
  seller,
  description,
}: (typeof MOCK_NOTES)[0]) {
  return (
    <article
      data-ocid={`mock-note-card-${id}`}
      className="group relative rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card transition-smooth hover:-translate-y-0.5 flex flex-col overflow-hidden"
    >
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <ExamBadge examType={examType} />
          <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium">
            {subject}
          </span>
        </div>
        <h3 className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-smooth">
          {title}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {description}
        </p>
        <div className="flex items-center gap-2 mt-auto pt-1">
          <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center">
            <BookOpen className="w-3 h-3 text-primary" />
          </div>
          <span className="text-xs text-blue-600 dark:text-blue-400">
            {seller}
          </span>
          <span className="text-xs text-muted-foreground ml-auto">
            {sales} sold
          </span>
        </div>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i <= 4 ? "fill-accent text-accent" : "text-muted-foreground"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({sales})</span>
        </div>
      </div>
      <div className="px-4 pb-4 pt-2 border-t border-border/60 flex items-center justify-between gap-2">
        <span className="text-xl font-display font-bold text-foreground">
          ₹{price}
        </span>
        <div className="flex items-center gap-2">
          <Link to="/marketplace">
            <Button variant="outline" size="sm" className="h-8 px-2.5 text-xs">
              Details
            </Button>
          </Link>
          <Link to="/marketplace">
            <Button
              size="sm"
              className="h-8 px-2.5 text-xs bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Buy ₹{price}
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function HomeFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-black text-xl text-foreground">
                Notes4study
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed mb-4">
              India's #1 marketplace for study notes. Buy and sell high-quality
              notes for every exam and course.
            </p>
            <p className="text-xs text-muted-foreground">
              📧{" "}
              <a
                href="mailto:notes4study02@gmail.com"
                className="hover:text-primary transition-smooth"
              >
                notes4study02@gmail.com
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-foreground text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Marketplace", to: "/marketplace" },
                { label: "Exams", to: "/exams" },
                { label: "Courses", to: "/courses" },
                { label: "College Notes", to: "/college-notes" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sell */}
          <div>
            <h4 className="font-display font-bold text-foreground text-sm mb-4">
              Sell
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Upload Notes", to: "/seller-dashboard" },
                { label: "Seller Dashboard", to: "/seller-dashboard" },
                { label: "Earnings", to: "/seller-dashboard" },
                { label: "Referral Program", to: "/referral" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-bold text-foreground text-sm mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Terms & Conditions", to: "/terms" },
                { label: "Privacy Policy", to: "/privacy" },
                { label: "Refund Policy", to: "/refund" },
                { label: "How It Works", to: "/how-it-works" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} Notes4study. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" /> Secure
              Payments
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-primary" /> 256-bit SSL
              Encrypted
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400 text-xs font-semibold">
              <ShieldCheck className="w-3 h-3 shrink-0" />
              Site Verified &amp; Protected
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.35 0.22 265) 0%, oklch(0.28 0.2 290) 50%, oklch(0.22 0.18 310) 100%)",
        }}
      >
        {/* Decorative blobs */}
        <div
          className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "oklch(0.7 0.2 200)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: "oklch(0.7 0.18 320)" }}
        />

        <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 text-white/90 text-xs font-semibold mb-6 bg-white/10 backdrop-blur-sm"
                data-ocid="hero-badge"
              >
                <Zap className="w-3.5 h-3.5 text-yellow-300" />
                India's #1 Notes Marketplace
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white leading-[1.08] mb-5 tracking-tight">
                India's #1{" "}
                <span className="relative inline-block">
                  Notes
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    viewBox="0 0 200 8"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 5.5C40 2 80 1 100 2C120 3 160 5 199 5.5"
                      stroke="#fbbf24"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Marketplace
              </h1>

              <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-xl">
                Buy, sell, and access study notes for every exam, course, and
                college in India. Trusted by{" "}
                <strong className="text-white">50,000+ students</strong>.
                Starting at just ₹9.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <Link to="/marketplace" data-ocid="hero-browse-cta">
                  <Button
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90 font-bold shadow-elevated px-7 h-12 transition-smooth"
                  >
                    Browse Notes <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/register" data-ocid="hero-sell-cta">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10 font-semibold px-7 h-12"
                  >
                    Sell Your Notes
                  </Button>
                </Link>
              </div>

              {/* Stats row */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
                data-ocid="hero-stats-row"
              >
                {[
                  { value: "50,000+", label: "Students" },
                  { value: "10,000+", label: "Notes" },
                  { value: "₹9", label: "Starting Price" },
                  { value: "500+", label: "Verified Sellers" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col items-center text-center px-3 py-2 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm"
                  >
                    <span className="text-base font-display font-black text-white leading-tight">
                      {s.value}
                    </span>
                    <span className="text-xs text-white/70">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Trust mini-row */}
              <div className="flex items-center gap-4 flex-wrap">
                {[
                  { icon: CheckCircle2, text: "Secure SSL Payments" },
                  { icon: CheckCircle2, text: "Verified Sellers" },
                  { icon: CheckCircle2, text: "Instant Access" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-1.5 text-xs text-white/70"
                  >
                    <Icon className="w-3.5 h-3.5 text-green-300" />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Hero image + floating cards */}
            <div className="hidden lg:flex justify-end items-center">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-3xl blur-2xl scale-110 opacity-40"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.6 0.18 265), oklch(0.6 0.15 320))",
                  }}
                />
                <img
                  src="/assets/generated/hero-students-marketplace.dim_900x560.png"
                  alt="Students studying with Notes4study"
                  className="relative w-full max-w-lg rounded-3xl shadow-elevated"
                />
                {/* Floating rating badge */}
                <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-elevated px-4 py-3 flex items-center gap-3 border border-border backdrop-blur-sm">
                  <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-display font-bold text-foreground">
                      4.8 / 5
                    </p>
                    <p className="text-xs text-muted-foreground">
                      10,000+ students
                    </p>
                  </div>
                </div>
                {/* Floating price badge */}
                <div className="absolute -top-4 -right-4 bg-card rounded-xl shadow-elevated px-4 py-3 border border-border">
                  <p className="text-sm font-display font-bold text-foreground">
                    ₹9 – ₹79
                  </p>
                  <p className="text-xs text-muted-foreground">per subject</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BADGES ── */}
      <section
        className="bg-card border-b border-border"
        data-ocid="trust-badges"
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_BADGES.map((badge, i) => {
              const Icon = badge.icon;
              return (
                <AnimatedSection key={badge.label} delay={i * 80}>
                  <div
                    className="flex flex-col items-center text-center gap-3 p-4 rounded-2xl hover:bg-muted/30 transition-smooth"
                    data-ocid={`trust-badge-${badge.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl ${badge.bg} flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 ${badge.color}`} />
                    </div>
                    <div>
                      <p className="text-xl font-display font-black text-foreground">
                        {badge.value}
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {badge.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {badge.sub}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED CATEGORIES ── */}
      <section className="bg-muted/30 border-b border-border py-14 md:py-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-10">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-3"
            >
              📂 Browse by Category
            </Badge>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
              Find Notes for Your Need
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Explore our top categories — competitive exams, college courses,
              and institution-specific notes.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {FEATURED_CATEGORIES.map((cat, i) => (
              <AnimatedSection key={cat.title} delay={i * 100}>
                <Link
                  to={cat.link as "/exams" | "/courses" | "/college-notes"}
                  data-ocid={cat.ocid}
                >
                  <div
                    className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.gradient} p-6 cursor-pointer transition-smooth hover:scale-105 hover:shadow-elevated`}
                  >
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-smooth rounded-2xl" />
                    <div className="relative flex flex-col gap-3">
                      <span className="text-4xl">{cat.emoji}</span>
                      <div>
                        <h3 className="font-display font-black text-white text-xl mb-1">
                          {cat.title}
                        </h3>
                        <p className="text-white/80 text-sm">
                          {cat.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-white/90 text-sm font-semibold mt-1">
                        Explore <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          {/* Exam sub-categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {EXAM_CATEGORIES.map((cat, i) => (
              <AnimatedSection key={cat.type} delay={i * 50}>
                <Link
                  to="/marketplace"
                  search={{ exam: cat.type }}
                  data-ocid={`home-exam-${cat.type.toLowerCase()}`}
                  className={`group flex flex-col items-center gap-2 p-4 rounded-2xl border bg-gradient-to-br ${cat.color} hover:shadow-card hover:scale-105 transition-smooth text-center block`}
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <ExamBadge examType={cat.type} className="text-xs" />
                  <p className="text-xs text-muted-foreground">{cat.count}</p>
                </Link>
              </AnimatedSection>
            ))}
            <AnimatedSection delay={EXAM_CATEGORIES.length * 50}>
              <Link
                to="/college-notes"
                data-ocid="home-exam-college-notes"
                className="group flex flex-col items-center gap-2 p-4 rounded-2xl border bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border-violet-200 hover:shadow-card hover:scale-105 transition-smooth text-center block"
              >
                <School className="w-7 h-7 text-violet-600" />
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold bg-violet-100 text-violet-700 border border-violet-200">
                  College
                </span>
                <p className="text-xs text-muted-foreground">500+ notes</p>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-background border-b border-border py-14 md:py-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-secondary border-secondary/30 mb-3"
            >
              ⚡ Simple & Easy
            </Badge>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Three simple steps to start buying or selling study notes.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((step, i) => {
              const Icon = step.icon;
              return (
                <AnimatedSection key={step.step} delay={i * 120}>
                  <div
                    className="relative flex flex-col gap-4 p-6 rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-smooth"
                    data-ocid={`how-step-${step.step}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-5xl font-display font-black text-muted-foreground/20 select-none leading-none">
                        {step.step}
                      </span>
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-foreground text-base mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    {i < HOW_IT_WORKS.length - 1 && (
                      <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground/30 z-10" />
                    )}
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ANIMATED STATS BANNER ── */}
      <section
        className="relative overflow-hidden py-14 md:py-18"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.38 0.2 265) 0%, oklch(0.32 0.18 290) 50%, oklch(0.26 0.17 310) 100%)",
        }}
        data-ocid="stats-banner"
      >
        <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl bg-white" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-10 blur-3xl bg-white" />
        <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              Trusted by Thousands Across India
            </h2>
            <p className="text-white/70">
              Real numbers from our growing community
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {ANIMATED_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <AnimatedSection key={stat.label} delay={i * 100}>
                  <div
                    className="flex flex-col items-center text-center gap-2 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 transition-smooth"
                    data-ocid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-2xl md:text-3xl font-display font-black text-white">
                      {stat.value}
                    </p>
                    <p className="text-sm text-white/70">{stat.label}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED NOTES ── */}
      <FeaturedNotesSection />

      {/* ── TOP COUPONS ── */}
      <TopCouponsSection />

      {/* ── BROWSE BY COURSE ── */}
      <section className="bg-muted/30 border-b border-border py-14 md:py-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="mb-10">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-3"
            >
              🎓 Browse by Program
            </Badge>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                  Popular College Courses
                </h2>
                <p className="text-muted-foreground max-w-lg">
                  Notes for UG and PG programs. Find resources for your course
                  and college.
                </p>
              </div>
              <Link to="/courses">
                <Button
                  variant="outline"
                  className="border-primary/30 text-primary hover:bg-primary/5 font-medium shrink-0"
                  data-ocid="home-view-all-courses"
                >
                  All Programs <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TOP_COURSES.map((course, i) => (
              <AnimatedSection key={course.type} delay={i * 60}>
                <Link
                  to="/course/$courseType"
                  params={{ courseType: course.type }}
                  data-ocid={`home-course-${course.type}`}
                  className={`group flex flex-col items-center gap-3 p-5 rounded-2xl border bg-gradient-to-br ${course.color} hover:shadow-card hover:scale-105 transition-smooth text-center block`}
                >
                  <span className="text-3xl">{course.emoji}</span>
                  <div>
                    <p className="text-sm font-display font-bold text-foreground">
                      {course.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {course.description}
                    </p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-background border-b border-border py-14 md:py-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-accent border-accent/30 mb-3"
            >
              💬 Student Reviews
            </Badge>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
              What Students Say
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real feedback from students who've used Notes4study to crack their
              exams.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 100}>
                <div
                  className="flex flex-col gap-4 p-6 rounded-2xl border border-border bg-card shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-smooth h-full"
                  data-ocid={`testimonial-${i}`}
                >
                  {/* Stars */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.stars }).map((_, si) => (
                      <Star
                        key={`star-${t.name}-${si}`}
                        className="w-4 h-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed flex-1">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3 pt-2 border-t border-border">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-white">
                        {t.avatar}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── REFERRAL PROMO ── */}
      <section className="bg-muted/30 border-b border-border py-12 md:py-16">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-card p-8 md:p-12 flex flex-col md:flex-row items-center gap-8"
              data-ocid="referral-promo"
            >
              <div
                className="absolute inset-0 pointer-events-none rounded-3xl"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.45 0.18 265 / 0.06) 0%, oklch(0.55 0.16 310 / 0.08) 100%)",
                }}
              />
              {/* Icon */}
              <div className="relative flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-elevated">
                <Gift className="w-9 h-9 text-white" />
              </div>
              {/* Copy */}
              <div className="relative flex-1 text-center md:text-left">
                <Badge
                  variant="outline"
                  className="text-primary border-primary/30 mb-2"
                >
                  🎁 Referral Program
                </Badge>
                <h2 className="text-2xl md:text-3xl font-display font-black text-foreground mb-2">
                  Refer a Friend, Earn{" "}
                  <span className="text-primary">₹10!</span>
                </h2>
                <p className="text-muted-foreground max-w-lg">
                  Share your unique invite link. When your friend signs up and
                  buys their first note, you both get ₹10 added to your wallets
                  — instantly!
                </p>
              </div>
              {/* CTA */}
              <div className="relative flex-shrink-0">
                <Link to="/referral" data-ocid="referral-cta">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-elevated px-8 h-12"
                  >
                    Get Your Link <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        className="relative overflow-hidden py-16 md:py-22"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.38 0.2 265) 0%, oklch(0.3 0.18 290) 50%, oklch(0.24 0.16 315) 100%)",
        }}
      >
        <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl bg-white" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-10 blur-3xl bg-white" />
        <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold mb-6">
              <Zap className="w-3.5 h-3.5 text-yellow-300" />
              Join 50,000+ students today
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-4 leading-tight">
              Ready to Study Smarter?
            </h2>
            <p className="text-white/75 mb-8 max-w-lg mx-auto text-lg leading-relaxed">
              Access thousands of quality notes for your exam. First note from
              ₹9. No subscription required.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/register" data-ocid="cta-signup-btn">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-bold shadow-elevated px-8 h-12"
                >
                  Sign Up Free <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 font-semibold px-8 h-12"
                  data-ocid="cta-browse-btn"
                >
                  Browse Notes First
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <HomeFooter />
    </div>
  );
}
