import { FileText } from "lucide-react";
import { DetailFieldGrid } from "@/components/common/DetailFieldGrid";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { PatientPersonalDetails } from "@/features/patients/types/patient.types";

interface PersonalDetailsTabProps {
  data: PatientPersonalDetails;
  displayName: string;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PersonalDetailsTab({
  data,
  displayName,
}: PersonalDetailsTabProps) {
  return (
    <div className="flex flex-col gap-6">
      <Avatar className="size-16 border border-[var(--brand-border)] bg-[var(--brand-section)]">
        {data.avatarUrl ? (
          <AvatarImage src={data.avatarUrl} alt={displayName} />
        ) : null}
        <AvatarFallback className="bg-[var(--brand-section)] text-base font-semibold text-[var(--brand-primary)]">
          {getInitials(displayName)}
        </AvatarFallback>
      </Avatar>

      <DetailFieldGrid
        items={[
          { label: "Patient ID", value: data.patientId },
          { label: "Mobile Number", value: data.mobileNumber },
          { label: "Registration Date", value: data.registrationDate },
          {
            label: "Status",
            value: <StatusBadge status={data.status} />,
          },
          { label: "Email ID", value: data.email },
          { label: "Blood Group", value: data.bloodGroup },
          { label: "Height", value: data.height },
          { label: "Weight", value: data.weight },
          { label: "Date of Birth", value: data.dateOfBirth },
          { label: "City", value: data.city },
        ]}
      />

      <div>
        <p className="mb-2.5 text-[11px] font-medium text-[var(--brand-muted)]">
          Medical Reports
        </p>
        {data.medicalReports.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {data.medicalReports.map((report) => (
              <li key={report.id}>
                <a
                  href={report.url}
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-heading)] transition-colors hover:text-[var(--brand-primary)]"
                >
                  <span className="inline-flex size-5 items-center justify-center rounded bg-red-50 text-red-600">
                    <FileText className="size-3.5" aria-hidden="true" />
                  </span>
                  <span>{report.fileName}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-[var(--brand-muted)]">
            No medical reports uploaded.
          </p>
        )}
      </div>
    </div>
  );
}
