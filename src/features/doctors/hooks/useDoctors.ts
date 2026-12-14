import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { doctorsService } from "@/features/doctors/services/doctors.service";
import type { ManagementQueryParams } from "@/types/management";

export function useDoctorsQuery(params: ManagementQueryParams) {
  return useQuery({
    queryKey: ["doctors", params],
    queryFn: () => doctorsService.getDoctors(params),
    placeholderData: keepPreviousData,
  });
}

export function useDoctorDetailQuery(doctorId: string) {
  return useQuery({
    queryKey: ["doctor-detail", doctorId],
    queryFn: () => doctorsService.getDoctorById(doctorId),
    enabled: Boolean(doctorId),
  });
}
