import type {
  DoctorDetailResponse,
  DoctorRecord,
} from "@/features/doctors/types/doctor.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";
import { queryMockCollection } from "./query-helper";

export const MOCK_DOCTORS: DoctorRecord[] = [
  { id: "1232", doctorName: "Dr. Rajesh Mehta", specialization: "Cardiology", experience: "12 Years", experienceYears: 12, registrationNumber: "MCI-48291", consultationFee: 800, status: "ACTIVE" },
  { id: "1233", doctorName: "Dr. Sunita Krishnan", specialization: "Dermatology", experience: "8 Years", experienceYears: 8, registrationNumber: "MCI-51904", consultationFee: 600, status: "INACTIVE" },
  { id: "1234", doctorName: "Dr. Amitabh Sengupta", specialization: "Orthopedics", experience: "15 Years", experienceYears: 15, registrationNumber: "MCI-39012", consultationFee: 900, status: "INACTIVE" },
  { id: "1235", doctorName: "Dr. Kavita Deshpande", specialization: "Pediatrics", experience: "10 Years", experienceYears: 10, registrationNumber: "MCI-61230", consultationFee: 550, status: "ACTIVE" },
  { id: "1236", doctorName: "Dr. Suresh Menon", specialization: "Neurology", experience: "14 Years", experienceYears: 14, registrationNumber: "MCI-44782", consultationFee: 1100, status: "INACTIVE" },
  { id: "1237", doctorName: "Dr. Anjali Kapoor", specialization: "Gynecology", experience: "9 Years", experienceYears: 9, registrationNumber: "MCI-58319", consultationFee: 700, status: "ACTIVE" },
  { id: "1238", doctorName: "Dr. Vivek Kulkarni", specialization: "General Medicine", experience: "11 Years", experienceYears: 11, registrationNumber: "MCI-50128", consultationFee: 500, status: "INACTIVE" },
  { id: "1239", doctorName: "Dr. Nandini Rao", specialization: "Ophthalmology", experience: "7 Years", experienceYears: 7, registrationNumber: "MCI-64902", consultationFee: 650, status: "ACTIVE" },
  { id: "1240", doctorName: "Dr. Harishankar Iyer", specialization: "ENT", experience: "13 Years", experienceYears: 13, registrationNumber: "MCI-47321", consultationFee: 600, status: "ACTIVE" },
  { id: "1241", doctorName: "Dr. Pallavi Joshi", specialization: "Psychiatry", experience: "6 Years", experienceYears: 6, registrationNumber: "MCI-68110", consultationFee: 950, status: "INACTIVE" },
  { id: "1242", doctorName: "Dr. Manoj Verma", specialization: "Pulmonology", experience: "16 Years", experienceYears: 16, registrationNumber: "MCI-37654", consultationFee: 850, status: "ACTIVE" },
  { id: "1243", doctorName: "Dr. Rekha Subramanian", specialization: "Endocrinology", experience: "11 Years", experienceYears: 11, registrationNumber: "MCI-52410", consultationFee: 750, status: "INACTIVE" },
  { id: "1244", doctorName: "Dr. Pranav Bhat", specialization: "Urology", experience: "14 Years", experienceYears: 14, registrationNumber: "MCI-45109", consultationFee: 900, status: "ACTIVE" },
  { id: "1245", doctorName: "Dr. Shalini Nair", specialization: "Cardiology", experience: "9 Years", experienceYears: 9, registrationNumber: "MCI-59087", consultationFee: 800, status: "ACTIVE" },
  { id: "1246", doctorName: "Dr. Deepak Choudhary", specialization: "Dermatology", experience: "5 Years", experienceYears: 5, registrationNumber: "MCI-70234", consultationFee: 500, status: "INACTIVE" },
  { id: "1247", doctorName: "Dr. Swati Agarwal", specialization: "Pediatrics", experience: "12 Years", experienceYears: 12, registrationNumber: "MCI-49876", consultationFee: 600, status: "ACTIVE" },
  { id: "1248", doctorName: "Dr. Arvind Shetty", specialization: "Orthopedics", experience: "18 Years", experienceYears: 18, registrationNumber: "MCI-34561", consultationFee: 1000, status: "ACTIVE" },
  { id: "1249", doctorName: "Dr. Meenakshi Pillai", specialization: "General Medicine", experience: "8 Years", experienceYears: 8, registrationNumber: "MCI-60432", consultationFee: 450, status: "INACTIVE" },
  { id: "1250", doctorName: "Dr. Gaurav Malhotra", specialization: "Gastroenterology", experience: "13 Years", experienceYears: 13, registrationNumber: "MCI-46789", consultationFee: 950, status: "ACTIVE" },
  { id: "1251", doctorName: "Dr. Bhavna Tiwari", specialization: "Gynecology", experience: "10 Years", experienceYears: 10, registrationNumber: "MCI-55123", consultationFee: 700, status: "ACTIVE" },
  { id: "1252", doctorName: "Dr. Rameshwar Sinha", specialization: "Neurology", experience: "17 Years", experienceYears: 17, registrationNumber: "MCI-36098", consultationFee: 1200, status: "INACTIVE" },
  { id: "1253", doctorName: "Dr. Preeti Bansal", specialization: "Ophthalmology", experience: "7 Years", experienceYears: 7, registrationNumber: "MCI-63890", consultationFee: 650, status: "ACTIVE" },
  { id: "1254", doctorName: "Dr. Kunal Saxena", specialization: "ENT", experience: "9 Years", experienceYears: 9, registrationNumber: "MCI-57201", consultationFee: 600, status: "INACTIVE" },
  { id: "1255", doctorName: "Dr. Vaishali Hegde", specialization: "Psychiatry", experience: "11 Years", experienceYears: 11, registrationNumber: "MCI-51092", consultationFee: 900, status: "ACTIVE" },
];

