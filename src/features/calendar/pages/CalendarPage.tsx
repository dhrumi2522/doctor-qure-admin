import { useMemo, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { DetailsModal } from "@/components/common/DetailsModal";
import { ErrorMessage, LoadingState } from "@/components/common/StateFeedback";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AppointmentCalendarGrid } from "@/features/calendar/components/AppointmentCalendarGrid";
import { useCalendarAppointmentsQuery } from "@/features/calendar/hooks/useCalendar";
import type {
  CalendarAppointment,
  CalendarViewMode,
} from "@/features/calendar/types/calendar.types";
import { AdminLayout } from "@/layouts/AdminLayout";
import {
  CALENDAR_CLINIC_OPTIONS,
  formatIsoDate,
} from "@/services/mock/calendar.mock";

export function CalendarPage() {
  const today = useMemo(() => new Date(), []);
  const todayIso = useMemo(() => formatIsoDate(today), [today]);

  const [draftClinicId, setDraftClinicId] = useState<string>("");
  const [appliedClinicId, setAppliedClinicId] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState<Date>(today);
  const [viewMode, setViewMode] = useState<CalendarViewMode>("monthly");
  const [search, setSearch] = useState("");
  const [selectedAppointment, setSelectedAppointment] =
    useState<CalendarAppointment | null>(null);

  const referenceDateIso = useMemo(
    () => formatIsoDate(currentDate),
    [currentDate]
  );

  const { data, isLoading, isError } = useCalendarAppointmentsQuery(
    appliedClinicId,
    referenceDateIso
  );

  const filteredAppointments = useMemo(() => {
    if (!data) return [];
    const query = search.trim().toLowerCase();
    if (!query) return data;
    return data.filter((apt) =>
      `${apt.patientName} ${apt.doctorName} ${apt.symptoms} ${apt.sessionVia}`
        .toLowerCase()
        .includes(query)
    );
  }, [data, search]);

  const selectedClinicLabel =
    CALENDAR_CLINIC_OPTIONS.find((c) => c.id === draftClinicId)?.name ??
    "Select clinic name";

  const handleApplyClinic = () => {
    if (!draftClinicId) return;
    setAppliedClinicId(draftClinicId);
    setCurrentDate(new Date());
    setViewMode("monthly");
    setSearch("");
  };

  const handleNavigatePeriod = (direction: -1 | 1) => {
    setCurrentDate((prev) => {
      const next = new Date(prev);
      if (viewMode === "monthly") {
        next.setMonth(next.getMonth() + direction);
      } else if (viewMode === "weekly") {
        next.setDate(next.getDate() + direction * 7);
      } else {
        next.setDate(next.getDate() + direction);
      }
      return next;
    });
  };

  return (
    <AdminLayout>
      <header className="mb-5 flex items-center gap-2">
        {appliedClinicId ? (
          <button
            type="button"
            onClick={() => setAppliedClinicId(null)}
            aria-label="Reset clinic selection"
            className="inline-flex size-8 items-center justify-center rounded-lg text-[var(--brand-heading)] "
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
        ) : null}
        <h2 className="text-2xl font-bold tracking-tight text-[var(--brand-heading)]">
          Appointment Calendar
        </h2>
      </header>

      {/* Clinic Selector Bar */}
      <div className="mb-5">
        <p className="mb-1.5 text-sm font-medium text-[var(--brand-heading)]">
          Clinic Name
        </p>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <Select
            value={draftClinicId}
            onValueChange={(value) => {
              if (value) setDraftClinicId(value);
            }}
          >
            <SelectTrigger
              aria-label="Select clinic name"
              className="h-[44px] w-full rounded-[8px] border border-[#E6E7E6] bg-white px-4 py-3 text-sm font-normal text-[var(--brand-heading)] shadow-none  sm:w-[354.33px]"
            >
              <SelectValue>{selectedClinicLabel}</SelectValue>
            </SelectTrigger>

            <SelectContent align="start">
              {CALENDAR_CLINIC_OPTIONS.map((clinic) => (
                <SelectItem key={clinic.id} value={clinic.id}>
                  {clinic.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            disabled={!draftClinicId}
            onClick={handleApplyClinic}
            className="h-[44px] rounded-lg bg-[var(--brand-primary)] px-6 text-md font-bold text-white disabled:opacity-50"
          >
            Apply
          </Button>
        </div>
      </div>


      {/* Calendar Content */}
      {appliedClinicId ? (
        isError ? (
          <ErrorMessage message="Unable to load clinic appointments. Please try again." />
        ) : isLoading ? (
          <LoadingState label="Loading appointments..." />
        ) : (
          <AppointmentCalendarGrid
            appointments={filteredAppointments}
            currentDate={currentDate}
            todayIso={todayIso}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onNavigatePeriod={handleNavigatePeriod}
            search={search}
            onSearchChange={setSearch}
            onSelectAppointment={setSelectedAppointment}
          />
        )
      ) : null}

      {/* Appointment Details Modal */}
      <DetailsModal
        open={Boolean(selectedAppointment)}
        onOpenChange={(open) => {
          if (!open) setSelectedAppointment(null);
        }}
        title="Appointment Details"
        fields={
          selectedAppointment
            ? [
              {
                label: "Patient Name",
                value: selectedAppointment.patientName,
              },
              {
                label: "Doctor Name",
                value: selectedAppointment.doctorName,
              },
              { label: "Date", value: selectedAppointment.dateLabel },
              { label: "Time", value: selectedAppointment.time },
              { label: "Symptoms", value: selectedAppointment.symptoms },
              {
                label: "Session via",
                value: selectedAppointment.sessionVia,
              },
              {
                label: "Consultation Fee",
                value: `₹${selectedAppointment.consultationFee}`,
              },
            ]
            : []
        }
      />
    </AdminLayout>
  );
}
