import type { AppointmentStatus, PaymentStatus } from "@/features/patients/types/patient.types";
import type { EntityStatus } from "@/types/management";

export interface DoctorRecord {
  id: string;
  doctorName: string;
  specialization: string;
  experience: string;
  experienceYears: number;
  registrationNumber: string;
  consultationFee: number;
  status: EntityStatus;
  avatarUrl?: string;
}

export type DoctorTabKey =
  | "personal"
  | "appointments"
  | "consultations"
  | "payments";

export interface DoctorPersonalInfo {
  doctorId: string;
  fullName: string;
  registrationDate: string;
  dateOfBirth: string;
  phoneNumber: string;
  city: string;
  yearsOfExperience: string;
  gender: string;
  language: string;
  specialties: string;
  bio: string;
  avatarUrl?: string;
}

export interface DoctorQualificationInfo {
  qualification: string;
  collegeUniversity: string;
  completionYear: string;
  awardName: string;
  awardYear: string;
  awardExperience: string;
  awardGender: string;
  registrationNumber: string;
  registrationCouncil: string;
  registrationYear: string;
}

export interface DoctorDocumentsInfo {
  qualificationProof: string;
  registrationProof: string;
  identityProof: string;
}

export interface DoctorExperienceInfo {
  title: string;
  hospitalInstitute: string;
  city: string;
  startYear: string;
  endYear: string;
  experienceLetter: string;
}

export interface DoctorAppointmentItem {
  id: string;
  patientName: string;
  symptoms: string;
  appointmentType: "Video Call" | "Physical";
  appointmentDate: string;
  time: string;
  status: AppointmentStatus;
  prescriptionSummary?: string;
}

export interface DoctorConsultationItem {
  id: string;
  patientName: string;
  symptoms: string;
  appointmentDate: string;
  time: string;
  status: "COMPLETED";
  prescriptionSummary?: string;
}

export interface DoctorPaymentItem {
  id: string;
  patientName: string;
  symptoms: string;
  appointmentType: "Video Call" | "Instant Consultations" | "Physical";
  appointmentDate: string;
  time: string;
  amount: number;
  status: PaymentStatus;
}

export interface DoctorDetailResponse {
  id: string;
  personal: DoctorPersonalInfo;
  qualification: DoctorQualificationInfo;
  documents: DoctorDocumentsInfo;
  experience: DoctorExperienceInfo;
  appointments: DoctorAppointmentItem[];
  consultations: DoctorConsultationItem[];
  payments: {
    totalPaid: number;
    totalRefunded: number;
    items: DoctorPaymentItem[];
  };
}
