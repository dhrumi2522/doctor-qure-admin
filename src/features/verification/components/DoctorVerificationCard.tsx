
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { DoctorVerificationRecord } from "@/features/verification/types/doctor-verification.types";

interface DoctorVerificationCardProps {
  doctor: DoctorVerificationRecord;
  onSelect: (doctorId: string) => void;
  onApprove: (doctor: DoctorVerificationRecord) => void;
  onReject: (doctor: DoctorVerificationRecord) => void;
}

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function DoctorVerificationCard({
  doctor,
  onSelect,
  onApprove,
  onReject,
}: DoctorVerificationCardProps) {
  return (
    <article
      className="
        flex h-64 w-full flex-col
        justify-between
        rounded-xl
        border border-[#F2F2F2]
        bg-white
        p-4
      "
    >
      {/* Doctor Information */}
      <button
        type="button"
        onClick={() => onSelect(doctor.id)}
        className="
          flex w-full flex-col items-center
          text-center
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[var(--brand-primary)]/30
          rounded-lg
        "
      >
        <Avatar className="size-16 border border-[#F2F2F2]">
          {doctor.avatarUrl && (
            <AvatarImage
              src={doctor.avatarUrl}
              alt={doctor.doctorName}
            />
          )}

          <AvatarFallback className="bg-[var(--brand-section)] text-base font-semibold text-[var(--brand-primary)]">
            {getInitials(doctor.doctorName)}
          </AvatarFallback>
        </Avatar>

        <span className="mt-2.5 text-[10px] font-medium text-[var(--brand-body)]">
          {doctor.id}
        </span>

        <h2 className="mt-1 text-medium  font-semibold text-[var(--brand-heading)]">
          {doctor.doctorName}
        </h2>

        <p className="mt-1 text-xs font-regular text-[var(--brand-heading)]">
          {doctor.specialization}
        </p>

        <p className="mt-1 text-[12px] font-regular text-[var(--brand-heading)]">
          {doctor.submittedDate}
        </p>
      </button>

      {/* Action Buttons */}
      <div className="grid w-full grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onReject(doctor)}
          className="
            h-8 rounded-md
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
          onClick={() => onApprove(doctor)}
          className="
            h-8 rounded-md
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
