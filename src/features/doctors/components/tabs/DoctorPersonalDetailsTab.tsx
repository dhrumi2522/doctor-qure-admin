import { DetailFieldGrid } from "@/components/common/DetailFieldGrid";
import { PdfDocumentLink } from "@/components/common/PdfDocumentLink";
import { SectionCard } from "@/components/common/SectionCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type {
  DoctorDocumentsInfo,
  DoctorExperienceInfo,
  DoctorPersonalInfo,
  DoctorQualificationInfo,
} from "@/features/doctors/types/doctor.types";

interface DoctorPersonalDetailsTabProps {
  personal: DoctorPersonalInfo;
  qualification: DoctorQualificationInfo;
  documents: DoctorDocumentsInfo;
  experience: DoctorExperienceInfo;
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

export function DoctorPersonalDetailsTab({
  personal,
  qualification,
  documents,
  experience,
}: DoctorPersonalDetailsTabProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* 1. Personal Details */}
      <SectionCard title="Personal Details">
        <div className="flex flex-col gap-5">
          <Avatar className="size-16 border border-[var(--brand-border)] bg-[var(--brand-section)]">
            {personal.avatarUrl ? (
              <AvatarImage src={personal.avatarUrl} alt={personal.fullName} />
            ) : null}
            <AvatarFallback className="bg-[var(--brand-section)] text-base font-semibold text-[var(--brand-primary)]">
              {getInitials(personal.fullName)}
            </AvatarFallback>
          </Avatar>

          <DetailFieldGrid
            items={[
              { label: "Doctor ID", value: personal.doctorId },
              { label: "Full Name", value: personal.fullName },
              { label: "Registration Date", value: personal.registrationDate },
              { label: "Date of Birth", value: personal.dateOfBirth },
              { label: "Phone Number", value: personal.phoneNumber },
              { label: "City", value: personal.city },
              {
                label: "Years of Experience",
                value: personal.yearsOfExperience,
              },
              { label: "Gender", value: personal.gender },
              { label: "Language", value: personal.language },
              { label: "Specialties", value: personal.specialties },
              { label: "Bio", value: personal.bio },
            ]}
          />
        </div>
      </SectionCard>

      {/* 2. Qualification, Awards & Registration */}
      <SectionCard title="Qualification, Awards & Registration">
        <div className="flex flex-col gap-5 divide-y divide-[var(--brand-border)]/60">
          <div>
            <h3 className="mb-3 text-xs font-semibold text-[var(--brand-heading)]">
              Qualification
            </h3>
            <DetailFieldGrid
              items={[
                { label: "Qualification", value: qualification.qualification },
                {
                  label: "College/University",
                  value: qualification.collegeUniversity,
                },
                {
                  label: "Completion Year",
                  value: qualification.completionYear,
                },
              ]}
            />
          </div>

          <div className="pt-4">
            <h3 className="mb-3 text-xs font-semibold text-[var(--brand-heading)]">
              Awards
            </h3>
            <DetailFieldGrid
              items={[
                { label: "Award Name", value: qualification.awardName },
                { label: "Year", value: qualification.awardYear },
                {
                  label: "Years of Experience",
                  value: qualification.awardExperience,
                },
                { label: "Gender", value: qualification.awardGender },
              ]}
            />
          </div>

          <div className="pt-4">
            <h3 className="mb-3 text-xs font-semibold text-[var(--brand-heading)]">
              Registration
            </h3>
            <DetailFieldGrid
              items={[
                {
                  label: "Registration Number",
                  value: qualification.registrationNumber,
                },
                {
                  label: "Registration Council",
                  value: qualification.registrationCouncil,
                },
                {
                  label: "Registration Year",
                  value: qualification.registrationYear,
                },
              ]}
            />
          </div>
        </div>
      </SectionCard>

      {/* 3. Documents */}
      <SectionCard title="Documents">
        <DetailFieldGrid
          items={[
            {
              label: "Qualification Proof",
              value: <PdfDocumentLink fileName={documents.qualificationProof} />,
            },
            {
              label: "Registration Proof",
              value: <PdfDocumentLink fileName={documents.registrationProof} />,
            },
            {
              label: "Identity Proof",
              value: <PdfDocumentLink fileName={documents.identityProof} />,
            },
          ]}
        />
      </SectionCard>

      {/* 4. Experience */}
      <SectionCard title="Experience">
        <DetailFieldGrid
          items={[
            { label: "Title", value: experience.title },
            {
              label: "Hospital/Institute",
              value: experience.hospitalInstitute,
            },
            { label: "City", value: experience.city },
            { label: "Start Year", value: experience.startYear },
            { label: "End Year", value: experience.endYear },
            {
              label: "Hospital/Institute Experience Letter",
              value: <PdfDocumentLink fileName={experience.experienceLetter} />,
            },
          ]}
        />
      </SectionCard>
    </div>
  );
}
