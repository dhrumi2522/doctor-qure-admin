import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import {
  mockFetchDoctorById,
  mockFetchDoctors,
} from "@/services/mock/doctors.mock";
import type {
  DoctorDetailResponse,
  DoctorRecord,
} from "@/features/doctors/types/doctor.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";

export const doctorsService = {
  async getDoctors(
    params: ManagementQueryParams
  ): Promise<PaginatedResult<DoctorRecord>> {
    if (env.useMockAuth) {
      return mockFetchDoctors(params);
    }
    const { data } = await apiClient.get<PaginatedResult<DoctorRecord>>(
      "/doctors",
      { params }
    );
    return data;
  },

  async getDoctorById(doctorId: string): Promise<DoctorDetailResponse> {
    if (env.useMockAuth) {
      return mockFetchDoctorById(doctorId);
    }
    const { data } = await apiClient.get<DoctorDetailResponse>(
      `/doctors/${doctorId}`
    );
    return data;
  },
};
