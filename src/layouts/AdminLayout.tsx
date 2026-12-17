import { useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { authService } from "@/features/auth/services/auth.service";
import { Header } from "./components/Header";
import { MobileSidebar } from "./components/MobileSidebar";
import { Sidebar } from "./components/Sidebar";

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.clearSession();
    void navigate({ to: "/login", replace: true });
  };

  return (
    <div className="flex min-h-screen w-full bg-[var(--brand-background)]">

      {/* Desktop & Tablet Sidebar */}
      <div className="hidden md:sticky md:top-0 md:block md:h-screen md:w-[265px] md:shrink-0">
        <Sidebar
          currentPath={location.pathname}
          user={user}
          onLogout={handleLogout}
        />
      </div>


      {/* Mobile Drawer */}
      <MobileSidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPath={location.pathname}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="flex-1 px-5 py-6 sm:px-8 sm:py-7">
          {children}
        </main>
      </div>
    </div>
  );
}
