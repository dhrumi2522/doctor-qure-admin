import { useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import {
  SegmentedTabs,
  type SegmentedTabItem,
} from "@/components/common/SegmentedTabs";
import { ErrorMessage, LoadingState } from "@/components/common/StateFeedback";
import { ClinicProfessionalDetailsCard } from "@/features/clinics/components/ClinicProfessionalDetailsCard";
import { useClinicDetailQuery } from "@/features/clinics/hooks/useClinics";
import type { ClinicTabKey } from "@/features/clinics/types/clinic.types";
import { DoctorAppointmentsTab } from "@/features/doctors/components/tabs/DoctorAppointmentsTab";
import { DoctorConsultationsTab } from "@/features/doctors/components/tabs/DoctorConsultationsTab";
import { DoctorPaymentsTab } from "@/features/doctors/components/tabs/DoctorPaymentsTab";
import { AdminLayout } from "@/layouts/AdminLayout";

const CLINIC_TABS: SegmentedTabItem<ClinicTabKey>[] = [
  { key: "personal", label: "Personal Details" },
  { key: "appointments", label: "Appointments" },
  { key: "consultations", label: "Consultations" },
  { key: "payments", label: "Payments" },
];

export function ClinicDetailsPage() {
  const { clinicId } = useParams({ from: "/clinics/$clinicId" });
  const [activeTab, setActiveTab] = useState<ClinicTabKey>("personal");
  const { data, isLoading, isError } = useClinicDetailQuery(clinicId);

  return (
    <AdminLayout>
      <header className="mb-6 flex items-center gap-2">
        <Link
          to="/clinics"
          aria-label="Back to Clinic Management"
          className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--brand-heading)]">
          Clinic Details
        </h1>
      </header>

      {isLoading ? <LoadingState label="Loading clinic details..." /> : null}

      {isError ? (
        <ErrorMessage message="Unable to load clinic details. Please try again." />
      ) : null}

      {data ? (
        <div>
          <SegmentedTabs
            tabs={CLINIC_TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            ariaLabel="Clinic detail sections"
            className="mb-5"
          />

          <div role="tabpanel">
            {activeTab === "personal" ? (
              <ClinicProfessionalDetailsCard details={data.details} />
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
