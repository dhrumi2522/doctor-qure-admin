import { useState } from "react";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { ActionConfirmDialog } from "@/components/common/ActionConfirmDialog";
import { ErrorMessage, LoadingState } from "@/components/common/StateFeedback";
import { ClinicProfessionalDetailsCard } from "@/features/clinics/components/ClinicProfessionalDetailsCard";
import {
  useClinicVerificationDetailQuery,
  useUpdateClinicVerificationStatusMutation,
} from "@/features/verification/hooks/useClinicVerification";
import type { VerificationStatus } from "@/features/verification/types/doctor-verification.types";
import { AdminLayout } from "@/layouts/AdminLayout";

export function ClinicVerificationDetailPage() {
  const { clinicId } = useParams({ from: "/clinic-verification/$clinicId" });
  const navigate = useNavigate();
  const [pendingAction, setPendingAction] = useState<Exclude<
    VerificationStatus,
    "PENDING"
  > | null>(null);

  const { data, isLoading, isError } =
    useClinicVerificationDetailQuery(clinicId);
  const updateStatusMutation = useUpdateClinicVerificationStatusMutation();

  const handleConfirm = async () => {
    if (!pendingAction) return;
    await updateStatusMutation.mutateAsync({
      clinicId,
      status: pendingAction,
    });
    setPendingAction(null);
    await navigate({ to: "/clinic-verification", replace: true });
  };

  return (
    <AdminLayout>
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Link
            to="/clinic-verification"
            aria-label="Back to Clinic Verification"
            className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--brand-heading)]">
            Clinic Details
          </h1>
        </div>

        {data ? (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPendingAction("REJECTED")}
              className="h-9 min-w-[96px] rounded-md border border-[var(--brand-primary)] bg-white px-4 text-xs font-medium text-[var(--brand-primary)]"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => setPendingAction("APPROVED")}
              className="h-9 min-w-[96px] rounded-md bg-[var(--brand-primary)] px-4 text-xs font-medium text-white"
            >
              Approve
            </button>
          </div>
        ) : null}
      </header>

      {isLoading ? <LoadingState label="Loading clinic details..." /> : null}

      {isError ? (
        <ErrorMessage message="Unable to load clinic verification details. Please try again." />
      ) : null}

      {data ? <ClinicProfessionalDetailsCard details={data.details} /> : null}

      <ActionConfirmDialog
        open={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={
          pendingAction === "APPROVED"
            ? "Approve Clinic Application"
            : "Reject Clinic Application"
        }
        description={
          data && pendingAction
            ? `Are you sure you want to ${pendingAction === "APPROVED" ? "approve" : "reject"
            } ${data.details.clinicName}'s verification request?`
            : ""
        }
        confirmLabel={pendingAction === "APPROVED" ? "Approve" : "Reject"}
        variant={pendingAction === "REJECTED" ? "reject" : "approve"}
        isPending={updateStatusMutation.isPending}
        onConfirm={() => void handleConfirm()}
      />
    </AdminLayout>
  );
}
