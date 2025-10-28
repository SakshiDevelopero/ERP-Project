import { useAuth } from "@/contexts/AuthContext";
import { useSidebar } from "@/contexts/SidebarContext";
import { cn } from "@/lib/utils";
import { NavItem } from "./NavItem";
import { StudentNavItems } from "./navigation/StudentNavItems";
import { StaffNavItems } from "./navigation/StaffNav";
import { AdminNavItems } from "./navigation/AdminNavItems";
import { TPONavItems } from "./navigation/TPONavItems";
import { HODNavItems } from "./navigation/HODNav";
import { CoOrdinatorNavItems } from "./navigation/CoOrdinatorNav";
import { PrincipalNavItems } from "./navigation/Principal";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useState } from "react";

interface SidebarWrapperProps {
  role: "student" | "staff" | "tpo" | "admin" | "hod" | "coordinator"| "principal";
}

const SidebarWrapper = ({ role }: SidebarWrapperProps) => {
  const { isOpen, closeSidebar } = useSidebar();
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  let navItems = [];
  
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsLargeScreen(width > 1023);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  
  switch (role) {
    case "student":
      navItems = StudentNavItems;
      break;
    case "staff":
      navItems = StaffNavItems; 
      break;
    case "admin":
      navItems = AdminNavItems;
      break;
    case "tpo":
      navItems = TPONavItems;
      break;
    case "hod":
      navItems = HODNavItems;
      break;
    case "coordinator":
      navItems = CoOrdinatorNavItems;
      break;
      case "principal":
      navItems = PrincipalNavItems;
      break;
  }

  const showOverlay = isOpen && !isLargeScreen;
  const sidebarVisible = isLargeScreen || (!isLargeScreen && isOpen);
 
  return (
    <>
      {/* Overlay - only show on smaller screens when sidebar is open */}
      {showOverlay && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={closeSidebar}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "w-80 bg-black border-r border-gray-200 shrink-0 h-[calc(100vh-4rem)] fixed top-16 left-0",
        "transition-transform duration-300 ease-in-out",
        // Increase z-index to appear above content
        !isLargeScreen ? "z-50" : "z-30",
        {
          "translate-x-0": sidebarVisible,
          "-translate-x-full": !sidebarVisible
        }
      )}>
        <ScrollArea className="h-full">
          <div className="p-4">
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold uppercase text-[#800000] tracking-wide drop-shadow-md mb-4 text-center">
                {role === "student" ? "Student Portal" :
                 role === "staff" ? "Staff Portal" :
                 role === "admin" ? "Admin Portal" :
                 role === "tpo" ? "TPO Portal" :
                 role === "hod" ? "HOD Portal" :
                 role === "coordinator" ? "Coordinator Portal" :
                  role === "principal" ? "Principal Portal" :
                   " Portal"                 
                 }
              </h2>
              <hr className="border-t border-[#e0bcbc] my-4" />
            </div>
            
            <nav className="space-y-1">
              {navItems.map((item) => (
                <NavItem key={item.title} item={item} />
              ))}
            </nav>
          </div>
        </ScrollArea>
      </aside>
    </>
  );
};

export default SidebarWrapper;
