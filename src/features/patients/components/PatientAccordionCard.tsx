import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type {
  PatientProfileMember,
  PatientTabKey,
} from "@/features/patients/types/patient.types";
import { cn } from "@/lib/utils";
import { AppointmentsTab } from "./tabs/AppointmentsTab";
import { ConsultationsTab } from "./tabs/ConsultationsTab";
import { LifestyleDetailsTab } from "./tabs/LifestyleDetailsTab";
import { MedicalDetailsTab } from "./tabs/MedicalDetailsTab";
import { PaymentsTab } from "./tabs/PaymentsTab";
import { PersonalDetailsTab } from "./tabs/PersonalDetailsTab";

const PATIENT_TABS: { key: PatientTabKey; label: string }[] = [
  { key: "personal", label: "Personal Details" },
  { key: "lifestyle", label: "Lifestyle Details" },
  { key: "medical", label: "Medical Details" },
  { key: "appointments", label: "Appointments" },
  { key: "consultations", label: "Consultations" },
  { key: "payments", label: "Payments" },
];

interface PatientAccordionCardProps {
  member: PatientProfileMember;
  defaultExpanded?: boolean;
}

export function PatientAccordionCard({
  member,
  defaultExpanded = false,
}: PatientAccordionCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [activeTab, setActiveTab] = useState<PatientTabKey>("personal");

  const headerTitle = member.relationLabel
    ? `${member.displayName} (${member.relationLabel})`
    : member.displayName;

  return (
    <section className="overflow-hidden rounded-xl border border-[var(--brand-border)]/80 bg-white">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className="flex w-full items-center justify-between bg-[#F3F4F6] px-5 py-3 text-left transition-colors hover:bg-[#EBEEF2]"
      >
        <span className="text-sm font-semibold text-[var(--brand-heading)]">
          {headerTitle}
        </span>
        {isExpanded ? (
          <ChevronUp
            className="size-4 text-[var(--brand-muted)]"
            aria-hidden="true"
          />
        ) : (
          <ChevronDown
            className="size-4 text-[var(--brand-muted)]"
            aria-hidden="true"
          />
        )}
      </button>

      {isExpanded ? (
        <div className="p-5">
          {/* Segmented 6-Tab Bar */}
          <div
            role="tablist"
            aria-label={`${headerTitle} sections`}
            className="mb-6 grid grid-cols-2 gap-1 rounded-lg bg-[#F2F2F2] p-1 sm:grid-cols-3 lg:grid-cols-6"
          >
            {PATIENT_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "rounded-md px-3 py-2 text-center text-[14px] font-semibold ",
                    isActive
                      ? "bg-[var(--brand-primary)] text-white shadow-xs"
                      : "text-[var(--brand-body)] hover:bg-white/60 hover:text-[var(--brand-heading)]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content */}
          <div role="tabpanel">
            {activeTab === "personal" ? (
              <PersonalDetailsTab
                data={member.personal}
                displayName={member.displayName}
              />
            ) : null}

            {activeTab === "lifestyle" ? (
              <LifestyleDetailsTab data={member.lifestyle} />
            ) : null}

            {activeTab === "medical" ? (
              <MedicalDetailsTab data={member.medical} />
            ) : null}

            {activeTab === "appointments" ? (
              <AppointmentsTab items={member.appointments} />
            ) : null}

            {activeTab === "consultations" ? (
              <ConsultationsTab items={member.consultations} />
            ) : null}

            {activeTab === "payments" ? (
              <PaymentsTab
                totalPaid={member.payments.totalPaid}
                totalRefunded={member.payments.totalRefunded}
                items={member.payments.items}
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
