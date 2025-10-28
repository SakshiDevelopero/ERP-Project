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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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

interface Department {
  fullName: string;
  shortName: string;
  code: string;
  printName: string;
  type: string;
  institute: string;
  totalBranch: number;
  description: string;
  displayOrder: number;
  status: "Active" | "Inactive";
}

export const departmentsMaster: Department[] = [
  {
    fullName: "Bachelor of Engineering",
    shortName: "BE",
    code: "5151",
    printName: "Bachelor of Engineering",
    type: "Undergraduate",
    institute: "IOE",
    totalBranch: 6,
    description: "BE Department",
    displayOrder: 1,
    status: "Active",
  },
  {
    fullName: "Master",
    shortName: "MS",
    code: "5151",
    printName: "Master",
    type: "Master",
    institute: "IOE",
    totalBranch: 3,
    description: "MS Department",
    displayOrder: 2,
    status: "Active",
  },
  {
    fullName: "Bachelor of Technology",
    shortName: "BTech",
    code: "5244",
    printName: "Bachelor of Technology",
    type: "Undergraduate",
    institute: "IOTP",
    totalBranch: 3,
    description: "BTech Department",
    displayOrder: 3,
    status: "Active",
  },
  {
    fullName: "Diploma",
    shortName: "Diploma",
    code: "5244",
    printName: "Diploma",
    type: "Diploma / Undergraduate",
    institute: "IOTP",
    totalBranch: 5,
    description: "Diploma",
    displayOrder: 4,
    status: "Active",
  }
];

