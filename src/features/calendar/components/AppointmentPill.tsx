import type {
  AppointmentColorVariant,
  CalendarAppointment,
} from "@/features/calendar/types/calendar.types";
import { cn } from "@/lib/utils";

const PILL_STYLES: Record<AppointmentColorVariant, string> = {
  amber: "bg-[#F6D8A6] text-[#FFFFFF] ",
  teal: "bg-[#3CCBA1] text-[#FFFFFF] ",
  purple: "bg-[#9C7AEA] text-[#FFFFFF] ",
  pink: "bg-[#E84CB3] text-[#FFFFFF] ",
};

interface AppointmentPillProps {
  appointment: CalendarAppointment;
  onClick: (appointment: CalendarAppointment) => void;
  showDoctor?: boolean;
  className?: string;
}

export function AppointmentPill({
  appointment,
  onClick,
  showDoctor = false,
  className,
}: AppointmentPillProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(appointment)}
      className={cn(
        "flex w-full items-center gap-1.5 truncate rounded px-1.5 py-0.5 text-left text-[11px] font-regular transition-colors",
        PILL_STYLES[appointment.color],
        className
      )}
    >
      <span className="shrink-0 font-semibold">{appointment.time}</span>
      <span className="truncate">
        {appointment.patientName}
        {showDoctor ? `, ${appointment.doctorName}` : ""}
      </span>
    </button>
  );
}
