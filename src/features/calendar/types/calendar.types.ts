export type CalendarViewMode = "monthly" | "weekly" | "daily";

export type AppointmentColorVariant = "amber" | "teal" | "purple" | "pink";

export interface CalendarAppointment {
  id: string;
  clinicId: string;
  patientName: string;
  doctorName: string;
  dateIso: string; // YYYY-MM-DD
  dateLabel: string;
  time: string;
  symptoms: string;
  sessionVia: "Video Call" | "Physical" | "Instant Consultation";
  consultationFee: number;
  color: AppointmentColorVariant;
}
