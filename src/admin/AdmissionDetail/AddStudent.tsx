import React, { useState, useEffect } from "react";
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

// Mock student data
const studentData = [
  { id: 1, name: "Alice Smith", email: "alice@college.edu", department: "Computer Science", status: "Pending" },
  { id: 2, name: "Bob Johnson", email: "bob@college.edu", department: "Design", status: "Approved" },
  { id: 3, name: "Carol Lee", email: "carol@college.edu", department: "Computer Science", status: "Pending" },
  { id: 4, name: "David Kim", email: "david@college.edu", department: "Design", status: "Approved" },
];

const statusColors = {
  Approved: "bg-green-100 text-green-800 border-green-300",
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
};

const AddStudent = () => {
  const [institute, setInstitute] = useState("");
  const [department, setDepartment] = useState("");
  const [branch, setBranch] = useState("");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("new");
  const [selectedStudents, setSelectedStudents] = useState<number[]>([]);
  const [selectionModeActive, setSelectionModeActive] = useState(false);
  const [historyStatusFilter, setHistoryStatusFilter] = useState("");
  const [historySelectionModeActive, setHistorySelectionModeActive] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItemsPerPage, setSelectedItemsPerPage] = useState(20);
  const [studentList, setStudentList] = useState(studentData);

  // Get departments for selected institute
  const filteredDepartments = institute ? (departmentsByInstitute[institute] || []) : [];
  // Get branches for selected department
  const filteredBranches = department ? (branchesByDepartment[department] || []) : [];

  // Filter table data by search and status
  const filteredAndStatusData = studentList.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = viewMode === "new" ? student.status === "Pending" : student.status === "Approved";

    // Additional filtering for history view status
    if (viewMode === "history" && historyStatusFilter) {
      if (historyStatusFilter === "Active") {
        return matchesSearch && matchesStatus && student.status === "Approved";
      } else if (historyStatusFilter === "Inactive") {
        // TODO: Implement filtering for inactive status when data supports it
        return matchesSearch && matchesStatus && false; // Currently no inactive data in mock
      }
    }

    return matchesSearch && matchesStatus;
  });

  // Apply pagination
  const itemsPerPage = selectedItemsPerPage;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredAndStatusData.slice(startIndex, endIndex);

  // Calculate total pages
  const totalPages = Math.ceil(filteredAndStatusData.length / itemsPerPage);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, viewMode, historyStatusFilter]);

  // Handle row selection
  const handleRowSelect = (studentId: number, isSelected: boolean) => {
    if (isSelected) {
      setSelectedStudents([...selectedStudents, studentId]);
    } else {
      setSelectedStudents(selectedStudents.filter(id => id !== studentId));
    }
  };

  // Handle select all
  const handleSelectAll = () => {
    setSelectedStudents(filteredAndStatusData.map(student => student.id));
  };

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
            <TableHead>Branch</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">
              Action
              <div className="flex justify-center gap-2 text-xs font-semibold mt-1">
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
              <TableCell colSpan={colSpan} className="text-center">No students found.</TableCell>
            </TableRow>
          ) : (
            data.map((student) => (
              <TableRow key={student.id}>
                {(viewMode === "new" && selectionModeActive) || (viewMode === "history" && historySelectionModeActive) ? (
                  <TableCell className="w-12">
                    <Checkbox
                      checked={selectedStudents.includes(student.id)}
                      onCheckedChange={(isChecked) => handleRowSelect(student.id, isChecked as boolean)}
                      className="checkbox-green-checked"
                    />
                  </TableCell>
                ) : null}
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>{student.department}</TableCell>
                <TableCell>{/* student.branch */ '-'}</TableCell>
                <TableCell>
                  <span
                    className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold ${statusColors[student.status]}`}
                  >
                    {viewMode === 'history' ? 'Active' : student.status}
                  </span>
                </TableCell>
                <TableCell className="space-x-2 flex justify-center items-center">
                  <Button size="sm" variant="default" className="btn-gradient-maroon">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="default" className="btn-gradient-maroon">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  {student.status !== "Approved" && viewMode === "new" && (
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
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  const handleLastPage = () => {
    setCurrentPage(totalPages);
  };

  const handleItemsPerPageChange = (value) => {
    setSelectedItemsPerPage(parseInt(value, 10));
    setCurrentPage(1);
  };

  return (
    <div className="p-6 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-xl font-bold mb-4 text-[#800000] text-left">STUDENT ADMISSION FORMS</h1>
        <div className="flex gap-4 mb-6">
          <Button
            variant={viewMode === "new" ? "default" : "outline"}
            onClick={() => { setViewMode("new"); setSelectionModeActive(false); setSelectedStudents([]); setHistorySelectionModeActive(false); }}
            className={viewMode === "new" ? "btn-gradient-maroon" : "border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"}
          >
            New Admission
          </Button>
          <Button
            variant={viewMode === "history" ? "default" : "outline"}
            onClick={() => { setViewMode("history"); setSelectionModeActive(false); setSelectedStudents([]); setHistorySelectionModeActive(false); }}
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
            placeholder="Search by student name..."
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
        {viewMode === "new" && (
          <div className="flex justify-between items-center mb-4">
            {!selectionModeActive ? (
              <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={() => setSelectionModeActive(true)}>
                SELECT
              </Button>
            ) : (
              <div className="flex flex-1 justify-between items-center gap-4">
                 <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={handleSelectAll}>
                  SELECT ALL
                </Button>
                <div className="flex gap-4">
                {selectedStudents.length > 0 && (
                  <>
                    <Button size="sm" variant="default" className="btn-gradient-maroon">
                      ACCEPT ALL ({selectedStudents.length})
                    </Button>
                    <Button size="sm" variant="default" className="btn-gradient-maroon">
                      REJECT ALL ({selectedStudents.length})
                    </Button>
                  </>
                )}
                 <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={() => { setSelectionModeActive(false); setSelectedStudents([]); }}>
                  CANCEL
                </Button>
                </div>
              </div>
            )}
          </div>
        )}
         {viewMode === "history" && (
          <div className="flex justify-between items-center mb-4">
            {!historySelectionModeActive ? (
              <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={() => setHistorySelectionModeActive(true)}>
                STATUS
              </Button>
            ) : (
              <div className="flex flex-1 justify-between items-center gap-4">
                 <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={handleSelectAll}>
                  SELECT ALL
                </Button>
                <div className="flex gap-4">
                {selectedStudents.length > 0 && (
                  <>
                    <Button size="sm" variant="default" className="btn-gradient-maroon">
                      ACTIVE ALL ({selectedStudents.length})
                    </Button>
                    <Button size="sm" variant="default" className="btn-gradient-maroon">
                      INACTIVE ALL ({selectedStudents.length})
                    </Button>
                  </>
                )}
                 <Button size="sm" variant="default" className="btn-gradient-maroon" onClick={() => { setHistorySelectionModeActive(false); setSelectedStudents([]); }}>
                  CANCEL
                </Button>
                </div>
              </div>
            )}
          </div>
        )}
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

        {/* Pagination Controls */}
        {filteredAndStatusData.length > 0 && (
          <div className="flex justify-center items-center gap-4 mt-6">
            <Button size="sm" variant="outline" onClick={handleFirstPage} disabled={currentPage === 1} className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white">
              First
            </Button>
            <Button size="sm" variant="outline" onClick={handlePreviousPage} disabled={currentPage === 1} className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white">
              Previous
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-[#800000] font-semibold">Rows per page:</span>
              <Select value={selectedItemsPerPage.toString()} onValueChange={handleItemsPerPageChange}>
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
            <Button size="sm" variant="outline" onClick={handleNextPage} disabled={currentPage === totalPages} className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white">
              Next
            </Button>
            <Button size="sm" variant="outline" onClick={handleLastPage} disabled={currentPage === totalPages} className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white">
              Last
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddStudent;
