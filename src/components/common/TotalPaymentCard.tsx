import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

interface TotalPaymentCardProps {
  totalPaid: number;
  totalRefunded: number;
}

export function TotalPaymentCard({
  totalPaid,
  totalRefunded,
}: TotalPaymentCardProps) {
  return (
    <div className="w-fit min-w-[220px] rounded-xl bg-[var(--brand-primary)] px-5 py-3.5 text-white">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-white/85">
        TOTAL PAYMENT
      </p>
      <div className="mt-2 flex items-center gap-5 text-sm font-semibold">
        <span className="inline-flex items-center gap-1">
          <ArrowDownLeft className="size-4 text-white/90" aria-hidden="true" />
          <span>${totalPaid.toLocaleString()}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <ArrowUpRight className="size-4 text-white/90" aria-hidden="true" />
          <span>${totalRefunded.toLocaleString()}</span>
        </span>
      </div>
    </div>
  );
}
