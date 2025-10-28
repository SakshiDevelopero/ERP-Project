import {
  Home, User, Key, DollarSign, FileCheck, Calendar, FileEdit, BarChart3, Building, Users, Upload, FileText, Download, AlertTriangle, Workflow, Mail, FileQuestion, Database
} from "lucide-react";
import { type NavItem } from "../types";

export const TPONavItems: NavItem[] = [
  { title: "Home", path: "/tpo", icon: Home },
  {
    title: "Personal",
    path: "#",
    icon: User,
    children: [
      { title: "Update Profile", path: "/tpo/profile/update", icon: User },
      { title: "Change Password", path: "/tpo/profile/change-password", icon: Key },
      { title: "Salary Details", path: "/tpo/profile/salary", icon: DollarSign },
      { title: "Insurance Details", path: "/tpo/profile/insurance", icon: FileCheck },
    ],
  },
  { 
    title: "Timetable",
    path: "#",
    icon: Calendar,
    children: [
      { title: "Staff Timetable", path: "/tpo/timetable/staff", icon: Calendar },
      { title: "Student Timetable", path: "/tpo/timetable/student", icon: Calendar },
    ],
  },
  {
    title: "Student Assignment",
    path: "#",
    icon: FileEdit,
    children: [
      { title: "Upload Assignment", path: "/tpo/assignment/upload", icon: Upload },
      { title: "View Assignment", path: "/tpo/assignment/view", icon: FileText },
    ],
  },
  { title: "View Result", path: "/tpo/result", icon: FileText },
  {
    title: "Training & Placement",
    path: "#",
    icon: Building,
    children: [
      { title: "View Company", path: "/tpo/company/manage", icon: Building },
      { title: "Company History", path: "/tpo/company/history", icon: Building },
    ],
  },
  { title: "Leaves", path: "/tpo/leaves", icon: Calendar },
  {
    title: "Self Appraisal",
    path: "#",
    icon: FileText,
    children: [
      { title: "Professional Endeavors", path: "/tpo/appraisal/professional", icon: FileText },
      { title: "Download Appraisal", path: "/tpo/appraisal/download", icon: Download }
    ]
  },
  { title: "Grievance", path: "/tpo/grievance", icon: AlertTriangle },
  {
    title: "SWOC",
    path: "#",
    icon: Workflow,
    children: [
      { title: "Guidelines", path: "/tpo/swoc/guidelines", icon: FileText },
      { title: "SWOC Entry", path: "/tpo/swoc/entry", icon: FileEdit }
    ]
  },
  { title: "Visiting Letter", path: "/tpo/visiting-letter", icon: Mail },
  {
    title: "Admission Enquiry",
    path: "#",
    icon: FileQuestion,
    children: [
      { title: "Admission Enquiry", path: "/tpo/admission/enquiry", icon: FileQuestion },
      { title: "Counselor Remark", path: "/tpo/admission/counselor", icon: FileText }
    ]
  },
  { title: "Ematerial", path: "/tpo/ematerial", icon: Database },
  { title: "Feedback", path: "/tpo/feedback", icon: FileText },
];  