import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DetailFieldItem {
  label: string;
  value: ReactNode;
}

interface DetailFieldGridProps {
  items: DetailFieldItem[];
  className?: string;
}

export function DetailFieldGrid({ items, className }: DetailFieldGridProps) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-4",
        className
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="text-[11px] font-medium text-[var(--brand-muted)]">
            {item.label}
          </dt>
          <dd className="mt-1 break-words text-[13px] font-semibold text-[var(--brand-heading)]">
            {item.value || "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
