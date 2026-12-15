import type {
  ClinicVerificationDetailResponse,
  ClinicVerificationQueryParams,
  ClinicVerificationRecord,
} from "@/features/verification/types/clinic-verification.types";
import type { VerificationStatus } from "@/features/verification/types/doctor-verification.types";
import type { PaginatedResult } from "@/types/management";

const INITIAL_PENDING_CLINICS: ClinicVerificationRecord[] = [
  { id: "2646", clinicName: "City Heart Center", specialization: "Cardiology", submittedDate: "16th January, 2026", submittedDateIso: "2026-01-16", location: "Cardiology Center, Bengaluru", status: "PENDING" },
  { id: "2647", clinicName: "Lotus Skin & Hair", specialization: "Dermatology", submittedDate: "16th January, 2026", submittedDateIso: "2026-01-16", location: "Indiranagar, Bengaluru", status: "PENDING" },
  { id: "2648", clinicName: "OrthoPlus Clinic", specialization: "Orthopedics", submittedDate: "17th January, 2026", submittedDateIso: "2026-01-17", location: "Koramangala, Bengaluru", status: "PENDING" },
  { id: "2649", clinicName: "Sunrise Pediatrics", specialization: "Pediatrics", submittedDate: "17th January, 2026", submittedDateIso: "2026-01-17", location: "Bandra West, Mumbai", status: "PENDING" },
  { id: "2650", clinicName: "NeuroCare Institute", specialization: "Neurology", submittedDate: "18th January, 2026", submittedDateIso: "2026-01-18", location: "Andheri East, Mumbai", status: "PENDING" },
  { id: "2651", clinicName: "Grace Women's Clinic", specialization: "Gynecology", submittedDate: "18th January, 2026", submittedDateIso: "2026-01-18", location: "Jubilee Hills, Hyderabad", status: "PENDING" },
  { id: "2652", clinicName: "VisionPlus Eye Care", specialization: "Ophthalmology", submittedDate: "19th January, 2026", submittedDateIso: "2026-01-19", location: "Banjara Hills, Hyderabad", status: "PENDING" },
  { id: "2653", clinicName: "ClearSound ENT Center", specialization: "ENT", submittedDate: "19th January, 2026", submittedDateIso: "2026-01-19", location: "Adyar, Chennai", status: "PENDING" },
  { id: "2654", clinicName: "BreatheWell Chest Clinic", specialization: "Pulmonology", submittedDate: "20th January, 2026", submittedDateIso: "2026-01-20", location: "Vasant Vihar, Delhi", status: "PENDING" },
  { id: "2655", clinicName: "Harmony Mind Clinic", specialization: "Psychiatry", submittedDate: "20th January, 2026", submittedDateIso: "2026-01-20", location: "HSR Layout, Bengaluru", status: "PENDING" },
  { id: "2656", clinicName: "Prime Health Hub", specialization: "Multi-Specialty", submittedDate: "21st January, 2026", submittedDateIso: "2026-01-21", location: "Salt Lake, Kolkata", status: "PENDING" },
  { id: "2657", clinicName: "EndoCare Wellness", specialization: "Endocrinology", submittedDate: "21st January, 2026", submittedDateIso: "2026-01-21", location: "Kalyani Nagar, Pune", status: "PENDING" },
];

let pendingClinicsStore: ClinicVerificationRecord[] = [
  ...INITIAL_PENDING_CLINICS,
];

export const CLINIC_SPECIALISTS = Array.from(
  new Set(INITIAL_PENDING_CLINICS.map((c) => c.specialization))
).sort();

export async function mockFetchClinicVerifications(
  params: ClinicVerificationQueryParams
): Promise<PaginatedResult<ClinicVerificationRecord>> {
  const query = params.search.trim().toLowerCase();

  const filtered = pendingClinicsStore.filter((item) => {
    if (item.status !== "PENDING") return false;
    if (
      params.specialist !== "ALL" &&
      item.specialization !== params.specialist
    ) {
      return false;
    }
    if (params.date && item.submittedDateIso !== params.date) {
      return false;
    }
    if (
      query &&
      !`${item.id} ${item.clinicName} ${item.specialization} ${item.location}`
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

export async function mockFetchClinicVerificationById(
  clinicId: string
): Promise<ClinicVerificationDetailResponse> {
  const record =
    pendingClinicsStore.find((c) => c.id === clinicId) ??
    INITIAL_PENDING_CLINICS.find((c) => c.id === clinicId) ??
    INITIAL_PENDING_CLINICS[0];

  return {
    id: record.id,
    status: record.status,
    details: {
      clinicId: `CLN_${record.id}`,
      clinicName: record.clinicName,
      registrationDate: record.submittedDate,
      city: record.location.split(",")[1]?.trim() || "Bengaluru",
      locality: record.location.split(",")[0]?.trim() || "Central",
      address: `${record.location}`,
      timing: "09:00 AM - 08:00 PM",
      specialties: record.specialization,
      contactNumber: "+91 80 4123 4567",
      consultationFees: "₹700",
      ownerName: "Dr. Rajesh Mehta",
      proofOfOwnership: "Upload_Proof_of_Ownership.pdf",
      yearOfFoundation: "2018",
      description: `${record.clinicName} is applying to join the Doctor Qure platform as a verified ${record.specialization} clinic.`,
      otherImages: ["img-1", "img-2", "img-3", "img-4"],
    },
  };
}

export async function mockUpdateClinicVerificationStatus(
  clinicId: string,
  status: Exclude<VerificationStatus, "PENDING">
): Promise<{ id: string; status: VerificationStatus }> {
  pendingClinicsStore = pendingClinicsStore.map((item) =>
    item.id === clinicId ? { ...item, status } : item
  );
  return { id: clinicId, status };
}
