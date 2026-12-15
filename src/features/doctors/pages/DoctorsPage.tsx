import { useNavigate } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { PageHeader } from "@/components/common/PageHeader";
import { ErrorMessage } from "@/components/common/StateFeedback";
import { StatusBadge } from "@/components/common/StatusBadge";
import { TablePagination } from "@/components/common/TablePagination";
import { TableToolbar } from "@/components/common/TableToolbar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useDoctorsQuery } from "@/features/doctors/hooks/useDoctors";
import type { DoctorRecord } from "@/features/doctors/types/doctor.types";
import { useManagementTableState } from "@/hooks/useManagementTableState";
import { AdminLayout } from "@/layouts/AdminLayout";

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function DoctorsPage() {
  const navigate = useNavigate();
  const {
    queryParams,
    search,
    status,
    sortBy,
    sortDir,
    setSearch,
    setStatus,
    toggleSort,
    setPage,
  } = useManagementTableState(10);

  const { data, isLoading, isError } = useDoctorsQuery(queryParams);

  const columns: DataTableColumn<DoctorRecord>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (row) => (
        <span className="font-regular text-[var(--brand-heading)]">{row.id}</span>
      ),
    },
    {
      key: "doctorName",
      header: "Doctor Name",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <Avatar className="size-7 shrink-0 bg-[#E5E7EB]">
            <AvatarFallback className="bg-[#E5E7EB] text-[10px] font-semibold text-[var(--brand-muted)]">
              {getInitials(row.doctorName)}
            </AvatarFallback>
          </Avatar>
          <span className="font-regular text-[var(--brand-heading)]">
            {row.doctorName}
          </span>
        </div>
      ),
    },
    {
      key: "specialization",
      header: "Specialization",
      sortable: true,
      render: (row) => row.specialization,
    },
    {
      key: "experience",
      header: "Experience",
      sortable: true,
      render: (row) => row.experience,
    },
    {
      key: "registrationNumber",
      header: "Registration Number",
      render: (row) => row.registrationNumber,
    },
    {
      key: "consultationFee",
      header: "Consultation Fee",
      sortable: true,
      render: (row) => `₹${row.consultationFee}`,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "action",
      header: "Action",
      align: "center",
      render: (row) => (
        <button
          type="button"
          onClick={() =>
            void navigate({
              to: "/doctors/$doctorId",
              params: { doctorId: row.id },
            })
          }
          aria-label={`View details for ${row.doctorName}`}
          className="inline-flex size-8 items-center justify-center rounded-md text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
        >
          <Eye className="size-4" aria-hidden="true" />
        </button>
      ),
    },
  ];

  return (
    <AdminLayout>
      <PageHeader title="Doctor Management" />

      <TableToolbar
        search={search}
        onSearchChange={setSearch}
        statusFilter={status}
        onStatusFilterChange={setStatus}
      />

      {isError ? (
        <ErrorMessage
          message="Unable to load doctor records. Please try again."
          className="mb-4"
        />
      ) : null}

      <DataTable
        columns={columns}
        data={data?.items ?? []}
        rowKey={(row) => row.id}
        isLoading={isLoading}
        sortBy={sortBy}
        sortDir={sortDir}
        onSortChange={toggleSort}
        emptyTitle="No doctors found"
        emptyDescription="Try adjusting your search or status filter."
      />

      {data && data.total > 0 ? (
        <TablePagination
          page={data.page}
          pageSize={data.pageSize}
          total={data.total}
          totalPages={data.totalPages}
          onPageChange={setPage}
        />
      ) : null}
    </AdminLayout>
  );
}
