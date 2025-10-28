import { Home, User, Key, PlusCircle, Users, Building2, BookOpen, GraduationCap, Briefcase, BookText, Droplet, UserRound, Building, MapPin, Heart, Users2, BookType, Languages } from "lucide-react";

// Example NavItem type
export type LocalNavItem = {
  title: string;
  path: string;
  icon: any;
  children?: LocalNavItem[];
};

export const AdminNavItems: LocalNavItem[] = [
  { title: "Home", path: "/admin/home", icon: Home },
  { title: "Update Profile", path: "/admin/update-profile", icon: User },
  { title: "Change Password", path: "/admin/change-password", icon: Key },

  {
    title: "Admission Form",
    path: "#",
    icon: PlusCircle,
    children: [
      { title: "Student Form", path: "/admin/admissionform/addstudent", icon: Users },
      { title: "Employee Form", path: "/admin/admissionform/addstaff", icon: Users },
    ],
  },
  {
    title: "Admission Detail",
    path: "#",
    icon: PlusCircle,
    children: [
      { title: "Student Detail", path: "/admin/admission/addstudent", icon: Users },
      { title: "Employee Detail", path: "/admin/admission/addstaff", icon: Users },
    ],
  },

  {
    title: "Masters",
    path: "#",
    icon: BookText,
    children: [
      {
        title: "Profile",
        path: "#",
        icon: User,
        children: [
          { title: "Blood Group", path: "/admin/masters/personaldetail/bloodgroup", icon: Droplet },
          { title: "Gender", path: "/admin/masters/personaldetail/gender", icon: UserRound },
          { title: "City", path: "/admin/masters/personaldetail/city", icon: Building },
          { title: "District", path: "/admin/masters/personaldetail/district", icon: Building },
          { title: "State", path: "/admin/masters/personaldetail/state", icon: MapPin },
          { title: "Taluka", path: "/admin/masters/personaldetail/taluka", icon: MapPin },
          { title: "Marital Status", path: "/admin/masters/personaldetail/maritalstatus", icon: Heart },
          { title: "Religion", path: "/admin/masters/personaldetail/religion", icon: Users2 },
          { title: "Category", path: "/admin/masters/personaldetail/category", icon: BookType },
          { title: "Mother Tongue", path: "/admin/masters/personaldetail/mothertongue", icon: Languages },
          { title: "Nationality", path: "/admin/masters/personaldetail/nationality", icon: MapPin },
        ],
      },
      {
        title: "Admission",
        path: "#",
        icon: PlusCircle,
        children: [
          { title: "Capround Master", path: "/admin/masters/admission/caproundmaster", icon: Users },
          { title: "Employee Master", path: "/admin/masters/admission/employeemaster", icon: Users },
          { title: "Student Admission type", path: "/admin/masters/admission/studentadmissiontype", icon: Users },
        ],
      },
      { title: "Institute", path: "/admin/masters/institute", icon: Building2 },
      { title: "Department", path: "/admin/masters/department", icon: BookOpen },
      { title: "Branches", path: "/admin/masters/branches", icon: Building2 },
      { title: "Student", path: "/admin/masters/student", icon: GraduationCap },
      { title: "Staff", path: "/admin/masters/staff", icon: Briefcase },
      { title: "Subjects", path: "/admin/masters/subjects", icon: BookText },
      { title: "Year", path: "/admin/masters/year", icon: BookOpen },
      { title: "Semester", path: "/admin/masters/semester", icon: BookOpen },
    ],
  },
];