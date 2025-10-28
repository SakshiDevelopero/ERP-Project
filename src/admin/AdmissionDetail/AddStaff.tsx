import React, { useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Button, Input } from "@/components/ui/BasicUI";
import { Eye, Pencil, CheckCircle, X } from 'lucide-react';
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

// Master data arrays (copied from master files)
const institutes = [
  { shortName: "MBSE", printName: "Meena Bhujbal School of Excellence" },
  { shortName: "IOE", printName: "Institute of Engineering" },
  { shortName: "IOTP", printName: "Institute of Technology, Polytechnic" },
  { shortName: "IOM", printName: "Institute of Management" },
  { shortName: "CDAC ATC", printName: "Institute of Information Technology (C-DAC ATC)" },
  { shortName: "IOP", printName: "Institute of Pharmacy" },
  { shortName: "IODP", printName: "Institute of D. Pharmacy" },
  { shortName: "BASC", printName: "Bhujbal Academy of Science & Commerce" },
  { shortName: "ARCH", printName: "School of Architecture & Interior Design" },
];

// Map of institute shortName to departments
const departmentsByInstitute = {
  IOE: [
    { shortName: "BE", printName: "Bachelor of Engineering" },
    { shortName: "BTECH", printName: "Bachelor of Technology" },
    { shortName: "DIP", printName: "Diploma" },
  ],
  IOTP: [
    { shortName: "DIP", printName: "Diploma" },
  ],
  IOM: [
    { shortName: "MS", printName: "MASTER" },
  ],
  // Add more mappings as needed
};

// Map of department shortName to branches
const branchesByDepartment = {
  BE: ["CSD", "ENTC", "MECH"],
  BTECH: ["CSD"],
  DIP: ["CSD", "CIVIL"],
  MS: ["MBA"],
  // Add more mappings as needed
};

// Add role options
const roleOptions = [
  { value: "STAFF", label: "Staff" },
  { value: "HOD", label: "Head of Department" },
  { value: "TPO", label: "Training & Placement Officer" },
  { value: "PRINCIPAL", label: "Principal" },
];

// Update mock staff data to have only 4 entries
const staffData = [
  { id: 1, name: "Alice Smith", email: "alice@college.edu", department: "Computer Science", status: "Pending", role: "STAFF" },
  { id: 2, name: "Bob Johnson", email: "bob@college.edu", department: "Design", status: "Approved", role: "HOD" },
  { id: 3, name: "Carol Lee", email: "carol@college.edu", department: "Computer Science", status: "Pending", role: "STAFF" },
  { id: 4, name: "David Kim", email: "david@college.edu", department: "Design", status: "Approved", role: "HOD" }
];

const statusColors = {
  Approved: "bg-green-100 text-green-800 border-green-300",
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
};