export async function mockFetchDoctors(
  params: ManagementQueryParams
): Promise<PaginatedResult<DoctorRecord>> {
  return queryMockCollection(
    MOCK_DOCTORS,
    params,
    (item) =>
      `${item.id} ${item.doctorName} ${item.specialization} ${item.registrationNumber}`,
    (item, sortBy) => {
      switch (sortBy) {
        case "id":
          return Number(item.id);
        case "doctorName":
          return item.doctorName;
        case "specialization":
          return item.specialization;
        case "experience":
          return item.experienceYears;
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

export async function mockFetchDoctorById(
  doctorId: string
): Promise<DoctorDetailResponse> {
  const baseDoctor =
    MOCK_DOCTORS.find((d) => d.id === doctorId) ?? MOCK_DOCTORS[0];

  return {
    id: baseDoctor.id,
    personal: {
      doctorId: `DOC_${baseDoctor.id}`,
      fullName: baseDoctor.doctorName,
      registrationDate: "10 Jan 2025",
      dateOfBirth: "22 May 1982",
      phoneNumber: "+91 98765 11220",
      city: "Bengaluru",
      yearsOfExperience: baseDoctor.experience,
      gender: "Male",
      language: "English, Hindi",
      specialties: baseDoctor.specialization,
      bio: `Senior ${baseDoctor.specialization} specialist with ${baseDoctor.experience} of clinical and telemedicine experience.`,
    },
    qualification: {
      qualification: "MBBS, MD",
      collegeUniversity: "All India Institute of Medical Sciences",
      completionYear: "2011",
      awardName: "Best Clinical Excellence Award",
      awardYear: "2021",
      awardExperience: baseDoctor.experience,
      awardGender: "Male",
      registrationNumber: baseDoctor.registrationNumber,
      registrationCouncil: "Medical Council of India",
      registrationYear: "2012",
    },
    documents: {
      qualificationProof: "Qualification.pdf",
      registrationProof: "Registration.pdf",
      identityProof: "Identity.pdf",
    },
    experience: {
      title: `Senior Consultant - ${baseDoctor.specialization}`,
      hospitalInstitute: "Apollo Care Hospital",
      city: "Bengaluru",
      startYear: "2018",
      endYear: "Present",
      experienceLetter: "Experience_Letter.pdf",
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
        symptoms: "Routine cardiac checkup",
        appointmentType: "Video Call",
        appointmentDate: "25 Mar 2026",
        time: "11:00 AM",
        status: "COMPLETED",
        prescriptionSummary:
          "Continue daily 30-minute brisk walk and low-sodium diet.",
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
        symptoms: "Routine cardiac checkup",
        appointmentDate: "25 Mar 2026",
        time: "11:00 AM",
        status: "COMPLETED",
        prescriptionSummary:
          "Continue daily 30-minute brisk walk and low-sodium diet.",
      },
      {
        id: "1239",
        patientName: "Meera Joshi",
        symptoms: "Palpitations & fatigue",
        appointmentDate: "29 Mar 2026",
        time: "02:30 PM",
        status: "COMPLETED",
        prescriptionSummary:
          "Order thyroid panel and CBC; follow up in 1 week.",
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
          symptoms: "Routine cardiac checkup",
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
