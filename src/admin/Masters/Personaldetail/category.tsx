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
import { Plus, Search, Eye, Pencil, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/BasicUI";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/BasicUI";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Category {
  name: string;
  shortName: string;
  printName: string;
  displayOrder: number;
  description: string;
  status: "active" | "inactive";
}

const initialCategories: Category[] = [
  {
    name: "General",
    shortName: "GEN",
    printName: "General",
    displayOrder: 1,
    description: "General Category",
    status: "active",
  },
  {
    name: "OBC",
    shortName: "OBC",
    printName: "OBC",
    displayOrder: 2,
    description: "Other Backward Class",
    status: "active",
  },
  {
    name: "SC",
    shortName: "SC",
    printName: "SC",
    displayOrder: 3,
    description: "Scheduled Caste",
    status: "active",
  },
];

const CategoryComponent: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [newCategory, setNewCategory] = useState<Partial<Category>>({
    name: "",
    shortName: "",
    printName: "",
    displayOrder: 1,
    description: "",
    status: "active",
  });

  const filteredCategories = categories.filter(category => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.printName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || category.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddModalOpen = () => {
    const nextDisplayOrder = categories.length > 0
      ? Math.max(...categories.map(cat => cat.displayOrder)) + 1
      : 1;
    setNewCategory({
      name: "",
      shortName: "",
      printName: "",
      displayOrder: nextDisplayOrder,
      description: "",
      status: "active",
    });
    setIsAddModalOpen(true);
  };

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.shortName && newCategory.printName) {
      const nextDisplayOrder = categories.length > 0
        ? Math.max(...categories.map(cat => cat.displayOrder)) + 1
        : 1;
      const category: Category = {
        name: newCategory.name,
        shortName: newCategory.shortName,
        printName: newCategory.printName,
        displayOrder: nextDisplayOrder,
        description: newCategory.description || "",
        status: newCategory.status || "active",
      };
      setCategories([...categories, category]);
      setNewCategory({
        name: "",
        shortName: "",
        printName: "",
        displayOrder: nextDisplayOrder + 1,
        description: "",
        status: "active",
      });
      setIsAddModalOpen(false);
    }
  };

  const handleEditCategory = () => {
    if (selectedCategory) {
      setCategories(categories.map(cat =>
        cat.name === selectedCategory.name ? selectedCategory : cat
      ));
      setIsEditModalOpen(false);
    }
  };

  const handleDeleteCategory = (name: string) => {
    setCategories(categories.filter(category => category.name !== name));
  };

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#800000] text-2xl font-semibold">Category Master</CardTitle>
              <CardDescription>Manage category information</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-64">
                <Input
                  placeholder="Search categories..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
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
              <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-[#800000] hover:bg-[#600000] text-white" onClick={handleAddModalOpen}>
                    <Plus className="h-4 w-4 mr-2" /> Add Category
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="text-[#800000]">Add New Category</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="Name">Full Name</Label>
                      <Input
                        id="Name"
                        value={newCategory.name}
                        onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="ShortName">Short Name</Label>
                      <Input
                        id="ShortName"
                        value={newCategory.shortName}
                        onChange={(e) => setNewCategory({ ...newCategory, shortName: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="PrintName">Print Name</Label>
                      <Input
                        id="PrintName"
                        value={newCategory.printName}
                        onChange={(e) => setNewCategory({ ...newCategory, printName: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="DisplayOrder">Display Order</Label>
                      <Input
                        id="DisplayOrder"
                        type="number"
                        value={newCategory.displayOrder}
                        onChange={(e) => setNewCategory({ ...newCategory, displayOrder: Number(e.target.value) })}
                        readOnly
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="Description">Description</Label>
                      <Input
                        id="Description"
                        value={newCategory.description}
                        onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="Status">Status</Label>
                      <Select
                        value={newCategory.status}
                        onValueChange={(value) => setNewCategory({ ...newCategory, status: value as "active" | "inactive" })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddModalOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
                    <Button onClick={handleAddCategory} className="bg-[#800000] hover:bg-[#600000] text-white">Add Category</Button>
                  </div>
                </DialogContent>
              </Dialog>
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
              {filteredCategories.map((category) => (
                <TableRow key={category.name}>
                  <TableCell>{category.name}</TableCell>
                  <TableCell>{category.shortName}</TableCell>
                  <TableCell>{category.printName}</TableCell>
                  <TableCell>{category.displayOrder}</TableCell>
                  <TableCell>{category.description}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        category.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {category.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {/* View Button */}
                      <Dialog open={isViewModalOpen && selectedCategory?.name === category.name} onOpenChange={setIsViewModalOpen}>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedCategory(category);
                              setIsViewModalOpen(true);
                            }}
                            className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="text-[#800000]">View Category</DialogTitle>
                          </DialogHeader>
                          {selectedCategory && (
                            <div className="grid gap-6 pt-4">
                              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                                <div className="space-y-4">
                                  <div>
                                    <h4 className="text-sm font-medium text-[#800000]">Full Name</h4>
                                    <p className="mt-1">{selectedCategory.name}</p>
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-medium text-[#800000]">Short Name</h4>
                                    <p className="mt-1">{selectedCategory.shortName}</p>
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-medium text-[#800000]">Print Name</h4>
                                    <p className="mt-1">{selectedCategory.printName}</p>
                                  </div>
                                </div>
                                <div className="space-y-4">
                                  <div>
                                    <h4 className="text-sm font-medium text-[#800000]">Display Order</h4>
                                    <p className="mt-1">{selectedCategory.displayOrder}</p>
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-medium text-[#800000]">Description</h4>
                                    <p className="mt-1">{selectedCategory.description}</p>
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-medium text-[#800000]">Status</h4>
                                    <span className={`mt-1 inline-block px-2 py-1 rounded-full text-xs ${selectedCategory.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{selectedCategory.status}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      {/* Edit Button */}
                      <Dialog open={isEditModalOpen && selectedCategory?.name === category.name} onOpenChange={setIsEditModalOpen}>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedCategory(category);
                              setIsEditModalOpen(true);
                            }}
                            className="h-7 px-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                          >
                            <Pencil className="h-3 w-3" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="text-[#800000]">Edit Category</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="Edit-Name">Full Name</Label>
                              <Input
                                id="Edit-Name"
                                value={selectedCategory?.name}
                                onChange={(e) => setSelectedCategory({ ...selectedCategory!, name: e.target.value })}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="Edit-ShortName">Short Name</Label>
                              <Input
                                id="Edit-ShortName"
                                value={selectedCategory?.shortName}
                                onChange={(e) => setSelectedCategory({ ...selectedCategory!, shortName: e.target.value })}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="Edit-PrintName">Print Name</Label>
                              <Input
                                id="Edit-PrintName"
                                value={selectedCategory?.printName}
                                onChange={(e) => setSelectedCategory({ ...selectedCategory!, printName: e.target.value })}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="Edit-DisplayOrder">Display Order</Label>
                              <Input
                                id="Edit-DisplayOrder"
                                type="number"
                                value={selectedCategory?.displayOrder}
                                onChange={(e) => setSelectedCategory({ ...selectedCategory!, displayOrder: Number(e.target.value) })}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="Edit-Description">Description</Label>
                              <Input
                                id="Edit-Description"
                                value={selectedCategory?.description}
                                onChange={(e) => setSelectedCategory({ ...selectedCategory!, description: e.target.value })}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="Edit-Status">Status</Label>
                              <Select
                                value={selectedCategory?.status}
                                onValueChange={(value) => setSelectedCategory({ ...selectedCategory!, status: value as "active" | "inactive" })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="active">Active</SelectItem>
                                  <SelectItem value="inactive">Inactive</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsEditModalOpen(false)} className="border-[#800000] text-[#800000]">Cancel</Button>
                            <Button onClick={handleEditCategory} className="bg-[#800000] hover:bg-[#600000] text-white">Save Changes</Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CategoryComponent;
export { initialCategories };
