import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { PatientDetailsPage } from "@/features/patients/pages/PatientDetailsPage";

export const Route = createFileRoute("/patients/$patientId")({
  beforeLoad: requireAuth,
  component: PatientDetailsPage,
});
