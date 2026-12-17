
import { Stethoscope, X } from "lucide-react";
import { SIDEBAR_NAV_ITEMS } from "@/constants/navigation";
import type { AdminUser } from "@/features/auth/types/auth.types";
import { NavigationItem } from "./NavigationItem";
import { UserProfile } from "./UserProfile";

interface SidebarProps {
  currentPath: string;
  user: AdminUser | null;
  onLogout: () => void;
  onNavigate?: () => void;
  showCloseButton?: boolean;
  onClose?: () => void;
}

export function Sidebar({
  currentPath,
  user,
  onLogout,
  onNavigate,
  showCloseButton = false,
  onClose,
}: SidebarProps) {
  return (
    <aside
      aria-label="Admin sidebar navigation"
      className="flex h-full w-full flex-col overflow-hidden border-r border-white/20 bg-[#01817C] pb-6 text-white"
    >
      {/* Brand Header */}
      <div className="mb-7 flex shrink-0 items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-2.5">
          <Stethoscope
            className="size-6 shrink-0 text-white"
            aria-hidden="true"
          />
          <span className="text-lg font-semibold tracking-tight text-white">
            Doctor Qure
          </span>
        </div>

        {showCloseButton && onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="size-5" />
          </button>
        ) : null}
      </div>

      {/* Navigation Links */}
      <nav className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-3.5">
        {SIDEBAR_NAV_ITEMS.map((item) => {
          const isActive =
            currentPath === item.to ||
            (item.to !== "/dashboard" &&
              currentPath.startsWith(`${item.to}/`));

          return (
            <NavigationItem
              key={item.to}
              item={item}
              isActive={isActive}
              onClick={onNavigate}
            />
          );
        })}
      </nav>

      {/* User Profile & Logout */}
      <div className="shrink-0 px-3.5 pt-4">
        <UserProfile user={user} onLogout={onLogout} />
      </div>
    </aside>
  );
}
