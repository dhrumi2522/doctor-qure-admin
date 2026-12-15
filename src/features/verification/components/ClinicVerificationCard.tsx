import { MapPin } from "lucide-react";
import clinicThumbnail from "@/assets/clinicThumbnail.svg";
import type { ClinicVerificationRecord } from "@/features/verification/types/clinic-verification.types";

interface ClinicVerificationCardProps {
  clinic: ClinicVerificationRecord;
  onSelect: (clinicId: string) => void;
  onApprove: (clinic: ClinicVerificationRecord) => void;
  onReject: (clinic: ClinicVerificationRecord) => void;
}

export function ClinicVerificationCard({
  clinic,
  onSelect,
  onApprove,
  onReject,
}: ClinicVerificationCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-[var(--brand-border)]/80 bg-white p-4 transition-colors hover:border-[var(--brand-primary)]/40">
      <button
        type="button"
        onClick={() => onSelect(clinic.id)}
        className="flex w-full flex-col gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/30"
      >
        <div className="flex items-start gap-3">
          <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--brand-border)] bg-[var(--brand-section)]">
            {clinic.logoUrl ? (
              <img
                src={clinic.logoUrl}
                alt={clinic.clinicName}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={clinicThumbnail}
                alt="Clinic thumbnail"
                className="h-full w-full object-contain"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h2 className="truncate text-lg font-semibold text-[var(--brand-heading)]">
                {clinic.clinicName}
              </h2>
              <span className="shrink-0 rounded-[4px] border border-[#E6E7E6] bg-[#215B910A] px-2 py-0.5 text-[10px] font-medium leading-[14px] text-[var(--brand-body)]">
                {clinic.id}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-[var(--brand-heading)]">
              {clinic.specialization}
            </p>
            <p className="mt-0.5 text-[12px] font-regular text-[var(--brand-heading)]">
              {clinic.submittedDate}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#4B5563]">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{clinic.location}</span>
        </div>
      </button>

      <div className="mt-3.5 grid w-full grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onReject(clinic)}
          className=" h-8 rounded-md
            border border-[var(--brand-primary)]
            bg-white px-3
            text-sm font-bold
            text-[var(--brand-primary)]
            transition-none"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => onApprove(clinic)}
          className="h-8 rounded-md
            bg-[var(--brand-primary)]
            px-3
            text-sm font-bold text-white
            transition-none"
        >
          Approve
        </button>
      </div>
    </article>
  );
}
