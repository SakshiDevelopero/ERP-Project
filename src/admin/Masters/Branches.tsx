"use client";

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
import { Eye, Pencil, Plus, X, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface Branch {
  fullName: string;
  shortName: string;
  code: string;
  printName: string;
  type: string;
  affiliatedUniversity: string;
  department: string;
  totalSubjects: number;
  totalIntake: number;
  description: string;
  status: "active" | "inactive";
  displayOrder: number;
}

const emptyBranch: Branch = {
  fullName: "",
  shortName: "",
  code: "",
  printName: "",
  type: "",
  affiliatedUniversity: "",
  department: "",
  totalSubjects: 0,
  totalIntake: 0,
  description: "",
  status: "active",
  displayOrder: 0,
};

export const branchMaster: Branch[] = [
  { 
    fullName: "Computer Science and Design", 
    shortName: "CSD", 
    code: "5244", 
    printName: "Computer Science and Design", 
    type: "Undergraduate", 
    affiliatedUniversity: "DBATU", 
    department: "BTech", 
    totalSubjects: 54, 
    totalIntake: 60, 
    description: "CSD Branch", 
    status: "active",
    displayOrder: 1
  },
  { 
    fullName: "Automation and Robotics", 
    shortName: "AR", 
    code: "5244", 
    printName: "Automation and Robotics", 
    type: "Undergraduate", 
    affiliatedUniversity: "DBATU", 
    department: "BTech", 
    totalSubjects: 44, 
    totalIntake: 60, 
    description: "Automation and Robotic branch", 
    status: "active",
    displayOrder: 2
  },
  { 
    fullName: "Civil Environmental and Engineering", 
    shortName: "CEE", 
    code: "5244", 
    printName: "Civil Environmental and Engineering", 
    type: "Undergraduate", 
    affiliatedUniversity: "DBATU", 
    department: "BTech", 
    totalSubjects: 43, 
    totalIntake: 60, 
    description: "Civil Branch", 
    status: "active",
    displayOrder: 3
  }
];

const BranchComponent: React.FC = () => {
  const [branches, setBranches] = useState<Branch[]>(branchMaster);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [addForm, setAddForm] = useState<Branch>(emptyBranch);
  const [editForm, setEditForm] = useState<Branch>(emptyBranch);
  const [statusFilter, setStatusFilter] = useState("all");

  const getNextDisplayOrder = () => {
    return Math.max(...branches.map(branch => branch.displayOrder), 0) + 1;
  };

  const filteredBranches = branches.filter(branch => {
    const matchesSearch =
      branch.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.affiliatedUniversity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.totalIntake.toString().includes(searchQuery) ||
      branch.displayOrder.toString().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || branch.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setAddForm(prev => ({
      ...prev,
      [id]: id === "totalSubjects" || id === "totalIntake" ? Number(value) : value,
    }));
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [id]: id === "department" || id === "totalSubjects" || id === "totalIntake" ? value : prev[id],
    }));
  };

  const handleAddStatusChange = (value: string) => {
    setAddForm(prev => ({
      ...prev,
      status: value as "active" | "inactive",
    }));
  };

  const handleEditStatusChange = (value: string) => {
    setEditForm(prev => ({
      ...prev,
      status: value as "active" | "inactive",
    }));
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBranch: Branch = {
      ...addForm,
      displayOrder: getNextDisplayOrder(),
    };
    setBranches([...branches, newBranch]);
    setAddForm(emptyBranch);
    setIsAddOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBranches(
      branches.map(branch =>
        branch.printName === selectedBranch?.printName
          ? { ...branch, ...editForm }
          : branch
      )
    );
    setIsEditOpen(false);
  };

  const handleView = (branch: Branch) => {
    setSelectedBranch(branch);
    setIsViewOpen(true);
  };

  const handleEdit = (branch: Branch) => {
    setSelectedBranch(branch);
    setEditForm({
      fullName: branch.fullName,
      shortName: branch.shortName,
      code: branch.code,
      printName: branch.printName,
      type: branch.type,
      affiliatedUniversity: branch.affiliatedUniversity,
      department: branch.department,
      totalSubjects: branch.totalSubjects,
      totalIntake: branch.totalIntake,
      description: branch.description,
      status: branch.status,
      displayOrder: branch.displayOrder,
    });
    setIsEditOpen(true);
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Branch Master</CardTitle>
              <CardDescription>Manage branch information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search branches..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#800000]" />
              </div>
              <Label htmlFor="statusFilter" className="sr-only">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px] h-10">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={() => setIsAddOpen(true)} className="bg-[#800000] hover:bg-[#600000]">
                <Plus className="mr-2 h-4 w-4" />
                Add Branch
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Full Name</TableHead>
                  <TableHead>Short Name</TableHead>
                  <TableHead>Print Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Affiliated University</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Total Intake</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Display Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBranches.map((branch, idx) => (
                  <TableRow key={branch.printName || idx}>
                    <TableCell>{branch.fullName}</TableCell>
                    <TableCell>{branch.shortName}</TableCell>
                    <TableCell>{branch.printName}</TableCell>
                    <TableCell>{branch.code}</TableCell>
                    <TableCell>{branch.affiliatedUniversity}</TableCell>
                    <TableCell>{branch.department}</TableCell>
                    <TableCell>{branch.totalIntake}</TableCell>
                    <TableCell>{branch.description}</TableCell>
                    <TableCell>{branch.displayOrder}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs ${branch.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                        {branch.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="h-7 px-2 text-[#800000] hover:bg-[#800000] hover:text-white" onClick={() => handleView(branch)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-7 px-2 text-[#800000] hover:bg-[#800000] hover:text-white" onClick={() => handleEdit(branch)}>
                          <Pencil className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add Branch</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" value={addForm.fullName} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="shortName">Short Name</Label>
              <Input id="shortName" value={addForm.shortName} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="printName">Print Name</Label>
              <Input id="printName" value={addForm.printName} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">Code</Label>
              <Input id="code" value={addForm.code} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="affiliatedUniversity">Affiliated University</Label>
              <Input id="affiliatedUniversity" value={addForm.affiliatedUniversity} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="department">Department</Label>
              <Input id="department" value={addForm.department} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="totalIntake">Total Intake</Label>
              <Input id="totalIntake" type="number" value={addForm.totalIntake} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" value={addForm.description} onChange={handleAddChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="displayOrder">Display Order</Label>
              <Input id="displayOrder" type="number" value={getNextDisplayOrder()} readOnly />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <select id="status" value={addForm.status} onChange={e => handleAddStatusChange(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button type="submit" onClick={handleAddSubmit} className="bg-[#800000] hover:bg-[#600000] text-white">Add Branch</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Branch</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" value={editForm.fullName} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="shortName">Short Name</Label>
              <Input id="shortName" value={editForm.shortName} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="printName">Print Name</Label>
              <Input id="printName" value={editForm.printName} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">Code</Label>
              <Input id="code" value={editForm.code} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="affiliatedUniversity">Affiliated University</Label>
              <Input id="affiliatedUniversity" value={editForm.affiliatedUniversity} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="department">Department</Label>
              <Input id="department" value={editForm.department} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="totalIntake">Total Intake</Label>
              <Input id="totalIntake" type="number" value={editForm.totalIntake} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" value={editForm.description} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="displayOrder">Display Order</Label>
              <Input id="displayOrder" type="number" value={editForm.displayOrder} onChange={handleEditChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <select id="status" value={editForm.status} onChange={e => handleEditStatusChange(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button type="submit" onClick={handleEditSubmit} className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Branch Details</DialogTitle>
          </DialogHeader>
          {selectedBranch && (
            <div className="grid grid-cols-2 gap-x-12 gap-y-6 pt-4">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                  <p className="mt-1">{selectedBranch.fullName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                  <p className="mt-1">{selectedBranch.shortName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                  <p className="mt-1">{selectedBranch.printName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Code</h4>
                  <p className="mt-1">{selectedBranch.code}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Affiliated University</h4>
                  <p className="mt-1">{selectedBranch.affiliatedUniversity}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Department</h4>
                  <p className="mt-1">{selectedBranch.department}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Total Intake</h4>
                  <p className="mt-1">{selectedBranch.totalIntake}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                  <p className="mt-1">{selectedBranch.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                  <p className="mt-1">{selectedBranch.displayOrder}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                  <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedBranch.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {selectedBranch.status}
                  </span>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsViewOpen(false)} className="border-[#800000] text-[#800000]">Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BranchComponent;
