import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { clinicsService } from "@/features/clinics/services/clinics.service";
import type { ManagementQueryParams } from "@/types/management";

export function useClinicsQuery(params: ManagementQueryParams) {
  return useQuery({
    queryKey: ["clinics", params],
    queryFn: () => clinicsService.getClinics(params),
    placeholderData: keepPreviousData,
  });
}

export function useClinicDetailQuery(clinicId: string) {
  return useQuery({
    queryKey: ["clinic-detail", clinicId],
    queryFn: () => clinicsService.getClinicById(clinicId),
    enabled: Boolean(clinicId),
  });
}
