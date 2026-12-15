import { useState } from "react";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { ActionConfirmDialog } from "@/components/common/ActionConfirmDialog";
import { ErrorMessage, LoadingState } from "@/components/common/StateFeedback";
import { DoctorPersonalDetailsTab } from "@/features/doctors/components/tabs/DoctorPersonalDetailsTab";
import {
  useDoctorVerificationDetailQuery,
  useUpdateDoctorVerificationStatusMutation,
} from "@/features/verification/hooks/useDoctorVerification";
import type { VerificationStatus } from "@/features/verification/types/doctor-verification.types";
import { AdminLayout } from "@/layouts/AdminLayout";

export function DoctorVerificationDetailPage() {
  const { doctorId } = useParams({ from: "/doctor-verification/$doctorId" });
  const navigate = useNavigate();
  const [pendingAction, setPendingAction] = useState<Exclude<
    VerificationStatus,
    "PENDING"
  > | null>(null);

  const { data, isLoading, isError } =
    useDoctorVerificationDetailQuery(doctorId);
  const updateStatusMutation = useUpdateDoctorVerificationStatusMutation();

  const handleConfirm = async () => {
    if (!pendingAction) return;
    await updateStatusMutation.mutateAsync({
      doctorId,
      status: pendingAction,
    });
    setPendingAction(null);
    await navigate({ to: "/doctor-verification", replace: true });
  };

  return (
    <AdminLayout>
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Link
            to="/doctor-verification"
            aria-label="Back to Doctor Verification"
            className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--brand-heading)]">
            Doctor Details
          </h1>
        </div>

        {data ? (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPendingAction("REJECTED")}
              className="h-9 min-w-[96px] rounded-md border border-[var(--brand-primary)] bg-white px-4 text-xs font-medium text-[var(--brand-primary)] transition-colors"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => setPendingAction("APPROVED")}
              className="h-9 min-w-[96px] rounded-md bg-[var(--brand-primary)] px-4 text-xs font-medium text-white transition-color"
            >
              Approve
            </button>
          </div>
        ) : null}
      </header>

      {isLoading ? <LoadingState label="Loading doctor details..." /> : null}

      {isError ? (
        <ErrorMessage message="Unable to load doctor verification details. Please try again." />
      ) : null}

      {data ? (
        <DoctorPersonalDetailsTab
          personal={data.personal}
          qualification={data.qualification}
          documents={data.documents}
          experience={data.experience}
        />
      ) : null}

      <ActionConfirmDialog
        open={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={
          pendingAction === "APPROVED"
            ? "Approve Doctor Application"
            : "Reject Doctor Application"
        }
        description={
          data && pendingAction
            ? `Are you sure you want to ${pendingAction === "APPROVED" ? "approve" : "reject"
            } ${data.personal.fullName}'s verification request?`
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
