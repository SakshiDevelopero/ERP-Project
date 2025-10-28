// -picker.tsx
import * as React from "react";
import { format, addMonths, subMonths } from "date-fns";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./BasicUI";
import { Calendar } from "./calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function DatePicker({
  selected,
  onSelect, 
  className,
  placeholder = "Pick a date",
  ...props
}) {
  const [open, setOpen] = React.useState(false);
  const [viewDate, setViewDate] = React.useState(() => selected ? new Date(selected) : new Date());
  
  // Create a handler that will both update the date and close the popover
  const handleSelect = (date) => {
    onSelect(date);
    // Close the popover after selection
    setOpen(false);
  };
  
  // Generate years array (from 1950 to current year + 10)
  const years = React.useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: currentYear - 1950 + 11 }, (_, i) => currentYear - (currentYear - 1950) + i);
  }, []);
  
  // Generate months array
  const months = React.useMemo(() => [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ], []);
  
  // Handle month change
  const handleMonthChange = (monthIndex) => {
    const newDate = new Date(viewDate);
    newDate.setMonth(parseInt(monthIndex));
    setViewDate(newDate);
  };
  
  // Handle year change
  const handleYearChange = (year) => {
    const newDate = new Date(viewDate);
    newDate.setFullYear(parseInt(year));
    setViewDate(newDate);
  };
  
  // Handle previous month
  const handlePrevMonth = () => {
    setViewDate(prevDate => subMonths(prevDate, 1));
  };
  
  // Handle next month
  const handleNextMonth = () => {
    setViewDate(prevDate => addMonths(prevDate, 1));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-full justify-start text-left font-normal",
            !selected && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {selected ? format(selected, "PPP") : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="p-2 border-b border-border/50 flex items-center justify-between gap-1">
          <Button variant="outline" size="icon" className="h-7 w-7" onClick={handlePrevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <div className="flex gap-1 items-center">
            <Select 
              value={viewDate.getMonth().toString()} 
              onValueChange={handleMonthChange}
            >
              <SelectTrigger className="h-7 w-[110px] text-xs">
                <SelectValue>{months[viewDate.getMonth()]}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {months.map((month, idx) => (
                  <SelectItem key={month} value={idx.toString()} className="text-xs">
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select 
              value={viewDate.getFullYear().toString()} 
              onValueChange={handleYearChange}
            >
              <SelectTrigger className="h-7 w-[70px] text-xs">
                <SelectValue>{viewDate.getFullYear()}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()} className="text-xs">
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button variant="outline" size="icon" className="h-7 w-7" onClick={handleNextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <Calendar
          mode="single"
          selected={selected}
          onSelect={handleSelect}
          initialFocus
          month={viewDate}
          defaultMonth={selected}
          captionLayout="buttons"
          showOutsideDays={true}
          classNames={{
            head_row: "flex",
            head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
            row: "flex w-full mt-2",
            cell: "text-center h-9 w-9 text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
            day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100",
            day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
            day_today: "bg-accent text-accent-foreground",
            caption: "hidden",  // Hide the default caption since we're adding our own
            month: "space-y-4",
          }}
        />
      </PopoverContent>
    </Popover>
  );
}