import { cn } from "@/lib/utils";

export interface SegmentedTabItem<T extends string = string> {
  key: T;
  label: string;
}

interface SegmentedTabsProps<T extends string = string> {
  tabs: SegmentedTabItem<T>[];
  activeTab: T;
  onChange: (key: T) => void;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedTabs<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel = "Section tabs",
  className,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "grid gap-1 rounded-lg bg-[#F3F4F6] p-1",
        tabs.length === 4
          ? "grid-cols-2 sm:grid-cols-4"
          : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.key)}
            className={cn(
              "rounded-md px-3 py-2 text-center text-sm font-semibold transition-colors",
              isActive
                ? "bg-[var(--brand-primary)] text-[var(--brand-white)]"
                : "text-[var(--brand-body)] hover:bg-white/60 hover:text-[var(--brand-heading)]"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
