import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { DoctorDetailsPage } from "@/features/doctors/pages/DoctorDetailsPage";

export const Route = createFileRoute("/doctors/$doctorId")({
  beforeLoad: requireAuth,
  component: DoctorDetailsPage,
});
