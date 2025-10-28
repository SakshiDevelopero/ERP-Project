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

interface Taluka {
  fullName: string;
  shortName: string;
  printName: string;
  district: string;
  city: string; // <-- Added city column
  state: string;
  description: string;
  displayOrder: number;
  status: "active" | "inactive";
}

export const initialTalukas: Taluka[] = [
  {
    fullName: "Ambegaon",
    shortName: "AMB",
    printName: "Ambegaon",
    district: "Pune",
    city: "Junnar",
    state: "Maharashtra",
    description: "Industrial taluka in Pune district",
    displayOrder: 1,
    status: "active",
  },
  {
    fullName: "Chandwad",
    shortName: "CHW",
    printName: "Chandwad",
    district: "Nashik",
    city: "Malegaon",
    state: "Maharashtra",
    description: "Industrial taluka in Nashik district",
    displayOrder: 2,
    status: "active",
  },
  {
    fullName: "Daund",
    shortName: "DAU",
    printName: "Daund",
    district: "Pune",
    city: "Baramati",
    state: "Maharashtra",
    description: "Industrial taluka in Pune district",
    displayOrder: 3,
    status: "active",
  },
  {
    fullName: "Deola",
    shortName: "DLA",
    printName: "Deola",
    district: "Nashik",
    city: "Malegaon",
    state: "Maharashtra",
    description: "Industrial taluka in Nashik district",
    displayOrder: 4,
    status: "active",
  },
   {
    fullName: "Haveli",
    shortName: "HAV",
    printName: "Haveli",
    district: "Pune",
    city: "Pune",
    state: "Maharashtra",
    description: "Industrial taluka in Pune district",
    displayOrder: 5,
    status: "active",
  },
  {
    fullName: "Igatpuri",
    shortName: "IGAT",
    printName: "Igatpuri",
    district: "Nashik",
    city: "Sinnar",
    state: "Maharashtra",
    description: "Industrial taluka in Nashik district",
    displayOrder:6,
    status: "active",
  },
  {
    fullName: "Indapur",
    shortName: "INDA",
    printName: "Indapur",
    district: "Pune",
    city: "Baramati",
    state: "Maharashtra",
    description: "Industrial taluka in Pune district",
    displayOrder:7,
    status: "active",
  },
  {
    fullName: "Junnar",
    shortName: "JUN",
    printName: "Junnar",
    district: "Pune",
    city: "Junnar",
    state: "Maharashtra",
    description: "Industrial taluka in Pune district",
    displayOrder: 8,
    status: "active",
  },
    {
    fullName: "Kamptee",
    shortName: "KAM",
    printName: "Kamptee",
    district: "Nagpur",
    city: "Nagpur",
    state: "Maharashtra",
    description: "Industrial taluka in Nagpur district",
    displayOrder: 9,
    status: "active",
  },
   {
    fullName: "Kuhi",
    shortName: "KUHI",
    printName: "Kuhi",
    district: "Nagpur",
    city: "Umred",
    state: "Maharashtra",
    description: "Industrial taluka in Nagpur district",
    displayOrder:10,
    status: "active",
  },
   {
    fullName: "Malegaon",
    shortName: "MLG",
    printName: "Malegaon",
    district: "Nashik",
    city: "Malegaon",
    state: "Maharashtra",
    description: "Industrial taluka in Nashik district",
    displayOrder: 11,
    status: "active",
  },
   {
    fullName: "Mouda",
    shortName: "MOU",
    printName: "Mouda",
    district: "Nagpur",
    city: "Ramtek",
    state: "Maharashtra",
    description: "Industrial taluka in Nagpur district",
    displayOrder: 12,
    status: "active",
  },
   {
    fullName: "Nagpur",
    shortName: "NGP",
    printName: "Nagpur",
    district: "Nagpur",
    city: "Nagpur",
    state: "Maharashtra",
    description: "Industrial taluka in Nagpur district",
    displayOrder: 13,
    status: "active",
  },
   {
    fullName: "Nashik",
    shortName: "NSK",
    printName: "Nashik",
    district: "Nashik",
    city: "Nashik",
    state: "Maharashtra",
    description: "Industrial taluka in Nashik district",
    displayOrder: 14,
    status: "active",
  },
{
    fullName: "Niphad",
    shortName: "NIP",
    printName: "Niphad",
    district: "Nashik",
    city: "Sinnar",
    state: "Maharashtra",
    description: "Industrial taluka in Nashik district",
    displayOrder: 15,
    status: "active",
  },
  {
    fullName: "Parseoni",
    shortName: "PRSNI",
    printName: "Parseoni",
    district: "Nagpur",
    city: "Ramtek",
    state: "Maharashtra",
    description: "Industrial taluka in Nagpur district",
    displayOrder: 16,
    status: "active",
  },
  {
    fullName: "Pune",
    shortName: "PUNE",
    printName: "Pune",
    district: "Pune",
    city: "Pune",
    state: "Maharashtra",
    description: "Industrial taluka in Pune district",
    displayOrder: 17,
    status: "active",
  },
 {
    fullName: "Shirur",
    shortName: "SHIR",
    printName: "Shirur",
    district: "Pune",
    city: "Junnar",
    state: "Maharashtra",
    description: "Industrial taluka in Pune district",
    displayOrder: 18,
    status: "active",
  },
{
    fullName: "Trimbakeshwar",
    shortName: "TMBK",
    printName: "Trimbakeshwar",
    district: "Nashik",
    city: "Nashik",
    state: "Maharashtra",
    description: "Industrial taluka in Nashik district",
    displayOrder: 19,
    status: "active",
  },

];

