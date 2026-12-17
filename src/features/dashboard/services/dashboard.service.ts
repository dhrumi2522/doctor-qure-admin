import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import { mockFetchDashboardStats } from "@/services/mock/dashboard.mock";
import type { DashboardStats } from "@/features/dashboard/types/dashboard.types";

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    if (env.useMockAuth) {
      return mockFetchDashboardStats();
    }
    const { data } = await apiClient.get<DashboardStats>("/dashboard/stats");
    return data;
  },
};
