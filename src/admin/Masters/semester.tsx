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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Semester {
  fullName: string;
  shortName: string;
  printName: string;
  description: string;
  order: number;
  status: "Active" | "Inactive";
}

export default function AdminSemester() {
  const [selectedSemester, setSelectedSemester] = useState<Semester | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<Semester>();

  const [semesters, setSemesters] = useState<Semester[]>([
    { 
      fullName: 'First Semester',
      shortName: 'Sem 1',
      printName: 'Semester I',
      description: 'First semester of the academic year',
      order: 1,
      status: 'Active' 
    },
    { 
      fullName: 'Second Semester',
      shortName: 'Sem 2',
      printName: 'Semester II',
      description: 'Second semester of the academic year',
      order: 2,
      status: 'Active' 
    },
    { 
      fullName: 'Third Semester',
      shortName: 'Sem 3',
      printName: 'Semester III',
      description: 'Third semester of the academic year',
      order: 3,
      status: 'Active' 
    },
    { 
      fullName: 'Fourth Semester',
      shortName: 'Sem 4',
      printName: 'Semester IV',
      description: 'Fourth semester of the academic year',
      order: 4,
      status: 'Active' 
    },
    { 
      fullName: 'Fifth Semester',
      shortName: 'Sem 5',
      printName: 'Semester V',
      description: 'Fifth semester of the academic year',
      order: 5,
      status: 'Active' 
    },
    { 
      fullName: 'Sixth Semester',
      shortName: 'Sem 6',
      printName: 'Semester VI',
      description: 'Sixth semester of the academic year',
      order: 6,
      status: 'Active' 
    },
    { 
      fullName: 'Seventh Semester',
      shortName: 'Sem 7',
      printName: 'Semester VII',
      description: 'Seventh semester of the academic year',
      order: 7,
      status: 'Active' 
    },
    { 
      fullName: 'Eighth Semester',
      shortName: 'Sem 8',
      printName: 'Semester VIII',
      description: 'Eighth semester of the academic year',
      order: 8,
      status: 'Active' 
    }
  ]);

  const handleViewClick = (semester: Semester) => {
    setSelectedSemester(semester);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (semester: Semester) => {
    setSelectedSemester(semester);
    setIsEditDialogOpen(true);
    Object.keys(semester).forEach((key) => {
      setValue(key as keyof Semester, semester[key as keyof Semester]);
    });
  };

  const handleAddClick = () => {
    reset({
      fullName: "",
      shortName: "",
      printName: "",
      description: "",
      order: semesters.length + 1,
      status: "Active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: Semester) => {
    setSemesters(prevSemesters =>
      prevSemesters.map(sem =>
        sem.fullName === data.fullName ? {
          ...data,
          order: Number(data.order)
        } : sem
      )
    );
    setIsEditDialogOpen(false);
    if (selectedSemester && selectedSemester.fullName === data.fullName) {
      setSelectedSemester({
        ...data,
        order: Number(data.order)
      });
    }
    console.log('Updated data:', data);
  };

  const onSubmitAdd = (data: Semester) => {
    setSemesters(prevSemesters => [...prevSemesters, {
      ...data,
      order: Number(data.order)
    }]);
    setIsAddDialogOpen(false);
    console.log('Added new semester:', data);
  };

  const filteredSemesters = semesters.filter(semester => {
    const matchesSearch =
      semester.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      semester.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      semester.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      semester.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      semester.order.toString().includes(searchQuery) ||
      semester.status.toLowerCase().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || semester.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Semester Master</CardTitle>
              <CardDescription>Manage semester information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search semesters..."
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
                Add Semester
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
                {filteredSemesters.map((semester) => (
                  <TableRow key={semester.fullName}>
                    <TableCell className="whitespace-normal text-sm">{semester.fullName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{semester.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{semester.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{semester.description}</TableCell>
                    <TableCell className="text-center text-sm">{semester.order}</TableCell>
                    <TableCell>
                      <span
                        className={`px-1 py-0.5 rounded-full text-xs ${
                          semester.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {semester.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewClick(semester)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditClick(semester)}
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
            <DialogTitle className="text-[#800000]">Semester Details</DialogTitle>
          </DialogHeader>
          {selectedSemester && (
            <>
              <div className="grid grid-cols-2 gap-x-12 gap-y-6 pt-4">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedSemester.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedSemester.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedSemester.printName}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Order</h4>
                    <p className="mt-1">{selectedSemester.order}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedSemester.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                      {selectedSemester.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid gap-2 col-span-2 mt-4">
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{selectedSemester.description}</p>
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
            <DialogTitle className="text-[#800000]">Edit Semester</DialogTitle>
          </DialogHeader>
          {selectedSemester && (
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
            <DialogTitle className="text-[#800000]">Add Semester</DialogTitle>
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
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add Semester</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
