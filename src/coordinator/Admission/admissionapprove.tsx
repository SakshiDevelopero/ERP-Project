import React, { useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search } from "@/components/ui/search";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/BasicUI";

// Mock staff data
const staffData = [
  { id: 1, name: "Alice Smith", email: "alice@college.edu", department: "Computer Science", status: "Pending" },
  { id: 2, name: "Bob Johnson", email: "bob@college.edu", department: "Design", status: "Approved" },
  { id: 3, name: "Carol Lee", email: "carol@college.edu", department: "Computer Science", status: "Pending" },
  { id: 4, name: "David Kim", email: "david@college.edu", department: "Design", status: "Approved" },
];

const statusOptions = [
  { value: "all", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
];

const statusColors = {
  Approved: "bg-green-100 text-green-800 border-green-300",
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
};

const AdmissionApprove = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  // Filtering logic
  const filterStaff = (approvedOnly = false) => {
    return staffData.filter((staff) => {
      const matchesSearch = staff.name.toLowerCase().includes(search.toLowerCase());
      if (approvedOnly) {
        return matchesSearch && staff.status === "Approved";
      } else {
        return matchesSearch && staff.status === "Pending";
      }
    });
  };

  // Table rendering
  const renderTable = (data) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="text-center">No staff found.</TableCell>
          </TableRow>
        ) : (
          data.map((staff) => (
            <TableRow key={staff.id}>
              <TableCell>{staff.name}</TableCell>
              <TableCell>{staff.email}</TableCell>
              <TableCell>{staff.department}</TableCell>
              <TableCell>
                <span
                  className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold ${statusColors[staff.status]}`}
                >
                  {staff.status}
                </span>
              </TableCell>
              <TableCell className="space-x-2">
                <Button size="sm" variant="outline" className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white transition-colors">View</Button>
                <Button size="sm" variant="outline" className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white transition-colors">Edit</Button>
                {staff.status !== "Approved" && (
                  <Button size="sm" variant="default" className="bg-[#800000] hover:bg-[#600000] text-white transition-colors">Approve</Button>
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className="p-6 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-xl font-bold mb-4 text-[#800000] text-left">Student Approve</h1>
        <Tabs defaultValue="all">
          <TabsList className="mb-8 w-full flex justify-center bg-[#800000]/10 rounded-lg h-12">
            <TabsTrigger value="all" className="flex-1 data-[state=active]:bg-[#800000] data-[state=active]:text-white data-[state=active]:shadow-lg text-[#800000] text-base h-12 rounded-lg">All Student</TabsTrigger>
            <TabsTrigger value="approved" className="flex-1 data-[state=active]:bg-[#800000] data-[state=active]:text-white data-[state=active]:shadow-lg text-[#800000] text-base h-12 rounded-lg">Approved Student</TabsTrigger>
          </TabsList>
          {/* Search only */}
          <div className="mb-6 w-full">
            <Search value={search} onChange={e => setSearch(e.target.value)} className="w-full border-b-2 border-[#800000] rounded-none focus:ring-0 focus:border-[#800000]" />
          </div>
          <TabsContent value="all">
            {renderTable(filterStaff(false))}
          </TabsContent>
          <TabsContent value="approved">
            {renderTable(filterStaff(true))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdmissionApprove;
