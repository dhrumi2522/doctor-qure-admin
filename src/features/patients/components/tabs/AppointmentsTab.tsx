import { useMemo, useState } from "react";
import { Eye } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { EntityDetailDialog } from "@/components/common/EntityDetailDialog";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  TableToolbar,
  type FilterOption,
} from "@/components/common/TableToolbar";
import type {
  AppointmentStatus,
  PatientAppointmentItem,
} from "@/features/patients/types/patient.types";

type AppointmentStatusFilter = "ALL" | AppointmentStatus;

const APPOINTMENT_STATUS_OPTIONS: FilterOption<AppointmentStatusFilter>[] = [
  { value: "ALL", label: "All Status" },
  { value: "COMPLETED", label: "Completed" },
  { value: "PENDING", label: "Pending" },
  { value: "CANCELED", label: "Canceled" },
];

interface AppointmentsTabProps {
  items: PatientAppointmentItem[];
}

export function AppointmentsTab({ items }: AppointmentsTabProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<AppointmentStatusFilter>("ALL");
  const [selectedAppointment, setSelectedAppointment] =
    useState<PatientAppointmentItem | null>(null);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return `${item.id} ${item.doctorName} ${item.symptoms} ${item.appointmentType}`
        .toLowerCase()
        .includes(query);
    });
  }, [items, search, statusFilter]);

  const columns: DataTableColumn<PatientAppointmentItem>[] = [
    {
      key: "id",
      header: "ID",
      render: (row) => (
        <span className="font-regular text-[var(--brand-heading)]">{row.id}</span>
      ),
    },
    { key: "doctorName", header: "Doctor Name", render: (row) => row.doctorName },
    { key: "symptoms", header: "Symptoms", render: (row) => row.symptoms },
    {
      key: "appointmentType",
      header: "Appointment Type",
      render: (row) => row.appointmentType,
    },
    {
      key: "appointmentDate",
      header: "Appointment Date",
      render: (row) => row.appointmentDate,
    },
    { key: "time", header: "Time", render: (row) => row.time },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "prescription",
      header: "Prescription",
      align: "center",
      render: (row) =>
        row.status === "COMPLETED" && row.prescriptionSummary ? (
          <button
            type="button"
            onClick={() => setSelectedAppointment(row)}
            aria-label={`View prescription for appointment ${row.id}`}
            className="inline-flex size-8 items-center justify-center rounded-md text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
          >
            <Eye className="size-4" aria-hidden="true" />
          </button>
        ) : (
          <span className="text-[var(--brand-muted)]">-</span>
        ),
    },
  ];

  return (
    <div>
      <TableToolbar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        statusOptions={APPOINTMENT_STATUS_OPTIONS}
      />

      <DataTable
        columns={columns}
        data={filteredItems}
        rowKey={(row) => row.id}
        emptyTitle="No appointments found"
        emptyDescription="Try adjusting your search or status filter."
      />

      <EntityDetailDialog
        open={Boolean(selectedAppointment)}
        onOpenChange={(open) => {
          if (!open) setSelectedAppointment(null);
        }}
        title="Prescription Details"
        subtitle={
          selectedAppointment
            ? `${selectedAppointment.doctorName} • ${selectedAppointment.appointmentDate}`
            : undefined
        }
        fields={
          selectedAppointment
            ? [
                { label: "Appointment ID", value: `#${selectedAppointment.id}` },
                { label: "Symptoms", value: selectedAppointment.symptoms },
                {
                  label: "Prescription",
                  value: selectedAppointment.prescriptionSummary ?? "—",
                },
              ]
            : []
        }
      />
    </div>
  );
}
