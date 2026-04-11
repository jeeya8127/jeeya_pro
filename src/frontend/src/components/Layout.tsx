import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { AIChatbot } from "./AIChatbot";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { OfflineBanner } from "./OfflineBanner";
import { PwaInstallBanner } from "./PwaInstallBanner";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
  isAdmin?: boolean;
}

export function Layout({
  children,
  showSidebar = true,
  isAdmin = false,
}: LayoutProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen flex flex-col bg-background">
        <OfflineBanner />
        <Header isAdmin={isAdmin} />

        <div className="flex flex-1 max-w-screen-xl mx-auto w-full">
          {showSidebar && (
            <Sidebar
              isAdmin={isAdmin}
              className="hidden md:flex sticky top-16 h-[calc(100vh-4rem)]"
            />
          )}

          <main className="flex-1 min-w-0 bg-background">{children}</main>
        </div>

        <Footer />
        <Toaster richColors position="top-right" />
        <AIChatbot />
        <PwaInstallBanner />
      </div>
    </ThemeProvider>
  );
}
