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
import { Dialog, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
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

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/30 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-3xl translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background px-10 py-8 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    >
      <div className="max-h-[95vh]">{children}</div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
DialogContent.displayName = "DialogContent";

interface Institute {
  fullName: string;
  shortName: string;
  printName: string;
  type: string;
  affiliatedUniversity: string;
  totalDepartment: number;
  totalBranch: number;
  description: string;
  displayOrder: number;
  status: "Active" | "Inactive";
}

export let institutesMaster: Institute[] = [
  {
    fullName: "MBSE(Meena Bhujbal School of Excellence)",
    shortName: "MBSE",
    printName: "Meena Bhujbal School of Excellence",
    type: "School",
    affiliatedUniversity: "Maharashtra State Board",
    totalDepartment: 0,
    totalBranch: 0,
    description: "Offers schooling from Pre-Primary to Class XII",
    displayOrder: 1,
    status: "Active",
  },
  {
    fullName: "Institute of Engineering",
    shortName: "IOE",
    printName: "Institute of Engineering",
    type: "College",
    affiliatedUniversity: "SPPU",
    totalDepartment: 2,
    totalBranch: 9,
    description: "UG & PG programs in engineering",
    displayOrder: 2,
    status: "Active",
  },
  {
    fullName: "Institute of Technology, Polytechnic",
    shortName: "IOTP",
    printName: "Institute of Technology, Polytechnic",
    type: "Polytechnic",
    affiliatedUniversity: "MSBTE",
    totalDepartment: 2,
    totalBranch: 8,
    description: "Diploma & B.Tech engineering programs",
    displayOrder: 3,
    status: "Active",
  },
  {
    fullName: "Institute of Management",
    shortName: "IOM",
    printName: "Institute of Management",
    type: "College",
    affiliatedUniversity: "SPPU",
    totalDepartment: 1,
    totalBranch: 18,
    description: "MBA and management-related programs",
    displayOrder: 4,
    status: "Active",
  },
  {
    fullName: "Institute of Information Technology (C-DAC ATC)",
    shortName: "CDAC ATC",
    printName: "Institute of Information Technology (C-DAC ATC)",
    type: "Training Center",
    affiliatedUniversity: "CDAC",
    totalDepartment: 0,
    totalBranch: 0,
    description: "C-DAC PG-DAC and IT short-term courses",
    displayOrder: 5,
    status: "Active",
  },
  {
    fullName: "Institute of Pharmacy",
    shortName: "IOP",
    printName: "Institute of Pharmacy",
    type: "College",
    affiliatedUniversity: "SPPU",
    totalDepartment: 0,
    totalBranch: 0,
    description: "Bachelor of Pharmacy (B.Pharm)",
    displayOrder: 6,
    status: "Active",
  },
  {
    fullName: "Institute of D. Pharmacy (B.Pharm, D.Pharm)",
    shortName: "IODP",
    printName: "Institute of D. Pharmacy",
    type: "College",
    affiliatedUniversity: "MSBTE",
    totalDepartment: 0,
    totalBranch: 0,
    description: "Diploma in Pharmacy (D.Pharm)",
    displayOrder: 7,
    status: "Active",
  },
  {
    fullName: "Bhujbal Academy of Science & Commerce",
    shortName: "BASC",
    printName: "Bhujbal Academy of Science & Commerce",
    type: "College",
    affiliatedUniversity: "SPPU",
    totalDepartment: 0,
    totalBranch: 0,
    description: "Offers B.Sc and B.Com programs",
    displayOrder: 8,
    status: "Active",
  },
  {
    fullName: "School of Architecture & Interior Design",
    shortName: "ARCH",
    printName: "School of Architecture & Interior Design",
    type: "School/College",
    affiliatedUniversity: "SPPU / Council of Architecture",
    totalDepartment: 0,
    totalBranch: 0,
    description: "B.Arch and Interior Design programs",
    displayOrder: 9,
    status: "Active",
  }
];

const InstituteComponent: React.FC = () => {
  const [selectedInstitute, setSelectedInstitute] = useState<Institute | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset, watch } = useForm<Institute>();

  // Filter institutes based on search query and status filter
  const filteredInstitutes = institutesMaster.filter(institute => {
    const matchesSearch =
      institute.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      institute.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      institute.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      institute.affiliatedUniversity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      institute.displayOrder.toString().includes(searchQuery) ||
      institute.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || institute.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewClick = (institute: Institute) => {
    setSelectedInstitute(institute);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (institute: Institute) => {
    setSelectedInstitute(institute);
    setIsEditDialogOpen(true);
    // Pre-fill form with institute data
    Object.keys(institute).forEach((key) => {
      setValue(key as keyof Institute, institute[key as keyof Institute]);
    });
  };

  const handleAddClick = () => {
    // Calculate the next display order by finding the highest existing order and adding 1
    const nextDisplayOrder = Math.max(...institutesMaster.map(inst => inst.displayOrder)) + 1;
    
    reset({
      fullName: "",
      shortName: "",
      printName: "",
      type: "College",
      affiliatedUniversity: "",
      totalDepartment: 0,
      totalBranch: 0,
      description: "",
      displayOrder: nextDisplayOrder,
      status: "Active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: Institute) => {
    // Update the institutes array with the new data
    const updatedInstitutes = institutesMaster.map(inst => 
      inst.fullName === data.fullName ? {
        ...data,
        // Ensure number fields are converted from string to number
        totalDepartment: Number(data.totalDepartment),
        totalBranch: Number(data.totalBranch),
        displayOrder: Number(data.displayOrder),
      } : inst
    );
    institutesMaster = updatedInstitutes;

    // Close the dialog
    setIsEditDialogOpen(false);

    // Update the selected institute for the view dialog if it's open
    if (selectedInstitute && selectedInstitute.fullName === data.fullName) {
      setSelectedInstitute({
        ...data,
        totalDepartment: Number(data.totalDepartment),
        totalBranch: Number(data.totalBranch),
        displayOrder: Number(data.displayOrder),
      });
    }

    // Here you would typically make an API call to update the data
    console.log('Updated data:', data);
  };

  const onSubmitAdd = (data: Institute) => {
    // Add the new institute to the list
    const newInstitutes = [...institutesMaster, {
      ...data,
      totalDepartment: Number(data.totalDepartment),
      totalBranch: Number(data.totalBranch),
      displayOrder: Number(data.displayOrder),
    }];
    institutesMaster = newInstitutes;

    // Close the dialog
    setIsAddDialogOpen(false);
    // Here you would typically make an API call to save the new data
    console.log('Added new institute:', data);
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Institute Master</CardTitle>
              <CardDescription>Manage institute information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search institutes..."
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
                Add Institute
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[180px]">Full Name</TableHead>
                  <TableHead className="w-[80px]">Short Name</TableHead>
                  <TableHead className="w-[180px]">Print Name</TableHead>
                  <TableHead className="w-[80px]">Type</TableHead>
                  <TableHead className="w-[120px]">University</TableHead>
                  <TableHead className="w-[60px]">Dept</TableHead>
                  <TableHead className="w-[60px]">Branch</TableHead>
                  <TableHead className="w-[180px]">Description</TableHead>
                  <TableHead className="w-[60px]">Order</TableHead>
                  <TableHead className="w-[70px]">Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInstitutes.map((institute) => (
                  <TableRow key={institute.fullName}>
                    <TableCell className="whitespace-normal text-sm">{institute.fullName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{institute.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{institute.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{institute.type}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{institute.affiliatedUniversity}</TableCell>
                    <TableCell className="text-center text-sm">{institute.totalDepartment}</TableCell>
                    <TableCell className="text-center text-sm">{institute.totalBranch}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{institute.description}</TableCell>
                    <TableCell className="text-center text-sm">{institute.displayOrder}</TableCell>
                    <TableCell>
                      <span className={`px-1 py-0.5 rounded-full text-xs ${institute.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                        {institute.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewClick(institute)}
                          className="h-7 px-2 text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditClick(institute)}
                          className="h-7 px-2 text-[#800000] hover:bg-[#800000] hover:text-white"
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
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-[#800000]">Institute Details</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsViewDialogOpen(false)}
              className="h-8 w-8 rounded-full hover:bg-slate-100"
            >
              <X className="h-4 w-4 text-[#800000]" />
            </Button>
          </div>

          {selectedInstitute && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                      <p className="mt-1">{selectedInstitute.shortName}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-[#800000]">Type</h4>
                      <p className="mt-1">{selectedInstitute.type}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-[#800000]">Total Department</h4>
                      <p className="mt-1">{selectedInstitute.totalDepartment}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                      <span
                        className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedInstitute.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                      >
                        {selectedInstitute.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedInstitute.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedInstitute.printName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Affiliated University</h4>
                    <p className="mt-1">{selectedInstitute.affiliatedUniversity}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Total Branch</h4>
                    <p className="mt-1">{selectedInstitute.totalBranch}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedInstitute.displayOrder}</p>
                  </div>
                </div>
              </div>
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{selectedInstitute.description}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Institute</DialogTitle>
          </DialogHeader>
          {selectedInstitute && (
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
                  <Label htmlFor="type">Type</Label>
                  <Input id="type" {...register('type')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="affiliatedUniversity">Affiliated University</Label>
                  <Input id="affiliatedUniversity" {...register('affiliatedUniversity')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="totalDepartment">Total Department</Label>
                  <Input id="totalDepartment" type="number" {...register('totalDepartment')} required />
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
                  <Select value={watch('status')?.toLowerCase() || 'active'} onValueChange={val => setValue('status', val.charAt(0).toUpperCase() + val.slice(1).toLowerCase() as "Active" | "Inactive")}> 
                    <SelectTrigger className="w-full h-10">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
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
            <DialogTitle className="text-[#800000]">Add Institute</DialogTitle>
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
                <Label htmlFor="type">Type</Label>
                <Input id="type" {...register('type')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="affiliatedUniversity">Affiliated University</Label>
                <Input id="affiliatedUniversity" {...register('affiliatedUniversity')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="totalDepartment">Total Department</Label>
                <Input id="totalDepartment" type="number" {...register('totalDepartment')} required />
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
                <Select value={watch('status')?.toLowerCase() || 'active'} onValueChange={val => setValue('status', val.charAt(0).toUpperCase() + val.slice(1).toLowerCase() as "Active" | "Inactive")}> 
                  <SelectTrigger className="w-full h-10">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2 col-span-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" {...register('description')} required />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add Institute</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InstituteComponent;
