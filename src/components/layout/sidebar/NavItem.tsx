import { usePdfHandler } from '../../../hooks/usePdfHandler';
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/contexts/SidebarContext";
import { type NavItem as NavItemType } from "./types";

interface NavItemProps {
  item: NavItemType;
  level?: number;
}

export const NavItem = ({ item, level = 0 }: NavItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { closeSidebar } = useSidebar();
  const hasChildren = item.children && item.children.length > 0;
  const { handlePdfClick } = usePdfHandler();
  
  const toggleSubmenu = (e: React.MouseEvent) => {
    if (hasChildren) {
      e.preventDefault();
      setIsOpen(!isOpen);
    }  
  };

  const handleClick = (e: React.MouseEvent) => {
    if (item.path && handlePdfClick(item.path)) {
      e.preventDefault();
      return;
    }

    if (!hasChildren) {
      // Only close sidebar if it's not a submenu toggle
      closeSidebar();
    }
    toggleSubmenu(e);
  };

  return (
    <div className={cn("nav-item", level > 0 && "ml-4")}>
      <NavLink
        to={hasChildren ? "#" : item.path}
        className={({ isActive }) => cn(
          "flex items-center gap-2 py-2 px-3 rounded-md text-sm relative group font-semibold",
          "text-white bg-transparent",
          "transform transition-transform duration-200",
          "focus:outline-none focus:ring-2 focus:ring-[#800000] focus:z-10",
          level > 0 ? "pl-8" : "",
          isActive && !hasChildren
            ? "bg-gradient-to-r from-[#800000] via-[#b22222] to-[#cb2020] text-white shadow-md scale-105 border-l-4 border-[#cb2020] rounded-l-lg"
            : "hover:bg-gradient-to-r hover:from-[#800000] hover:via-[#b22222] hover:to-[#cb2020] hover:text-white hover:shadow-md hover:scale-105 hover:border-l-4 hover:border-[#cb2020] hover:rounded-l-lg",
        )}
        onClick={handleClick}
        end={item.path === "/student" || item.path === "/staff"}
      >
        {({ isActive }) => {
          const iconColor = "text-white";
          const chevronColor = "text-white";
          return <>
            <item.icon className={cn(
              "h-4 w-4 transition-colors duration-200 group-hover:text-white",
              iconColor
            )} />
            <span className="flex-1">{item.title}</span>
            {hasChildren && (
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform transition-colors duration-200 group-hover:text-white",
                  isOpen && "transform rotate-180",
                  chevronColor
                )}
              />
            )}
          </>;
        }}
      </NavLink>
      
      {hasChildren && isOpen && (
        <div className="mt-1 space-y-1">
          {item.children?.map((child) => (
            <NavItem key={child.path} item={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};
