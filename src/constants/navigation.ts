import { Calendar, type LucideIcon } from "lucide-react";
import clinicManagementFillIcon from "@/assets/clinic-management-fill.svg";
import clinicManagementIcon from "@/assets/clinic-management.svg";
import clinicVerificationFillIcon from "@/assets/clinic-verification-fill.svg";
import clinicVerificationIcon from "@/assets/clinic-verification.svg";
import dashboardFillIcon from "@/assets/dashboard-fill.svg";
import dashboardIcon from "@/assets/dashboard.svg";
import doctorManagementFillIcon from "@/assets/doctor-managment-fill.svg";
import doctorManagementIcon from "@/assets/doctor-managment.svg";
import doctorVerificationFillIcon from "@/assets/doctor-verification-fill.svg";
import doctorVerificationIcon from "@/assets/doctor-verification.svg";
import patientManagementFillIcon from "@/assets/patient-managment-fill.svg";
import patientManagementIcon from "@/assets/patient-managment.svg";

export interface NavItemConfig {
  label: string;
  to:
    | "/dashboard"
    | "/patients"
    | "/doctors"
    | "/doctor-verification"
    | "/clinics"
    | "/clinic-verification"
    | "/calendar";
  iconSrc?: string;
  activeIconSrc?: string;
  fallbackIcon?: LucideIcon;
}

export const SIDEBAR_NAV_ITEMS: NavItemConfig[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
    iconSrc: dashboardIcon,
    activeIconSrc: dashboardFillIcon,
  },
  {
    label: "Patient Management",
    to: "/patients",
    iconSrc: patientManagementIcon,
    activeIconSrc: patientManagementFillIcon,
  },
  {
    label: "Doctor Management",
    to: "/doctors",
    iconSrc: doctorManagementIcon,
    activeIconSrc: doctorManagementFillIcon,
  },
  {
    label: "Doctor Verification",
    to: "/doctor-verification",
    iconSrc: doctorVerificationIcon,
    activeIconSrc: doctorVerificationFillIcon,
  },
  {
    label: "Clinic Management",
    to: "/clinics",
    iconSrc: clinicManagementIcon,
    activeIconSrc: clinicManagementFillIcon,
  },
  {
    label: "Clinic Verification",
    to: "/clinic-verification",
    iconSrc: clinicVerificationIcon,
    activeIconSrc: clinicVerificationFillIcon,
  },
  {
    label: "Appointment Calendar",
    to: "/calendar",
    fallbackIcon: Calendar,
  },
];
