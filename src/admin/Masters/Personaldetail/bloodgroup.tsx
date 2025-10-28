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
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Plus, Eye, Pencil, Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BloodGroup {
  fullName: string;
  shortName: string;
  printName: string;
  displayOrder: number;
  description: string;
  status: "active" | "inactive";
}

const initialBloodGroups: BloodGroup[] = [
  { fullName: "A Positive", shortName: "A+", printName: "A VE+", displayOrder: 1, description: "A Positive Blood Group", status: "active" },
  { fullName: "A Negative", shortName: "A-", printName: "A VE-", displayOrder: 2, description: "A Negative Blood Group", status: "active" },
  { fullName: "B Positive", shortName: "B+", printName: "B VE+", displayOrder: 3, description: "B Positive Blood Group", status: "active" },
  { fullName: "B Negative", shortName: "B-", printName: "B VE-", displayOrder: 4, description: "B Negative Blood Group", status: "active" },
  { fullName: "AB Positive", shortName: "AB+", printName: "AB VE+", displayOrder: 5, description: "AB Positive Blood Group", status: "active" },
  { fullName: "AB Negative", shortName: "AB-", printName: "AB VE-", displayOrder: 6, description: "AB Negative Blood Group", status: "active" },
  { fullName: "O Positive", shortName: "O+", printName: "O VE+", displayOrder: 7, description: "O Positive Blood Group", status: "active" },
  { fullName: "O Negative", shortName: "O-", printName: "O VE-", displayOrder: 8, description: "O Negative Blood Group", status: "active" },
];

const emptyBloodGroup: Omit<BloodGroup, "id"> = {
  fullName: "",
  shortName: "",
  printName: "",
  displayOrder: 0,
  description: "",
  status: "active",
};

const BloodGroupComponent: React.FC = () => {
  const [bloodGroups, setBloodGroups] = useState<BloodGroup[]>(initialBloodGroups);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<BloodGroup | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addForm, setAddForm] = useState<Omit<BloodGroup, "id">>(emptyBloodGroup);
  const [editForm, setEditForm] = useState<Omit<BloodGroup, "id">>(emptyBloodGroup);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filter blood groups based on search query
  const filteredBloodGroups = bloodGroups.filter(bloodGroup => {
    const matchesSearch =
      bloodGroup.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bloodGroup.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bloodGroup.printName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || bloodGroup.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Add dialog handlers
  const handleAddOpen = () => {
    const nextDisplayOrder = bloodGroups.length > 0 
      ? Math.max(...bloodGroups.map(b => b.displayOrder)) + 1 
      : 1;
    setAddForm({ ...emptyBloodGroup, displayOrder: nextDisplayOrder });
    setIsAddOpen(true);
  };

  const handleAddChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAddForm({ ...addForm, [e.target.id]: e.target.value });
  };

  const handleAddSave = () => {
    setBloodGroups([
      ...bloodGroups,
      { 
        ...addForm, 
        displayOrder: Number(addForm.displayOrder)
      },
    ]);
    setIsAddOpen(false);
  };

  // Edit dialog handlers
  const handleEdit = (bloodGroup: BloodGroup) => {
    setSelectedBloodGroup(bloodGroup);
    setEditForm({ ...bloodGroup });
    setIsEditOpen(true);
  };
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditForm({ ...editForm, [e.target.id]: e.target.value });
  };
  const handleEditSave = () => {
    setBloodGroups(bloodGroups.map(b => b.printName === selectedBloodGroup?.printName ? { ...editForm, displayOrder: Number(editForm.displayOrder) } : b));
    setIsEditOpen(false);
  };

  // View dialog
  const handleView = (bloodGroup: BloodGroup) => {
    setSelectedBloodGroup(bloodGroup);
    setIsViewOpen(true);
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">Blood Group Master</CardTitle>
              <CardDescription>Manage blood group types</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search blood groups..."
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
                Add Blood Group
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Short Name</TableHead>
                <TableHead>Print Name</TableHead>
                <TableHead>Display Order</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBloodGroups.map((bloodGroup, index) => (
                <TableRow key={bloodGroup.printName}>
                  <TableCell>{bloodGroup.fullName}</TableCell>
                  <TableCell>{bloodGroup.shortName}</TableCell>
                  <TableCell>{bloodGroup.printName}</TableCell>
                  <TableCell>{bloodGroup.displayOrder}</TableCell>
                  <TableCell>{bloodGroup.description}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        bloodGroup.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {bloodGroup.status}
                    </span>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(bloodGroup)}
                      className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                    >
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(bloodGroup)}
                      className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add Blood Group</DialogTitle>
            <DialogDescription>Enter details for the new blood group</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fullName" className="text-right">Full Name</Label>
              <Input id="fullName" value={addForm.fullName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="ShortName" className="text-right">Short Name</Label>
              <Input id="ShortName" value={addForm.shortName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="printName" className="text-right">Print Name</Label>
              <Input id="printName" value={addForm.printName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
              <Input 
                id="displayOrder" 
                type="number" 
                value={addForm.displayOrder} 
                onChange={handleAddChange} 
                className="col-span-3" 
                readOnly 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Input id="description" value={addForm.description} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">Status</Label>
              <select id="status" value={addForm.status} onChange={handleAddChange} className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button onClick={handleAddSave} className="bg-[#800000] hover:bg-[#600000] text-white">Add</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Blood Group Details</DialogTitle>
          </DialogHeader>
          {selectedBloodGroup && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedBloodGroup.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedBloodGroup.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedBloodGroup.printName}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedBloodGroup.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                    <p className="mt-1">{selectedBloodGroup.description}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedBloodGroup.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedBloodGroup.status}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Edit Blood Group</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" value={editForm.fullName} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="shortName">Short Name</Label>
              <Input id="shortName" value={editForm.shortName} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="printName">Print Name</Label>
              <Input id="printName" value={editForm.printName} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="displayOrder">Display Order</Label>
              <Input id="displayOrder" type="number" value={editForm.displayOrder} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" value={editForm.description} onChange={handleEditChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <select id="status" value={editForm.status} onChange={handleEditChange} className="w-full">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button onClick={handleEditSave} className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BloodGroupComponent;
