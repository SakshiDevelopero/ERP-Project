import { useState } from "react";
import { motion } from "framer-motion";
import { Button, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FaSearch, FaUserPlus, FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "sonner";

interface Coordinator {
  id: string;
  name: string;
  department: string;
  role: string;
  status: "active" | "inactive";
  assignedDate: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function HODCoOrdinatorAllocate() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedCoordinator, setSelectedCoordinator] = useState<Coordinator | null>(null);
  const [coordinators, setCoordinators] = useState<Coordinator[]>([
    {
      id: "1",
      name: "Dr. John Smith",
      department: "Computer Science",
      role: "Department Coordinator",
      status: "active",
      assignedDate: "2024-01-15",
    },
    {
      id: "2",
      name: "Prof. Sarah Johnson",
      department: "Electrical Engineering",
      role: "Program Coordinator",
      status: "active",
      assignedDate: "2024-02-01",
    },
    {
      id: "3",
      name: "Dr. Michael Brown",
      department: "Mechanical Engineering",
      role: "Department Coordinator",
      status: "inactive",
      assignedDate: "2023-12-10",
    },
  ]);

  const handleAddCoordinator = (coordinator: Omit<Coordinator, "id">) => {
    const newCoordinator = {
      ...coordinator,
      id: Math.random().toString(36).substr(2, 9),
    };
    setCoordinators([...coordinators, newCoordinator]);
    setShowAddDialog(false);
    toast.success("Coordinator added successfully");
  };

  const handleEditCoordinator = (coordinator: Coordinator) => {
    setCoordinators(
      coordinators.map((c) => (c.id === coordinator.id ? coordinator : c))
    );
    setShowEditDialog(false);
    toast.success("Coordinator updated successfully");
  };

  const handleDeleteCoordinator = (id: string) => {
    setCoordinators(coordinators.filter((c) => c.id !== id));
    toast.success("Coordinator removed successfully");
  };

  const filteredCoordinators = coordinators.filter(
    (coordinator) =>
      coordinator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coordinator.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      coordinator.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Header */}
        <motion.div
          className="bg-white rounded-lg shadow-lg p-6 border border-[#800000]/10"
          variants={itemVariants}
        >
          <h1 className="text-3xl font-bold text-[#800000] mb-2">Coordinator Allocation</h1>
          <p className="text-gray-700">Manage and assign coordinators to different departments.</p>
        </motion.div>

        {/* Search and Add Button */}
        <motion.div
          className="bg-white rounded-lg shadow-lg p-6 border border-[#800000]/10"
          variants={itemVariants}
        >
          <div className="flex justify-between items-center">
            <div className="relative w-96">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#800000]" />
              <input
                type="text"
                placeholder="Search coordinators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#800000]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#800000] bg-white"
              />
            </div>
          </div>
        </motion.div>

        {/* Coordinators Table */}
        <motion.div
          className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#800000]/10"
          variants={itemVariants}
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCoordinators.map((coordinator) => (
                  <TableRow key={coordinator.id}>
                    <TableCell className="font-medium">{coordinator.name}</TableCell>
                    <TableCell>{coordinator.department}</TableCell>
                    <TableCell>{coordinator.role}</TableCell>
                    <TableCell>
                      <Badge
                        variant={coordinator.status === "active" ? "default" : "secondary"}
                      >
                        {coordinator.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{coordinator.assignedDate}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            toast.info(`Viewing coordinator: ${coordinator.name}`);
                          }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12s3.75-7.5 9.75-7.5 9.75 7.5 9.75 7.5-3.75 7.5-9.75 7.5S2.25 12 2.25 12z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedCoordinator(coordinator);
                            setShowEditDialog(true);
                          }}
                        >
                          <FaEdit className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Coordinator</DialogTitle>
            <DialogDescription>
              Update the coordinator's information.
            </DialogDescription>
          </DialogHeader>
          {selectedCoordinator && (
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const updatedCoordinator = {
                ...selectedCoordinator,
                name: formData.get('edit-name') as string,
                department: formData.get('edit-department') as string,
                role: formData.get('edit-role') as string,
                status: formData.get('edit-status') as "active" | "inactive",
              };
              handleEditCoordinator(updatedCoordinator);
            }}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-name">Name</Label>
                  <Input
                    id="edit-name"
                    name="edit-name"
                    defaultValue={selectedCoordinator.name}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-department">Department</Label>
                  <Select 
                    name="edit-department" 
                    defaultValue={selectedCoordinator.department}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                      <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-role">Role</Label>
                  <Select 
                    name="edit-role" 
                    defaultValue={selectedCoordinator.role}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Department Coordinator">Department Coordinator</SelectItem>
                      <SelectItem value="Program Coordinator"></SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select 
                    name="edit-status" 
                    defaultValue={selectedCoordinator.status}
                    required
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
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={() => setShowEditDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-[#800000] text-white hover:bg-[#600000]"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
