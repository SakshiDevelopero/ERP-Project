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
import { Dialog, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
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
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-3xl translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    >
      <div className="max-h-[80vh] overflow-y-auto">
        {children}
      </div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
DialogContent.displayName = "DialogContent";

interface Subject {
  code: string;
  fullName: string;
  shortName: string;
  printName: string;
  branch: string;
  semester: number;
  description: string;
  displayOrder: number;
  status: "Active" | "Inactive";
}

const SubjectComponent: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<Subject>();

  const [subjects, setSubjects] = useState<Subject[]>([
    {
      code: "BTBS101",
      fullName: "Engineering mathematics",
      shortName: "EM",
      printName: "Engineering mathematics",
      branch: "CSD",
      semester: 1,
      description: "Fundamental mathematical concepts for engineering",
      displayOrder: 1,
      status: "Active",
    },
    {
      code: "BTBS102P",
      fullName: "Engineering physics",
      shortName: "EP",
      printName: "Engineering physics",
      branch: "CSD",
      semester: 1,
      description: "Principles of physics for engineering applications",
      displayOrder: 2,
      status: "Active",
    },
    {
      code: "BTBS103G",
      fullName: "Engineering graphics",
      shortName: "EG",
      printName: "Engineering graphics",
      branch: "CSD",
      semester: 1,
      description: "Technical drawing and engineering graphics",
      displayOrder: 3,
      status: "Active",
    },
    {
      code: "BTHM104",
      fullName: "Communication skills",
      shortName: "CS",
      printName: "Communication skills",
      branch: "CSD",
      semester: 1,
      description: "Development of effective communication skills",
      displayOrder: 4,
      status: "Active",
    },
    {
      code: "BTES105",
      fullName: "Energy environment engineering",
      shortName: "EEE",
      printName: "Energy environment engineering",
      branch: "CSD",
      semester: 1,
      description: "Study of energy systems and environmental impact",
      displayOrder: 5,
      status: "Active",
    },
    {
      code: "BTES107PL",
      fullName: "Engineering physics lab",
      shortName: "EPL",
      printName: "Engineering physics lab",
      branch: "CSD",
      semester: 1,
      description: "Practical experiments in engineering physics",
      displayOrder: 6,
      status: "Active",
    },
    {
      code: "BTES108GL",
      fullName: "Engineering graphics lab",
      shortName: "EGL",
      printName: "Engineering graphics lab",
      branch: "CSD",
      semester: 1,
      description: "Practical sessions in engineering drawing",
      displayOrder: 7,
      status: "Active",
    },
    {
      code: "BTHM109L",
      fullName: "Communication skills lab",
      shortName: "CSL",
      printName: "Communication skills lab",
      branch: "CSD",
      semester: 1,
      description: "Practical exercises in communication skills",
      displayOrder: 8,
      status: "Active",
    }
  ]);

  const filteredSubjects = subjects.filter((subject) => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      subject.code.toLowerCase().includes(searchLower) ||
      subject.fullName.toLowerCase().includes(searchLower) ||
      subject.shortName.toLowerCase().includes(searchLower) ||
      subject.printName.toLowerCase().includes(searchLower) ||
      subject.branch.toLowerCase().includes(searchLower) ||
      subject.semester.toString().includes(searchLower) ||
      subject.description.toLowerCase().includes(searchLower) ||
      subject.displayOrder.toString().includes(searchLower) ||
      subject.status.toLowerCase().includes(searchLower);
    const matchesStatus =
      statusFilter === "all" || subject.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewClick = (subject: Subject) => {
    setSelectedSubject(subject);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (subject: Subject) => {
    setSelectedSubject(subject);
    setIsEditDialogOpen(true);
    Object.keys(subject).forEach((key) => {
      setValue(key as keyof Subject, subject[key as keyof Subject]);
    });
  };

  const handleAddClick = () => {
    reset({
      code: "",
      fullName: "",
      shortName: "",
      printName: "",
      branch: "",
      semester: 1,
      description: "",
      displayOrder: subjects.length + 1,
      status: "Active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: Subject) => {
    setSubjects(prevSubjects =>
      prevSubjects.map(subject =>
        subject.code === data.code ? {
          ...data,
          semester: Number(data.semester),
          displayOrder: Number(data.displayOrder),
        } : subject
      )
    );
    setIsEditDialogOpen(false);
    if (selectedSubject && selectedSubject.code === data.code) {
      setSelectedSubject({
        ...data,
        semester: Number(data.semester),
        displayOrder: Number(data.displayOrder),
      });
    }
  };

  const onSubmitAdd = (data: Subject) => {
    setSubjects(prevSubjects => [...prevSubjects, {
      ...data,
      semester: Number(data.semester),
      displayOrder: Number(data.displayOrder),
    }]);
    setIsAddDialogOpen(false);
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Subject Master</CardTitle>
              <CardDescription>Manage subject information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search subjects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#800000]" />
              </div>
              <Label htmlFor="statusFilter" className="sr-only">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-10 px-3 w-[150px]">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                onClick={handleAddClick}
                className="bg-[#800000] hover:bg-[#600000] text-white"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Subject
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-[] text-white">
                  <TableHead>Code</TableHead>
                  <TableHead>Full Name</TableHead>
                  <TableHead>Short Name</TableHead>
                  <TableHead>Print Name</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Semester</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubjects.map((subject, idx) => (
                  <TableRow key={subject.code || idx}>
                    <TableCell>{subject.code}</TableCell>
                    <TableCell>{subject.fullName}</TableCell>
                    <TableCell>{subject.shortName}</TableCell>
                    <TableCell>{subject.printName}</TableCell>
                    <TableCell>{subject.branch}</TableCell>
                    <TableCell>{subject.semester}</TableCell>
                    <TableCell>{subject.description}</TableCell>
                    <TableCell>{subject.displayOrder}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          subject.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {subject.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewClick(subject)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditClick(subject)}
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
            <DialogTitle className="text-[#800000]">Subject Details</DialogTitle>
          </DialogHeader>
          {selectedSubject && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Code</h4>
                    <p className="mt-1">{selectedSubject.code}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedSubject.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Branch</h4>
                    <p className="mt-1">{selectedSubject.branch}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Semester</h4>
                    <p className="mt-1">{selectedSubject.semester}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedSubject.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedSubject.printName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedSubject.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedSubject.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedSubject.status}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{selectedSubject.description}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Subject</DialogTitle>
          </DialogHeader>
          {selectedSubject && (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="code">Code</Label>
                    <Input id="code" {...register('code')} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" {...register('fullName')} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="shortName">Short Name</Label>
                    <Input id="shortName" {...register('shortName')} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="printName">Print Name</Label>
                    <Input id="printName" {...register('printName')} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="branch">Branch</Label>
                    <Input id="branch" {...register('branch')} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="semester">Semester</Label>
                    <Input id="semester" type="number" {...register('semester')} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="displayOrder">Display Order</Label>
                    <Input id="displayOrder" type="number" {...register('displayOrder')} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="status">Status</Label>
                    <select id="status" {...register('status')} className="w-full">
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" {...register('description')} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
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
            <DialogTitle className="text-[#800000]">Add Subject</DialogTitle>
            <DialogDescription>Enter details for the new subject</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmitAdd)}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="code">Code</Label>
                  <Input id="code" {...register('code')} required />
                </div>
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
                  <Label htmlFor="branch">Branch</Label>
                  <Input id="branch" {...register('branch')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="semester">Semester</Label>
                  <Input id="semester" type="number" {...register('semester')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="displayOrder">Display Order</Label>
                  <Input id="displayOrder" type="number" {...register('displayOrder')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="status">Status</Label>
                  <select id="status" {...register('status')} className="w-full">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" {...register('description')} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SubjectComponent;

