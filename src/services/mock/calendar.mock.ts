import type {
  AppointmentColorVariant,
  CalendarAppointment,
} from "@/features/calendar/types/calendar.types";
import { MOCK_CLINICS } from "@/services/mock/clinics.mock";

const SAMPLE_PATIENTS = [
  "Aarav Sharma",
  "Priya Nair",
  "Rohan Verma",
  "Ananya Iyer",
  "Vikram Patel",
  "Meera Joshi",
  "Karthik Reddy",
  "Divya Menon",
  "Siddharth Gupta",
  "Neha Deshmukh",
];

const SAMPLE_DOCTORS = [
  "Dr. Rajesh Mehta",
  "Dr. Kavita Deshpande",
  "Dr. Anjali Kapoor",
  "Dr. Vivek Kulkarni",
  "Dr. Nandini Rao",
];

const SAMPLE_SYMPTOMS = [
  "Mild chest discomfort",
  "Seasonal fever & cough",
  "Routine health checkup",
  "Migraine headache",
  "Skin rash & irritation",
  "Elevated blood pressure",
  "Joint pain & stiffness",
  "Eye strain & dryness",
];

const SAMPLE_TIMES = [
  "09:00",
  "09:30",
  "10:00",
  "11:15",
  "14:00",
  "15:30",
  "16:45",
];

const SESSION_TYPES: CalendarAppointment["sessionVia"][] = [
  "Video Call",
  "Physical",
  "Instant Consultation",
];

const COLORS: AppointmentColorVariant[] = ["amber", "teal", "purple", "pink"];

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function buildAppointmentsForMonth(
  clinicId: string,
  baseDate: Date
): CalendarAppointment[] {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const todayDay = baseDate.getDate();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const clinicIdx = Math.max(
    0,
    MOCK_CLINICS.findIndex((c) => c.id === clinicId)
  );

  // Place deterministic appointments across the current month, with 5 on today's date
  // so the "+2 More" overflow dropdown is immediately demonstrable.
  const daySchedule = new Map<number, number>([
    [1, 1],
    [3, 1],
    [5, 1],
    [9, 2],
    [11, 1],
    [13, 1],
    [15, 1],
    [todayDay, 5],
    [Math.min(daysInMonth, todayDay + 2), 1],
    [Math.min(daysInMonth, todayDay + 6), 1],
    [Math.min(daysInMonth, daysInMonth - 1), 1],
  ]);

  const results: CalendarAppointment[] = [];
  let seq = 1;

  daySchedule.forEach((count, day) => {
    if (day < 1 || day > daysInMonth) return;
    const dateObj = new Date(year, month, day);
    const dateIso = formatIsoDate(dateObj);
    const dateLabel = formatReadableDate(dateObj);

    for (let i = 0; i < count; i++) {
      const seed = clinicIdx + day * 3 + i * 7;
      results.push({
        id: `${clinicId}-${dateIso}-${seq++}`,
        clinicId,
        patientName: SAMPLE_PATIENTS[seed % SAMPLE_PATIENTS.length],
        doctorName: SAMPLE_DOCTORS[seed % SAMPLE_DOCTORS.length],
        dateIso,
        dateLabel,
        time: SAMPLE_TIMES[(seed + i) % SAMPLE_TIMES.length],
        symptoms: SAMPLE_SYMPTOMS[seed % SAMPLE_SYMPTOMS.length],
        sessionVia: SESSION_TYPES[seed % SESSION_TYPES.length],
        consultationFee: 600 + (seed % 4) * 150,
        color: COLORS[(seed + i) % COLORS.length],
      });
    }
  });

  return results;
}

export async function mockFetchCalendarAppointments(
  clinicId: string,
  referenceDateIso: string
): Promise<CalendarAppointment[]> {
  const [year, month, day] = referenceDateIso.split("-").map(Number);
  const dateObj = new Date(year, (month || 1) - 1, day || 1);
  return buildAppointmentsForMonth(clinicId, dateObj);
}

export const CALENDAR_CLINIC_OPTIONS = MOCK_CLINICS.map((clinic) => ({
  id: clinic.id,
  name: clinic.clinicName,
}));
