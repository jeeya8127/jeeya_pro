import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronRight,
  GraduationCap,
  LayoutGrid,
  Library,
  Menu,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Marketplace",
    to: "/marketplace",
    icon: <LayoutGrid className="w-4 h-4" />,
  },
  { label: "My Notes", to: "/my-notes", icon: <Library className="w-4 h-4" /> },
  {
    label: "Sell Notes",
    to: "/seller-dashboard",
    icon: <Upload className="w-4 h-4" />,
  },
  {
    label: "Admin",
    to: "/admin",
    icon: <ShieldCheck className="w-4 h-4" />,
    adminOnly: true,
  },
];

interface SidebarProps {
  isAdmin?: boolean;
  className?: string;
  onNavigate?: () => void;
}

function NavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate?: () => void;
}) {
  const isActive = pathname.startsWith(item.to);

  const isSellNotes = item.label === "Sell Notes";

  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      data-ocid={`sidebar-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
        "hover:bg-primary/8 hover:text-primary",
        isActive
          ? "bg-primary/12 text-primary font-semibold"
          : isSellNotes
            ? "text-blue-600 dark:text-blue-400"
            : "text-foreground/70",
      )}
    >
      <span
        className={cn(
          isActive
            ? "text-primary"
            : isSellNotes
              ? "text-blue-600 dark:text-blue-400"
              : "text-muted-foreground",
        )}
      >
        {item.icon}
      </span>
      <span>{item.label}</span>
      {isActive && <ChevronRight className="w-3 h-3 ml-auto text-primary" />}
    </Link>
  );
}

export function Sidebar({
  isAdmin = false,
  className,
  onNavigate,
}: SidebarProps) {
  const location = useLocation();
  const pathname = location.pathname;

  const visibleItems = NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin);
  const isCollegeSection = pathname.startsWith("/college-notes");

  return (
    <aside
      className={cn(
        "w-56 shrink-0 border-r border-border bg-card",
        "flex flex-col py-6 px-3",
        className,
      )}
    >
      <div className="mb-4 px-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Navigation
        </p>
      </div>
      <nav className="flex flex-col gap-1">
        {visibleItems.map((item) => (
          <NavLink
            key={item.to}
            item={item}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      {/* College Notes section */}
      <div className="mt-6 pt-5 border-t border-border">
        <div className="mb-2 px-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            College Notes
          </p>
        </div>
        <Link
          to="/college-notes"
          onClick={onNavigate}
          data-ocid="sidebar-nav-college-notes"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
            "hover:bg-primary/8 hover:text-primary",
            isCollegeSection
              ? "bg-primary/12 text-primary font-semibold"
              : "text-foreground/70",
          )}
        >
          <span
            className={cn(
              isCollegeSection ? "text-primary" : "text-muted-foreground",
            )}
          >
            <GraduationCap className="w-4 h-4" />
          </span>
          <span>Browse by College</span>
          {isCollegeSection && (
            <ChevronRight className="w-3 h-3 ml-auto text-primary" />
          )}
        </Link>
      </div>

      <div className="mt-auto pt-6 border-t border-border mx-3">
        <Link
          to="/marketplace"
          onClick={onNavigate}
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-smooth"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Browse all notes</span>
        </Link>
      </div>
    </aside>
  );
}

export function MobileSidebar({
  isAdmin = false,
  trigger,
}: {
  isAdmin?: boolean;
  trigger?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {trigger ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="appearance-none bg-transparent border-0 p-0"
        >
          {trigger}
        </button>
      ) : (
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          data-ocid="mobile-menu-trigger"
        >
          <Menu className="w-5 h-5" />
        </Button>
      )}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="px-5 py-4 border-b border-border">
            <SheetTitle className="flex items-center gap-2 font-display">
              <BookOpen className="w-5 h-5 text-primary" />
              Notes4Study
            </SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </Button>
          </SheetHeader>
          <div className="py-4 px-2">
            <Sidebar
              isAdmin={isAdmin}
              className="w-full border-0 py-0"
              onNavigate={() => setOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
