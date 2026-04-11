import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/use-backend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  ChevronDown,
  FlaskConical,
  Gift,
  GraduationCap,
  Lock,
  LogIn,
  LogOut,
  Moon,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sun,
  User,
  Wallet,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useState } from "react";
import { NotificationsPanel } from "./NotificationsPanel";
import { MobileSidebar } from "./Sidebar";

interface HeaderProps {
  isAdmin?: boolean;
}

const NAV_LINKS = [
  {
    to: "/marketplace",
    label: "Marketplace",
    icon: ShoppingBag,
    ocid: "header-nav-marketplace",
  },
  {
    to: "/exams",
    label: "Exams",
    icon: FlaskConical,
    ocid: "header-nav-exams",
  },
  {
    to: "/courses",
    label: "Courses",
    icon: GraduationCap,
    ocid: "header-nav-courses",
  },
  {
    to: "/college-notes",
    label: "College Notes",
    icon: BookOpen,
    ocid: "header-nav-college-notes",
  },
] as const;

export function Header({ isAdmin = false }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const { identity, login, clear } = useInternetIdentity();
  const { actor: rawActor } = useBackend();
  const actor = rawActor as
    | (typeof rawActor & {
        getMyUnreadCount: () => Promise<bigint>;
      })
    | null;
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [searchValue, setSearchValue] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll shadow / blur effect
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isAuthenticated = !!identity;
  const principalShort = identity
    ? `${identity.getPrincipal().toText().slice(0, 8)}...`
    : "";

  const { data: wallet, isLoading: walletLoading } = useQuery({
    queryKey: ["wallet-header"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyWallet();
    },
    enabled: !!actor && isAuthenticated,
    refetchInterval: 30_000,
  });

  const { data: unreadCount = 0 } = useQuery<number>({
    queryKey: ["notif-unread-count"],
    queryFn: async () => {
      if (!actor) return 0;
      const count = await actor.getMyUnreadCount();
      return Number(count);
    },
    enabled: !!actor && isAuthenticated,
    refetchInterval: 30_000,
  });

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate({ to: "/marketplace", search: { q: searchValue.trim() } });
    }
  }

  const closeNotif = useCallback(() => setNotifOpen(false), []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border transition-all duration-300 ${
        scrolled
          ? "bg-card/90 backdrop-blur-md shadow-card"
          : "bg-card shadow-subtle"
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Mobile hamburger */}
        <MobileSidebar isAdmin={isAdmin} />

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 transition-smooth hover:opacity-80"
          data-ocid="header-logo"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-foreground hidden sm:block">
            Notes<span className="hero-gradient-text">4study</span>
          </span>
        </Link>

        {/* Nav links (desktop) */}
        <nav className="hidden lg:flex items-center gap-0.5 ml-2">
          {NAV_LINKS.map(({ to, label, icon: Icon, ocid }) => {
            const isActive = currentPath === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                  isActive
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground/70 hover:text-primary hover:bg-primary/8"
                }`}
                data-ocid={ocid}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex-1 max-w-md hidden md:flex items-center gap-2 ml-auto"
        >
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search subjects, topics, or notes..."
              className="pl-9 bg-background border-input"
              data-ocid="header-search"
            />
          </div>
        </form>

        {/* Right actions */}
        <div className="ml-auto lg:ml-2 flex items-center gap-2">
          {/* Security Badge */}
          <div
            className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400 text-xs font-medium select-none"
            title="This site is protected with 256-bit SSL encryption"
          >
            <ShieldCheck className="w-3 h-3 shrink-0" />
            <span>Secure</span>
            <Lock className="w-2.5 h-2.5 shrink-0" />
          </div>

          {/* Dark mode toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="text-muted-foreground hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>

          {isAuthenticated ? (
            <>
              {/* Refer & Earn CTA — highlighted accent button */}
              <Link
                to="/referral"
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-smooth"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.45 0.22 265) 0%, oklch(0.50 0.20 315) 100%)",
                  color: "white",
                }}
                data-ocid="header-refer-earn-btn"
              >
                <Gift className="w-3.5 h-3.5 shrink-0" />
                Refer &amp; Earn ₹10
              </Link>

              {/* Prominent Wallet button in nav bar */}
              <Link
                to="/wallet"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-primary/8 hover:border-primary/40 hover:text-primary transition-smooth text-sm font-medium text-foreground/80"
                data-ocid="header-wallet-btn"
              >
                <Wallet className="w-3.5 h-3.5 text-accent shrink-0" />
                {walletLoading ? (
                  <Skeleton className="h-3.5 w-12" />
                ) : (
                  <span className="font-mono font-semibold">
                    ₹{Number(wallet?.balance ?? 0)}
                  </span>
                )}
              </Link>

              {/* Notifications Bell */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative text-muted-foreground hover:text-foreground"
                  onClick={() => setNotifOpen((v) => !v)}
                  aria-label={
                    unreadCount > 0
                      ? `${unreadCount} unread notifications`
                      : "Notifications"
                  }
                  data-ocid="header-notifications-btn"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span
                      className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-0.5 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center leading-none"
                      aria-hidden="true"
                    >
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}
                </Button>
                <NotificationsPanel open={notifOpen} onClose={closeNotif} />
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 px-2"
                    data-ocid="header-user-menu"
                  >
                    <Avatar className="w-7 h-7">
                      <AvatarFallback className="bg-primary/15 text-primary text-xs font-bold">
                        {principalShort.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:block text-sm font-medium max-w-20 truncate">
                      {principalShort}
                    </span>
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuItem asChild>
                    <Link
                      to="/my-notes"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <User className="w-4 h-4" />
                      My Notes
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      to="/seller-dashboard"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      Seller Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      to="/wallet"
                      className="flex items-center gap-2 cursor-pointer"
                      data-ocid="header-wallet-link"
                    >
                      <Wallet className="w-4 h-4" />
                      My Wallet
                      {!walletLoading && wallet && (
                        <span className="ml-auto font-mono text-xs font-semibold text-accent">
                          ₹{Number(wallet.balance)}
                        </span>
                      )}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      to="/referral"
                      className="flex items-center gap-2 cursor-pointer text-primary font-semibold"
                      data-ocid="header-referral-link"
                    >
                      <Gift className="w-4 h-4 text-primary" />
                      Refer &amp; Earn ₹10
                      <span className="ml-auto text-xs bg-primary/10 text-primary rounded-full px-1.5 py-0.5 font-bold">
                        ₹10
                      </span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => clear()}
                    className="text-destructive cursor-pointer"
                    data-ocid="header-logout"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => login()}
                className="hidden sm:flex"
                data-ocid="header-login"
              >
                <LogIn className="w-4 h-4 mr-1.5" />
                Sign In
              </Button>
              <Button
                size="sm"
                onClick={() => login()}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                data-ocid="header-signup"
              >
                Get Started
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search notes..."
            className="pl-9 bg-background border-input"
            data-ocid="header-search-mobile"
          />
        </form>
      </div>

      {/* Mobile nav links row */}
      <div className="md:hidden lg:hidden px-4 pb-2 flex gap-1 overflow-x-auto scrollbar-none">
        {NAV_LINKS.map(({ to, label, ocid }) => (
          <Link
            key={to}
            to={to}
            className="flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border border-border text-foreground/70 hover:text-primary hover:bg-primary/8 hover:border-primary/30 transition-smooth"
            data-ocid={`mobile-${ocid}`}
          >
            {label}
          </Link>
        ))}
        {/* Mobile wallet + notifications */}
        {isAuthenticated && (
          <>
            <Link
              to="/referral"
              className="flex-shrink-0 flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full text-white transition-smooth"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.45 0.22 265) 0%, oklch(0.50 0.20 315) 100%)",
              }}
              data-ocid="mobile-refer-earn-btn"
            >
              <Gift className="w-3 h-3" />
              Earn ₹10
            </Link>
            <Link
              to="/wallet"
              className="flex-shrink-0 flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border border-accent/40 bg-accent/8 text-accent hover:bg-accent/15 transition-smooth"
              data-ocid="mobile-wallet-btn"
            >
              <Wallet className="w-3 h-3" />
              {walletLoading ? "…" : `₹${Number(wallet?.balance ?? 0)}`}
            </Link>
            <button
              type="button"
              className="flex-shrink-0 relative flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border border-border text-foreground/70 hover:text-primary hover:bg-primary/8 hover:border-primary/30 transition-smooth"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifications"
              data-ocid="mobile-notifications-btn"
            >
              <Bell className="w-3 h-3" />
              {unreadCount > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-0.5 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center leading-none">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              ) : null}
              Alerts
            </button>
          </>
        )}
      </div>
    </header>
  );
}
