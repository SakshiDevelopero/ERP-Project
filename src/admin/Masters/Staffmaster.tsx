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
import { Plus, Search, Eye, Pencil, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem, 
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Staff {
  employeeId: string;
  fullName: string;
  shortName: string;
  printName: string;
  department: string;
  description: string;
  displayOrder: number;
  status: "active" | "inactive";
}

const StaffMasterComponent: React.FC = () => {
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<Staff>();

  // Move staff to state so we can update it
  const [staffMembers, setStaffMembers] = useState<Staff[]>([
    {
      employeeId: "EMP001",
      fullName: "Dr. Jane Doe",
      shortName: "J. Doe",
      printName: "Dr. J. Doe",
      department: "Computer Science",
      description: "Senior Lecturer",
      displayOrder: 1,
      status: "active",
    },
    {
      employeeId: "EMP002",
      fullName: "Dr. John Smith",
      shortName: "J. Smith",
      printName: "Dr. J. Smith",
      department: "Mechanical Engineering",
      description: "Professor",
      displayOrder: 2,
      status: "active",
    },
  ]);

  // Filter staff based on search query and status
  const filteredStaff = staffMembers.filter(staff => {
    const matchesSearch =
      staff.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || staff.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewClick = (staff: Staff) => {
    setSelectedStaff(staff);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (staff: Staff) => {
    setSelectedStaff(staff);
    setIsEditDialogOpen(true);
    // Pre-fill form with staff data
    Object.keys(staff).forEach((key) => {
      setValue(key as keyof Staff, staff[key as keyof Staff]);
    });
  };

  const handleAddClick = () => {
    // Calculate the next ID and employee ID
    const nextId = Math.max(...staffMembers.map(staff => staff.displayOrder)) + 1;
    const nextEmployeeId = `EMP${String(nextId).padStart(3, '0')}`;
    
    // Calculate the next display order
    const nextDisplayOrder = Math.max(...staffMembers.map(staff => staff.displayOrder)) + 1;
    
    reset({
      employeeId: nextEmployeeId,
      fullName: "",
      shortName: "",
      printName: "",
      department: "",
      description: "",
      displayOrder: nextDisplayOrder,
      status: "active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: Staff) => {
    // Update the staff array with the new data
    setStaffMembers(prevStaff => 
      prevStaff.map(staff => 
        staff.employeeId === data.employeeId ? data : staff
      )
    );

    // Close the dialog
    setIsEditDialogOpen(false);

    // Update the selected staff for the view dialog if it's open
    if (selectedStaff && selectedStaff.employeeId === data.employeeId) {
      setSelectedStaff(data);
    }
  };

  const onSubmitAdd = (data: Staff) => {
    // Add the new staff to the list
    setStaffMembers(prevStaff => [...prevStaff, data]);

    // Close the dialog
    setIsAddDialogOpen(false);
  };

  return (
    <div className="p-4">
      <Card className="">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Staff Master</CardTitle>
              <CardDescription>Manage staff information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search staff..."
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
              <Button onClick={handleAddClick} className="bg-[#800000] hover:bg-[#600000] text-white">
                <Plus className="mr-2 h-4 w-4" />
                Add Staff
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="">
            <Table>
              <TableHeader className="sticky top-0 bg-background">
                <TableRow>
                  <TableHead className="w-[100px]">Employee ID</TableHead>
                  <TableHead className="w-[150px]">Full Name</TableHead>
                  <TableHead className="w-[120px]">Short Name</TableHead>
                  <TableHead className="w-[150px]">Print Name</TableHead>
                  <TableHead className="w-[150px]">Department</TableHead>
                  <TableHead className="w-[200px]">Description</TableHead>
                  <TableHead className="w-[100px]">Display Order</TableHead>
                  <TableHead className="w-[100px]">Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStaff.map((staff, idx) => (
                  <TableRow key={staff.employeeId || idx}>
                    <TableCell className="py-3 px-2">{staff.employeeId}</TableCell>
                    <TableCell className="py-3 px-2">{staff.fullName}</TableCell>
                    <TableCell className="py-3 px-2">{staff.shortName}</TableCell>
                    <TableCell className="py-3 px-2">{staff.printName}</TableCell>
                    <TableCell className="py-3 px-2">{staff.department}</TableCell>
                    <TableCell className="py-3 px-2">{staff.description}</TableCell>
                    <TableCell className="py-3 px-2">{staff.displayOrder}</TableCell>
                    <TableCell className="py-3 px-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          staff.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {staff.status}
                      </span>
                    </TableCell>
                    <TableCell className="py-3 px-2 flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewClick(staff)}
                        className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditClick(staff)}
                        className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Staff Details</DialogTitle>
            <DialogDescription>Staff member details</DialogDescription>
          </DialogHeader>
          {selectedStaff && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Employee ID</h4>
                    <p className="mt-1">{selectedStaff.employeeId}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedStaff.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedStaff.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedStaff.printName}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Department</h4>
                    <p className="mt-1">{selectedStaff.department}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                    <p className="mt-1">{selectedStaff.description}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedStaff.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedStaff.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedStaff.status}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Staff</DialogTitle>
            <DialogDescription>Update staff member details</DialogDescription>
          </DialogHeader>
          {selectedStaff && (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="employeeId" className="text-right">Employee ID</Label>
                  <Input id="employeeId" {...register('employeeId')} className="col-span-3" readOnly />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="fullName" className="text-right">Full Name</Label>
                  <Input id="fullName" {...register('fullName')} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="shortName" className="text-right">Short Name</Label>
                  <Input id="shortName" {...register('shortName')} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="printName" className="text-right">Print Name</Label>
                  <Input id="printName" {...register('printName')} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="department" className="text-right">Department</Label>
                  <Input id="department" {...register('department')} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">Description</Label>
                  <Input id="description" {...register('description')} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
                  <Input id="displayOrder" type="number" {...register('displayOrder')} className="col-span-3" readOnly />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="status" className="text-right">Status</Label>
                  <select id="status" {...register('status')} className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
                <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add Staff</DialogTitle>
            <DialogDescription>Enter details for the new staff member</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="employeeId" className="text-right">Employee ID</Label>
              <Input id="employeeId" {...register('employeeId')} className="col-span-3" readOnly />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fullName" className="text-right">Full Name</Label>
              <Input id="fullName" {...register('fullName')} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="shortName" className="text-right">Short Name</Label>
              <Input id="shortName" {...register('shortName')} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="printName" className="text-right">Print Name</Label>
              <Input id="printName" {...register('printName')} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="department" className="text-right">Department</Label>
              <Input id="department" {...register('department')} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Input id="description" {...register('description')} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
              <Input id="displayOrder" type="number" {...register('displayOrder')} className="col-span-3" readOnly />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">Status</Label>
              <select id="status" {...register('status')} className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button type="submit" onClick={handleSubmit(onSubmitAdd)} className="bg-[#800000] hover:bg-[#600000] text-white">Add</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StaffMasterComponent;
