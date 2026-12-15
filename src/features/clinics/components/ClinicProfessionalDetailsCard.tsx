import {  ImageIcon } from "lucide-react";
import clinicThumbnail from "@/assets/clinicThumbnail.svg";
import { DetailFieldGrid } from "@/components/common/DetailFieldGrid";
import { PdfDocumentLink } from "@/components/common/PdfDocumentLink";
import { SectionCard } from "@/components/common/SectionCard";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { ClinicProfessionalDetails } from "@/features/clinics/types/clinic.types";

interface ClinicProfessionalDetailsCardProps {
  details: ClinicProfessionalDetails;
}

function getOwnerInitials(name: string): string {
  return name
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function ClinicProfessionalDetailsCard({
  details,
}: ClinicProfessionalDetailsCardProps) {
  return (
    <SectionCard title="Professional Details">
      <div className="flex flex-col gap-5">
        {/* Clinic Thumbnail */}      
        <div className="flex size-[106px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E6E7E6] bg-[var(--brand-section)]">
          {details.logoUrl ? (
            <img
              src={details.logoUrl}
              alt={details.clinicName}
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
        {/* 4-Column Key-Value Grid */}
        <DetailFieldGrid
          items={[
            { label: "Clinic ID", value: details.clinicId },
            { label: "Clinic Name", value: details.clinicName },
            { label: "Registration Date", value: details.registrationDate },
            { label: "City", value: details.city },
            { label: "Locality", value: details.locality },
            { label: "Address", value: details.address },
            { label: "Timing", value: details.timing },
            { label: "Specialties", value: details.specialties },
            {
              label: "Contact Number for patients",
              value: details.contactNumber,
            },
            { label: "Consultation Fees", value: details.consultationFees },
            {
              label: "Owner Name",
              value: (
                <span className="inline-flex items-center gap-2">
                  <Avatar className="size-6 shrink-0 bg-[#E5E7EB]">
                    <AvatarFallback className="bg-[#E5E7EB] text-[10px] font-semibold text-[var(--brand-muted)]">
                      {getOwnerInitials(details.ownerName)}
                    </AvatarFallback>
                  </Avatar>
                  <span>{details.ownerName}</span>
                </span>
              ),
            },
            {
              label: "Upload Proof of Ownership",
              value: <PdfDocumentLink fileName={details.proofOfOwnership} />,
            },
            { label: "Year of Foundation", value: details.yearOfFoundation },
            { label: "Description", value: details.description },
          ]}
        />
        <div>
          <p className="mb-2.5 text-[14px] font-regular text-[var(--brand-muted)]">
            Other Images
          </p>
          <div className="flex flex-wrap gap-2.5">
            {details.otherImages.map((img, idx) => (
              <div
                key={img}
                aria-label={`Clinic image ${idx + 1}`}
                className="flex size-14 items-center justify-center rounded-lg border border-[var(--brand-border)] bg-[var(--brand-section)] text-[var(--brand-primary)]/70"
              >
                <ImageIcon className="size-5" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
