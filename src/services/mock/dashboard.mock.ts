import type { DashboardStats } from "@/features/dashboard/types/dashboard.types";

export async function mockFetchDashboardStats(): Promise<DashboardStats> {
  return {
    totalAppointments: 123,
    totalClinics: 123,
    totalDoctors: 123,
    totalPatients: 123,
  };
}
