import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface DetailsModalField {
  label: string;
  value: ReactNode;
  fullWidth?: boolean;
}

interface DetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  fields: DetailsModalField[];
}

export function DetailsModal({
  open,
  onOpenChange,
  title,
  fields,
}: DetailsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden rounded-xl border border-[var(--brand-border)] bg-white p-0 sm:max-w-[556px]">
        <DialogHeader className="border-b border-[var(--brand-border)] px-6 py-4">
          <DialogTitle className="text-xl font-bold tracking-tight text-[var(--brand-heading)]">
            {title}
          </DialogTitle>
        </DialogHeader>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 px-6 py-5 sm:grid-cols-2">
          {fields.map((field) => (
            <div
              key={field.label}
              className={cn(
                "border-b border-[var(--brand-border)]/70 pb-3",
                field.fullWidth && "sm:col-span-2"
              )}
            >
              <dt className="text-sm font-semibold text-[var(--brand-heading)]">
                {field.label}
              </dt>
              <dd className="mt-1 text-sm text-[var(--brand-muted)]">
                {field.value || "—"}
              </dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  );
}
