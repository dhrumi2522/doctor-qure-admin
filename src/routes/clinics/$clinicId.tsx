import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { ClinicDetailsPage } from "@/features/clinics/pages/ClinicDetailsPage";

export const Route = createFileRoute("/clinics/$clinicId")({
  beforeLoad: requireAuth,
  component: ClinicDetailsPage,
});
