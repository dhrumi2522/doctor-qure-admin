import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import {
  mockFetchClinicVerificationById,
  mockFetchClinicVerifications,
  mockUpdateClinicVerificationStatus,
} from "@/services/mock/clinic-verification.mock";
import type {
  ClinicVerificationDetailResponse,
  ClinicVerificationQueryParams,
  ClinicVerificationRecord,
} from "@/features/verification/types/clinic-verification.types";
import type { VerificationStatus } from "@/features/verification/types/doctor-verification.types";
import type { PaginatedResult } from "@/types/management";

export const clinicVerificationService = {
  async getPendingClinics(
    params: ClinicVerificationQueryParams
  ): Promise<PaginatedResult<ClinicVerificationRecord>> {
    if (env.useMockAuth) {
      return mockFetchClinicVerifications(params);
    }
    const { data } = await apiClient.get<
      PaginatedResult<ClinicVerificationRecord>
    >("/clinic-verifications", { params });
    return data;
  },

  async getVerificationById(
    clinicId: string
  ): Promise<ClinicVerificationDetailResponse> {
    if (env.useMockAuth) {
      return mockFetchClinicVerificationById(clinicId);
    }
    const { data } = await apiClient.get<ClinicVerificationDetailResponse>(
      `/clinic-verifications/${clinicId}`
    );
    return data;
  },

  async updateStatus(
    clinicId: string,
    status: Exclude<VerificationStatus, "PENDING">
  ): Promise<{ id: string; status: VerificationStatus }> {
    if (env.useMockAuth) {
      return mockUpdateClinicVerificationStatus(clinicId, status);
    }
    const { data } = await apiClient.patch<{
      id: string;
      status: VerificationStatus;
    }>(`/clinic-verifications/${clinicId}`, { status });
    return data;
  },
};
