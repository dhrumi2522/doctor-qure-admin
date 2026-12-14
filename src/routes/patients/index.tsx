import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { PatientsPage } from "@/features/patients/pages/PatientsPage";

export const Route = createFileRoute("/patients/")({
  beforeLoad: requireAuth,
  component: PatientsPage,
});