const DepartmentComponent: React.FC = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<Department>();

  // Move departments to state so we can update it
  const [departments, setDepartments] = useState<Department[]>(departmentsMaster);

  const handleViewClick = (department: Department) => {
    setSelectedDepartment(department);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (department: Department) => {
    setSelectedDepartment(department);
    setIsEditDialogOpen(true);
    // Pre-fill form with department data
    Object.keys(department).forEach((key) => {
      setValue(key as keyof Department, department[key as keyof Department]);
    });
  };

  const handleAddClick = () => {
    reset({
      fullName: "",
      shortName: "",
      code: "",
      printName: "",
      type: "",
      institute: "",
      totalBranch: 0,
      description: "",
      displayOrder: departments.length + 1,
      status: "Active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: Department) => {
    // Update the departments array with the new data
    setDepartments(prevDepartments =>
      prevDepartments.map(dept =>
        dept.fullName === data.fullName ? {
          ...data,
          totalBranch: Number(data.totalBranch),
          displayOrder: Number(data.displayOrder),
        } : dept
      )
    );

    // Close the dialog
    setIsEditDialogOpen(false);

    // Update the selected department for the view dialog if it's open
    if (selectedDepartment && selectedDepartment.fullName === data.fullName) {
      setSelectedDepartment({
        ...data,
        totalBranch: Number(data.totalBranch),
        displayOrder: Number(data.displayOrder),
      });
    }

    // Here you would typically make an API call to update the data
    console.log('Updated data:', data);
  };

  const onSubmitAdd = (data: Department) => {
    // Add the new department to the list
    setDepartments(prevDepartments => [...prevDepartments, {
      ...data,
      totalBranch: Number(data.totalBranch),
      displayOrder: Number(data.displayOrder),
    }]);

    // Close the dialog
    setIsAddDialogOpen(false);
    // Here you would typically make an API call to save the new data
    console.log('Added new department:', data);
  };

  const filteredDepartments = departments.filter(department => {
    const matchesSearch =
      department.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      department.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      department.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      department.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      department.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      department.institute.toLowerCase().includes(searchQuery.toLowerCase()) ||
      department.totalBranch.toString().includes(searchQuery) ||
      department.description.toLowerCase().includes(searchQuery) ||
      department.displayOrder.toString().includes(searchQuery) ||
      department.status.toLowerCase().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || department.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Department Master</CardTitle>
              <CardDescription>Manage department information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search departments..."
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
              <Button onClick={handleAddClick} className="bg-[#800000] hover:bg-[#600000]">
                <Plus className="mr-2 h-4 w-4" />
                Add Department
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-[] text-white">
                  <TableHead className="w-[180px]">Full Name</TableHead>
                  <TableHead className="w-[80px]">Short Name</TableHead>
                  <TableHead className="w-[80px]">Code</TableHead>
                  <TableHead className="w-[180px]">Print Name</TableHead>
                  <TableHead className="w-[80px]">Type</TableHead>
                  <TableHead className="w-[120px]">Institute</TableHead>
                  <TableHead className="w-[60px]">Branch</TableHead>
                  <TableHead className="w-[180px]">Description</TableHead>
                  <TableHead className="w-[60px]">Order</TableHead>
                  <TableHead className="w-[70px]">Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDepartments.map((department) => (
                  <TableRow key={department.fullName}>
                    <TableCell className="whitespace-normal text-sm">{department.fullName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{department.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{department.code}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{department.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{department.type}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{department.institute}</TableCell>
                    <TableCell className="text-center text-sm">{department.totalBranch}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{department.description}</TableCell>
                    <TableCell className="text-center text-sm">{department.displayOrder}</TableCell>
                    <TableCell>
                      <span className={`px-1 py-0.5 rounded-full text-xs ${department.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                        {department.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewClick(department)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditClick(department)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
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

      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Department Details</DialogTitle>
          </DialogHeader>
          {selectedDepartment && (
            <>
              <div className="grid grid-cols-2 gap-x-12 gap-y-6 pt-4">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedDepartment.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedDepartment.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedDepartment.printName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Code</h4>
                    <p className="mt-1">{selectedDepartment.code}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Type</h4>
                    <p className="mt-1">{selectedDepartment.type}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Institute</h4>
                    <p className="mt-1">{selectedDepartment.institute}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Total Branch</h4>
                    <p className="mt-1">{selectedDepartment.totalBranch}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedDepartment.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedDepartment.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                      {selectedDepartment.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid gap-2 col-span-2 mt-4">
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{selectedDepartment?.description}</p>
              </div>
            </>
          )}
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsViewDialogOpen(false)} className="border-[#800000] text-[#800000]">Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Department</DialogTitle>
          </DialogHeader>
          {selectedDepartment && (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" {...register('fullName')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="shortName">Short Name</Label>
                  <Input id="shortName" {...register('shortName')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="printName">Print Name</Label>
                  <Input id="printName" {...register('printName')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="code">Code</Label>
                  <Input id="code" {...register('code')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="type">Type</Label>
                  <Input id="type" {...register('type')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="institute">Institute</Label>
                  <Input id="institute" {...register('institute')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="totalBranch">Total Branch</Label>
                  <Input id="totalBranch" type="number" {...register('totalBranch')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="displayOrder">Display Order</Label>
                  <Input id="displayOrder" type="number" {...register('displayOrder')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="status">Status</Label>
                  <select id="status" {...register('status')} className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-2 col-span-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" {...register('description')} required />
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
                <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add Department</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmitAdd)}>
            <div className="grid grid-cols-2 gap-x-4 gap-y-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" {...register('fullName')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="shortName">Short Name</Label>
                <Input id="shortName" {...register('shortName')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="printName">Print Name</Label>
                <Input id="printName" {...register('printName')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="code">Code</Label>
                <Input id="code" {...register('code')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Type</Label>
                <Input id="type" {...register('type')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="institute">Institute</Label>
                <Input id="institute" {...register('institute')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="totalBranch">Total Branch</Label>
                <Input id="totalBranch" type="number" {...register('totalBranch')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="displayOrder">Display Order</Label>
                <Input id="displayOrder" type="number" {...register('displayOrder')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <select id="status" {...register('status')} className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="grid gap-2 col-span-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" {...register('description')} required />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add Department</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DepartmentComponent;
