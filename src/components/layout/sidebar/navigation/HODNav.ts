import {
  Home, HardHat, CalendarDays, UserCircle, Calendar, FileEdit, BarChart3, Building,
  User, Key, DollarSign, FileCheck, FileText, Download, AlertTriangle, Workflow,
  Mail, FileQuestion, Database, Upload, BookOpen
} from "lucide-react";
import { type NavItem } from "../types";

export const HODNavItems: NavItem[] = [
  { title: "Home", path: "/hod", icon: Home },
  {
    title: "HR Department",
    path: "#",
    icon: HardHat,
    children: [
      { title: "HR Handbook", path: "/book.pdf", icon: BookOpen }, // PDF in /public
      { title: "Holiday Calendar", path: "/hod/hr/holiday-calendar", icon: CalendarDays },
      { title: "Coordinator Allocation", path: "/hod/hr/coordinator-allocation", icon: User },
      { title: "Staff Password Reset", path: "/hod/hr/staff-password-reset", icon: Key },
      { title: "Staff Feedback Summary", path: "/hod/hr/staff-feedback-summary", icon: FileText },
      { title: "Staff Personal Profile", path: "/hod/hr/staff-personal-profile", icon: User },
    ]
  },
  {
    title: "Personal",
    path: "#",
    icon: UserCircle,
    children: [
      { title: "Profile", path: "/hod/personal/profile", icon: User },
      { title: "Change Password", path: "/hod/personal/change-password", icon: Key },
      { title: "Salary Details", path: "/hod/personal/salary", icon: DollarSign },
      { title: "Insurance Details", path: "/hod/personal/insurance", icon: FileCheck },
    ]
  },
  {
    title: "Timetable",
    path: "#",
    icon: Calendar,
    children: [
      { title: "Personal Timetable", path: "/hod/timetable/personal", icon: Calendar },
      { title: "Student Timetable", path: "/hod/timetable/student", icon: Calendar },
      { title: "Staff Timetable", path: "/hod/timetable/staff", icon: Calendar },
    ]
  },
  {
    title: "Student",
    path: "#",
    icon: User,
    children: [
      { title: "Result", path: "/hod/student/result", icon: BarChart3 },
      { title: "Upload Assignment", path: "/hod/student/assignment/upload", icon: Upload },
      { title: "View Assignment", path: "/hod/student/assignment/view", icon: FileText },
      { title: "TPO", path: "/hod/student/tpo", icon: Building },
      { title: "Student Password Reset", path: "/hod/student/password-reset", icon: Key },
      { title: "Admission Status Detail", path: "/hod/student/admission-status-detail", icon: FileText },
      { title: "Admission Status Update", path: "/hod/student/admission-status-update", icon: FileEdit },
    ]
  },
  {
    title: "Student Fee",
    path: "#",
    icon: DollarSign,
    children: [
      { title: "HIT Admission Report", path: "/hod/student-fee/hit-admission-report", icon: FileText },
      { title: "Outstanding Fee", path: "/hod/student-fee/outstanding-fee", icon: FileCheck },
    ]
  },
  {
    title: "Admission",
    path: "#",  
    icon: FileQuestion,
    children: [
      { title: "Admission Enquiry", path: "/hod/admission/enquiry", icon: FileQuestion },
      
    ]
  },
  {
    title: "Visiting Lecture",
    path: "#",
    icon: Mail,
    children: [
      { title: "Lecture Request", path: "/hod/visiting-lecture/request", icon: Mail },
      { title: "HOD Approval", path: "/hod/visiting-lecture/approval", icon: FileCheck },
    ]
  },
  {
    title: "Leave",
    path: "#",
    icon: CalendarDays,
    children: [
      { title: "Leave Detail", path: "/hod/leave/detail", icon: CalendarDays },
      { title: "Leave Forward", path: "/hod/leave/forward", icon: FileEdit },
    ]
  },
  { 
    title: "Self Appraisal", 
    path: "#", 
    icon: FileText,
    children: [
      { title: "Professional Endeavors", path: "/hod/appraisal/professional", icon: FileText },
      { title: "Download Appraisal", path: "/hod/appraisal/download", icon: Download }
    ]
  },

  { title: "SWOC", path: "/hod/swoc", icon: Workflow },
  { title: "Grievance", path: "/hod/grievance", icon: AlertTriangle },
  {
    title: "NAAC",
    path: "#",
    icon: Building,
    children: [
      { title: "Student Admitted in College", path: "/hod/naac/student-admitted", icon: User },
      { title: "Student Marks", path: "/hod/naac/student-marks", icon: BarChart3 },
    ]
  },
  { title: "E-material", path: "/hod/ematerial", icon: Database },
  { title: "Feedback", path: "/hod/feedback", icon: FileText }, 
  { title: "Finance", path: "/finance.pdf", icon: FileText }, 
  // PDF in /public
];
