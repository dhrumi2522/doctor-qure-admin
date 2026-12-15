import type { ClinicProfessionalDetails } from "@/features/clinics/types/clinic.types";
import type { VerificationStatus } from "./doctor-verification.types";

export interface ClinicVerificationRecord {
  id: string;
  clinicName: string;
  specialization: string;
  submittedDate: string;
  submittedDateIso: string;
  location: string;
  status: VerificationStatus;
  logoUrl?: string;
}

export interface ClinicVerificationQueryParams {
  search: string;
  specialist: string;
  date: string;
  page: number;
  pageSize: number;
}

export interface ClinicVerificationDetailResponse {
  id: string;
  status: VerificationStatus;
  details: ClinicProfessionalDetails;
}
