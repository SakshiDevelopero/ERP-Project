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

interface MaritalStatus {
  fullName: string;
  shortName: string;
  printName: string;
  displayOrder: number;
  description: string;
  status: "active" | "inactive";
}

const initialMaritalStatuses: MaritalStatus[] = [
  { fullName: "Single", shortName: "S", printName: "Single", displayOrder: 1, description: "Unmarried", status: "active" },
  { fullName: "Married", shortName: "M", printName: "Married", displayOrder: 2, description: "Has spouse", status: "active" },
  { fullName: "Divorced", shortName: "D", printName: "Divorced", displayOrder: 3, description: "Separated", status: "active" },
  { fullName: "Widowed", shortName: "W", printName: "Widowed", displayOrder: 4, description: "Has spouse", status: "active" },
];

const emptyMaritalStatus: MaritalStatus = {
  fullName: "",
  shortName: "",
  printName: "", 
  displayOrder: 1,
  description: "",
  status: "active"
};

const MaritalStatusComponent: React.FC = () => {
  const [maritalStatuses, setMaritalStatuses] = useState<MaritalStatus[]>(initialMaritalStatuses);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedStatus, setSelectedStatus] = useState<MaritalStatus | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addForm, setAddForm] = useState<Omit<MaritalStatus, "id">>(emptyMaritalStatus);
  const [editForm, setEditForm] = useState<Omit<MaritalStatus, "id">>(emptyMaritalStatus);

  // Filter list
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  

  // Add
  const handleAddOpen = () => {
    const nextDisplayOrder = maritalStatuses.length > 0
      ? Math.max(...maritalStatuses.map(m => m.displayOrder)) + 1
      : 1;
    setAddForm({ ...emptyMaritalStatus, displayOrder: nextDisplayOrder });
    setIsAddOpen(true);
  };
  const handleAddChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAddForm({ ...addForm, [e.target.id]: e.target.value });
  };
  const handleAddSave = () => {
    const newEntry = {
      ...addForm,
      displayOrder: Number(addForm.displayOrder),
    };
    setMaritalStatuses([...maritalStatuses, newEntry]);
    setIsAddOpen(false);
  };

  // Edit
  const handleEdit = (status: MaritalStatus) => {
    setSelectedStatus(status);
    setEditForm({ ...status });
    setIsEditOpen(true);
  };
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditForm({ ...editForm, [e.target.id]: e.target.value });
  };
  const handleEditSave = () => {
    setMaritalStatuses(maritalStatuses.map((b) =>
      b.printName === selectedStatus?.printName
        ? { ...editForm, displayOrder: Number(editForm.displayOrder) }
        : b
    ));
    setIsEditOpen(false);
  };

  // View
  const handleView = (status: MaritalStatus) => {
    setSelectedStatus(status);
    setIsViewOpen(true);
  };

  const filteredStatuses = maritalStatuses.filter(status => {
    const matchesSearch =
      status.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      status.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      status.printName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || status.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6  min-h-screen">
      <Card className="border shadow-md">
        <CardHeader className=" text-red-700 rounded-t-md">
          <div className="flex items-center justify-between gap-4">
            <div>
              <CardTitle className="text-[#800000]">Marital Status Master</CardTitle>
              <CardDescription className="text-gray-700 text-sm">
                Manage and search marital status types
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-64 pl-10 text-black"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#800000]" />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px] text-black">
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
                Add Marital Status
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
              {filteredStatuses.length > 0 ? (
                filteredStatuses.map((status) => (
                  <TableRow key={status.printName}>
                    <TableCell>{status.fullName}</TableCell>
                    <TableCell>{status.shortName}</TableCell>
                    <TableCell>{status.printName}</TableCell>
                    <TableCell>{status.displayOrder}</TableCell>
                    <TableCell>{status.description}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          status.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {status.status}
                      </span>
                    </TableCell>
                    <TableCell className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleView(status)}
                        className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(status)}
                        className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center italic text-gray-400">
                    No matching records found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Reusable Dialogs */}
      <FormDialog
        open={isAddOpen}
        title="Add Marital Status"
        form={addForm}
        onChange={handleAddChange}
        onClose={() => setIsAddOpen(false)}
        onSave={handleAddSave}
      />
      <FormDialog
        open={isEditOpen}
        title="Edit Marital Status"
        form={editForm}
        onChange={handleEditChange}
        onClose={() => setIsEditOpen(false)}
        onSave={handleEditSave}
      />
      <ViewDialog open={isViewOpen} onClose={() => setIsViewOpen(false)} status={selectedStatus} />
    </div>
  );
};

const FormDialog = ({
  open,
  title,
  form,
  onChange,
  onClose,
  onSave,
}: {
  open: boolean;
  title: string;
  form: Omit<MaritalStatus, "id">;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onClose: () => void;
  onSave: () => void;
}) => (
  <Dialog open={open} onOpenChange={onClose}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle className="text-[#800000]">{title}</DialogTitle>
        <DialogDescription >Fill out the form below.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        {["fullName", "shortName", "printName", "description"].map((field) => (
          <div key={field} className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor={field} className="text-right capitalize">{field.replace(/([A-Z])/g, " $1")}</Label>
            <Input id={field} value={(form as any)[field]} onChange={onChange} className="col-span-3" />
          </div>
        ))}
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="displayOrder" className="text-right">Display Order</Label>
          <Input
            id="displayOrder"
            type="number"
            value={form.displayOrder}
            onChange={onChange}
            className="col-span-3"
            readOnly
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="status" className="text-right">Status</Label>
          <select
            id="status"
            value={form.status}
            onChange={onChange}
            className="col-span-3 h-10 border rounded-md px-3"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onClose} className="border-[#800000] text-[#800000]">Cancel</Button>
        <Button className="bg-[#800000] hover:bg-[#600000] text-white" onClick={onSave}>Save</Button>
      </div>
    </DialogContent>
  </Dialog>
);

const ViewDialog = ({
  open,
  onClose,
  status,
}: {
  open: boolean;
  onClose: () => void;
  status: MaritalStatus | null;
}) => (
  <Dialog open={open} onOpenChange={onClose}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle className="text-[#800000]">View Marital Status</DialogTitle>
        <DialogDescription>Details</DialogDescription>
      </DialogHeader>
      {status && (
        <div className="grid gap-6 pt-4">
          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                <p className="mt-1">{status.fullName}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                <p className="mt-1">{status.shortName}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                <p className="mt-1">{status.printName}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                <p className="mt-1">{status.displayOrder}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                <p className="mt-1">{status.description}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${status.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{status.status}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </DialogContent>
  </Dialog>
);

export default MaritalStatusComponent;
