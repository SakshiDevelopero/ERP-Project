import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/BasicUI";
import { Button } from "@/components/ui/BasicUI";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Eye, Pencil, Search } from "lucide-react";
import { Input } from "@/components/ui/BasicUI";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader, 
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/BasicUI";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Student {
  fullName: string;
  shortName: string;
  printName: string;
  grNumber: string;
  branch: string;
  displayOrder: number;
  description: string;
  status: "active" | "inactive";
}

const StudentComponent: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [editForm, setEditForm] = useState<Student | null>(null);
  const [addForm, setAddForm] = useState<Omit<Student, "id">>({
    fullName: "",
    shortName: "",
    printName: "",
    grNumber: "",
    branch: "",
    displayOrder: 0,
    description: "",
    status: "active"
  });

  // Dummy data - replace with actual API call later
  const [students, setStudents] = useState<Student[]>([
    {
      fullName: "John Smith",
      shortName: "JS",
      printName: "JOHN SMITH",
      grNumber: "GR2024001",
      branch: "Computer Science",
      displayOrder: 1,
      description: "Final year student",
      status: "active",
    },
    {
      fullName: "Jane Doe",
      shortName: "JD",
      printName: "JANE DOE",
      grNumber: "GR2024002",
      branch: "Information Technology",
      displayOrder: 2,
      description: "Third year student",
      status: "active",
    },
  ]);

  // Filter students based on search query and status
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.grNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.branch.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || student.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Add dialog handlers
  const handleAddOpen = () => {
    const nextDisplayOrder = students.length > 0
      ? Math.max(...students.map(s => s.displayOrder)) + 1
      : 1;
    setAddForm({
      fullName: "",
      shortName: "",
      printName: "",
      grNumber: "",
      branch: "",
      displayOrder: nextDisplayOrder,
      description: "",
      status: "active"
    });
    setIsAddOpen(true);
  };

  const handleAddChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAddForm({ ...addForm, [e.target.id]: e.target.value });
  };

  const handleAddSave = () => {
    setStudents([
      ...students,
      {
        ...addForm,
      },
    ]);
    setIsAddOpen(false);
  };

  // View dialog
  const handleView = (student: Student) => {
    setSelectedStudent(student);
    setIsViewOpen(true);
  };

  // Edit dialog handlers
  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setEditForm(student);
    setIsEditOpen(true);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (editForm) {
      setEditForm({ ...editForm, [e.target.id]: e.target.value });
    }
  };

  const handleEditSave = () => {
    if (editForm) {
      setStudents(students.map(student => 
        student.grNumber === editForm.grNumber ? editForm : student
      ));
      setIsEditOpen(false);
    }
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Student Master</CardTitle>
              <CardDescription>Manage student information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#800000]" />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleAddOpen} className="bg-[#800000] hover:bg-[#600000] text-white">
                <Plus className="mr-2 h-4 w-4" />
                Add Student
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Short Name</TableHead>
                <TableHead>Print Name</TableHead>
                <TableHead>GR Number</TableHead>
                <TableHead>Branch</TableHead>
                <TableHead>Display Order</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student, idx) => (
                <TableRow key={student.grNumber || idx}>
                  <TableCell>{student.fullName}</TableCell>
                  <TableCell>{student.shortName}</TableCell>
                  <TableCell>{student.printName}</TableCell>
                  <TableCell>{student.grNumber}</TableCell>
                  <TableCell>{student.branch}</TableCell>
                  <TableCell>{student.displayOrder}</TableCell>
                  <TableCell>{student.description}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        student.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {student.status}
                    </span>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(student)}
                      className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                    >
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(student)}
                      className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add Student</DialogTitle>
            <DialogDescription>Enter details for the new student</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fullName" className="text-right">Full Name</Label>
              <Input id="fullName" value={addForm.fullName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="shortName" className="text-right">Short Name</Label>
              <Input id="shortName" value={addForm.shortName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="printName" className="text-right">Print Name</Label>
              <Input id="printName" value={addForm.printName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="grNumber" className="text-right">GR Number</Label>
              <Input id="grNumber" value={addForm.grNumber} onChange={handleAddChange} className="col-span-3" placeholder="Enter GR Number" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="branch" className="text-right">Branch</Label>
              <Input id="branch" value={addForm.branch} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
              <Input id="displayOrder" type="number" value={addForm.displayOrder} onChange={handleAddChange} className="col-span-3" readOnly />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Input id="description" value={addForm.description} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">Status</Label>
              <select id="status" value={addForm.status} onChange={handleAddChange} className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button onClick={handleAddSave} className="bg-[#800000] hover:bg-[#600000] text-white">Add</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Student Details</DialogTitle>
          </DialogHeader>
          {selectedStudent && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedStudent.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedStudent.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedStudent.printName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">GR Number</h4>
                    <p className="mt-1">{selectedStudent.grNumber}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Branch</h4>
                    <p className="mt-1">{selectedStudent.branch}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedStudent.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                    <p className="mt-1">{selectedStudent.description}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedStudent.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedStudent.status}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Student</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" value={editForm?.fullName || ""} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="shortName">Short Name</Label>
              <Input id="shortName" value={editForm?.shortName || ""} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="printName">Print Name</Label>
              <Input id="printName" value={editForm?.printName || ""} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="grNumber">GR Number</Label>
              <Input id="grNumber" value={editForm?.grNumber || ""} onChange={handleEditChange} placeholder="Enter GR Number" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="branch">Branch</Label>
              <Input id="branch" value={editForm?.branch || ""} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="displayOrder">Display Order</Label>
              <Input id="displayOrder" type="number" value={editForm?.displayOrder || ""} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" value={editForm?.description || ""} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <select id="status" value={editForm?.status || "active"} onChange={handleEditChange} className="w-full">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button onClick={handleEditSave} className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentComponent;
