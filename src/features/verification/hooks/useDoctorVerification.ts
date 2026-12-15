import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { doctorVerificationService } from "@/features/verification/services/doctor-verification.service";
import type {
  DoctorVerificationQueryParams,
  VerificationStatus,
} from "@/features/verification/types/doctor-verification.types";

export function useDoctorVerificationsQuery(
  params: DoctorVerificationQueryParams
) {
  return useQuery({
    queryKey: ["doctor-verifications", params],
    queryFn: () => doctorVerificationService.getPendingDoctors(params),
    placeholderData: keepPreviousData,
  });
}

export function useDoctorVerificationDetailQuery(doctorId: string) {
  return useQuery({
    queryKey: ["doctor-verification-detail", doctorId],
    queryFn: () => doctorVerificationService.getVerificationById(doctorId),
    enabled: Boolean(doctorId),
  });
}

export function useUpdateDoctorVerificationStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      doctorId,
      status,
    }: {
      doctorId: string;
      status: Exclude<VerificationStatus, "PENDING">;
    }) => doctorVerificationService.updateStatus(doctorId, status),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["doctor-verifications"] });
      void queryClient.invalidateQueries({
        queryKey: ["doctor-verification-detail"],
      });
    },
  });
}
