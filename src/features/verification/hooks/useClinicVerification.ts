import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { clinicVerificationService } from "@/features/verification/services/clinic-verification.service";
import type { ClinicVerificationQueryParams } from "@/features/verification/types/clinic-verification.types";
import type { VerificationStatus } from "@/features/verification/types/doctor-verification.types";

export function useClinicVerificationsQuery(
  params: ClinicVerificationQueryParams
) {
  return useQuery({
    queryKey: ["clinic-verifications", params],
    queryFn: () => clinicVerificationService.getPendingClinics(params),
    placeholderData: keepPreviousData,
  });
}

export function useClinicVerificationDetailQuery(clinicId: string) {
  return useQuery({
    queryKey: ["clinic-verification-detail", clinicId],
    queryFn: () => clinicVerificationService.getVerificationById(clinicId),
    enabled: Boolean(clinicId),
  });
}

export function useUpdateClinicVerificationStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      clinicId,
      status,
    }: {
      clinicId: string;
      status: Exclude<VerificationStatus, "PENDING">;
    }) => clinicVerificationService.updateStatus(clinicId, status),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["clinic-verifications"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["clinic-verification-detail"],
      });
    },
  });
}
