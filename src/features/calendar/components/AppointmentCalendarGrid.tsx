import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import type {
  CalendarAppointment,
  CalendarViewMode,
} from "@/features/calendar/types/calendar.types";
import {
  formatIsoDate,
  formatReadableDate,
} from "@/services/mock/calendar.mock";
import { cn } from "@/lib/utils";
import { AppointmentPill } from "./AppointmentPill";

const WEEK_DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const VIEW_MODES: { key: CalendarViewMode; label: string }[] = [
  { key: "monthly", label: "Monthly" },
  { key: "weekly", label: "Weekly" },
  { key: "daily", label: "Daily" },
];

interface AppointmentCalendarGridProps {
  appointments: CalendarAppointment[];
  currentDate: Date;
  todayIso: string;
  viewMode: CalendarViewMode;
  onViewModeChange: (mode: CalendarViewMode) => void;
  onNavigatePeriod: (direction: -1 | 1) => void;
  search: string;
  onSearchChange: (value: string) => void;
  onSelectAppointment: (appointment: CalendarAppointment) => void;
}

function getMondayStart(date: Date): Date {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = result.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  result.setDate(result.getDate() + diff);
  return result;
}

function getMonthCells(date: Date): { date: Date; inCurrentMonth: boolean }[] {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const startOffset = firstOfMonth.getDay() === 0 ? 6 : firstOfMonth.getDay() - 1;
  const startDate = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 35 }, (_, i) => {
    const cellDate = new Date(startDate);
    cellDate.setDate(startDate.getDate() + i);
    return {
      date: cellDate,
      inCurrentMonth: cellDate.getMonth() === month,
    };
  });
}

function formatRangeSubtitle(date: Date, mode: CalendarViewMode): string {
  if (mode === "monthly") {
    const first = new Date(date.getFullYear(), date.getMonth(), 1);
    const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const monthShort = first
      .toLocaleDateString("en-US", { month: "short" })
      .toUpperCase();
    return `1 ${monthShort} - ${last.getDate()} ${monthShort} ${last.getFullYear()}`;
  }

  if (mode === "weekly") {
    const start = getMondayStart(date);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    const fmt = (d: Date) =>
      `${d.getDate()} ${d
        .toLocaleDateString("en-US", { month: "short" })
        .toUpperCase()}`;
    return `${fmt(start)} - ${fmt(end)} ${end.getFullYear()}`;
  }

  return date
    .toLocaleDateString("en-US", { weekday: "long" })
    .toUpperCase();
}

