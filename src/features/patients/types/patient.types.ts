import type { EntityStatus } from "@/types/management";

export interface PatientRecord {
  id: string;
  patientName: string;
  mobileNumber: string;
  registrationDate: string;
  totalAppointments: number;
  status: EntityStatus;
}

export type PatientTabKey =
  | "personal"
  | "lifestyle"
  | "medical"
  | "appointments"
  | "consultations"
  | "payments";

export type AppointmentStatus = "COMPLETED" | "PENDING" | "CANCELED";
export type PaymentStatus = "PAID" | "REFUND";

export interface MedicalReportFile {
  id: string;
  fileName: string;
  url: string;
}

export interface PatientPersonalDetails {
  patientId: string;
  mobileNumber: string;
  registrationDate: string;
  status: EntityStatus;
  email: string;
  bloodGroup: string;
  height: string;
  weight: string;
  dateOfBirth: string;
  city: string;
  avatarUrl?: string;
  medicalReports: MedicalReportFile[];
}

export interface PatientLifestyleDetails {
  smokingHabits: string;
  alcoholConsumption: string;
  activityLevel: string;
  foodPreference: string;
  occupation: string;
}

export interface PatientMedicalDetails {
  allergies: string;
  currentMedications: string;
  pastMedications: string;
  chronicDiseases: string;
  injuries: string;
  surgeries: string;
}

export interface PatientAppointmentItem {
  id: string;
  doctorName: string;
  symptoms: string;
  appointmentType: "Video Call" | "Physical";
  appointmentDate: string;
  time: string;
  status: AppointmentStatus;
  prescriptionSummary?: string;
}

export interface PatientConsultationItem {
  id: string;
  doctorName: string;
  symptoms: string;
  appointmentDate: string;
  time: string;
  status: "COMPLETED";
  prescriptionSummary?: string;
}

export interface PatientPaymentItem {
  id: string;
  doctorName: string;
  symptoms: string;
  appointmentDate: string;
  time: string;
  amount: number;
  status: PaymentStatus;
}

export interface PatientProfileMember {
  id: string;
  displayName: string;
  relationLabel?: string;
  personal: PatientPersonalDetails;
  lifestyle: PatientLifestyleDetails;
  medical: PatientMedicalDetails;
  appointments: PatientAppointmentItem[];
  consultations: PatientConsultationItem[];
  payments: {
    totalPaid: number;
    totalRefunded: number;
    items: PatientPaymentItem[];
  };
}

export interface PatientDetailResponse {
  id: string;
  members: PatientProfileMember[];
}
