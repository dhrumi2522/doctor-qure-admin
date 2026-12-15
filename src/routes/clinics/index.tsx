import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { ClinicsPage } from "@/features/clinics/pages/ClinicsPage";

export const Route = createFileRoute("/clinics/")({
  beforeLoad: requireAuth,
  component: ClinicsPage,
});
