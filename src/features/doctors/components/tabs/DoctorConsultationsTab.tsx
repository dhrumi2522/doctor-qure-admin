import { useMemo, useState } from "react";
import { Eye } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { DetailsModal } from "@/components/common/DetailsModal";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  TableToolbar,
  type FilterOption,
} from "@/components/common/TableToolbar";
import type { DoctorConsultationItem } from "@/features/doctors/types/doctor.types";

type ConsultationStatusFilter = "ALL" | "COMPLETED";

const CONSULTATION_STATUS_OPTIONS: FilterOption<ConsultationStatusFilter>[] = [
  { value: "ALL", label: "All Status" },
  { value: "COMPLETED", label: "Completed" },
];

interface DoctorConsultationsTabProps {
  items: DoctorConsultationItem[];
}

export function DoctorConsultationsTab({ items }: DoctorConsultationsTabProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ConsultationStatusFilter>("ALL");
  const [selectedConsultation, setSelectedConsultation] =
    useState<DoctorConsultationItem | null>(null);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return `${item.id} ${item.patientName} ${item.symptoms}`
        .toLowerCase()
        .includes(query);
    });
  }, [items, search, statusFilter]);

  const columns: DataTableColumn<DoctorConsultationItem>[] = [
    {
      key: "id",
      header: "ID",
      render: (row) => (
        <span className="font-regular text-[var(--brand-heading)]">{row.id}</span>
      ),
    },
    {
      key: "patientName",
      header: "Patient Name",
      render: (row) => row.patientName,
    },
    { key: "symptoms", header: "Symptoms", render: (row) => row.symptoms },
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
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedConsultation(row)}
          aria-label={`View prescription for consultation ${row.id}`}
          className="inline-flex size-8 items-center justify-center rounded-md text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
        >
          <Eye className="size-4" aria-hidden="true" />
        </button>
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
        statusOptions={CONSULTATION_STATUS_OPTIONS}
      />

      <DataTable
        columns={columns}
        data={filteredItems}
        rowKey={(row) => row.id}
        emptyTitle="No consultations found"
        emptyDescription="Try adjusting your search or status filter."
      />

      <DetailsModal
        open={Boolean(selectedConsultation)}
        onOpenChange={(open) => {
          if (!open) setSelectedConsultation(null);
        }}
        title="Prescription Details"
        fields={
          selectedConsultation
            ? [
                {
                  label: "Consultation ID",
                  value: `#${selectedConsultation.id}`,
                },
                {
                  label: "Patient Name",
                  value: selectedConsultation.patientName,
                },
                {
                  label: "Date",
                  value: selectedConsultation.appointmentDate,
                },
                { label: "Time", value: selectedConsultation.time },
                { label: "Symptoms", value: selectedConsultation.symptoms },
                {
                  label: "Status",
                  value: <StatusBadge status={selectedConsultation.status} />,
                },
                {
                  label: "Prescription",
                  value: selectedConsultation.prescriptionSummary ?? "—",
                  fullWidth: true,
                },
              ]
            : []
        }
      />
    </div>
  );
}
