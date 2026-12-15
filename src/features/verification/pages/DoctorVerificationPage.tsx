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
import { DoctorVerificationCard } from "@/features/verification/components/DoctorVerificationCard";
import { DoctorVerificationToolbar } from "@/features/verification/components/DoctorVerificationToolbar";
import {
  useDoctorVerificationsQuery,
  useUpdateDoctorVerificationStatusMutation,
} from "@/features/verification/hooks/useDoctorVerification";
import type {
  DoctorVerificationRecord,
  VerificationStatus,
} from "@/features/verification/types/doctor-verification.types";
import { AdminLayout } from "@/layouts/AdminLayout";
import { DOCTOR_SPECIALISTS } from "@/services/mock/doctor-verification.mock";

interface PendingAction {
  doctor: DoctorVerificationRecord;
  action: Exclude<VerificationStatus, "PENDING">;
}

export function DoctorVerificationPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [specialist, setSpecialist] = useState("ALL");
  const [date, setDate] = useState("");
  const [page, setPage] = useState(1);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  const { data, isLoading, isError } = useDoctorVerificationsQuery({
    search,
    specialist,
    date,
    page,
    pageSize: 12,
  });

  const updateStatusMutation = useUpdateDoctorVerificationStatusMutation();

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
      doctorId: pendingAction.doctor.id,
      status: pendingAction.action,
    });
    setPendingAction(null);
  };

  return (
    <AdminLayout>
      <PageHeader title="Doctor Verification" />

      <DoctorVerificationToolbar
        search={search}
        onSearchChange={handleSearchChange}
        specialist={specialist}
        onSpecialistChange={handleSpecialistChange}
        specialists={DOCTOR_SPECIALISTS}
        date={date}
        onDateChange={handleDateChange}
      />

      {isError ? (
        <ErrorMessage
          message="Unable to load pending doctor applications. Please try again."
          className="mb-4"
        />
      ) : null}

      {isLoading ? (
        <LoadingState label="Loading doctor applications..." />
      ) : data && data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.items.map((doctor) => (
              <DoctorVerificationCard
                key={doctor.id}
                doctor={doctor}
                onSelect={(doctorId) =>
                  void navigate({
                    to: "/doctor-verification/$doctorId",
                    params: { doctorId },
                  })
                }
                onApprove={(doc) =>
                  setPendingAction({ doctor: doc, action: "APPROVED" })
                }
                onReject={(doc) =>
                  setPendingAction({ doctor: doc, action: "REJECTED" })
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
          title="No pending applications"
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
            ? "Approve Doctor Application"
            : "Reject Doctor Application"
        }
        description={
          pendingAction
            ? `Are you sure you want to ${
                pendingAction.action === "APPROVED" ? "approve" : "reject"
              } ${pendingAction.doctor.doctorName}'s verification request?`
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
