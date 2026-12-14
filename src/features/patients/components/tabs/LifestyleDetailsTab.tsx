import { DetailFieldGrid } from "@/components/common/DetailFieldGrid";
import type { PatientLifestyleDetails } from "@/features/patients/types/patient.types";

interface LifestyleDetailsTabProps {
  data: PatientLifestyleDetails;
}

export function LifestyleDetailsTab({ data }: LifestyleDetailsTabProps) {
  return (
    <DetailFieldGrid
      items={[
        { label: "Smoking Habits", value: data.smokingHabits },
        { label: "Alcohol Consumption", value: data.alcoholConsumption },
        { label: "Activity Level", value: data.activityLevel },
        { label: "Food Preference", value: data.foodPreference },
        { label: "Occupation", value: data.occupation },
      ]}
    />
  );
}
