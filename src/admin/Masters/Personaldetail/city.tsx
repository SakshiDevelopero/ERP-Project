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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { DialogContent } from "@/components/ui/dialog";

interface City {
  fullName: string;
  shortName: string;
  printName: string;
  district: string;
  state: string;
  displayOrder: number;
  description: string;
  status: "active" | "inactive";
}

const initialCities: City[] = [
  { fullName: "Baramati", shortName: "BMT", printName: "Baramati", district: "Pune", state: "Maharashtra", displayOrder: 1, description: "Industrial taluka in Pune district", status: "active" },
  { fullName: "Junnar", shortName: "JNR", printName: "Junnar", district: "Pune", state: "Maharashtra", displayOrder: 2, description: "Industrial taluka in Pune district", status: "active" },
  { fullName: "Malegaon", shortName: "MLG", printName: "Malegaon", district: "Nashik", state: "Maharashtra", displayOrder: 3, description: "Major taluka in Nashik district", status: "active" },
  { fullName: "Nashik", shortName: "NSK", printName: "Nashik", district: "Nashik", state: "Maharashtra", displayOrder: 4, description: "Main taluka of Nashik city", status: "active" },
  { fullName: "Nagpur", shortName: "SNR", printName: "Nagpur", district: "Nagpur", state: "Maharashtra", displayOrder: 5, description: "Industrial taluka in Nagpur district", status: "active" },
  { fullName: "Pune", shortName: "PUNE", printName: "Pune", district: "Pune", state: "Maharashtra", displayOrder: 6, description: "Industrial taluka in Pune district", status: "active" },
  { fullName: "Ramtek", shortName: "RMTK", printName: "Ramtek", district: "Nagpur", state: "Maharashtra", displayOrder: 7, description: "Industrial taluka in Nagpur district", status: "active" },
  { fullName: "Sinnar", shortName: "SNR", printName: "Sinnar", district: "Nashik", state: "Maharashtra", displayOrder: 8, description: "Industrial taluka in Nashik district", status: "active" },
  { fullName: "Umred", shortName: "UMD", printName: "Umred", district: "Nagpur", state: "Maharashtra", displayOrder: 9, description: "Industrial taluka in Nagpur district", status: "active" },
];

const emptyCity: Omit<City, "id"> = {
  fullName: "",
  shortName: "",
  printName: "",
  district: "",
  state: "",
  displayOrder: 0,
  description: "",
  status: "active",
};

