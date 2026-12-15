import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import {
  mockFetchClinicById,
  mockFetchClinics,
} from "@/services/mock/clinics.mock";
import type {
  ClinicDetailResponse,
  ClinicRecord,
} from "@/features/clinics/types/clinic.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";

export const clinicsService = {
  async getClinics(
    params: ManagementQueryParams
  ): Promise<PaginatedResult<ClinicRecord>> {
    if (env.useMockAuth) {
      return mockFetchClinics(params);
    }
    const { data } = await apiClient.get<PaginatedResult<ClinicRecord>>(
      "/clinics",
      { params }
    );
    return data;
  },

  async getClinicById(clinicId: string): Promise<ClinicDetailResponse> {
    if (env.useMockAuth) {
      return mockFetchClinicById(clinicId);
    }
    const { data } = await apiClient.get<ClinicDetailResponse>(
      `/clinics/${clinicId}`
    );
    return data;
  },
};
