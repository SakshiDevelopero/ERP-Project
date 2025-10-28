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

interface Year {
  fullName: string;
  shortName: string;
  printName: string;
  description: string;
  order: number;
  status: "Active" | "Inactive";
}

export default function AdminYear() {
  const [selectedYear, setSelectedYear] = useState<Year | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<Year>();

  const [years, setYears] = useState<Year[]>([
    { 
      fullName: 'First Year',
      shortName: 'Year 1',
      printName: 'Year I',
      description: 'First year of the academic program',
      order: 1,
      status: 'Active' 
    },
    { 
      fullName: 'Second Year',
      shortName: 'Year 2',
      printName: 'Year II',
      description: 'Second year of the academic program',
      order: 2,
      status: 'Active' 
    },
    { 
      fullName: 'Third Year',
      shortName: 'Year 3',
      printName: 'Year III',
      description: 'Third year of the academic program',
      order: 3,
      status: 'Active' 
    },
    { 
      fullName: 'Fourth Year',
      shortName: 'Year 4',
      printName: 'Year IV',
      description: 'Fourth year of the academic program',
      order: 4,
      status: 'Active'  
    }
  ]);

  const handleViewClick = (year: Year) => {
    setSelectedYear(year);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (year: Year) => {
    setSelectedYear(year);
    setIsEditDialogOpen(true);
    Object.keys(year).forEach((key) => {
      setValue(key as keyof Year, year[key as keyof Year]);
    });
  };

  const handleAddClick = () => {
    reset({
      fullName: "",
      shortName: "",
      printName: "",
      description: "",
      order: years.length + 1,
      status: "Active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: Year) => {
    setYears(prevYears =>
      prevYears.map(y =>
        y.fullName === data.fullName ? {
          ...data,
          order: Number(data.order)
        } : y
      )
    );
    setIsEditDialogOpen(false);
    if (selectedYear && selectedYear.fullName === data.fullName) {
      setSelectedYear({
        ...data,
        order: Number(data.order)
      });
    }
    console.log('Updated data:', data);
  };

  const onSubmitAdd = (data: Year) => {
    setYears(prevYears => [...prevYears, {
      ...data,
      order: Number(data.order)
    }]);
    setIsAddDialogOpen(false);
    console.log('Added new year:', data);
  };

  const filteredYears = years.filter(year => {
    const matchesSearch =
      year.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      year.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      year.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      year.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      year.order.toString().includes(searchQuery) ||
      year.status.toLowerCase().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || year.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Year Master</CardTitle>
              <CardDescription>Manage year information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search years..."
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
                Add Year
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
                {filteredYears.map((year) => (
                  <TableRow key={year.fullName}>
                    <TableCell className="whitespace-normal text-sm">{year.fullName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{year.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{year.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{year.description}</TableCell>
                    <TableCell className="text-center text-sm">{year.order}</TableCell>
                    <TableCell>
                      <span
                        className={`px-1 py-0.5 rounded-full text-xs ${
                          year.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {year.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewClick(year)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditClick(year)}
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
            <DialogTitle className="text-[#800000]">Year Details</DialogTitle>
          </DialogHeader>
          {selectedYear && (
            <div className="grid grid-cols-2 gap-x-12 gap-y-6 pt-4">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                  <p className="mt-1">{selectedYear.fullName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                  <p className="mt-1">{selectedYear.shortName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                  <p className="mt-1">{selectedYear.printName}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Order</h4>
                  <p className="mt-1">{selectedYear.order}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                  <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedYear.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {selectedYear.status}
                  </span>
                </div>
              </div>
              <div className="grid gap-2 col-span-2 mt-4">
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{selectedYear.description}</p>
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
            <DialogTitle className="text-[#800000]">Edit Year</DialogTitle>
          </DialogHeader>
          {selectedYear && (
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
            <DialogTitle className="text-[#800000]">Add Year</DialogTitle>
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
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add Year</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
