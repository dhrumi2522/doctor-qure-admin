import { Link, useParams } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { ErrorMessage, LoadingState } from "@/components/common/StateFeedback";
import { PatientAccordionCard } from "@/features/patients/components/PatientAccordionCard";
import { usePatientDetailQuery } from "@/features/patients/hooks/usePatients";
import { AdminLayout } from "@/layouts/AdminLayout";

export function PatientDetailsPage() {
  const { patientId } = useParams({ from: "/patients/$patientId" });
  const { data, isLoading, isError } = usePatientDetailQuery(patientId);

  return (
    <AdminLayout>
      <header className="mb-6 flex items-center gap-2">
        <Link
          to="/patients"
          aria-label="Back to Patient Management"
          className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-primary)]"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--brand-heading)]">
          Patient Details
        </h1>
      </header>

      {isLoading ? <LoadingState label="Loading patient details..." /> : null}

      {isError ? (
        <ErrorMessage message="Unable to load patient details. Please try again." />
      ) : null}

      {data ? (
        <div className="flex flex-col gap-4">
          {data.members.map((member, index) => (
            <PatientAccordionCard
              key={member.id}
              member={member}
              defaultExpanded={index === 0}
            />
          ))}
        </div>
      ) : null}
    </AdminLayout>
  );
}
