import type {
  DoctorVerificationDetailResponse,
  DoctorVerificationQueryParams,
  DoctorVerificationRecord,
  VerificationStatus,
} from "@/features/verification/types/doctor-verification.types";
import type { PaginatedResult } from "@/types/management";

const INITIAL_PENDING_DOCTORS: DoctorVerificationRecord[] = [
  { id: "2646", doctorName: "Dr. Aayush Shah", specialization: "Cardiology", submittedDate: "16th January, 2026", submittedDateIso: "2026-01-16", status: "PENDING" },
  { id: "2647", doctorName: "Dr. Nisha Patel", specialization: "Dermatology", submittedDate: "16th January, 2026", submittedDateIso: "2026-01-16", status: "PENDING" },
  { id: "2648", doctorName: "Dr. Vikram Joshi", specialization: "Orthopedics", submittedDate: "17th January, 2026", submittedDateIso: "2026-01-17", status: "PENDING" },
  { id: "2649", doctorName: "Dr. Meera Iyer", specialization: "Pediatrics", submittedDate: "17th January, 2026", submittedDateIso: "2026-01-17", status: "PENDING" },
  { id: "2650", doctorName: "Dr. Arjun Nair", specialization: "Neurology", submittedDate: "18th January, 2026", submittedDateIso: "2026-01-18", status: "PENDING" },
  { id: "2651", doctorName: "Dr. Kavya Menon", specialization: "Gynecology", submittedDate: "18th January, 2026", submittedDateIso: "2026-01-18", status: "PENDING" },
  { id: "2652", doctorName: "Dr. Rohan Kulkarni", specialization: "Cardiology", submittedDate: "19th January, 2026", submittedDateIso: "2026-01-19", status: "PENDING" },
  { id: "2653", doctorName: "Dr. Sneha Reddy", specialization: "Ophthalmology", submittedDate: "19th January, 2026", submittedDateIso: "2026-01-19", status: "PENDING" },
  { id: "2654", doctorName: "Dr. Siddharth Rao", specialization: "ENT", submittedDate: "20th January, 2026", submittedDateIso: "2026-01-20", status: "PENDING" },
  { id: "2655", doctorName: "Dr. Ananya Gupta", specialization: "Dermatology", submittedDate: "20th January, 2026", submittedDateIso: "2026-01-20", status: "PENDING" },
  { id: "2656", doctorName: "Dr. Karan Malhotra", specialization: "Psychiatry", submittedDate: "21st January, 2026", submittedDateIso: "2026-01-21", status: "PENDING" },
  { id: "2657", doctorName: "Dr. Divya Sharma", specialization: "Pediatrics", submittedDate: "21st January, 2026", submittedDateIso: "2026-01-21", status: "PENDING" },
  { id: "2658", doctorName: "Dr. Nikhil Deshmukh", specialization: "General Medicine", submittedDate: "22nd January, 2026", submittedDateIso: "2026-01-22", status: "PENDING" },
  { id: "2659", doctorName: "Dr. Pooja Bansal", specialization: "Gynecology", submittedDate: "22nd January, 2026", submittedDateIso: "2026-01-22", status: "PENDING" },
  { id: "2660", doctorName: "Dr. Pranav Shetty", specialization: "Orthopedics", submittedDate: "23rd January, 2026", submittedDateIso: "2026-01-23", status: "PENDING" },
  { id: "2661", doctorName: "Dr. Ritika Verma", specialization: "Cardiology", submittedDate: "23rd January, 2026", submittedDateIso: "2026-01-23", status: "PENDING" },
];

let pendingDoctorsStore: DoctorVerificationRecord[] = [
  ...INITIAL_PENDING_DOCTORS,
];

export const DOCTOR_SPECIALISTS = Array.from(
  new Set(INITIAL_PENDING_DOCTORS.map((d) => d.specialization))
).sort();

export async function mockFetchDoctorVerifications(
  params: DoctorVerificationQueryParams
): Promise<PaginatedResult<DoctorVerificationRecord>> {
  const query = params.search.trim().toLowerCase();

  const filtered = pendingDoctorsStore.filter((item) => {
    if (item.status !== "PENDING") return false;
    if (params.specialist !== "ALL" && item.specialization !== params.specialist) {
      return false;
    }
    if (params.date && item.submittedDateIso !== params.date) {
      return false;
    }
    if (
      query &&
      !`${item.id} ${item.doctorName} ${item.specialization}`
        .toLowerCase()
        .includes(query)
    ) {
      return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
  const safePage = Math.min(Math.max(1, params.page), totalPages);
  const start = (safePage - 1) * params.pageSize;

  return {
    items: filtered.slice(start, start + params.pageSize),
    total,
    page: safePage,
    pageSize: params.pageSize,
    totalPages,
  };
}

export async function mockFetchDoctorVerificationById(
  doctorId: string
): Promise<DoctorVerificationDetailResponse> {
  const record =
    pendingDoctorsStore.find((d) => d.id === doctorId) ??
    INITIAL_PENDING_DOCTORS.find((d) => d.id === doctorId) ??
    INITIAL_PENDING_DOCTORS[0];

  return {
    id: record.id,
    status: record.status,
    personal: {
      doctorId: `DOC_${record.id}`,
      fullName: record.doctorName,
      registrationDate: record.submittedDate,
      dateOfBirth: "14 Apr 1986",
      phoneNumber: "+91 98765 22410",
      city: "Mumbai",
      yearsOfExperience: "9 Years",
      gender: "Male",
      language: "English, Hindi",
      specialties: record.specialization,
      bio: `Dedicated ${record.specialization} specialist applying to join the Doctor Qure telemedicine platform.`,
    },
    qualification: {
      qualification: "MBBS, MD",
      collegeUniversity: "King Edward Memorial Hospital & Seth GS Medical College",
      completionYear: "2014",
      awardName: "Young Physician Recognition",
      awardYear: "2022",
      awardExperience: "9 Years",
      awardGender: "Male",
      registrationNumber: `MCI-${record.id}9`,
      registrationCouncil: "Maharashtra Medical Council",
      registrationYear: "2015",
    },
    documents: {
      qualificationProof: "Qualification.pdf",
      registrationProof: "Registration.pdf",
      identityProof: "Identity.pdf",
    },
    experience: {
      title: `Consultant - ${record.specialization}`,
      hospitalInstitute: "Fortis Healthcare",
      city: "Mumbai",
      startYear: "2019",
      endYear: "Present",
      experienceLetter: "Experience_Letter.pdf",
    },
  };
}

export async function mockUpdateDoctorVerificationStatus(
  doctorId: string,
  status: Exclude<VerificationStatus, "PENDING">
): Promise<{ id: string; status: VerificationStatus }> {
  pendingDoctorsStore = pendingDoctorsStore.map((item) =>
    item.id === doctorId ? { ...item, status } : item
  );
  return { id: doctorId, status };
}
