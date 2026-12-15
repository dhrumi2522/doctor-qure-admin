import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { ClinicVerificationPage } from "@/features/verification/pages/ClinicVerificationPage";

export const Route = createFileRoute("/clinic-verification/")({
  beforeLoad: requireAuth,
  component: ClinicVerificationPage,
});