const AddStaff = () => {
  const [institute, setInstitute] = useState("");
  const [department, setDepartment] = useState("");
  const [branch, setBranch] = useState("");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("new");
  const [selectedStaff, setSelectedStaff] = useState<number[]>([]);
  const [selectionModeActive, setSelectionModeActive] = useState(false);
  const [historyStatusFilter, setHistoryStatusFilter] = useState("");
  const [historySelectionModeActive, setHistorySelectionModeActive] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItemsPerPage, setSelectedItemsPerPage] = useState(20); // Show 20 items per page by default
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedStaffData, setSelectedStaffData] = useState(null);
  const [staffList, setStaffList] = useState(staffData); // Add this new state

  // Get departments for selected institute
  const filteredDepartments = institute ? (departmentsByInstitute[institute] || []) : [];
  // Get branches for selected department
  const filteredBranches = department ? (branchesByDepartment[department] || []) : [];

  // Filter table data by search and status
  const filteredData = staffList.filter((staff) => {
    const matchesSearch = staff.name.toLowerCase().includes(search.toLowerCase()) ||
                         staff.email.toLowerCase().includes(search.toLowerCase()) ||
                         staff.department.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = viewMode === "new" ? staff.status === "Pending" : staff.status === "Approved";

    // Additional filtering for history view status
    if (viewMode === "history" && historyStatusFilter) {
      if (historyStatusFilter === "Active") {
        return matchesSearch && matchesStatus && staff.status === "Approved";
      } else if (historyStatusFilter === "Inactive") {
        return matchesSearch && matchesStatus && false;
      }
    }

    return matchesSearch && matchesStatus;
  });

  // Apply pagination
  const startIndex = (currentPage - 1) * selectedItemsPerPage;
  const endIndex = startIndex + selectedItemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredData.length / selectedItemsPerPage);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, viewMode, historyStatusFilter]);

  // Handle row selection
  const handleRowSelect = (staffId: number, isSelected: boolean) => {
    if (isSelected) {
      setSelectedStaff([...selectedStaff, staffId]);
    } else {
      setSelectedStaff(selectedStaff.filter(id => id !== staffId));
    }
  };

  // Handle select all
  const handleSelectAll = () => {
    setSelectedStaff(filteredData.map(staff => staff.id));
  };

  // Handle view staff details
  const handleViewStaff = (staff) => {
    setSelectedStaffData(staff);
    setIsViewModalOpen(true);
  };

  // Handle edit staff details
  const handleEditStaff = (staff) => {
    setSelectedStaffData({...staff});
    setIsEditModalOpen(true);
  };

  // View Modal Component
  const ViewModal = () => (
    <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Staff Details</DialogTitle>
        </DialogHeader>
        {selectedStaffData && (
          <div className="space-y-4">
            <div>
              <label className="font-medium">Name:</label>
              <div>{selectedStaffData.name}</div>
            </div>
            <div>
              <label className="font-medium">Email:</label>
              <div>{selectedStaffData.email}</div>
            </div>
            <div>
              <label className="font-medium">Department:</label>
              <div>{selectedStaffData.department}</div>
            </div>
            <div>
              <label className="font-medium">Role:</label>
              <div>{roleOptions.find(role => role.value === selectedStaffData.role)?.label || selectedStaffData.role}</div>
            </div>
            <div>
              <label className="font-medium">Status:</label>
              <div>
                <span className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold ${statusColors[selectedStaffData.status]}`}>
                  {selectedStaffData.status}
                </span>
              </div>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button onClick={() => setIsViewModalOpen(false)} className="btn-gradient-maroon">Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  // Edit Modal Component
  const EditModal = () => (
    <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Staff Details</DialogTitle>
        </DialogHeader>
        {selectedStaffData && (
          <form onSubmit={(e) => {
            e.preventDefault();
            setStaffList(prevStaff => 
              prevStaff.map(staff => 
                staff.id === selectedStaffData.id ? selectedStaffData : staff
              )
            );
            setIsEditModalOpen(false);
          }}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <Input
                  value={selectedStaffData.name}
                  onChange={(e) => setSelectedStaffData({...selectedStaffData, name: e.target.value})}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <Input
                  value={selectedStaffData.email}
                  onChange={(e) => setSelectedStaffData({...selectedStaffData, email: e.target.value})}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Department</label>
                <Input
                  value={selectedStaffData.department}
                  onChange={(e) => setSelectedStaffData({...selectedStaffData, department: e.target.value})}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <Select
                  value={selectedStaffData.role}
                  onValueChange={(value) => setSelectedStaffData({...selectedStaffData, role: value})}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roleOptions.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button 
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="btn-gradient-maroon"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                className="btn-gradient-maroon"
              >
                Save
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );

  // Table rendering
  const renderTable = (data) => {
    const colSpan = (viewMode === "new" && selectionModeActive) || (viewMode === "history" && historySelectionModeActive) ? 6 : 5; // Adjust colspan based on active selection mode
    return (
      <Table>
        <TableHeader>
          <TableRow>
            {(viewMode === "new" && selectionModeActive) || (viewMode === "history" && historySelectionModeActive) ? (
              <TableHead className="w-12">
                {/* Checkbox header removed */}
              </TableHead>
            ) : null}
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">
              Action
              <div className="flex justify-center gap-2 text-xs font-semibold mt-1">
                {/* Always show View and Edit in history mode */}
                {viewMode === "new" ? (
                  <>
                    <span>VIEW</span>
                    <span>EDIT</span>
                    <span>APPROVE</span>
                    <span>REJECT</span>
                  </>
                ) : (
                  <>
                    <span>VIEW</span>
                    <span>EDIT</span>
                  </>
                )}
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={colSpan} className="text-center">No staff found.</TableCell>
            </TableRow>
          ) : (
            data.map((staff) => (
              <TableRow key={staff.id}>
                {(viewMode === "new" && selectionModeActive) || (viewMode === "history" && historySelectionModeActive) ? (
                  <TableCell className="w-12">
                    <Checkbox
                      checked={selectedStaff.includes(staff.id)}
                      onCheckedChange={(isChecked) => handleRowSelect(staff.id, isChecked as boolean)}
                      className="checkbox-green-checked"
                    />
                  </TableCell>
                ) : null}
                <TableCell>{staff.name}</TableCell>
                <TableCell>{staff.email}</TableCell>
                <TableCell>{staff.department}</TableCell>
                <TableCell>{roleOptions.find(role => role.value === staff.role)?.label || staff.role}</TableCell>
                <TableCell>
                  <span
                    className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold ${statusColors[staff.status]}`}
                  >
                    {viewMode === 'history' ? 'Active' : staff.status}
                  </span>
                </TableCell>
                <TableCell className="space-x-2 flex justify-center items-center">
                  <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={() => handleViewStaff(staff)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={() => handleEditStaff(staff)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  {staff.status !== "Approved" && viewMode === "new" && (
                    <>
                      <Button size="sm" variant="default" className="btn-gradient-maroon">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="default" className="btn-gradient-maroon">
                        <X className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    );
  };

  // Handle pagination button clicks
  const handleFirstPage = () => {
    setCurrentPage(1);
  };

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  const handleLastPage = () => {
    setCurrentPage(totalPages);
  };

  return (
    <div className="p-6 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-xl font-bold mb-4 text-[#800000] text-left">STAFF ADMISSION FORMS</h1>
        <div className="flex gap-4 mb-6">
          <Button
            variant={viewMode === "new" ? "default" : "outline"}
            onClick={() => { setViewMode("new"); setSelectionModeActive(false); setSelectedStaff([]); setHistorySelectionModeActive(false); }}
            className={viewMode === "new" ? "btn-gradient-maroon" : "border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"}
          >
            New Admission
          </Button>
          <Button
            variant={viewMode === "history" ? "default" : "outline"}
            onClick={() => { setViewMode("history"); setSelectionModeActive(false); setSelectedStaff([]); setHistorySelectionModeActive(false); }}
            className={viewMode === "history" ? "btn-gradient-maroon" : "border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"}
          >
            Admission History
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 items-center">
          <Select value={institute} onValueChange={value => { setInstitute(value); setDepartment(""); setBranch(""); }}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Institute" />
            </SelectTrigger>
            <SelectContent>
              {institutes.map((inst) => (
                <SelectItem key={inst.shortName} value={inst.shortName}>{inst.printName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={department} onValueChange={value => { setDepartment(value); setBranch(""); }}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Department" />
            </SelectTrigger>
            <SelectContent>
              {filteredDepartments.map((dept) => (
                <SelectItem key={dept.shortName} value={dept.shortName}>{dept.printName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={branch} onValueChange={setBranch}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Branch" />
            </SelectTrigger>
            <SelectContent>
              {filteredBranches.map((b) => (
                <SelectItem key={b} value={b}>{b}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="text"
            placeholder="Search by staff name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-none focus:ring-0"
          />
          {viewMode === "history" && (
            <Select value={historyStatusFilter} onValueChange={setHistoryStatusFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>
        {/* Show total count */}
        <div className="text-sm text-gray-500 mb-4">
          Showing {filteredData.length} of {staffList.length} staff members
        </div>

        {/* Table */}
        {viewMode === "new" ? (
          <div className="text-left">
            <h2 className="text-lg font-semibold mb-4 text-[#800000]">Pending Admissions</h2>
            {renderTable(paginatedData)}
          </div>
        ) : (
          <div className="text-left">
            <h2 className="text-lg font-semibold mb-4 text-[#800000]">Approved Admissions</h2>
            {renderTable(paginatedData)}
          </div>
        )}

        {/* Pagination controls */}
        {filteredData.length > 0 && (
          <div className="flex justify-center items-center gap-4 mt-6">
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setCurrentPage(1)} 
              disabled={currentPage === 1} 
              className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
            >
              First
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
              disabled={currentPage === 1} 
              className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
            >
              Previous
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-[#800000] font-semibold">Rows per page:</span>
              <Select value={selectedItemsPerPage.toString()} onValueChange={(value) => setSelectedItemsPerPage(parseInt(value, 10))}>
                <SelectTrigger className="w-[80px]">
                  <SelectValue placeholder="20" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <span className="text-[#800000] font-semibold">
              Page {currentPage} of {totalPages}
            </span>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} 
              disabled={currentPage === totalPages} 
              className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
            >
              Next
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setCurrentPage(totalPages)} 
              disabled={currentPage === totalPages} 
              className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
            >
              Last
            </Button>
          </div>
        )}
      </div>
      
      {/* Add modals */}
      <ViewModal />
      <EditModal />
    </div>
  );
};

export default AddStaff;
