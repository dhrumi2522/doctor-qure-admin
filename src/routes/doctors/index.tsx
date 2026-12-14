import { createFileRoute } from "@tanstack/react-router";
import { requireAuth } from "@/features/auth/services/route-guard";
import { DoctorsPage } from "@/features/doctors/pages/DoctorsPage";

export const Route = createFileRoute("/doctors/")({
  beforeLoad: requireAuth,
  component: DoctorsPage,
});
