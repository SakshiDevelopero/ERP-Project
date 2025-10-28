import React from 'react';
import { Input } from "./BasicUI";
import { Search as SearchIcon } from "lucide-react";

export function Search({ value, onChange, className }) { 
  return (
    <div className="relative">
      <SearchIcon className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        placeholder="Search..."
        className={`pl-8 w-[200px] md:w-[300px] ${className || ''}`}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}  