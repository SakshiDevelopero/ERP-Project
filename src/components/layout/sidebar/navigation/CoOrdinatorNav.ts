import {
    Home, HardHat, CalendarDays, UserCircle, Calendar, FileEdit, BarChart3, Building,
    User, Key, DollarSign, FileCheck, FileText, Download, AlertTriangle, Workflow,
    Mail, FileQuestion, Database, Upload, BookOpen
  } from "lucide-react";
import { type ComponentType } from 'react';
import { type NavItem } from "../types";

export const CoOrdinatorNavItems: NavItem[] = [
  { title: "Home", path: "/coordinator", icon: Home },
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
      { title: "Holiday Calendar", path: "/coordinator/hr/holiday-calendar", icon: CalendarDays }
    ]
  },
  { 
    title: "Personal",  
    path: "#", 
    icon: UserCircle,
    children: [
      { title: "Profile", path: "/coordinator/personal/profile", icon: User },
      { title: "Change Password", path: "/coordinator/personal/change-password", icon: Key },
      { title: "Salary Details", path: "/coordinator/personal/salary", icon: DollarSign },
      { title: "Insurance Details", path: "/coordinator/personal/insurance", icon: FileCheck }
    ]
  },
  { 
    title: "Timetable", 
    path: "#", 
    icon: Calendar,
    children: [
      { title: "Staff Timetable", path: "/coordinator/timetable/staff", icon: Calendar },
      { title: "Student Timetable", path: "/coordinator/timetable/student", icon: Calendar }
    ]
  },
  { 
    title: "Student Assignment", 
    path: "#", 
    icon: FileEdit,
    children: [
      { title: "Upload Assignment", path: "/coordinator/assignment/upload", icon: Upload },
      { title: "View Assignment", path: "/coordinator/assignment/view", icon: FileText }
    ]
  },
  { title: "Upload Result", path: "/coordinator/result/upload", icon: BarChart3 },
  { title: "TPO", path: "/coordinator/tpo/company", icon: BarChart3 },
  { title: "Leaves", path: "/coordinator/leaves", icon: Calendar },
  { title: "Admission", path: "#", icon: FileCheck,
    children: [
      { title: "Admission Approve", path: "/coordinator/admission/approve", icon: FileCheck },
      { title: "Admission Enquiry", path: "/coordinator/admission/enquiry", icon: FileQuestion }
    ]
  },
  { 
    title: "Self Appraisal", 
    path: "#", 
    icon: FileText,
    children: [
      { title: "Professional Endeavors", path: "/coordinator/appraisal/professional", icon: FileText },
      { title: "Download Appraisal", path: "/coordinator/appraisal/download", icon: Download }
    ]
  },
  { title: "Grievance", path: "/coordinator/grievance", icon: AlertTriangle },
  { 
    title: "SWOC", 
    path: "#", 
    icon: Workflow,
    children: [
      { title: "SWOC Guidelines", path: "/coordinator/swoc/guidelines", icon: FileText },
      { title: "SWOC Entry", path: "/coordinator/swoc", icon: FileEdit }
    ]
  },
  { title: "Visiting Letter", path: "/coordinator/visiting-letter", icon: Mail },
  
  { title: "Ematerial", path: "/coordinator/ematerial", icon: Database },
  { title: "Feedback", path: "/coordinator/feedback", icon: FileText },
];  