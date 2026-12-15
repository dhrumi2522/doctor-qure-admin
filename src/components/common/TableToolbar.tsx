import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface FilterOption<T extends string = string> {
  value: T;
  label: string;
}

const DEFAULT_STATUS_OPTIONS: FilterOption[] = [
  { value: "ALL", label: "All Status" },
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
];

interface TableToolbarProps<T extends string = string> {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: T;
  onStatusFilterChange: (value: T) => void;
  statusOptions?: FilterOption<T>[];
  searchPlaceholder?: string;
}

export function TableToolbar<T extends string = string>({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  statusOptions = DEFAULT_STATUS_OPTIONS as FilterOption<T>[],
  searchPlaceholder = "Search...",
}: TableToolbarProps<T>) {
  const selectedLabel =
    statusOptions.find((opt) => opt.value === statusFilter)?.label ??
    "All Status";

  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-[270px]">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--brand-muted)]/80"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="h-9 rounded-lg border-[var(--brand-border)] bg-white pl-9 pr-3 text-sm text-[var(--brand-heading)] placeholder:text-[var(--brand-muted)]/70 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/15"
        />
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <span className="text-sm font-normal text-[var(--brand-heading)]">
          Filter by
        </span>

        <Select
          value={statusFilter}
          onValueChange={(value) => {
            if (value) {
              onStatusFilterChange(value as T);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filter by status"
            className="h-[42px] w-[200px] shrink-0 gap-2 rounded-[6px] border border-[#E5E5E5] bg-white px-4 py-3 text-sm font-normal text-[var(--brand-heading)] shadow-none focus:ring-2 focus:ring-[var(--brand-primary)]/15"
          >
            <SelectValue>{selectedLabel}</SelectValue>
          </SelectTrigger>

          <SelectContent align="end">
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
