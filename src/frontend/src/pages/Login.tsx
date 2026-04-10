import { Button } from "@/components/ui/button";
import { useBackend } from "@/hooks/use-backend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, Globe, Lock, ShieldCheck, Star, Zap } from "lucide-react";
import { useEffect } from "react";

const FEATURES = [
  {
    icon: ShieldCheck,
    text: "Secure Internet Identity login — no passwords needed",
  },
  { icon: Zap, text: "Access purchased notes instantly after payment" },
  { icon: Globe, text: "Available on any device, anywhere" },
];

const TRUST_BADGES = [
  { icon: Star, label: "4.9★ Rating", sub: "500+ students" },
  { icon: Lock, label: "Secure Login", sub: "Internet Identity" },
  { icon: ShieldCheck, label: "Safe Payments", sub: "Stripe protected" },
];

export function LoginPage() {
  const { login, loginStatus, identity } = useInternetIdentity();
  const { actor, isLoading: actorLoading } = useBackend();
  const navigate = useNavigate();

  const isLoggingIn = loginStatus === "logging-in";
  const isAuthenticated = !!identity;

  // Once authenticated, check if user has a role (existing user) or not (new user)
  const { data: userRole, isLoading: roleLoading } = useQuery({
    queryKey: ["callerUserRole"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserRole();
    },
    enabled: isAuthenticated && !!actor && !actorLoading,
    retry: false,
  });

  useEffect(() => {
    if (!isAuthenticated || roleLoading || actorLoading) return;
    // guest = no profile set up yet → register
    // user or admin = existing → marketplace
    if (userRole === "guest") {
      navigate({ to: "/register" });
    } else if (userRole) {
      navigate({ to: "/marketplace" });
    }
  }, [isAuthenticated, userRole, roleLoading, actorLoading, navigate]);

  return (
    <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-16 bg-muted/20">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-elevated">
          {/* Logo + heading */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-primary mx-auto flex items-center justify-center mb-4 shadow-md">
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-display font-bold text-foreground">
              Welcome to <span className="text-primary">Notes</span>
              <span className="text-accent">4</span>
              <span className="text-primary">Study</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              India's trusted marketplace for high-quality study notes. Buy and
              sell notes for JEE, NEET, GATE, UPSC &amp; more.
            </p>
          </div>

          {/* Trust signals row */}
          <div className="grid grid-cols-3 gap-2 mb-8">
            {TRUST_BADGES.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 bg-muted/40 rounded-xl p-2.5 text-center"
              >
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold text-foreground leading-tight">
                  {label}
                </span>
                <span className="text-[10px] text-muted-foreground leading-tight">
                  {sub}
                </span>
              </div>
            ))}
          </div>

          {/* Secure login badge */}
          <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 mb-6">
            <Lock className="w-4 h-4 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-primary">
                Secure Login via Internet Identity
              </p>
              <p className="text-[10px] text-muted-foreground">
                No passwords. Your private key never leaves your device.
              </p>
            </div>
          </div>

          {/* Features list */}
          <ul className="space-y-2.5 mb-8">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <li key={feat.text} className="flex items-start gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-secondary/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3 h-3 text-secondary" />
                  </div>
                  <span className="text-foreground/80">{feat.text}</span>
                </li>
              );
            })}
          </ul>

          {/* Login button */}
          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-12 text-base shadow-md"
            size="lg"
            onClick={() => login()}
            disabled={
              isLoggingIn || (isAuthenticated && (roleLoading || actorLoading))
            }
            data-ocid="login-with-ii"
          >
            {isLoggingIn || (isAuthenticated && (roleLoading || actorLoading))
              ? "Connecting..."
              : "Sign in with Internet Identity"}
          </Button>

          <p className="text-center text-xs text-muted-foreground mt-4">
            New here?{" "}
            <Link
              to="/register"
              className="text-primary font-medium hover:underline"
              data-ocid="login-register-link"
            >
              Create your account
            </Link>
          </p>

          <p className="text-center text-[10px] text-muted-foreground mt-3">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
