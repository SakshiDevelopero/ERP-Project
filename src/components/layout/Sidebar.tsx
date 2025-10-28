import SidebarWrapper from "./sidebar/SidebarWrapper";

interface SidebarProps {
  role: "student" | "staff" | "tpo" | "hod"| "coordinator"| "admin"| "principal";
}

const Sidebar = ({ role }: SidebarProps) => {
  return <SidebarWrapper role={role} />;
};

export default Sidebar;
   