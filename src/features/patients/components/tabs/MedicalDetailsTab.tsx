import { DetailFieldGrid } from "@/components/common/DetailFieldGrid";
import type { PatientMedicalDetails } from "@/features/patients/types/patient.types";

interface MedicalDetailsTabProps {
  data: PatientMedicalDetails;
}

export function MedicalDetailsTab({ data }: MedicalDetailsTabProps) {
  return (
    <DetailFieldGrid
      items={[
        { label: "Allergies", value: data.allergies },
        { label: "Current Medications", value: data.currentMedications },
        { label: "Past Medications", value: data.pastMedications },
        { label: "Chronic Diseases", value: data.chronicDiseases },
        { label: "Injuries", value: data.injuries },
        { label: "Surgeries", value: data.surgeries },
      ]}
    />
  );
}
