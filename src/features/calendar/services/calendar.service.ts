import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import { mockFetchCalendarAppointments } from "@/services/mock/calendar.mock";
import type { CalendarAppointment } from "@/features/calendar/types/calendar.types";

export const calendarService = {
  async getClinicAppointments(
    clinicId: string,
    referenceDateIso: string
  ): Promise<CalendarAppointment[]> {
    if (env.useMockAuth) {
      return mockFetchCalendarAppointments(clinicId, referenceDateIso);
    }
    const { data } = await apiClient.get<CalendarAppointment[]>(
      `/clinics/${clinicId}/appointments`,
      { params: { date: referenceDateIso } }
    );
    return data;
  },
};
