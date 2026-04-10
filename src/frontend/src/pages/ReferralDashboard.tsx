import type { ReferralStats } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/use-backend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  CheckCheck,
  Copy,
  Gift,
  IndianRupee,
  Link2,
  Lock,
  MessageCircle,
  PartyPopper,
  Share2,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

function formatDate(ts: bigint) {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function ReferralSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-64 w-full rounded-2xl" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {["sk1", "sk2", "sk3"].map((k) => (
          <Skeleton key={k} className="h-28 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-40 rounded-xl" />
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Share your code",
    desc: "Copy your unique referral link or code and share it with friends.",
  },
  {
    step: "2",
    title: "Friend signs up",
    desc: "Your friend registers on Notes4study using your invite link.",
  },
  {
    step: "3",
    title: "You earn ₹10",
    desc: "Once approved by admin, ₹10 is credited to your wallet automatically.",
  },
];

export function ReferralDashboardPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { actor, isLoading: actorLoading } = useBackend();
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Check for success banner via URL params
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const search = useSearch({ strict: false }) as Record<string, string>;
  const showSuccessBanner = search?.bonus === "credited";

  useEffect(() => {
    if (!identity && !actorLoading) {
      navigate({ to: "/login" });
    }
  }, [identity, actorLoading, navigate]);

  const { data: stats, isLoading } = useQuery<ReferralStats>({
    queryKey: ["referralStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Not ready");
      return actor.getMyReferralStats();
    },
    enabled: !!actor && !actorLoading,
  });

  // Build canonical invite link using current domain + referral code
  const inviteLink = stats?.referralCode
    ? `${window.location.origin}/register?ref=${stats.referralCode}`
    : (stats?.inviteLink ?? "");

  function handleCopyCode() {
    if (!stats?.referralCode) return;
    navigator.clipboard.writeText(stats.referralCode).then(() => {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    });
  }

  function handleCopyLink() {
    if (!inviteLink) return;
    navigator.clipboard.writeText(inviteLink).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  }

  function handleWhatsApp() {
    if (!inviteLink) return;
    const msg = encodeURIComponent(
      `📚 Join Notes4study and get study notes for just ₹9–₹79!\n\nSign up with my invite link and start learning today:\n${inviteLink}`,
    );
    window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
  }

  if (!identity) return null;
  if (isLoading || actorLoading)
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <ReferralSkeleton />
      </div>
    );

  const totalBonus = stats ? Number(stats.totalBonusEarned) : 0;
  const totalReferrals = stats ? Number(stats.totalReferrals) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Success Banner */}
      {showSuccessBanner && (
        <div
          className="flex items-center gap-3 rounded-xl px-5 py-4 text-white font-medium shadow-md"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.45 0.2 150) 0%, oklch(0.50 0.18 170) 100%)",
          }}
          data-ocid="referral-success-banner"
        >
          <PartyPopper className="w-5 h-5 shrink-0" />
          <span>Referral bonus credited to your wallet!</span>
        </div>
      )}

      {/* Hero Gradient Card */}
      <div
        className="relative rounded-2xl overflow-hidden p-8 text-white shadow-lg"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.45 0.22 265) 0%, oklch(0.38 0.24 290) 55%, oklch(0.50 0.20 315) 100%)",
        }}
        data-ocid="referral-hero-card"
      >
        {/* Decorative circles */}
        <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -top-4 -right-4 w-36 h-36 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full border border-white/10 pointer-events-none" />

        <div className="relative">
          {/* Reward badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Gift className="w-4 h-4" />
            Earn ₹10 per successful referral
          </div>

          <h1 className="text-3xl font-display font-bold mb-2 leading-tight">
            Invite Friends,
            <br />
            Earn Wallet Credits
          </h1>
          <p className="text-white/70 text-sm mb-7 max-w-md">
            Share your unique code with friends and classmates. When they sign
            up using your link, you both benefit.
          </p>

          {/* Referral Code */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 mb-3">
            <p className="text-white/60 text-xs font-medium uppercase tracking-widest mb-2">
              Your Referral Code
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <code className="text-2xl font-mono font-bold tracking-[0.2em] text-white">
                {stats?.referralCode ?? "—"}
              </code>
              <Button
                size="sm"
                onClick={handleCopyCode}
                className="bg-white/20 hover:bg-white/30 text-white border border-white/30 gap-1.5 transition-smooth"
                data-ocid="referral-copy-code-btn"
              >
                {copiedCode ? (
                  <>
                    <CheckCheck className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Code
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Invite Link */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
            <p className="text-white/60 text-xs font-medium uppercase tracking-widest mb-2">
              Your Invite Link
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-white/80 text-xs flex-1 min-w-0 truncate flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 shrink-0 text-white/50" />
                <span className="truncate">{inviteLink || "—"}</span>
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  onClick={handleCopyLink}
                  className="bg-white/20 hover:bg-white/30 text-white border border-white/30 gap-1.5 transition-smooth"
                  data-ocid="referral-copy-link-btn"
                >
                  {copiedLink ? (
                    <>
                      <CheckCheck className="w-3.5 h-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Link
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  onClick={handleWhatsApp}
                  className="bg-[#25D366]/80 hover:bg-[#25D366] text-white border border-[#25D366]/50 gap-1.5 transition-smooth"
                  data-ocid="referral-whatsapp-btn"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-border" data-ocid="referral-stat-referrals">
          <CardContent className="pt-5 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">
                  {totalReferrals}
                </p>
                <p className="text-xs text-muted-foreground">Total Referrals</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border" data-ocid="referral-stat-bonus">
          <CardContent className="pt-5 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <IndianRupee className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">
                  ₹{totalBonus.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-muted-foreground">
                  Total Bonus Earned
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border" data-ocid="referral-stat-per-referral">
          <CardContent className="pt-5 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Gift className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">
                  ₹10
                </p>
                <p className="text-xs text-muted-foreground">Per Referral</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* How It Works */}
      <Card className="border-border" data-ocid="referral-how-it-works">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Share2 className="w-4 h-4 text-primary" />
            How It Works
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div
                key={step}
                className="flex flex-col items-center text-center gap-3"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-display font-bold text-base shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.45 0.22 265), oklch(0.50 0.20 315))",
                  }}
                >
                  {step}
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground mb-1">
                    {title}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-5 bg-muted/40 rounded-lg px-4 py-2.5">
            Note: Referral bonuses are credited after admin approval. 5%
            platform fee applies.
          </p>
        </CardContent>
      </Card>

      {/* Recent Referrals */}
      <Card className="border-border" data-ocid="referral-recent-list">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="w-4 h-4 text-primary" />
            Recent Referrals
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!stats || stats.recentReferrals.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-14 text-center"
              data-ocid="referral-empty-state"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-3">
                <Lock className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-base font-semibold text-foreground">
                No referrals yet
              </p>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                Share your invite link with friends and classmates. You'll see
                them here once they join.
              </p>
              <div className="flex items-center gap-2 mt-5">
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={handleCopyLink}
                  data-ocid="referral-empty-copy-btn"
                >
                  {copiedLink ? (
                    <CheckCheck className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copiedLink ? "Link Copied!" : "Copy Invite Link"}
                </Button>
                <Button
                  className="gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white"
                  onClick={handleWhatsApp}
                  data-ocid="referral-empty-whatsapp-btn"
                >
                  <MessageCircle className="w-4 h-4" />
                  Share on WhatsApp
                </Button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto -mx-2">
              <table className="w-full text-sm min-w-[360px]">
                <thead>
                  <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wide">
                    <th className="py-2 px-3 text-left font-medium">Name</th>
                    <th className="py-2 px-3 text-left font-medium">Joined</th>
                    <th className="py-2 px-3 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentReferrals.map((ref, i) => (
                    <tr
                      key={`${ref.name}-${ref.joinDate}`}
                      className={`border-b border-border/50 hover:bg-muted/40 transition-colors ${
                        i % 2 === 0 ? "" : "bg-muted/20"
                      }`}
                      data-ocid={`referral-row-${i}`}
                    >
                      <td className="py-3 px-3 font-medium text-foreground">
                        {ref.name}
                      </td>
                      <td className="py-3 px-3 text-muted-foreground text-xs whitespace-nowrap">
                        {formatDate(ref.joinDate)}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <Badge className="bg-secondary/15 text-secondary border-secondary/25 text-xs">
                          Joined
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
