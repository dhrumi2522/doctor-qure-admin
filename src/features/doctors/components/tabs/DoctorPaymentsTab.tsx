import { useMemo, useState } from "react";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  TableToolbar,
  type FilterOption,
} from "@/components/common/TableToolbar";
import { TotalPaymentCard } from "@/components/common/TotalPaymentCard";
import type { DoctorPaymentItem } from "@/features/doctors/types/doctor.types";
import type { PaymentStatus } from "@/features/patients/types/patient.types";

type PaymentStatusFilter = "ALL" | PaymentStatus;

const PAYMENT_STATUS_OPTIONS: FilterOption<PaymentStatusFilter>[] = [
  { value: "ALL", label: "All Status" },
  { value: "PAID", label: "Paid" },
  { value: "REFUND", label: "Refund" },
];

interface DoctorPaymentsTabProps {
  totalPaid: number;
  totalRefunded: number;
  items: DoctorPaymentItem[];
}

export function DoctorPaymentsTab({
  totalPaid,
  totalRefunded,
  items,
}: DoctorPaymentsTabProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatusFilter>("ALL");

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return `${item.id} ${item.patientName} ${item.symptoms} ${item.appointmentType}`
        .toLowerCase()
        .includes(query);
    });
  }, [items, search, statusFilter]);

  const columns: DataTableColumn<DoctorPaymentItem>[] = [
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
      key: "amount",
      header: "Payment",
      render: (row) => `$${row.amount.toLocaleString()}`,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <TotalPaymentCard totalPaid={totalPaid} totalRefunded={totalRefunded} />

      <div>
        <TableToolbar
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          statusOptions={PAYMENT_STATUS_OPTIONS}
        />

        <DataTable
          columns={columns}
          data={filteredItems}
          rowKey={(row) => row.id}
          emptyTitle="No payments found"
          emptyDescription="Try adjusting your search or status filter."
        />
      </div>
    </div>
  );
}
