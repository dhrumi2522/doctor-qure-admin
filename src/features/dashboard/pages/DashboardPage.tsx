import {
  Building2,
  Calendar,
  Stethoscope,
  User,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ErrorMessage, LoadingState } from "@/components/common/StateFeedback";
import { DashboardStatCard } from "@/features/dashboard/components/DashboardStatCard";
import { useDashboardStatsQuery } from "@/features/dashboard/hooks/useDashboard";
import type { DashboardStats } from "@/features/dashboard/types/dashboard.types";
import { AdminLayout } from "@/layouts/AdminLayout";

interface StatCardConfig {
  key: keyof DashboardStats;
  label: string;
  icon: LucideIcon;
  cardBgClass: string;
  iconBgClass: string;
}

const STAT_CARDS: StatCardConfig[] = [
  {
    key: "totalAppointments",
    label: "Total Appointment",
    icon: Calendar,
    cardBgClass: "bg-[#EDEEFC]",
    iconBgClass: "bg-[#8D8FE8]",
  },
  {
    key: "totalClinics",
    label: "Total Clinic",
    icon: Building2,
    cardBgClass: "bg-[#E6F2EE]",
    iconBgClass: "bg-[#62A98A]",
  },
  {
    key: "totalDoctors",
    label: "Total Doctor",
    icon: Stethoscope,
    cardBgClass: "bg-[#E4EFF9]",
    iconBgClass: "bg-[#3B6D9A]",
  },
  {
    key: "totalPatients",
    label: "Total Patient",
    icon: User,
    cardBgClass: "bg-[#E5F0FB]",
    iconBgClass: "bg-[#6BA1DF]",
  },
];

export function DashboardPage() {
  const { data, isLoading, isError } = useDashboardStatsQuery();

  return (
    <AdminLayout>
      <PageHeader title="Dashboard" />

      {isLoading ? <LoadingState label="Loading dashboard..." /> : null}

      {isError ? (
        <ErrorMessage message="Unable to load dashboard statistics. Please try again." />
      ) : null}

      {data ? (
        <section
          aria-label="Dashboard summary statistics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {STAT_CARDS.map((card) => (
            <DashboardStatCard
              key={card.key}
              label={card.label}
              value={data[card.key]}
              icon={card.icon}
              cardBgClass={card.cardBgClass}
              iconBgClass={card.iconBgClass}
            />
          ))}
        </section>
      ) : null}
    </AdminLayout>
  );
}
