import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { DoctorVerificationDetailPage } from "@/features/verification/pages/DoctorVerificationDetailPage";

export const Route = createFileRoute("/doctor-verification/$doctorId")({
  beforeLoad: requireAuth,
  component: DoctorVerificationDetailPage,
});