const CityComponent: React.FC = () => {
  const [cities, setCities] = useState<City[]>(initialCities);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addForm, setAddForm] = useState<Omit<City, "id">>(emptyCity);
  const [editForm, setEditForm] = useState<Omit<City, "id">>(emptyCity);

  // Filter cities based on search query
  const filteredCities = cities.filter(city => {
    const matchesSearch =
      city.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.displayOrder.toString().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || city.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Add dialog handlers
  const handleAddOpen = () => {
    const nextDisplayOrder = cities.length > 0 
      ? Math.max(...cities.map(city => city.displayOrder)) + 1 
      : 1;
    setAddForm({ ...emptyCity, displayOrder: nextDisplayOrder });
    setIsAddOpen(true);
  };
  const handleAddChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAddForm({ ...addForm, [e.target.id]: e.target.value });
  };
  const handleAddStatusChange = (value: string) => {
    setAddForm({ ...addForm, status: value as "active" | "inactive" });
  };
  const handleAddSave = () => {
    setCities([
      ...cities,
      { ...addForm, displayOrder: Number(addForm.displayOrder) },
    ]);
    setIsAddOpen(false);
  };

  // Edit dialog handlers
  const handleEdit = (city: City) => {
    setSelectedCity(city);
    setEditForm({ ...city });
    setIsEditOpen(true);
  };
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditForm({ ...editForm, [e.target.id]: e.target.value });
  };
  const handleEditStatusChange = (value: string) => {
    setEditForm({ ...editForm, status: value as "active" | "inactive" });
  };
  const handleEditSave = () => {
    setCities(cities.map(c => c.printName === selectedCity?.printName ? { ...editForm, displayOrder: Number(editForm.displayOrder) } : c));
    setIsEditOpen(false);
  };

  // View dialog
  const handleView = (city: City) => {
    setSelectedCity(city);
    setIsViewOpen(true);
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">City Master</CardTitle>
              <CardDescription>Manage city information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search cities..."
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
              <Button onClick={handleAddOpen} className="bg-[#800000] hover:bg-[#600000] text-white">
                <Plus className="mr-2 h-4 w-4" />
                Add City
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Full Name</TableHead>
                  <TableHead>Short Name</TableHead>
                  <TableHead>Print Name</TableHead>
                  <TableHead>District</TableHead>
                  <TableHead>State</TableHead>
                  <TableHead>Display Order</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCities.map((city) => (
                  <TableRow key={city.printName}>
                    <TableCell>{city.fullName}</TableCell>
                    <TableCell>{city.shortName}</TableCell>
                    <TableCell>{city.printName}</TableCell>
                    <TableCell>{city.district}</TableCell>
                    <TableCell>{city.state}</TableCell>
                    <TableCell>{city.displayOrder}</TableCell>
                    <TableCell>{city.description}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          city.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {city.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white" onClick={() => handleView(city)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white" onClick={() => handleEdit(city)}>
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

      {/* Add Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="max-w-lg px-6 py-6">
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add City</DialogTitle>
            <DialogDescription>Enter details for the new city</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={e => {
              e.preventDefault();
              handleAddSave();
            }}
          >
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName" className="text-right">Full Name</Label>
                  <Input id="fullName" value={addForm.fullName} onChange={handleAddChange} />
                </div>
                <div>
                  <Label htmlFor="shortName" className="text-right">Short Name</Label>
                  <Input id="shortName" value={addForm.shortName} onChange={handleAddChange} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="printName" className="text-right">Print Name</Label>
                  <Input id="printName" value={addForm.printName} onChange={handleAddChange} />
                </div>
                <div>
                  <Label htmlFor="district" className="text-right">District</Label>
                  <Input id="district" value={addForm.district} onChange={handleAddChange} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="state" className="text-right">State</Label>
                  <Input id="state" value={addForm.state} onChange={handleAddChange} />
                </div>
                <div>
                  <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
                  <Input id="displayOrder" type="number" value={addForm.displayOrder} onChange={handleAddChange} readOnly />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="description" className="text-right">Description</Label>
                  <Input id="description" value={addForm.description} onChange={handleAddChange} />
                </div>
                <div>
                  <Label htmlFor="status" className="text-right">Status</Label>
                  <Select onValueChange={handleAddStatusChange} defaultValue={addForm.status}>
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
            </div>
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Add</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit City</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={e => {
              e.preventDefault();
              handleEditSave();
            }}
          >
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" value={editForm.fullName} onChange={handleEditChange} />
                </div>
                <div>
                  <Label htmlFor="shortName">Short Name</Label>
                  <Input id="shortName" value={editForm.shortName} onChange={handleEditChange} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="printName">Print Name</Label>
                  <Input id="printName" value={editForm.printName} onChange={handleEditChange} />
                </div>
                <div>
                  <Label htmlFor="district">District</Label>
                  <Input id="district" value={editForm.district} onChange={handleEditChange} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input id="state" value={editForm.state} onChange={handleEditChange} />
                </div>
                <div>
                  <Label htmlFor="displayOrder">Display Order</Label>
                  <Input id="displayOrder" type="number" value={editForm.displayOrder} onChange={handleEditChange} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" value={editForm.description} onChange={handleEditChange} />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select onValueChange={handleEditStatusChange} defaultValue={editForm.status}>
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
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" type="button" onClick={() => setIsEditOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
              <Button type="submit" className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">City Details</DialogTitle>
          </DialogHeader>
          {selectedCity && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedCity.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedCity.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedCity.printName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">District</h4>
                    <p className="mt-1">{selectedCity.district}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">State</h4>
                    <p className="mt-1">{selectedCity.state}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedCity.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                    <p className="mt-1">{selectedCity.description}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedCity.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedCity.status}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CityComponent;

export { initialCities };
