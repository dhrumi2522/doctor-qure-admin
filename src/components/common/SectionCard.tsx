import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionCardProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function SectionCard({ title, children, className }: SectionCardProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl border border-[var(--brand-border)]/80 bg-white",
        className
      )}
    >
      <header className="bg-[#F3F4F6] px-5 py-2.5">
        <h2 className="text-[13px] font-semibold text-[var(--brand-heading)]">
          {title}
        </h2>
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}
