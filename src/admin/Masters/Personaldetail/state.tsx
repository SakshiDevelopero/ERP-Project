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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface State {
  fullName: string;
  shortName: string;
  printName: string;
  displayOrder: number;
  description: string;
  status: "active" | "inactive";
}

const initialStates: State[] = [
  { fullName: "Maharashtra", shortName: "MH", printName: "Maharashtra", displayOrder: 1, description: "State in India", status: "active" },
  { fullName: "Gujarat", shortName: "GJ", printName: "Gujarat", displayOrder: 2, description: "State in India", status: "active" },
  { fullName: "Karnataka", shortName: "KA", printName: "Karnataka", displayOrder: 3, description: "State in India", status: "active" },
];

const emptyState: Omit<State, "id"> = {
  fullName: "",
  shortName: "",
  printName: "",
  displayOrder: 0,
  description: "",
  status: "active",
};

const StateComponent: React.FC = () => {
  const [states, setStates] = useState<State[]>(initialStates);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addForm, setAddForm] = useState<Omit<State, "id">>(emptyState);
  const [editForm, setEditForm] = useState<Omit<State, "id">>(emptyState);

  // Filter states based on search query
  const filteredStates = states.filter(state => {
    const matchesSearch =
      state.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      state.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      state.printName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      state.displayOrder.toString().includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || state.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Add dialog handlers
  const handleAddOpen = () => {
    const nextDisplayOrder = states.length > 0 
      ? Math.max(...states.map(state => state.displayOrder)) + 1 
      : 1;
    setAddForm({ ...emptyState, displayOrder: nextDisplayOrder });
    setIsAddOpen(true);
  };
  const handleAddChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAddForm({ ...addForm, [e.target.id]: e.target.value });
  };
  const handleAddStatusChange = (value: string) => {
    setAddForm({ ...addForm, status: value as "active" | "inactive" });
  };
  const handleAddSave = () => {
    setStates([
      ...states,
      { ...addForm, displayOrder: Number(addForm.displayOrder) },
    ]);
    setIsAddOpen(false);
  };

  // Edit dialog handlers
  const handleEdit = (state: State) => {
    setSelectedState(state);
    setEditForm({ ...state });
    setIsEditOpen(true);
  };
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditForm({ ...editForm, [e.target.id]: e.target.value });
  };
  const handleEditStatusChange = (value: string) => {
    setEditForm({ ...editForm, status: value as "active" | "inactive" });
  };
  const handleEditSave = () => {
    setStates(states.map(s => s.printName === selectedState?.printName ? { ...editForm, displayOrder: Number(editForm.displayOrder) } : s));
    setIsEditOpen(false);
  };

  // View dialog
  const handleView = (state: State) => {
    setSelectedState(state);
    setIsViewOpen(true);
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000]">State Master</CardTitle>
              <CardDescription>Manage state information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search states..."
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
              <Button onClick={handleAddOpen} className="bg-[#800000] hover:bg-[#600000]">
                <Plus className="mr-2 h-4 w-4" />
                Add State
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
                  <TableHead>Display Order</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStates.map((state, index) => (
                  <TableRow key={index}>
                    <TableCell>{state.fullName}</TableCell>
                    <TableCell>{state.shortName}</TableCell>
                    <TableCell>{state.printName}</TableCell>
                    <TableCell>{state.displayOrder}</TableCell>
                    <TableCell>{state.description}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          state.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {state.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white" onClick={() => handleView(state)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white" onClick={() => handleEdit(state)}>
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">Add State</DialogTitle>
            <DialogDescription>Enter details for the new state</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fullName" className="text-right">Full Name</Label>
              <Input id="fullName" value={addForm.fullName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="shortName" className="text-right">Short Name</Label>
              <Input id="shortName" value={addForm.shortName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="printName" className="text-right">Print Name</Label>
              <Input id="printName" value={addForm.printName} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
              <Input id="displayOrder" type="number" value={addForm.displayOrder} onChange={handleAddChange} className="col-span-3" readOnly />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">Description</Label>
              <Input id="description" value={addForm.description} onChange={handleAddChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">Status</Label>
              <Select onValueChange={handleAddStatusChange} defaultValue={addForm.status}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
            <Button onClick={handleAddSave} className="bg-[#800000] hover:bg-[#600000] text-white">Add</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#800000]">State Details</DialogTitle>
          </DialogHeader>
          {selectedState && (
            <div className="grid gap-6 pt-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                    <p className="mt-1">{selectedState.fullName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                    <p className="mt-1">{selectedState.shortName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                    <p className="mt-1">{selectedState.printName}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                    <p className="mt-1">{selectedState.displayOrder}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                    <p className="mt-1">{selectedState.description}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedState.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedState.status}</span>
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
            <DialogTitle className="text-[#800000]">Edit State</DialogTitle>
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

export default StateComponent;

export { initialStates };
