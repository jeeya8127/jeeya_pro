import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBackend } from "@/hooks/use-backend";
import { UserRole } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  Gift,
  GraduationCap,
  Loader2,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { type ComponentType, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";

type UiRole = "student" | "professor";

interface RoleOption {
  label: string;
  subtitle: string;
  icon: ComponentType<{ className?: string }>;
  description: string;
  benefits: string[];
  roleKey: UiRole;
  accentClass: string;
  selectedBg: string;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    label: "Student",
    subtitle: "Buyer",
    icon: GraduationCap,
    description:
      "Browse, purchase, and securely access study notes from top educators and peers.",
    benefits: [
      "Browse all notes across colleges & exams",
      "Purchase and access notes securely",
      "Notes from JEE, NEET, UPSC, GATE & more",
      "College-specific notes sections",
    ],
    roleKey: "student",
    accentClass: "text-primary",
    selectedBg: "border-primary bg-primary/5",
  },
  {
    label: "Professor / Educator",
    subtitle: "Seller",
    icon: BookOpen,
    description:
      "Upload and sell your study notes to thousands of students nationwide.",
    benefits: [
      "Upload and sell notes easily",
      "Earn ₹9–₹99 per note sold",
      "Manage your listings & track earnings",
      "Reach students across all colleges",
    ],
    roleKey: "professor",
    accentClass: "text-secondary",
    selectedBg: "border-secondary bg-secondary/5",
  },
];

export function RegisterPage() {
  const { identity } = useInternetIdentity();
  const { actor, isLoading: actorLoading } = useBackend();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [selectedRole, setSelectedRole] = useState<UiRole>("student");

  // Detect ?ref=CODE in URL on mount
  const [referralCode, setReferralCode] = useState<string | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) setReferralCode(ref);
  }, []);

  const { mutate: setupProfile, isPending } = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (!name.trim()) throw new Error("Please enter your name");
      await actor.assignCallerUserRole(identity!.getPrincipal(), UserRole.user);
      // Apply referral code after signup if present
      if (referralCode) {
        try {
          await actor.applyReferralCode(referralCode);
        } catch {
          // Non-fatal — don't block registration if referral fails
        }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerUserRole"] });
      const roleLabel = selectedRole === "student" ? "Student" : "Professor";
      toast.success(`Welcome to Notes4Study! Registered as ${roleLabel}.`);
      navigate({ to: "/marketplace" });
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      toast.error(msg);
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your full name");
      return;
    }
    setupProfile();
  };

  if (!identity && !actorLoading) {
    return (
      <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-16 bg-muted/20">
        <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-elevated text-center">
          <Lock className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-display font-bold text-foreground mb-2">
            Authentication Required
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            You need to sign in with Internet Identity before setting up your
            profile.
          </p>
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => navigate({ to: "/login" })}
          >
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-16 bg-muted/20">
      <div className="w-full max-w-xl">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-elevated">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 mx-auto flex items-center justify-center mb-4 shadow-md">
              <UserCheck className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Create Your Account
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              Join Notes4Study — buy or sell quality study notes in minutes.
            </p>
          </div>

          {/* Verified badge */}
          <div className="flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-xl px-4 py-3 mb-6">
            <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
            <p className="text-xs text-secondary font-medium">
              Your Internet Identity has been verified successfully
            </p>
          </div>

          {/* Referral banner */}
          {referralCode && (
            <div
              className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 mb-6"
              data-ocid="register-referral-banner"
            >
              <Gift className="w-4 h-4 text-primary shrink-0" />
              <p className="text-xs text-primary font-medium">
                🎉 You were invited! Sign up now to claim your welcome bonus.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role selection */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">
                I want to… <span className="text-destructive">*</span>
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROLE_OPTIONS.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.roleKey;
                  return (
                    <button
                      key={role.roleKey}
                      type="button"
                      onClick={() => setSelectedRole(role.roleKey)}
                      data-ocid={`register-role-${role.roleKey}`}
                      aria-pressed={isSelected}
                      className={`text-left p-4 rounded-xl border-2 transition-smooth ${
                        isSelected
                          ? role.selectedBg
                          : "border-border bg-background hover:border-primary/40 hover:bg-muted/30"
                      }`}
                    >
                      {/* Role header */}
                      <div className="flex items-start gap-3 mb-3">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? role.roleKey === "student"
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-secondary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-sm font-bold ${
                                isSelected
                                  ? role.accentClass
                                  : "text-foreground"
                              }`}
                            >
                              {role.label}
                            </span>
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                                isSelected
                                  ? role.roleKey === "student"
                                    ? "bg-primary/10 border-primary/30 text-primary"
                                    : "bg-secondary/10 border-secondary/30 text-secondary"
                                  : "bg-muted border-border text-muted-foreground"
                              }`}
                            >
                              {role.subtitle}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-snug mt-1">
                            {role.description}
                          </p>
                        </div>
                      </div>

                      {/* Benefits list */}
                      <ul className="space-y-1.5 border-t border-border/50 pt-3">
                        {role.benefits.map((b) => (
                          <li
                            key={b}
                            className="text-[11px] text-muted-foreground flex items-start gap-2"
                          >
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isSelected
                                  ? role.accentClass
                                  : "text-muted-foreground/40"
                              }`}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name input */}
            <div className="space-y-2">
              <Label
                htmlFor="fullname"
                className="text-sm font-semibold text-foreground"
              >
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fullname"
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11"
                autoComplete="name"
                data-ocid="register-name-input"
              />
            </div>

            {/* College / School affiliation (optional) */}
            <div className="space-y-2">
              <Label
                htmlFor="college"
                className="text-sm font-semibold text-foreground flex items-center gap-2"
              >
                <Building2 className="w-4 h-4 text-muted-foreground" />
                College / School Affiliation
                <span className="text-[11px] font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Input
                id="college"
                type="text"
                placeholder="e.g. IIT Delhi, St. Xavier's College, DPS Rohini…"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="h-11"
                autoComplete="organization"
                data-ocid="register-college-input"
              />
              <p className="text-[11px] text-muted-foreground">
                Helps students find notes specific to your institution.
              </p>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base font-semibold shadow-md"
              disabled={isPending || actorLoading || !name.trim()}
              data-ocid="register-submit"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Setting up profile…
                </>
              ) : (
                `Join as ${selectedRole === "student" ? "Student (Buyer)" : "Professor (Seller)"}`
              )}
            </Button>
          </form>

          <p className="text-center text-[10px] text-muted-foreground mt-4">
            By creating an account, you agree to our Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
