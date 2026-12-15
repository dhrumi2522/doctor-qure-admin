import type {
  ClinicDetailResponse,
  ClinicRecord,
} from "@/features/clinics/types/clinic.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";
import { queryMockCollection } from "./query-helper";

export const MOCK_CLINICS: ClinicRecord[] = [
  { id: "1232", clinicName: "Apollo Care Clinic", specialization: "Multi-Specialty", ownerName: "Dr. Rajesh Mehta", registrationNumber: "CLN-10482", consultationFee: 700, status: "ACTIVE" },
  { id: "1233", clinicName: "City Heart Center", specialization: "Cardiology", ownerName: "Dr. Shalini Nair", registrationNumber: "CLN-10914", consultationFee: 900, status: "INACTIVE" },
  { id: "1234", clinicName: "Lotus Skin & Hair", specialization: "Dermatology", ownerName: "Dr. Sunita Krishnan", registrationNumber: "CLN-11205", consultationFee: 600, status: "ACTIVE" },
  { id: "1235", clinicName: "MedLife Diagnostics", specialization: "General Medicine", ownerName: "Dr. Vivek Kulkarni", registrationNumber: "CLN-11589", consultationFee: 500, status: "INACTIVE" },
  { id: "1236", clinicName: "Sunrise Pediatrics", specialization: "Pediatrics", ownerName: "Dr. Kavita Deshpande", registrationNumber: "CLN-11842", consultationFee: 550, status: "INACTIVE" },
  { id: "1237", clinicName: "OrthoPlus Clinic", specialization: "Orthopedics", ownerName: "Dr. Amitabh Sengupta", registrationNumber: "CLN-12031", consultationFee: 850, status: "ACTIVE" },
  { id: "1238", clinicName: "NeuroCare Institute", specialization: "Neurology", ownerName: "Dr. Suresh Menon", registrationNumber: "CLN-12410", consultationFee: 1100, status: "INACTIVE" },
  { id: "1239", clinicName: "Grace Women's Clinic", specialization: "Gynecology", ownerName: "Dr. Anjali Kapoor", registrationNumber: "CLN-12764", consultationFee: 700, status: "ACTIVE" },
  { id: "1240", clinicName: "VisionPlus Eye Care", specialization: "Ophthalmology", ownerName: "Dr. Nandini Rao", registrationNumber: "CLN-13019", consultationFee: 650, status: "INACTIVE" },
  { id: "1241", clinicName: "BreatheWell Chest Clinic", specialization: "Pulmonology", ownerName: "Dr. Manoj Verma", registrationNumber: "CLN-13380", consultationFee: 800, status: "ACTIVE" },
  { id: "1242", clinicName: "Harmony Mind Clinic", specialization: "Psychiatry", ownerName: "Dr. Pallavi Joshi", registrationNumber: "CLN-13652", consultationFee: 950, status: "INACTIVE" },
  { id: "1243", clinicName: "ClearSound ENT Center", specialization: "ENT", ownerName: "Dr. Harishankar Iyer", registrationNumber: "CLN-13904", consultationFee: 600, status: "INACTIVE" },
  { id: "1244", clinicName: "Prime Health Hub", specialization: "Multi-Specialty", ownerName: "Dr. Meenakshi Pillai", registrationNumber: "CLN-14211", consultationFee: 500, status: "ACTIVE" },
  { id: "1245", clinicName: "EndoCare Wellness", specialization: "Endocrinology", ownerName: "Dr. Rekha Subramanian", registrationNumber: "CLN-14590", consultationFee: 750, status: "ACTIVE" },
  { id: "1246", clinicName: "GastroRelief Clinic", specialization: "Gastroenterology", ownerName: "Dr. Gaurav Malhotra", registrationNumber: "CLN-14822", consultationFee: 950, status: "INACTIVE" },
  { id: "1247", clinicName: "Apex Urology Center", specialization: "Urology", ownerName: "Dr. Pranav Bhat", registrationNumber: "CLN-15103", consultationFee: 900, status: "ACTIVE" },
  { id: "1248", clinicName: "KiddoCare Clinic", specialization: "Pediatrics", ownerName: "Dr. Swati Agarwal", registrationNumber: "CLN-15468", consultationFee: 600, status: "ACTIVE" },
  { id: "1249", clinicName: "JointMotion Ortho", specialization: "Orthopedics", ownerName: "Dr. Arvind Shetty", registrationNumber: "CLN-15791", consultationFee: 1000, status: "INACTIVE" },
  { id: "1250", clinicName: "DermaGlow Studio", specialization: "Dermatology", ownerName: "Dr. Deepak Choudhary", registrationNumber: "CLN-16044", consultationFee: 550, status: "ACTIVE" },
  { id: "1251", clinicName: "MotherCare Clinic", specialization: "Gynecology", ownerName: "Dr. Bhavna Tiwari", registrationNumber: "CLN-16329", consultationFee: 700, status: "ACTIVE" },
  { id: "1252", clinicName: "Brain & Spine Center", specialization: "Neurology", ownerName: "Dr. Rameshwar Sinha", registrationNumber: "CLN-16670", consultationFee: 1200, status: "INACTIVE" },
  { id: "1253", clinicName: "BrightSight Eye Clinic", specialization: "Ophthalmology", ownerName: "Dr. Preeti Bansal", registrationNumber: "CLN-16915", consultationFee: 650, status: "ACTIVE" },
  { id: "1254", clinicName: "Metro ENT Care", specialization: "ENT", ownerName: "Dr. Kunal Saxena", registrationNumber: "CLN-17288", consultationFee: 600, status: "INACTIVE" },
  { id: "1255", clinicName: "Serene Mind Center", specialization: "Psychiatry", ownerName: "Dr. Vaishali Hegde", registrationNumber: "CLN-17502", consultationFee: 900, status: "ACTIVE" },
];

