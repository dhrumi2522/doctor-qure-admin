import { useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  TableToolbar,
  type FilterOption,
} from "@/components/common/TableToolbar";
import type {
  PatientPaymentItem,
  PaymentStatus,
} from "@/features/patients/types/patient.types";

type PaymentStatusFilter = "ALL" | PaymentStatus;

const PAYMENT_STATUS_OPTIONS: FilterOption<PaymentStatusFilter>[] = [
  { value: "ALL", label: "All Status" },
  { value: "PAID", label: "Paid" },
  { value: "REFUND", label: "Refund" },
];

interface PaymentsTabProps {
  totalPaid: number;
  totalRefunded: number;
  items: PatientPaymentItem[];
}

export function PaymentsTab({
  totalPaid,
  totalRefunded,
  items,
}: PaymentsTabProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatusFilter>("ALL");

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return `${item.id} ${item.doctorName} ${item.symptoms}`
        .toLowerCase()
        .includes(query);
    });
  }, [items, search, statusFilter]);

  const columns: DataTableColumn<PatientPaymentItem>[] = [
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
      {/* Total Payment Summary Card */}
      <div className="w-fit min-w-[220px] rounded-xl bg-[var(--brand-primary)] px-5 py-3.5 text-white">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-white/85">
          TOTAL PAYMENT
        </p>
        <div className="mt-2 flex items-center gap-5 text-sm font-semibold">
          <span className="inline-flex items-center gap-1">
            <ArrowUpRight className="size-4 text-white/90" aria-hidden="true" />
            <span>${totalPaid.toLocaleString()}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <ArrowDownLeft className="size-4 text-white/90" aria-hidden="true" />
            <span>${totalRefunded.toLocaleString()}</span>
          </span>
        </div>
      </div>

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
