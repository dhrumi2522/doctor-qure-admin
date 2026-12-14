import { useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import {
  SegmentedTabs,
  type SegmentedTabItem,
} from "@/components/common/SegmentedTabs";
import { ErrorMessage, LoadingState } from "@/components/common/StateFeedback";
import { DoctorAppointmentsTab } from "@/features/doctors/components/tabs/DoctorAppointmentsTab";
import { DoctorConsultationsTab } from "@/features/doctors/components/tabs/DoctorConsultationsTab";
import { DoctorPaymentsTab } from "@/features/doctors/components/tabs/DoctorPaymentsTab";
import { DoctorPersonalDetailsTab } from "@/features/doctors/components/tabs/DoctorPersonalDetailsTab";
import { useDoctorDetailQuery } from "@/features/doctors/hooks/useDoctors";
import type { DoctorTabKey } from "@/features/doctors/types/doctor.types";
import { AdminLayout } from "@/layouts/AdminLayout";

const DOCTOR_TABS: SegmentedTabItem<DoctorTabKey>[] = [
  { key: "personal", label: "Personal Details" },
  { key: "appointments", label: "Appointments" },
  { key: "consultations", label: "Consultations" },
  { key: "payments", label: "Payments" },
];

export function DoctorDetailsPage() {
  const { doctorId } = useParams({ from: "/doctors/$doctorId" });
  const [activeTab, setActiveTab] = useState<DoctorTabKey>("personal");
  const { data, isLoading, isError } = useDoctorDetailQuery(doctorId);

  return (
    <AdminLayout>
      <header className="mb-6 flex items-center gap-2">
        <Link
          to="/doctors"
          aria-label="Back to Doctor Management"
          className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--brand-heading)]">
          Doctor Details
        </h1>
      </header>

      {isLoading ? <LoadingState label="Loading doctor details..." /> : null}

      {isError ? (
        <ErrorMessage message="Unable to load doctor details. Please try again." />
      ) : null}

      {data ? (
        <div>
          <SegmentedTabs
            tabs={DOCTOR_TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            ariaLabel="Doctor detail sections"
            className="mb-5"
          />

          <div role="tabpanel">
            {activeTab === "personal" ? (
              <DoctorPersonalDetailsTab
                personal={data.personal}
                qualification={data.qualification}
                documents={data.documents}
                experience={data.experience}
              />
            ) : null}

            {activeTab === "appointments" ? (
              <DoctorAppointmentsTab items={data.appointments} />
            ) : null}

            {activeTab === "consultations" ? (
              <DoctorConsultationsTab items={data.consultations} />
            ) : null}

            {activeTab === "payments" ? (
              <DoctorPaymentsTab
                totalPaid={data.payments.totalPaid}
                totalRefunded={data.payments.totalRefunded}
                items={data.payments.items}
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </AdminLayout>
  );
}
