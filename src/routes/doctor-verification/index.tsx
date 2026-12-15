import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { DoctorVerificationPage } from "@/features/verification/pages/DoctorVerificationPage";

export const Route = createFileRoute("/doctor-verification/")({
  beforeLoad: requireAuth,
  component: DoctorVerificationPage,
});
