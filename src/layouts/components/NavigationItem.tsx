import { Link } from "@tanstack/react-router";
import type { NavItemConfig } from "@/constants/navigation";
import { cn } from "@/lib/utils";

interface NavigationItemProps {
  item: NavItemConfig;
  isActive: boolean;
  onClick?: () => void;
}

export function NavigationItem({  
  item,
  isActive,
  onClick,
}: NavigationItemProps) {
  const iconSrc = isActive
    ? (item.activeIconSrc ?? item.iconSrc)
    : item.iconSrc;
  const FallbackIcon = item.fallbackIcon;

  return (
    <Link
      to={item.to}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[13px] font-medium transition-colors",
        isActive
          ? "bg-white text-[var(--brand-primary)] shadow-xs"
          : "text-white/95 hover:bg-white/10 hover:text-white"
      )}
    >
      {iconSrc ? (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          className="size-4 shrink-0 object-contain"
        />
      ) : FallbackIcon ? (
        <FallbackIcon
          className={cn(
            "size-4 shrink-0",
            isActive ? "text-[var(--brand-primary)]" : "text-white"
          )}
          aria-hidden="true"
        />
      ) : null}
      <span className="truncate">{item.label}</span>
    </Link>
  );
}
