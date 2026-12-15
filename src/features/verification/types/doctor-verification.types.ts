import type {
  DoctorDocumentsInfo,
  DoctorExperienceInfo,
  DoctorPersonalInfo,
  DoctorQualificationInfo,
} from "@/features/doctors/types/doctor.types";

export type VerificationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface DoctorVerificationRecord {
  id: string;
  doctorName: string;
  specialization: string;
  submittedDate: string;
  submittedDateIso: string;
  status: VerificationStatus;
  avatarUrl?: string;
}

export interface DoctorVerificationQueryParams {
  search: string;
  specialist: string;
  date: string;
  page: number;
  pageSize: number;
}

export interface DoctorVerificationDetailResponse {
  id: string;
  status: VerificationStatus;
  personal: DoctorPersonalInfo;
  qualification: DoctorQualificationInfo;
  documents: DoctorDocumentsInfo;
  experience: DoctorExperienceInfo;
}
