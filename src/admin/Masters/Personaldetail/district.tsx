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
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Plus, Eye, Pencil, X, Search } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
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
    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/30" />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background px-6 py-6 shadow-lg sm:rounded-lg",
        className
      )}
      {...props}
    >
      <div className="max-h-[90vh]">{children}</div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
DialogContent.displayName = "DialogContent";

interface District {
  fullName: string;
  shortName: string;
  printName: string;
  state: string;
  description: string;
  displayOrder: number;
  status: "active" | "inactive";
}

export const initialDistricts: District[] = [
  {
    fullName: "Nashik",
    shortName: "NSK",
    printName: "Nashik",
    state: "Maharashtra",
    description: "Main District of Nashik city",
    displayOrder: 1,
    status: "active",
  },
  {
    fullName: "Nagpur",
    shortName: "NGP",
    printName: "Nagpur",
    state: "Maharashtra",
    description: "Major District of Nashik",
    displayOrder: 2,
    status: "active",
  },
  {
    fullName: "Pune",
    shortName: "PUNE",
    printName: "Pune",
    state: "Maharashtra",
    description: "Industrial District of Nashik",
    displayOrder: 3,
    status: "active",
  }
];

const DistrictComponent: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset } = useForm<District>();

  const [districts, setDistricts] = useState<District[]>(initialDistricts);

  const filteredDistricts = districts.filter(district => {
    const matchesSearch =
      district.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      district.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      district.printName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || district.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewClick = (district: District) => {
    setSelectedDistrict(district);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (district: District) => {
    setSelectedDistrict(district);
    setIsEditDialogOpen(true);
    Object.keys(district).forEach((key) => {
      setValue(key as keyof District, district[key as keyof District]);
    });
  };

  const handleAddClick = () => {
    reset({
      fullName: "",
      shortName: "",
      printName: "",
      state: "",
      description: "",
      displayOrder: districts.length + 1,
      status: "active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: District) => {
    setDistricts(prevDistricts =>
      prevDistricts.map(district =>
        district.fullName === data.fullName ? {
          ...data,
          displayOrder: Number(data.displayOrder),
        } : district
      )
    );
    setIsEditDialogOpen(false);
    if (selectedDistrict && selectedDistrict.fullName === data.fullName) {
      setSelectedDistrict({
        ...data,
        displayOrder: Number(data.displayOrder),
      });
    }
  };

  const onSubmitAdd = (data: District) => {
    setDistricts(prevDistricts => [...prevDistricts, {
      ...data,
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
              <CardTitle className="text-[#800000]">District Master</CardTitle>
              <CardDescription>Manage District information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search Districts..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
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
              <Button 
                onClick={handleAddClick}
                className="bg-[#800000] hover:bg-[#600000]"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add District
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[160px] text-left">Full Name</TableHead>
                  <TableHead className="w-[110px] text-left">Short Name</TableHead>
                  <TableHead className="w-[160px] text-left">Print Name</TableHead>
                  <TableHead className="w-[120px] text-left">State</TableHead>
                  <TableHead className="w-[180px] text-left">Description</TableHead>
                  <TableHead className="w-[70px] text-center">Order</TableHead>
                  <TableHead className="w-[80px] text-center">Status</TableHead>
                  <TableHead className="w-[110px] text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDistricts.map((district) => (
                  <TableRow key={district.fullName}>
                    <TableCell className="whitespace-normal text-sm">{district.fullName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{district.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{district.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{district.state}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{district.description}</TableCell>
                    <TableCell className="text-center text-sm">{district.displayOrder}</TableCell>
                    <TableCell className="text-center">
                      <span
                        className={`px-1 py-0.5 rounded-full text-xs ${
                          district.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {district.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex gap-1 justify-center">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewClick(district)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditClick(district)}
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
            <DialogTitle className="text-[#800000]">District Details</DialogTitle>
          </DialogHeader>
          {selectedDistrict && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedDistrict.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedDistrict.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedDistrict.printName}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">State</h4>
                    <p className="mt-1">{selectedDistrict.state}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedDistrict.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedDistrict.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedDistrict.status}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                    <p className="mt-1">{selectedDistrict.description}</p>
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
            <DialogTitle className="text-[#800000]">Edit District</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-fullName">Full Name</Label>
                  <Input id="edit-fullName" {...register('fullName')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="edit-printName">Print Name</Label>
                  <Input id="edit-printName" {...register('printName')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-shortName">Short Name</Label>
                  <Input id="edit-shortName" {...register('shortName')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="edit-state">State</Label>
                  <Input id="edit-state" {...register('state')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-displayOrder">Display Order</Label>
                  <Input id="edit-displayOrder" type="number" {...register('displayOrder')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="edit-status">Status</Label>
                  <select id="edit-status" {...register('status')} className="w-full h-10 rounded border border-input bg-background px-3 py-2 text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="edit-description">Description</Label>
                <Input id="edit-description" {...register('description')} className="w-full" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" type="button" onClick={() => setIsEditDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add District</DialogTitle>
            <DialogDescription>Enter details for the New district</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmitAdd)}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName" className="text-right">Full Name</Label>
                  <Input id="fullName" {...register('fullName')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="printName" className="text-right">Print Name</Label>
                  <Input id="printName" {...register('printName')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="shortName" className="text-right">Short Name</Label>
                  <Input id="shortName" {...register('shortName')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="state" className="text-right">State</Label>
                  <Input id="state" {...register('state')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
                  <Input id="displayOrder" type="number" {...register('displayOrder')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="status" className="text-right">Status</Label>
                  <Select onValueChange={(value) => setValue('status', value as "active" | "inactive")} defaultValue="active">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="description" className="text-right">Description</Label>
                <Input id="description" {...register('description')} className="w-full" />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DistrictComponent;
