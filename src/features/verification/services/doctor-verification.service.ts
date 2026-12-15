import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import {
  mockFetchDoctorVerificationById,
  mockFetchDoctorVerifications,
  mockUpdateDoctorVerificationStatus,
} from "@/services/mock/doctor-verification.mock";
import type {
  DoctorVerificationDetailResponse,
  DoctorVerificationQueryParams,
  DoctorVerificationRecord,
  VerificationStatus,
} from "@/features/verification/types/doctor-verification.types";
import type { PaginatedResult } from "@/types/management";

export const doctorVerificationService = {
  async getPendingDoctors(
    params: DoctorVerificationQueryParams
  ): Promise<PaginatedResult<DoctorVerificationRecord>> {
    if (env.useMockAuth) {
      return mockFetchDoctorVerifications(params);
    }
    const { data } = await apiClient.get<
      PaginatedResult<DoctorVerificationRecord>
    >("/doctor-verifications", { params });
    return data;
  },

  async getVerificationById(
    doctorId: string
  ): Promise<DoctorVerificationDetailResponse> {
    if (env.useMockAuth) {
      return mockFetchDoctorVerificationById(doctorId);
    }
    const { data } = await apiClient.get<DoctorVerificationDetailResponse>(
      `/doctor-verifications/${doctorId}`
    );
    return data;
  },

  async updateStatus(
    doctorId: string,
    status: Exclude<VerificationStatus, "PENDING">
  ): Promise<{ id: string; status: VerificationStatus }> {
    if (env.useMockAuth) {
      return mockUpdateDoctorVerificationStatus(doctorId, status);
    }
    const { data } = await apiClient.patch<{
      id: string;
      status: VerificationStatus;
    }>(`/doctor-verifications/${doctorId}`, { status });
    return data;
  },
};
