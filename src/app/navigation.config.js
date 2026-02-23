import { ROLES } from "../utils/constants";

export const navigationConfig = [
  {
    label: "Dashboard",
    path: "/",
    roles: [ROLES.SYSTEM_ADMIN, ROLES.DEPARTMENT_ADMIN, ROLES.EMPLOYEE],
  },
  {
    label: "Resources",
    path: "/resources",
    roles: [ROLES.SYSTEM_ADMIN, ROLES.DEPARTMENT_ADMIN, ROLES.EMPLOYEE],
  },
  {
    label: "My Bookings",
    path: "/my-bookings",
    roles: ["SYSTEM_ADMIN", "DEPARTMENT_ADMIN", "EMPLOYEE"],
  },
  {
    label: "My Waitlist",
    path: "/my-waitlist",
    roles: ["EMPLOYEE", "DEPARTMENT_ADMIN", "SYSTEM_ADMIN"],
  },
  {
    label: "Desk Assignment",
    path: "/desk-assignments",
    roles: ["SYSTEM_ADMIN"],
  },
];
