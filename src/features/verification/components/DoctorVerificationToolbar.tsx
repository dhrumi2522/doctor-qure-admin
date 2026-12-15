import { Search, CalendarDays } from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Calendar } from "@/components/ui/calendar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DoctorVerificationToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  specialist: string;
  onSpecialistChange: (value: string) => void;
  specialists: string[];
  date: string;
  onDateChange: (value: string) => void;
}

export function DoctorVerificationToolbar({
  search,
  onSearchChange,
  specialist,
  onSpecialistChange,
  specialists,
  date,
  onDateChange,
}: DoctorVerificationToolbarProps) {
  const specialistLabel =
    specialist === "ALL" ? "All Specialist" : specialist;

  return (
    <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-[270px]">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--brand-muted)]/80"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search..."
          aria-label="Search doctor applications"
          className="h-9 rounded-lg border-[var(--brand-border)] bg-white pl-9 pr-3 text-sm text-[var(--brand-heading)] placeholder:text-[var(--brand-muted)]/70 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/15"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
        <span className="text-sm font-regular text-[var(--brand-heading)]">
          Filter by
        </span>


        <Select
          value={specialist}
          onValueChange={(value) => {
            if (value) onSpecialistChange(value);
          }}
        >
          <SelectTrigger
            aria-label="Filter by specialist"
            className="
      h-[42px] w-[200px]
      gap-2
      rounded-[6px]
      border border-[#E5E5E5]
      bg-white
      px-4 py-3
      font-sans text-[14px]
      font-normal leading-[18px]
      text-[var(--brand-heading)]
      shadow-none
    "
          >
            <SelectValue placeholder="All Specialist">
              {specialistLabel}
            </SelectValue>
          </SelectTrigger>

          <SelectContent align="end">
            <SelectItem value="ALL">All Specialist</SelectItem>

            {specialists.map((spec) => (
              <SelectItem key={spec} value={spec}>
                {spec}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

<Popover>
  <PopoverTrigger
    type="button"
    aria-label="Select date"
    className="
      flex h-[42px] w-[200px]
      items-center justify-between
      gap-2 rounded-[6px]
      border border-[#E5E5E5]
      bg-white px-4
      font-sans text-[14px]
      font-normal text-[var(--brand-heading)]
      shadow-none
    "
  >
    <span>{date || "Date"}</span>

    <CalendarDays className="size-4 text-[#666666]" />
  </PopoverTrigger>

  <PopoverContent align="end" className="w-auto p-0">
    <Calendar
      mode="single"
      selected={date ? new Date(`${date}T00:00:00`) : undefined}
      onSelect={(selectedDate) => {
        if (!selectedDate) return;

        const formattedDate = [
          selectedDate.getFullYear(),
          String(selectedDate.getMonth() + 1).padStart(2, "0"),
          String(selectedDate.getDate()).padStart(2, "0"),
        ].join("-");

        onDateChange(formattedDate);
      }}
    />
  </PopoverContent>
</Popover>



      </div>
    </div>
  );
}
