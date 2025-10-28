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

interface CapRound {
  fullName: string;
  shortName: string;
  printName: string;
  description: string;
  order: number;
  status: "Active" | "Inactive";
}

export default function CapRoundMaster() {
  const [selectedCapRound, setSelectedCapRound] = useState<CapRound | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<CapRound>();

  const [capRounds, setCapRounds] = useState<CapRound[]>([
    { 
      fullName: 'Cap Round 1',
      shortName: 'Cap 1',
      printName: 'Cap 1',
      description: 'First round of CAP counseling',
      order: 1,
      status: 'Active' 
    },
    { 
      fullName: 'Cap Round 2',
      shortName: 'Cap 2',
      printName: 'Cap 2',
      description: 'Second round of CAP counseling',
      order: 2,
      status: 'Active' 
    },
    { 
      fullName: 'Cap Round 3',
      shortName: 'Cap 3',
      printName: 'Cap 3',
      description: 'Third round of CAP counseling',
      order: 3,
      status: 'Active' 
    },
    { 
      fullName: 'Spot Round',
      shortName: 'Spot',
      printName: 'Spot Round',
      description: 'Spot round for remaining seats',
      order: 4,
      status: 'Active' 
    },
    { 
      fullName: 'Institute Level',
      shortName: 'Inst',
      printName: 'Institute Level',
      description: 'Institute level counseling',
      order: 5,
      status: 'Active' 
    }
  ]);

  const handleViewClick = (capRound: CapRound) => {
    setSelectedCapRound(capRound);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (capRound: CapRound) => {
    setSelectedCapRound(capRound);
    setIsEditDialogOpen(true);
    Object.keys(capRound).forEach((key) => {
      setValue(key as keyof CapRound, capRound[key as keyof CapRound]);
    });
  };

  const handleAddClick = () => {
    reset({
      fullName: "",
      shortName: "",
      printName: "",
      description: "",
      order: capRounds.length + 1,
      status: "Active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: CapRound) => {
    setCapRounds(prevRounds =>
      prevRounds.map(r =>
        r.fullName === data.fullName ? {
          ...data,
          order: Number(data.order)
        } : r
      )
    );
    setIsEditDialogOpen(false);
    if (selectedCapRound && selectedCapRound.fullName === data.fullName) {
      setSelectedCapRound({
        ...data,
        order: Number(data.order)
      });
    }
    console.log('Updated data:', data);
  };

  const onSubmitAdd = (data: CapRound) => {
    setCapRounds(prevRounds => [...prevRounds, {
      ...data,
      order: Number(data.order)
    }]);
    setIsAddDialogOpen(false);
    console.log('Added new cap round:', data);
  };

  const filteredCapRounds = capRounds.filter(round => {
    const matchesSearch =
      round.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      round.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      round.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      round.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      round.order.toString().includes(searchQuery) ||
      round.status.toLowerCase().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || round.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">CAP Round Master</CardTitle>
              <CardDescription>Manage CAP round and counseling information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search rounds..."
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
                Add Round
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
                {filteredCapRounds.map((round) => (
                  <TableRow key={round.fullName} className={`
                    ${round.fullName === 'Spot Round' || round.fullName === 'Institute Level' 
                      ? 'bg-muted/30' 
                      : ''}
                  `}>
                    <TableCell className="whitespace-normal text-sm font-medium">
                      {round.fullName}
                    </TableCell>
                    <TableCell className="whitespace-normal text-sm">{round.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{round.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{round.description}</TableCell>
                    <TableCell className="text-center text-sm">{round.order}</TableCell>
                    <TableCell>
                      <span
                        className={`px-1 py-0.5 rounded-full text-xs ${
                          round.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {round.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewClick(round)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditClick(round)}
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
            <DialogTitle className="text-[#800000]">CAP Round Details</DialogTitle>
          </DialogHeader>
          {selectedCapRound && (
            <div className="grid grid-cols-2 gap-x-12 gap-y-6 pt-4">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                  <p className="mt-1">{selectedCapRound.fullName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                  <p className="mt-1">{selectedCapRound.shortName}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                  <p className="mt-1">{selectedCapRound.printName}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Order</h4>
                  <p className="mt-1">{selectedCapRound.order}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                  <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedCapRound.status.toLowerCase() === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {selectedCapRound.status}
                  </span>
                </div>
              </div>
              <div className="grid gap-2 col-span-2 mt-4">
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{selectedCapRound.description}</p>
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
            <DialogTitle className="text-[#800000]">Edit CAP Round</DialogTitle>
          </DialogHeader>
          {selectedCapRound && (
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
            <DialogTitle className="text-[#800000]">Add CAP Round</DialogTitle>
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
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add CAP Round</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export const initialCapRounds = [
  { printName: 'Cap 1', status: 'Active' },
  { printName: 'Cap 2', status: 'Active' },
  { printName: 'Cap 3', status: 'Active' },
  { printName: 'Spot Round', status: 'Active' },
  { printName: 'Institute Level', status: 'Active' }
];