const TalukaComponent: React.FC = () => {
  const [selectedTaluka, setSelectedTaluka] = useState<Taluka | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { register, handleSubmit, setValue, reset, watch } = useForm<Taluka>();

  const [talukas, setTalukas] = useState<Taluka[]>(initialTalukas);

  const filteredTalukas = talukas.filter(taluka => {
    const matchesSearch =
      taluka.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      taluka.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      taluka.printName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || taluka.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewClick = (taluka: Taluka) => {
    setSelectedTaluka(taluka);
    setIsViewDialogOpen(true);
  };

  const handleEditClick = (taluka: Taluka) => {
    setSelectedTaluka(taluka);
    setIsEditDialogOpen(true);
    Object.keys(taluka).forEach((key) => {
      setValue(key as keyof Taluka, taluka[key as keyof Taluka]);
    });
  };

  const handleAddClick = () => {
    reset({
      fullName: "",
      shortName: "",
      printName: "",
      district: "",
      city: "", // <-- Added city field
      state: "",
      description: "",
      displayOrder: talukas.length + 1,
      status: "active"
    });
    setIsAddDialogOpen(true);
  };

  const onSubmit = (data: Taluka) => {
    setTalukas(prevTalukas =>
      prevTalukas.map(taluka =>
        taluka.printName === data.printName ? {
          ...data,
          displayOrder: Number(data.displayOrder),
        } : taluka
      )
    );
    setIsEditDialogOpen(false);
    if (selectedTaluka && selectedTaluka.printName === data.printName) {
      setSelectedTaluka({
        ...data,
        displayOrder: Number(data.displayOrder),
      });
    }
  };

  const onSubmitAdd = (data: Taluka) => {
    setTalukas(prevTalukas => [...prevTalukas, {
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
              <CardTitle className="text-[#800000]">Taluka Master</CardTitle>
              <CardDescription>Manage taluka information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search talukas..."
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
                Add Taluka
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
                  <TableHead className="w-[120px]">Short Name</TableHead>
                  <TableHead className="w-[180px]">Print Name</TableHead>
                  <TableHead className="w-[120px]">City</TableHead>
                  <TableHead className="w-[120px]">District</TableHead>
                  <TableHead className="w-[120px]">State</TableHead>
                  <TableHead className="w-[180px]">Description</TableHead>
                  <TableHead className="w-[60px]">Order</TableHead>
                  <TableHead className="w-[70px]">Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTalukas.map((taluka) => (
                  <TableRow key={taluka.printName}>
                    <TableCell className="whitespace-normal text-sm">{taluka.fullName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{taluka.shortName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{taluka.printName}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{taluka.city}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{taluka.district}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{taluka.state}</TableCell>
                    <TableCell className="whitespace-normal text-sm">{taluka.description}</TableCell>
                    <TableCell className="text-center text-sm">{taluka.displayOrder}</TableCell>
                    <TableCell>
                      <span
                        className={`px-1 py-0.5 rounded-full text-xs ${taluka.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                          }`}
                      >
                        {taluka.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewClick(taluka)}
                          className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditClick(taluka)}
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
            <DialogTitle className="text-[#800000]">Taluka Details</DialogTitle>
          </DialogHeader>
          {selectedTaluka && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedTaluka.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedTaluka.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedTaluka.printName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">City</h4>
                    <p className="mt-1">{selectedTaluka.city}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">District</h4>
                    <p className="mt-1">{selectedTaluka.district}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">State</h4>
                    <p className="mt-1">{selectedTaluka.state}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedTaluka.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedTaluka.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedTaluka.status}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                    <p className="mt-1">{selectedTaluka.description}</p>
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
            <DialogTitle className="text-[#800000]">Edit Taluka</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-fullName">Full Name</Label>
                  <Input id="edit-fullName" {...register('fullName')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="edit-shortName">Short Name</Label>
                  <Input id="edit-shortName" {...register('shortName')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-printName">Print Name</Label>
                  <Input id="edit-printName" {...register('printName')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="edit-city">City</Label>
                  <Input id="edit-city" {...register('city')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-district">District</Label>
                  <Input id="edit-district" {...register('district')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="edit-state">State</Label>
                  <Input id="edit-state" {...register('state')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-displayOrder">Order</Label>
                  <Input id="edit-displayOrder" type="number" {...register('displayOrder')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    defaultValue={String(watch('status') || 'active')}
                    onValueChange={(value) => setValue('status', value as "active" | "inactive")}
                  >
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
            <DialogTitle className="text-[#800000]">Add Taluka</DialogTitle>
            <DialogDescription>Enter details for the new taluka</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmitAdd)}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city" className="text-right">City</Label>
                  <Input id="city" {...register('city')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="district" className="text-right">District</Label>
                  <Input id="district" {...register('district')} className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="state" className="text-right">State</Label>
                  <Input id="state" {...register('state')} className="w-full" />
                </div>
                <div>
                  <Label htmlFor="fullName" className="text-right">Full Name</Label>
                  <Input id="fullName" {...register('fullName')} required className="w-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="shortName" className="text-right">Short Name</Label>
                  <Input id="shortName" {...register('shortName')} required className="w-full" />
                </div>
                <div>
                  <Label htmlFor="printName" className="text-right">Print Name</Label>
                  <Input id="printName" {...register('printName')} required className="w-full" />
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="description" className="text-right">Description</Label>
                  <Input id="description" {...register('description')} className="w-full" />
                </div>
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

export default TalukaComponent;
