import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ActionConfirmDialog } from "@/components/common/ActionConfirmDialog";
import { PageHeader } from "@/components/common/PageHeader";
import {
  EmptyState,
  ErrorMessage,
  LoadingState,
} from "@/components/common/StateFeedback";
import { TablePagination } from "@/components/common/TablePagination";
import { ClinicVerificationCard } from "@/features/verification/components/ClinicVerificationCard";
import { DoctorVerificationToolbar } from "@/features/verification/components/DoctorVerificationToolbar";
import {
  useClinicVerificationsQuery,
  useUpdateClinicVerificationStatusMutation,
} from "@/features/verification/hooks/useClinicVerification";
import type { ClinicVerificationRecord } from "@/features/verification/types/clinic-verification.types";
import type { VerificationStatus } from "@/features/verification/types/doctor-verification.types";
import { AdminLayout } from "@/layouts/AdminLayout";
import { CLINIC_SPECIALISTS } from "@/services/mock/clinic-verification.mock";

interface PendingAction {
  clinic: ClinicVerificationRecord;
  action: Exclude<VerificationStatus, "PENDING">;
}

export function ClinicVerificationPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [specialist, setSpecialist] = useState("ALL");
  const [date, setDate] = useState("");
  const [page, setPage] = useState(1);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  const { data, isLoading, isError } = useClinicVerificationsQuery({
    search,
    specialist,
    date,
    page,
    pageSize: 12,
  });

  const updateStatusMutation = useUpdateClinicVerificationStatusMutation();

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleSpecialistChange = (value: string) => {
    setSpecialist(value);
    setPage(1);
  };

  const handleDateChange = (value: string) => {
    setDate(value);
    setPage(1);
  };

  const handleConfirmAction = async () => {
    if (!pendingAction) return;
    await updateStatusMutation.mutateAsync({
      clinicId: pendingAction.clinic.id,
      status: pendingAction.action,
    });
    setPendingAction(null);
  };

  return (
    <AdminLayout>
      <PageHeader title="Clinic Verification" />

      <DoctorVerificationToolbar
        search={search}
        onSearchChange={handleSearchChange}
        specialist={specialist}
        onSpecialistChange={handleSpecialistChange}
        specialists={CLINIC_SPECIALISTS}
        date={date}
        onDateChange={handleDateChange}
      />

      {isError ? (
        <ErrorMessage
          message="Unable to load pending clinic applications. Please try again."
          className="mb-4"
        />
      ) : null}

      {isLoading ? (
        <LoadingState label="Loading clinic applications..." />
      ) : data && data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.items.map((clinic) => (
              <ClinicVerificationCard
                key={clinic.id}
                clinic={clinic}
                onSelect={(clinicId) =>
                  void navigate({
                    to: "/clinic-verification/$clinicId",
                    params: { clinicId },
                  })
                }
                onApprove={(item) =>
                  setPendingAction({ clinic: item, action: "APPROVED" })
                }
                onReject={(item) =>
                  setPendingAction({ clinic: item, action: "REJECTED" })
                }
              />
            ))}
          </div>

          <TablePagination
            page={data.page}
            pageSize={data.pageSize}
            total={data.total}
            totalPages={data.totalPages}
            onPageChange={setPage}
          />
        </>
      ) : (
        <EmptyState
          title="No pending clinic applications"
          description="Try adjusting your search, specialist, or date filters."
        />
      )}

      <ActionConfirmDialog
        open={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={
          pendingAction?.action === "APPROVED"
            ? "Approve Clinic Application"
            : "Reject Clinic Application"
        }
        description={
          pendingAction
            ? `Are you sure you want to ${
                pendingAction.action === "APPROVED" ? "approve" : "reject"
              } ${pendingAction.clinic.clinicName}'s verification request?`
            : ""
        }
        confirmLabel={
          pendingAction?.action === "APPROVED" ? "Approve" : "Reject"
        }
        variant={pendingAction?.action === "REJECTED" ? "reject" : "approve"}
        isPending={updateStatusMutation.isPending}
        onConfirm={() => void handleConfirmAction()}
      />
    </AdminLayout>
  );
}
