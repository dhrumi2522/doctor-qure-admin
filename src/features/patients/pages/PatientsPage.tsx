import { useNavigate } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { PageHeader } from "@/components/common/PageHeader";
import { ErrorMessage } from "@/components/common/StateFeedback";
import { StatusBadge } from "@/components/common/StatusBadge";
import { TablePagination } from "@/components/common/TablePagination";
import { TableToolbar } from "@/components/common/TableToolbar";
import { usePatientsQuery } from "@/features/patients/hooks/usePatients";
import type { PatientRecord } from "@/features/patients/types/patient.types";
import { useManagementTableState } from "@/hooks/useManagementTableState";
import { AdminLayout } from "@/layouts/AdminLayout";

export function PatientsPage() {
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

  const { data, isLoading, isError } = usePatientsQuery(queryParams);

  const columns: DataTableColumn<PatientRecord>[] = [
    {
      key: "id",
      header: "ID",
      sortable: true,
      render: (row) => (
        <span className="font-regular text-[var(--brand-heading)]">{row.id}</span>
      ),
    },
    {
      key: "patientName",
      header: "Patient Name",
      sortable: true,
      render: (row) => row.patientName,
    },
    {
      key: "mobileNumber",
      header: "Mobile Number",
      render: (row) => row.mobileNumber,
    },
    {
      key: "registrationDate",
      header: "Registration Date",
      render: (row) => row.registrationDate,
    },
    {
      key: "totalAppointments",
      header: "Total Appointments",
      sortable: true,
      render: (row) => String(row.totalAppointments).padStart(2, "0"),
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
              to: "/patients/$patientId",
              params: { patientId: row.id },
            })
          }
          aria-label={`View details for ${row.patientName}`}
          className="inline-flex size-8 items-center justify-center rounded-md text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
        >
          <Eye className="size-4" aria-hidden="true" />
        </button>
      ),
    },
  ];

  return (
    <AdminLayout>
      <PageHeader title="Patient Management" />

      <TableToolbar
        search={search}
        onSearchChange={setSearch}
        statusFilter={status}
        onStatusFilterChange={setStatus}
      />

      {isError ? (
        <ErrorMessage
          message="Unable to load patient records. Please try again."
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
        emptyTitle="No patients found"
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
