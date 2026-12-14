import type {
  PatientDetailResponse,
  PatientRecord,
} from "@/features/patients/types/patient.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";
import { queryMockCollection } from "./query-helper";

export const MOCK_PATIENTS: PatientRecord[] = [
  { id: "1232", patientName: "Aarav Sharma", mobileNumber: "+91 98765 43210", registrationDate: "12 Jan 2026", totalAppointments: 5, status: "ACTIVE" },
  { id: "1233", patientName: "Priya Nair", mobileNumber: "+91 98234 11223", registrationDate: "14 Jan 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1234", patientName: "Rohan Verma", mobileNumber: "+91 97654 33445", registrationDate: "18 Jan 2026", totalAppointments: 8, status: "ACTIVE" },
  { id: "1235", patientName: "Ananya Iyer", mobileNumber: "+91 99112 55667", registrationDate: "21 Jan 2026", totalAppointments: 1, status: "INACTIVE" },
  { id: "1236", patientName: "Vikram Patel", mobileNumber: "+91 98450 77889", registrationDate: "25 Jan 2026", totalAppointments: 6, status: "ACTIVE" },
  { id: "1237", patientName: "Sneha Kulkarni", mobileNumber: "+91 96321 44556", registrationDate: "29 Jan 2026", totalAppointments: 3, status: "INACTIVE" },
  { id: "1238", patientName: "Karthik Reddy", mobileNumber: "+91 98801 99001", registrationDate: "02 Feb 2026", totalAppointments: 11, status: "ACTIVE" },
  { id: "1239", patientName: "Meera Joshi", mobileNumber: "+91 97123 66778", registrationDate: "05 Feb 2026", totalAppointments: 4, status: "ACTIVE" },
  { id: "1240", patientName: "Aditya Rao", mobileNumber: "+91 98987 12345", registrationDate: "09 Feb 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1241", patientName: "Divya Menon", mobileNumber: "+91 99456 78901", registrationDate: "11 Feb 2026", totalAppointments: 7, status: "ACTIVE" },
  { id: "1242", patientName: "Siddharth Gupta", mobileNumber: "+91 98111 22334", registrationDate: "15 Feb 2026", totalAppointments: 3, status: "INACTIVE" },
  { id: "1243", patientName: "Neha Deshmukh", mobileNumber: "+91 97412 88990", registrationDate: "18 Feb 2026", totalAppointments: 9, status: "ACTIVE" },
  { id: "1244", patientName: "Arjun Malhotra", mobileNumber: "+91 98220 34567", registrationDate: "22 Feb 2026", totalAppointments: 5, status: "ACTIVE" },
  { id: "1245", patientName: "Kavya Krishnan", mobileNumber: "+91 99001 45678", registrationDate: "26 Feb 2026", totalAppointments: 1, status: "INACTIVE" },
  { id: "1246", patientName: "Rahul Choudhary", mobileNumber: "+91 97310 56789", registrationDate: "01 Mar 2026", totalAppointments: 4, status: "ACTIVE" },
  { id: "1247", patientName: "Pooja Bansal", mobileNumber: "+91 98675 67890", registrationDate: "04 Mar 2026", totalAppointments: 6, status: "ACTIVE" },
  { id: "1248", patientName: "Nikhil Saxena", mobileNumber: "+91 99887 76543", registrationDate: "07 Mar 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1249", patientName: "Ritika Agarwal", mobileNumber: "+91 98190 87654", registrationDate: "10 Mar 2026", totalAppointments: 10, status: "ACTIVE" },
  { id: "1250", patientName: "Manish Tiwari", mobileNumber: "+91 97555 43219", registrationDate: "14 Mar 2026", totalAppointments: 3, status: "INACTIVE" },
  { id: "1251", patientName: "Shruti Hegde", mobileNumber: "+91 98444 98765", registrationDate: "17 Mar 2026", totalAppointments: 5, status: "ACTIVE" },
  { id: "1252", patientName: "Deepak Bhatia", mobileNumber: "+91 99222 11122", registrationDate: "20 Mar 2026", totalAppointments: 7, status: "ACTIVE" },
  { id: "1253", patientName: "Ishita Chatterjee", mobileNumber: "+91 98333 22233", registrationDate: "24 Mar 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1254", patientName: "Varun Kapoor", mobileNumber: "+91 97666 33344", registrationDate: "27 Mar 2026", totalAppointments: 8, status: "ACTIVE" },
  { id: "1255", patientName: "Tanvi Shetty", mobileNumber: "+91 98555 44455", registrationDate: "30 Mar 2026", totalAppointments: 4, status: "ACTIVE" },
];