export async function mockFetchClinics(
  params: ManagementQueryParams
): Promise<PaginatedResult<ClinicRecord>> {
  return queryMockCollection(
    MOCK_CLINICS,
    params,
    (item) =>
      `${item.id} ${item.clinicName} ${item.specialization} ${item.ownerName} ${item.registrationNumber}`,
    (item, sortBy) => {
      switch (sortBy) {
        case "id":
          return Number(item.id);
        case "clinicName":
          return item.clinicName;
        case "specialization":
          return item.specialization;
        case "ownerName":
          return item.ownerName;
        case "consultationFee":
          return item.consultationFee;
        case "status":
          return item.status;
        default:
          return item.id;
      }
    }
  );
}

export async function mockFetchClinicById(
  clinicId: string
): Promise<ClinicDetailResponse> {
  const baseClinic =
    MOCK_CLINICS.find((c) => c.id === clinicId) ?? MOCK_CLINICS[0];

  return {
    id: baseClinic.id,
    details: {
      clinicId: `CLN_${baseClinic.id}`,
      clinicName: baseClinic.clinicName,
      registrationDate: "10 Jan 2025",
      city: "Bengaluru",
      locality: "Indiranagar",
      address: "100 Feet Road, Near Metro Station",
      timing: "09:00 AM - 08:00 PM",
      specialties: baseClinic.specialization,
      contactNumber: "+91 80 4123 4567",
      consultationFees: `₹${baseClinic.consultationFee}`,
      ownerName: baseClinic.ownerName,
      proofOfOwnership: "Proof_of_Ownership.pdf",
      yearOfFoundation: "2016",
      description: `${baseClinic.clinicName} is a modern ${baseClinic.specialization} facility offering in-clinic and telemedicine consultations.`,
      otherImages: ["img-1", "img-2", "img-3", "img-4"],
    },
    appointments: [
      {
        id: "1232",
        patientName: "Aarav Sharma",
        symptoms: "Mild chest discomfort",
        appointmentType: "Video Call",
        appointmentDate: "18 Mar 2026",
        time: "10:30 AM",
        status: "COMPLETED",
        prescriptionSummary:
          "Tab. Pantoprazole 40mg once daily before breakfast for 7 days.",
      },
      {
        id: "1233",
        patientName: "Priya Nair",
        symptoms: "Elevated blood pressure",
        appointmentType: "Physical",
        appointmentDate: "22 Mar 2026",
        time: "04:15 PM",
        status: "PENDING",
      },
      {
        id: "1234",
        patientName: "Rohan Verma",
        symptoms: "Routine health checkup",
        appointmentType: "Video Call",
        appointmentDate: "25 Mar 2026",
        time: "11:00 AM",
        status: "COMPLETED",
        prescriptionSummary:
          "Continue daily 30-minute brisk walk and balanced diet.",
      },
    ],
    consultations: [
      {
        id: "1232",
        patientName: "Aarav Sharma",
        symptoms: "Mild chest discomfort",
        appointmentDate: "18 Mar 2026",
        time: "10:30 AM",
        status: "COMPLETED",
        prescriptionSummary:
          "Tab. Pantoprazole 40mg once daily before breakfast for 7 days.",
      },
      {
        id: "1234",
        patientName: "Rohan Verma",
        symptoms: "Routine health checkup",
        appointmentDate: "25 Mar 2026",
        time: "11:00 AM",
        status: "COMPLETED",
        prescriptionSummary:
          "Continue daily 30-minute brisk walk and balanced diet.",
      },
      {
        id: "1239",
        patientName: "Meera Joshi",
        symptoms: "Seasonal allergy symptoms",
        appointmentDate: "29 Mar 2026",
        time: "02:30 PM",
        status: "COMPLETED",
        prescriptionSummary: "Cetirizine 10mg once daily at bedtime for 5 days.",
      },
    ],
    payments: {
      totalPaid: 12800,
      totalRefunded: 800,
      items: [
        {
          id: "1232",
          patientName: "Aarav Sharma",
          symptoms: "Mild chest discomfort",
          appointmentType: "Video Call",
          appointmentDate: "18 Mar 2026",
          time: "10:30 AM",
          amount: 800,
          status: "PAID",
        },
        {
          id: "1233",
          patientName: "Priya Nair",
          symptoms: "Elevated blood pressure",
          appointmentType: "Video Call",
          appointmentDate: "22 Mar 2026",
          time: "04:15 PM",
          amount: 800,
          status: "REFUND",
        },
        {
          id: "1234",
          patientName: "Rohan Verma",
          symptoms: "Routine health checkup",
          appointmentType: "Instant Consultations",
          appointmentDate: "25 Mar 2026",
          time: "11:00 AM",
          amount: 800,
          status: "PAID",
        },
      ],
    },
  };
}
