import type {
  DoctorAppointmentItem,
  DoctorConsultationItem,
  DoctorPaymentItem,
} from "@/features/doctors/types/doctor.types";
import type { EntityStatus } from "@/types/management";

export interface ClinicRecord {
  id: string;
  clinicName: string;
  specialization: string;
  ownerName: string;
  registrationNumber: string;
  consultationFee: number;
  status: EntityStatus;
  logoUrl?: string;
}

export type ClinicTabKey =
  | "personal"
  | "appointments"
  | "consultations"
  | "payments";

export interface ClinicProfessionalDetails {
  clinicId: string;
  clinicName: string;
  registrationDate: string;
  city: string;
  locality: string;
  address: string;
  timing: string;
  specialties: string;
  contactNumber: string;
  consultationFees: string;
  ownerName: string;
  proofOfOwnership: string;
  yearOfFoundation: string;
  description: string;
  logoUrl?: string;
  otherImages: string[];
}

export interface ClinicDetailResponse {
  id: string;
  details: ClinicProfessionalDetails;
  appointments: DoctorAppointmentItem[];
  consultations: DoctorConsultationItem[];
  payments: {
    totalPaid: number;
    totalRefunded: number;
    items: DoctorPaymentItem[];
  };
}