export async function mockFetchPatients(
  params: ManagementQueryParams
): Promise<PaginatedResult<PatientRecord>> {
  return queryMockCollection(
    MOCK_PATIENTS,
    params,
    (item) => `${item.id} ${item.patientName} ${item.mobileNumber} ${item.registrationDate}`,
    (item, sortBy) => {
      switch (sortBy) {
        case "id":
          return Number(item.id);
        case "patientName":
          return item.patientName;
        case "totalAppointments":
          return item.totalAppointments;
        case "status":
          return item.status;
        default:
          return item.id;
      }
    }
  );
}

export async function mockFetchPatientById(
  patientId: string
): Promise<PatientDetailResponse> {
  const basePatient =
    MOCK_PATIENTS.find((p) => p.id === patientId) ?? MOCK_PATIENTS[0];

  return {
    id: basePatient.id,
    members: [
      {
        id: `${basePatient.id}-primary`,
        displayName: basePatient.patientName,
        personal: {
          patientId: `DQ_${basePatient.id}`,
          mobileNumber: basePatient.mobileNumber,
          registrationDate: basePatient.registrationDate,
          status: basePatient.status,
          email: `${basePatient.patientName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
          bloodGroup: "O+",
          height: "174 cm",
          weight: "72 kg",
          dateOfBirth: "14 Aug 1994",
          city: "Bengaluru",
          medicalReports: [
            {
              id: "rep-1",
              fileName: "Complete_Blood_Count.pdf",
              url: "#report-cbc",
            },
            {
              id: "rep-2",
              fileName: "Lipid_Profile_Report.pdf",
              url: "#report-lipid",
            },
          ],
        },
        lifestyle: {
          smokingHabits: "Non-smoker",
          alcoholConsumption: "Occasional",
          activityLevel: "Moderately Active",
          foodPreference: "Vegetarian",
          occupation: "Software Engineer",
        },
        medical: {
          allergies: "Penicillin, Dust Mites",
          currentMedications: "Vitamin D3 1000 IU",
          pastMedications: "Azithromycin 500mg (2024)",
          chronicDiseases: "None",
          injuries: "Left ankle sprain (2021)",
          surgeries: "None",
        },
        appointments: [
          {
            id: "1232",
            doctorName: "Dr. Rajesh Mehta",
            symptoms: "Mild chest discomfort",
            appointmentType: "Video Call",
            appointmentDate: "18 Mar 2026",
            time: "10:30 AM",
            status: "COMPLETED",
            prescriptionSummary:
              "Tab. Pantoprazole 40mg once daily before breakfast for 7 days. Follow-up ECG if symptoms persist.",
          },
          {
            id: "1233",
            doctorName: "Dr. Kavita Deshpande",
            symptoms: "Seasonal fever & cough",
            appointmentType: "Physical",
            appointmentDate: "22 Mar 2026",
            time: "04:15 PM",
            status: "PENDING",
          },
          {
            id: "1234",
            doctorName: "Dr. Anjali Kapoor",
            symptoms: "Routine health check",
            appointmentType: "Video Call",
            appointmentDate: "25 Mar 2026",
            time: "11:00 AM",
            status: "CANCELED",
          },
          {
            id: "1235",
            doctorName: "Dr. Vivek Kulkarni",
            symptoms: "Migraine headache",
            appointmentType: "Physical",
            appointmentDate: "29 Mar 2026",
            time: "06:00 PM",
            status: "COMPLETED",
            prescriptionSummary:
              "Tab. Sumatriptan 50mg SOS at onset of headache. Maintain hydration and regular sleep schedule.",
          },
        ],
        consultations: [
          {
            id: "1232",
            doctorName: "Dr. Rajesh Mehta",
            symptoms: "Mild chest discomfort",
            appointmentDate: "18 Mar 2026",
            time: "10:30 AM",
            status: "COMPLETED",
            prescriptionSummary:
              "Tab. Pantoprazole 40mg once daily before breakfast for 7 days.",
          },
          {
            id: "1235",
            doctorName: "Dr. Vivek Kulkarni",
            symptoms: "Migraine headache",
            appointmentDate: "29 Mar 2026",
            time: "06:00 PM",
            status: "COMPLETED",
            prescriptionSummary:
              "Tab. Sumatriptan 50mg SOS at onset of headache.",
          },
          {
            id: "1238",
            doctorName: "Dr. Nandini Rao",
            symptoms: "Eye strain & dryness",
            appointmentDate: "02 Apr 2026",
            time: "03:00 PM",
            status: "COMPLETED",
            prescriptionSummary:
              "Carboxymethylcellulose 0.5% eye drops, 1 drop in each eye 3 times daily.",
          },
        ],
        payments: {
          totalPaid: 12800,
          totalRefunded: 800,
          items: [
            {
              id: "1232",
              doctorName: "Dr. Rajesh Mehta",
              symptoms: "Mild chest discomfort",
              appointmentDate: "18 Mar 2026",
              time: "10:30 AM",
              amount: 800,
              status: "PAID",
            },
            {
              id: "1234",
              doctorName: "Dr. Anjali Kapoor",
              symptoms: "Routine health check",
              appointmentDate: "25 Mar 2026",
              time: "11:00 AM",
              amount: 800,
              status: "REFUND",
            },
            {
              id: "1235",
              doctorName: "Dr. Vivek Kulkarni",
              symptoms: "Migraine headache",
              appointmentDate: "29 Mar 2026",
              time: "06:00 PM",
              amount: 800,
              status: "PAID",
            },
          ],
        },
      },
      {
        id: `${basePatient.id}-relation`,
        displayName: "Meera Sharma",
        relationLabel: "Spouse",
        personal: {
          patientId: `DQ_${basePatient.id}_R1`,
          mobileNumber: "+91 98765 00112",
          registrationDate: "20 Feb 2026",
          status: "ACTIVE",
          email: "meera.sharma@example.com",
          bloodGroup: "A+",
          height: "162 cm",
          weight: "58 kg",
          dateOfBirth: "03 Nov 1996",
          city: "Bengaluru",
          medicalReports: [
            {
              id: "rep-r1",
              fileName: "Thyroid_Panel_Feb2026.pdf",
              url: "#report-thyroid",
            },
          ],
        },
        lifestyle: {
          smokingHabits: "Non-smoker",
          alcoholConsumption: "None",
          activityLevel: "Active",
          foodPreference: "Vegetarian",
          occupation: "Product Designer",
        },
        medical: {
          allergies: "None",
          currentMedications: "Folic Acid 5mg",
          pastMedications: "None",
          chronicDiseases: "None",
          injuries: "None",
          surgeries: "None",
        },
        appointments: [
          {
            id: "1301",
            doctorName: "Dr. Anjali Kapoor",
            symptoms: "Annual wellness check",
            appointmentType: "Physical",
            appointmentDate: "10 Mar 2026",
            time: "11:30 AM",
            status: "COMPLETED",
            prescriptionSummary: "Continue daily multivitamins and balanced diet.",
          },
        ],
        consultations: [
          {
            id: "1301",
            doctorName: "Dr. Anjali Kapoor",
            symptoms: "Annual wellness check",
            appointmentDate: "10 Mar 2026",
            time: "11:30 AM",
            status: "COMPLETED",
            prescriptionSummary: "Continue daily multivitamins and balanced diet.",
          },
        ],
        payments: {
          totalPaid: 700,
          totalRefunded: 0,
          items: [
            {
              id: "1301",
              doctorName: "Dr. Anjali Kapoor",
              symptoms: "Annual wellness check",
              appointmentDate: "10 Mar 2026",
              time: "11:30 AM",
              amount: 700,
              status: "PAID",
            },
          ],
        },
      },
    ],
  };
}
