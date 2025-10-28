import {
  Home, HardHat, CalendarDays, UserCircle, Calendar,
  User, Key,Mail, BookOpen
} from "lucide-react";
import { type NavItem } from "../types";

export const PrincipalNavItems: NavItem[] = [
  { title: "Home", path: "/Principal", icon: Home },
  { 
    title: "HR Department",
    path: "#",
    icon: HardHat,
    children: [ 
      {
        title: "HR Handbook",
        path: "/book.pdf", // Move PDF to public folder root
        icon: BookOpen
      },
      { title: "Holiday Calendar", path: "/Principal/hr/holiday-calendar", icon: CalendarDays }
    ]
  },
  {
    title: "Personal",  
    path: "#", 
    icon: UserCircle,
    children: [
      { title: "Profile", path: "/Principal/personal/profile", icon: User },
      { title: "Change Password", path: "/Principal/personal/change-password", icon: Key },
    ]
  },
  { title: "Leaves", path: "/Principal/leaves", icon: Calendar },
  
  { title: "Visiting Letter", path: "/Principal/visiting-letter", icon: Mail },
  
];