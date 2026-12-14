import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import {
  mockFetchPatientById,
  mockFetchPatients,
} from "@/services/mock/patients.mock";
import type {
  PatientDetailResponse,
  PatientRecord,
} from "@/features/patients/types/patient.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";

export const patientsService = {
  async getPatients(
    params: ManagementQueryParams
  ): Promise<PaginatedResult<PatientRecord>> {
    if (env.useMockAuth) {
      return mockFetchPatients(params);
    }
    const { data } = await apiClient.get<PaginatedResult<PatientRecord>>(
      "/patients",
      { params }
    );
    return data;
  },

  async getPatientById(patientId: string): Promise<PatientDetailResponse> {
    if (env.useMockAuth) {
      return mockFetchPatientById(patientId);
    }
    const { data } = await apiClient.get<PatientDetailResponse>(
      `/patients/${patientId}`
    );
    return data;
  },
};