export function AppointmentCalendarGrid({
  appointments,
  currentDate,
  todayIso,
  viewMode,
  onViewModeChange,
  onNavigatePeriod,
  search,
  onSearchChange,
  onSelectAppointment,
}: AppointmentCalendarGridProps) {
  const [expandedDayIso, setExpandedDayIso] = useState<string | null>(null);

  const appointmentsByDate = useMemo(() => {
    const map = new Map<string, CalendarAppointment[]>();
    for (const apt of appointments) {
      const existing = map.get(apt.dateIso) ?? [];
      existing.push(apt);
      map.set(apt.dateIso, existing);
    }
    return map;
  }, [appointments]);

  const monthCells = useMemo(() => getMonthCells(currentDate), [currentDate]);

  const weekCells = useMemo(() => {
    const start = getMondayStart(currentDate);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [currentDate]);

  const dailyAppointments = useMemo(() => {
    const iso = formatIsoDate(currentDate);
    return appointmentsByDate.get(iso) ?? [];
  }, [appointmentsByDate, currentDate]);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--brand-border)]/80 bg-white">
      {/* Calendar Header Toolbar */}
      <div className="flex flex-col gap-3 border-b border-[var(--brand-border)]/70 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Date Heading + Prev/Next */}
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-lg font-bold leading-tight text-[var(--brand-heading)]">
              {formatReadableDate(currentDate)}
            </h2>
            <p className="mt-0.5 text-[12px] font-regular text-[var(--brand-muted)]">
              {formatRangeSubtitle(currentDate, viewMode)}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onNavigatePeriod(-1)}
              aria-label="Previous period"
              className="inline-flex size-7 items-center justify-center rounded-md border border-[var(--brand-border)] text-[var(--brand-muted)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-heading)]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePeriod(1)}
              aria-label="Next period"
              className="inline-flex size-7 items-center justify-center rounded-md border border-[var(--brand-border)] text-[var(--brand-muted)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-heading)]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>


        {/* Search Input */}
        <div className="relative w-full lg:w-[315px] lg:shrink-0">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[var(--brand-muted)]/80"
            aria-hidden="true"
          />

          <Input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            aria-label="Search appointments"
            className="h-[42px] w-full rounded-md border border-[#E6E7E6] bg-white py-3 pr-4 pl-10 text-sm text-[var(--brand-heading)] placeholder:text-[var(--brand-muted)]/70 shadow-none"
          />
        </div>


        {/* View Mode Segmented Switcher */}

        {/* View Mode Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Calendar view mode"
          className="inline-flex h-[41px] w-[257px] shrink-0 items-center gap-4 rounded-md bg-[#F1F4F8] p-[6px]"
        >
          {VIEW_MODES.map((mode) => {
            const isActive = viewMode === mode.key;

            return (
              <button
                key={mode.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setExpandedDayIso(null);
                  onViewModeChange(mode.key);
                }}
                className={cn(
                  "flex h-[29px] flex-1 items-center justify-center whitespace-nowrap rounded-md px-3 py-[6px] text-sm font-medium text-[var(--brand-muted)]",
                  isActive
                    ? "bg-white text-[var(--brand-heading)] font-bold"
                    : " text-sm font-medium text-[var(--brand-muted)]"
                )}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

      </div>

      {/* MONTHLY VIEW */}
      {viewMode === "monthly" ? (
        <div className="w-full overflow-x-auto">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-7 border-b border-[var(--brand-border)]/70 bg-white">
              {WEEK_DAYS.map((day) => (
                <div
                  key={day}
                  className="py-2.5 text-center text-[14px] font-medium tracking-wide text-[var(--brand-muted)]"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {monthCells.map(({ date, inCurrentMonth }) => {
                const iso = formatIsoDate(date);
                const isToday = iso === todayIso;
                const dayAppointments = appointmentsByDate.get(iso) ?? [];
                const visibleAppointments = dayAppointments.slice(0, 3);
                const overflowCount = dayAppointments.length - 3;
                const isPopoverOpen = expandedDayIso === iso;

                return (
                  <div
                    key={iso}
                    className={cn(
                      "relative min-h-[118px] border-r border-b border-[var(--brand-border)]/60 p-2 last:border-r-0",
                      !inCurrentMonth && "bg-[#FAFAFB]",
                      isToday &&
                      "z-10 bg-[#F3FBFB]/40 ring-1 ring-inset ring-[var(--brand-primary)]"
                    )}
                  >
                    <div className="mb-1.5 flex items-center justify-between">
                      <span
                        className={cn(
                          "inline-flex size-5 items-center justify-center rounded-full text-[14px] font-medium",
                          isToday
                            ? "bg-[var(--brand-primary)] text-white"
                            : inCurrentMonth
                              ? "text-[var(--brand-heading)]"
                              : "text-[var(--brand-muted)]/40"
                        )}
                      >
                        {date.getDate()}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      {visibleAppointments.map((apt) => (
                        <AppointmentPill
                          key={apt.id}
                          appointment={apt}
                          onClick={onSelectAppointment}
                        />
                      ))}

                      {overflowCount > 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedDayIso(isPopoverOpen ? null : iso)
                          }
                          className="w-full rounded border border-[var(--brand-border)] bg-white px-1.5 py-0.5 text-left text-[11px] font-regular text-[var(--brand-muted)]"
                        >
                          +{overflowCount} More
                        </button>
                      ) : null}
                    </div>

                    {/* Overflow Dropdown Popover */}
                    {isPopoverOpen ? (
                      <div className="absolute top-8 left-2 z-30 w-56 rounded-lg border border-[var(--brand-border)] bg-white p-2 shadow-lg">
                        <div className="mb-1.5 flex items-center justify-between px-1">
                          <span className="text-[11px] font-semibold text-[var(--brand-heading)]">
                            {formatReadableDate(date)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExpandedDayIso(null)}
                            className="text-[11px] font-regular text-[var(--brand-muted)] hover:text-[var(--brand-heading)]"
                          >
                            Close
                          </button>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {dayAppointments.map((apt) => (
                            <AppointmentPill
                              key={apt.id}
                              appointment={apt}
                              showDoctor
                              onClick={(selected) => {
                                setExpandedDayIso(null);
                                onSelectAppointment(selected);
                              }}
                              className="py-1 text-[11px]"
                            />
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      {/* WEEKLY VIEW */}
      {viewMode === "weekly" ? (
        <div className="w-full overflow-x-auto">
          <div className="grid min-w-[700px] grid-cols-7">
            {weekCells.map((date, idx) => {
              const iso = formatIsoDate(date);
              const isToday = iso === todayIso;
              const dayAppointments = appointmentsByDate.get(iso) ?? [];

              return (
                <div
                  key={iso}
                  className={cn(
                    "min-h-[340px] border-r border-[var(--brand-border)]/60 last:border-r-0",
                    isToday && "bg-[#F3FBFB]/40"
                  )}
                >
                  <div className="flex flex-col items-center border-b border-[var(--brand-border)]/70 py-2.5">
                    <span className="text-[10px] font-semibold tracking-wide text-[var(--brand-muted)]">
                      {WEEK_DAYS[idx]}
                    </span>
                    <span
                      className={cn(
                        "mt-1 inline-flex size-6 items-center justify-center rounded-full text-xs font-semibold",
                        isToday
                          ? "bg-[var(--brand-primary)] text-white"
                          : "text-[var(--brand-heading)]"
                      )}
                    >
                      {date.getDate()}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 p-2">
                    {dayAppointments.length > 0 ? (
                      dayAppointments.map((apt) => (
                        <AppointmentPill
                          key={apt.id}
                          appointment={apt}
                          onClick={onSelectAppointment}
                          className="py-1 text-[11px]"
                        />
                      ))
                    ) : (
                      <p className="py-4 text-center text-[11px] text-[var(--brand-muted)]/60">
                        No slots
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* DAILY VIEW */}
      {viewMode === "daily" ? (
        <div className="p-5">
          {dailyAppointments.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {dailyAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="flex flex-col gap-2 rounded-lg border border-[var(--brand-border)]/80 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <AppointmentPill
                      appointment={apt}
                      showDoctor
                      onClick={onSelectAppointment}
                      className="w-fit px-2.5 py-1 text-xs"
                    />
                    <p className="mt-1.5 text-xs text-[var(--brand-muted)]">
                      {apt.symptoms} • {apt.sessionVia}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectAppointment(apt)}
                    className="w-fit rounded-md border border-[var(--brand-border)] px-3 py-1.5 text-xs font-medium text-[var(--brand-primary)] transition-colors hover:bg-[var(--brand-section)]"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-[var(--brand-muted)]">
              No appointments scheduled for {formatReadableDate(currentDate)}.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
