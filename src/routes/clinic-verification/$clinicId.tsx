import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { ClinicVerificationDetailPage } from "@/features/verification/pages/ClinicVerificationDetailPage";

export const Route = createFileRoute("/clinic-verification/$clinicId")({
  beforeLoad: requireAuth,
  component: ClinicVerificationDetailPage,
});
