import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { patientsService } from "@/features/patients/services/patients.service";
import type { ManagementQueryParams } from "@/types/management";

export function usePatientsQuery(params: ManagementQueryParams) {
  return useQuery({
    queryKey: ["patients", params],
    queryFn: () => patientsService.getPatients(params),
    placeholderData: keepPreviousData,
  });
}

export function usePatientDetailQuery(patientId: string) {
  return useQuery({
    queryKey: ["patient-detail", patientId],
    queryFn: () => patientsService.getPatientById(patientId),
    enabled: Boolean(patientId),
  });
}
