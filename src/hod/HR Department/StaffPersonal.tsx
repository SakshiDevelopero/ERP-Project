import { useState } from "react";
import { motion } from "framer-motion";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FaSearch, FaUser, FaEdit, FaDownload, FaPhone, FaEnvelope, FaMapMarkerAlt, FaGraduationCap, FaBriefcase } from "react-icons/fa";
import { toast } from "sonner";

interface StaffMember {
  id: string;
  name: string;
  department: string;
  designation: string;
  email: string;
  phone: string;
  address: string;
  joiningDate: string;
  qualification: string;
  experience: string;
  status: "active" | "on_leave" | "inactive";
  profileImage?: string;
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

export default function HODStaffPersonal() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [department, setDepartment] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  
  // Add these state variables to track form field values
  const [editDepartment, setEditDepartment] = useState<string>("");
  const [editStatus, setEditStatus] = useState<string>("");

  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
    {
      id: "1",
      name: "Dr. John Smith",
      department: "Computer Science",
      designation: "Professor",
      email: "john.smith@example.com",
      phone: "+1 234-567-8901",
      address: "123 University Ave, City",
      joiningDate: "2020-01-15",
      qualification: "Ph.D. in Computer Science",
      experience: "15 years",
      status: "active",
    },
    {
      id: "2",
      name: "Prof. Sarah Johnson",
      department: "Electrical Engineering",
      designation: "Associate Professor",
      email: "sarah.johnson@example.com",
      phone: "+1 234-567-8902",
      address: "456 College St, City",
      joiningDate: "2018-06-01",
      qualification: "Ph.D. in Electrical Engineering",
      experience: "12 years",
      status: "on_leave",
    },
    {
      id: "3",
      name: "Dr. Michael Brown",
      department: "Mechanical Engineering",
      designation: "Assistant Professor",
      email: "michael.brown@example.com",
      phone: "+1 234-567-8903",
      address: "789 Campus Rd, City",
      joiningDate: "2022-03-10",
      qualification: "Ph.D. in Mechanical Engineering",
      experience: "8 years",
      status: "active",
    },
  ]);

  const handleEditStaff = (staff: StaffMember) => {
    setSelectedStaff(staff);
    // Initialize the edit state values when opening the dialog
    setEditDepartment(staff.department);
    setEditStatus(staff.status);
    setShowEditDialog(true);
  };

  const handleUpdateStaff = (updatedStaff: StaffMember) => {
    setStaffMembers(
      staffMembers.map((s) => (s.id === updatedStaff.id ? updatedStaff : s))
    );
    setShowEditDialog(false);
    toast.success("Staff information updated successfully");
  };

  const handleSaveChanges = (event: React.FormEvent) => {
    event.preventDefault();
    
    try {
      if (!selectedStaff) {
        toast.error("No staff selected for editing");
        return;
      }
      
      // Get form elements
      const form = event.target as HTMLFormElement;
      
      // Log form values for debugging
      console.log("Form values:", {
        name: (form.elements.namedItem('name') as HTMLInputElement)?.value,
        email: (form.elements.namedItem('email') as HTMLInputElement)?.value,
        department: editDepartment,
        status: editStatus
      });
      
      // Create updated staff object with null checks
      const updatedStaff: StaffMember = {
        ...selectedStaff,
        name: (form.elements.namedItem('name') as HTMLInputElement)?.value || selectedStaff.name,
        email: (form.elements.namedItem('email') as HTMLInputElement)?.value || selectedStaff.email,
        phone: (form.elements.namedItem('phone') as HTMLInputElement)?.value || selectedStaff.phone,
        address: (form.elements.namedItem('address') as HTMLInputElement)?.value || selectedStaff.address,
        department: editDepartment as StaffMember['department'],
        designation: (form.elements.namedItem('designation') as HTMLInputElement)?.value || selectedStaff.designation,
        qualification: (form.elements.namedItem('qualification') as HTMLInputElement)?.value || selectedStaff.qualification,
        experience: (form.elements.namedItem('experience') as HTMLInputElement)?.value || selectedStaff.experience,
        joiningDate: (form.elements.namedItem('joining-date') as HTMLInputElement)?.value || selectedStaff.joiningDate,
        status: editStatus as StaffMember['status'],
      };
      
      // Call the update function
      handleUpdateStaff(updatedStaff);
    } catch (error) {
      console.error("Error saving staff changes:", error);
      toast.error("Failed to save changes. Please try again.");
    }
  };

  const filteredStaff = staffMembers.filter(
    (staff) =>
      (staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        staff.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        staff.email.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (department === "all" || staff.department === department) &&
      (status === "all" || staff.status === status)
  );

  const handleExportStaffList = () => {
    // Create CSV header
    let csv = 'Name,Department,Designation,Email,Phone,Address,Joining Date,Qualification,Experience,Status\n';
    
    // Add data rows from filtered staff
    filteredStaff.forEach(staff => {
      // Escape quotes in text fields to avoid CSV format issues
      const escapedAddress = staff.address.replace(/"/g, '""');
      const escapedQualification = staff.qualification.replace(/"/g, '""');
      
      csv += `"${staff.name}","${staff.department}","${staff.designation}","${staff.email}",`;
      csv += `"${staff.phone}","${escapedAddress}","${staff.joiningDate}","${escapedQualification}",`;
      csv += `"${staff.experience}","${staff.status.replace('_', ' ')}"\n`;
    });
    
    // Create a blob and download link
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // Set up download
    link.setAttribute('href', url);
    link.setAttribute('download', `staff_list_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    // Append to document, click and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Staff list exported successfully");
  };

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
          <h1 className="text-3xl font-bold text-[#800000] mb-2">Staff Personal Information</h1>
          <p className="text-gray-700">View and manage staff personal details and profiles.</p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          className="bg-white rounded-lg shadow-lg p-6 border border-[#800000]/10"
          variants={itemVariants}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#800000]" />
              <input
                type="text"
                placeholder="Search staff..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#800000]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#800000] bg-white"
              />
            </div>
            <Select value={department} onValueChange={setDepartment}>
              <SelectTrigger>
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="Computer Science">Computer Science</SelectItem>
                <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on_leave">On Leave</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              className="bg-[#800000] text-white hover:bg-[#600000]"
              onClick={handleExportStaffList}
            >
              <FaDownload className="mr-2" />
              Export Staff List
            </Button>
          </div>
        </motion.div>

        {/* Staff List */}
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
                  <TableHead>Designation</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Joining Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStaff.map((staff) => (
                  <TableRow key={staff.id}>
                    <TableCell className="font-medium">{staff.name}</TableCell>
                    <TableCell>{staff.department}</TableCell>
                    <TableCell>{staff.designation}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-sm">{staff.email}</p>
                        <p className="text-sm text-gray-500">{staff.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>{staff.joiningDate}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          staff.status === "active"
                            ? "default"
                            : staff.status === "on_leave"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {staff.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditStaff(staff)}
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
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit Staff Information</DialogTitle>
            <DialogDescription>
              Update staff personal and professional details.
            </DialogDescription>
          </DialogHeader>
          {selectedStaff && (
            <form onSubmit={handleSaveChanges}>
              <Tabs defaultValue="personal">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="personal">Personal Information</TabsTrigger>
                  <TabsTrigger value="professional">Professional Details</TabsTrigger>
                </TabsList>
                <TabsContent value="personal" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" name="name" defaultValue={selectedStaff.name} />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" defaultValue={selectedStaff.email} />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" name="phone" defaultValue={selectedStaff.phone} />
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" name="address" defaultValue={selectedStaff.address} />
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="professional" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="department">Department</Label>
                      <Select 
                        value={editDepartment} 
                        onValueChange={setEditDepartment} 
                        name="department"
                      >
                        <SelectTrigger id="department">
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                          <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="designation">Designation</Label>
                      <Input id="designation" name="designation" defaultValue={selectedStaff.designation} />
                    </div>
                    <div>
                      <Label htmlFor="qualification">Qualification</Label>
                      <Input id="qualification" name="qualification" defaultValue={selectedStaff.qualification} />
                    </div>
                    <div>
                      <Label htmlFor="experience">Experience</Label>
                      <Input id="experience" name="experience" defaultValue={selectedStaff.experience} />
                    </div>
                    <div>
                      <Label htmlFor="joining-date">Joining Date</Label>
                      <Input type="date" id="joining-date" name="joining-date" defaultValue={selectedStaff.joiningDate} />
                    </div>
                    <div>
                      <Label htmlFor="status">Status</Label>
                      <Select 
                        value={editStatus} 
                        onValueChange={setEditStatus} 
                        name="status"
                      >
                        <SelectTrigger id="status">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="on_leave">On Leave</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" type="button" onClick={() => setShowEditDialog(false)}>
                  Cancel
                </Button>
                <Button
                  className="bg-[#800000] text-white hover:bg-[#600000]"
                  type="submit"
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