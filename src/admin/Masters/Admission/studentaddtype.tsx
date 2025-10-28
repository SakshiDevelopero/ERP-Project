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
import { Eye, Pencil, Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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

interface StudentAType {
  fullName: string;
  shortName: string;
  printName: string;
  description: string;
  order: number;
  status: "Active" | "Inactive";
}

export default function StudentAdmissionType() {
  const [selectedStudentAType, setSelectedStudentAType] = useState<StudentAType | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<StudentAType>();

  const [studentAtypes, setStudentAtypes] = useState<StudentAType[]>([
    { 
        fullName: 'CAP',
        shortName: 'CAP',
        printName: 'CAP',
        description: 'Admission through CAP',
        order: 1,
        status: 'Active' 
      },
    
    { 
      fullName: 'Management Quota',
      shortName: 'MQ',
      printName: 'Management Quota',
      description: 'Admission through management quota',
      order: 2,
      status: 'Active' 
    },
    { 
      fullName: 'Institute Level',
      shortName: 'IL',
      printName: 'Institute Level',
      description: 'Admission at institute level',
      order: 3,
      status: 'Active' 
    },
    { 
      fullName: 'J&K Quota',
      shortName: 'JKQ',
      printName: 'J&K Quota',
      description: 'Admission through J&K quota',
      order: 4,
      status: 'Active' 
    },
    { 
      fullName: 'NRI',
      shortName: 'NRI',
      printName: 'NRI',
      description: 'Admission for Non-Resident Indians',
      order: 5,
      status: 'Active' 
    }

  ]);

  const handleViewClick = (studentAtype: StudentAType) => {
    setSelectedStudentAType(studentAtype);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (studentAtype: StudentAType) => {
    setSelectedStudentAType(studentAtype);
    setIsEditDialogOpen(true);
    Object.keys(studentAtype).forEach((key) => {
      setValue(key as keyof StudentAType, studentAtype[key as keyof StudentAType]);
    });
  };

  const handleAddClick = () => {
    reset({
      fullName: "",
      shortName: "",
      printName: "",
      description: "",
      order: studentAtypes.length + 1,
      status: "Active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: StudentAType) => {
    setStudentAtypes(prevStudentAtypes =>
      prevStudentAtypes.map(s =>
        s.fullName === data.fullName ? {
          ...data,
          order: Number(data.order)
        } : s
      )
    );
    setIsEditDialogOpen(false);
    if (selectedStudentAType && selectedStudentAType.fullName === data.fullName) {
      setSelectedStudentAType({
        ...data,
        order: Number(data.order)
      });
    }
    console.log('Updated data:', data);
  };

  const onSubmitAdd = (data: StudentAType) => {
    setStudentAtypes(prevStudentAtypes => [...prevStudentAtypes, {
      ...data,
      order: Number(data.order)
    }]);
    setIsAddDialogOpen(false);
    console.log('Added new student admission type:', data);
  };

  const filteredStudentAtypes = studentAtypes.filter(studentAtype => {
    const matchesSearch =
      studentAtype.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      studentAtype.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      studentAtype.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      studentAtype.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      studentAtype.order.toString().includes(searchQuery) ||
      studentAtype.status.toLowerCase().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || studentAtype.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Student Admission Type Master</CardTitle>
              <CardDescription>Manage student admission type information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search student admission types..."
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
              <Button onClick={handleAddClick} className="bg-[#800000] hover:bg-[#600000]">
                <Plus className="mr-2 h-4 w-4" />
                Add Student Admission Type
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
                  <TableHead className="w-[180px]">Print Name</TableHead>
                  <TableHead className="w-[180px]">Description</TableHead>
                  <TableHead className="w-[60px]">Order</TableHead>
                  <TableHead className="w-[70px]">Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudentAtypes.map((studentAtype) => (
                  <TableRow key={studentAtype.fullName}>
                    <TableCell className="whitespace-normal text-sm">{studentAtype.fullName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{studentAtype.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{studentAtype.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{studentAtype.description}</TableCell>
                    <TableCell className="text-center text-sm">{studentAtype.order}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${studentAtype.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                      >
                        {studentAtype.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewClick(studentAtype)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditClick(studentAtype)}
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
            <DialogTitle className="text-[#800000]">Student Admission Type Details</DialogTitle>
          </DialogHeader>
          {selectedStudentAType && (
            <div className="grid grid-cols-2 gap-x-12 gap-y-6 pt-4">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                  <p className="mt-1">{selectedStudentAType.fullName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                  <p className="mt-1">{selectedStudentAType.shortName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                  <p className="mt-1">{selectedStudentAType.printName}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Order</h4>
                  <p className="mt-1">{selectedStudentAType.order}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                  <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedStudentAType.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {selectedStudentAType.status}
                  </span>
                </div>
              </div>
              <div className="grid gap-2 col-span-2 mt-4">
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{selectedStudentAType.description}</p>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsViewDialogOpen(false)} className="border-[#800000] text-[#800000]">Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Student Admission Type</DialogTitle>
          </DialogHeader>
          {selectedStudentAType && (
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
                  <Label htmlFor="order">Order</Label>
                  <Input id="order" type="number" {...register('order')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="status">Status</Label>
                  <select id="status" {...register('status')} className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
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
            <DialogTitle className="text-[#800000]">Add Student Admission Type</DialogTitle>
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
                <Label htmlFor="order">Order</Label>
                <Input id="order" type="number" {...register('order')} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <select id="status" {...register('status')} className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="grid gap-2 col-span-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" {...register('description')} required />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add Student Admission Type</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
