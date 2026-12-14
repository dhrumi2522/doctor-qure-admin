import { cn } from "@/lib/utils";

export type BadgeStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "COMPLETED"
  | "PENDING"
  | "CANCELED"
  | "PAID"
  | "REFUND";

const STATUS_STYLES: Record<BadgeStatus, string> = {
  ACTIVE: "bg-[#E6F4EA] text-[#1E7E34]",
  COMPLETED: "bg-[#E6F4EA] text-[#1E7E34]",
  PAID: "bg-[#E6F4EA] text-[#1E7E34]",
  INACTIVE: "bg-[#E8F1FD] text-[#2563EB]",
  PENDING: "bg-[#E8F1FD] text-[#2563EB]",
  REFUND: "bg-[#E8F1FD] text-[#2563EB]",
  CANCELED: "bg-[#FEE2E2] text-[#DC2626]",
};

interface StatusBadgeProps {
  status: BadgeStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
        STATUS_STYLES[status],
        className
      )}
    >
      {status}
    </span>
  );
}
