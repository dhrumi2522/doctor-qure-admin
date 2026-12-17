import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardStatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  cardBgClass: string;
  iconBgClass: string;
}

export function DashboardStatCard({
  label,
  value,
  icon: Icon,
  cardBgClass,
  iconBgClass,
}: DashboardStatCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-[18px] rounded-[20px] border border-[#F2F2F2] px-4 py-5",
        cardBgClass
      )}
    >
      <div
        className={cn(
          "flex size-[54px] shrink-0 items-center justify-center rounded-full text-white",
          iconBgClass
        )}
      >
        <Icon className="size-6" aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-[var(--brand-heading)]">
          {label}
        </p>
        <p className="mt-1 text-xl font-bold leading-tight text-[var(--brand-heading)]">
          {value}
        </p>
      </div>
    </div>
  );
}
