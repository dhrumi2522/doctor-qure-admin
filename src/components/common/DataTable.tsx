import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState, LoadingState } from "@/components/common/StateFeedback";
import type { SortDirection } from "@/types/management";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  className?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  sortBy?: string;
  sortDir?: SortDirection;
  onSortChange?: (key: string) => void;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  isLoading = false,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filter criteria.",
  sortBy,
  sortDir,
  onSortChange,
}: DataTableProps<T>) {
  if (isLoading) {
    return <LoadingState label="Loading records..." />;
  }

  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="w-full overflow-hidden rounded-lg border border-[var(--brand-border)]/70 bg-white">
      <div className="w-full overflow-x-auto">
        <Table className="min-w-[780px]">
          <TableHeader>
            <TableRow className="border-b border-[var(--brand-border)]/70 bg-[#EDF6F6] hover:bg-[#EDF6F6]">
              {columns.map((col) => {
                const isSorted = sortBy === col.key;
                const alignClass =
                  col.align === "center"
                    ? "text-center"
                    : col.align === "right"
                      ? "text-right"
                      : "text-left";

                return (
                  <TableHead
                    key={col.key}
                    className={cn(
                      "h-10 px-4 text-md font-semibold text-[var(--brand-body)]",
                      alignClass,
                      col.className
                    )}
                  >
                    {col.sortable && onSortChange ? (
                      <button
                        type="button"
                        onClick={() => onSortChange(col.key)}
                        className="inline-flex items-center gap-1 text-md font-bold text-[var(--brand-body)] "
                      >
                        <span>{col.header}</span>
                        {isSorted ? (
                          sortDir === "asc" ? (
                            <ArrowUp className="size-3.5 text-[var(--brand-primary)]" />
                          ) : (
                            <ArrowDown className="size-3.5 text-[var(--brand-primary)]" />
                          )
                        ) : (
                          <ArrowUpDown className="size-3 text-[var(--brand-muted)]/60" />
                        )}
                      </button>
                    ) : (
                      col.header
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.map((row) => (
              <TableRow
                key={rowKey(row)}
                className="border-b border-[var(--brand-border)]/50 transition-colors last:border-b-0 hover:bg-[var(--brand-section)]/40"
              >
                {columns.map((col) => {
                  const alignClass =
                    col.align === "center"
                      ? "text-center"
                      : col.align === "right"
                        ? "text-right"
                        : "text-left";

                  return (
                    <TableCell
                      key={col.key}
                      className={cn(
                        "px-4 py-3 text-[14px] font-normal text-[var(--brand-body)]",
                        alignClass,
                        col.className
                      )}
                    >
                      {col.render(row)}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
