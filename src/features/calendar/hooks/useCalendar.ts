import { useQuery } from "@tanstack/react-query";
import { calendarService } from "@/features/calendar/services/calendar.service";

export function useCalendarAppointmentsQuery(
  clinicId: string | null,
  referenceDateIso: string
) {
  return useQuery({
    queryKey: ["calendar-appointments", clinicId, referenceDateIso],
    queryFn: () =>
      calendarService.getClinicAppointments(clinicId!, referenceDateIso),
    enabled: Boolean(clinicId),
  });
}
