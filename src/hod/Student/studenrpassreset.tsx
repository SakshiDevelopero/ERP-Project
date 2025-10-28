import { useState } from "react";
import { motion } from "framer-motion";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FaSearch, FaKey, FaEye, FaEyeSlash, FaCheck, FaTimes, FaEdit } from "react-icons/fa";
import { toast } from "sonner";

interface PasswordReset {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  role: string;
  email: string;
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

export default function HODStaffPassReset() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [selectedReset, setSelectedReset] = useState<PasswordReset | null>(null);
  const [roleFilter, setRoleFilter] = useState("all");
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [yearFilter, setYearFilter] = useState("all");
  const [semesterFilter, setSemesterFilter] = useState("all");
  const [passwordResetRequests, setPasswordResetRequests] = useState<PasswordReset[]>([
    {
      id: "1",
      staffId: "N04112100064",
      staffName: "Kaif",
      department: "computer science & design",
      role: "student",
      email: "email",
    },
    {
      id: "2",
      staffId: "N04112100065",
      staffName: "Tanmay",
      department: "computer science & design",
      role: "student",
      email: "email",
    },
  ]);

  const handleResetPassword = (id: string) => {
    setSelectedReset(passwordResetRequests.find((r) => r.id === id) || null);
    setShowResetDialog(true);
  };

  const handleGeneratePassword = () => {
    const length = 12;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setNewPassword(password);
    setConfirmPassword(password);
  };

  const handleApproveReset = () => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (selectedReset) {
      setPasswordResetRequests(
        passwordResetRequests.map((r) =>
          r.id === selectedReset.id
            ? {
                ...r,
                password: newPassword,
              }
            : r
        )
      );
      toast.success("Password reset approved successfully");
      setShowResetDialog(false);
      setShowPasswordDialog(false);
    }
  };

  const handleRejectReset = (id: string) => {
    setPasswordResetRequests(
      passwordResetRequests.map((r) =>
        r.id === id ? { ...r } : r
      )
    );
    toast.success("Password reset request rejected");
  };

  const handleEdit = (id: string) => {
    setSelectedReset(passwordResetRequests.find((r) => r.id === id) || null);
    setShowEditDialog(true);
  };

  const filteredRequests = passwordResetRequests.filter(
    (request) =>
      (request.staffName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.role.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (yearFilter === "all" || request.staffId.startsWith(yearFilter)) &&
      (semesterFilter === "all" || request.staffId.endsWith(semesterFilter))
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
          <h1 className="text-3xl font-bold text-[#800000] mb-2">Student Password Reset</h1>
          <p className="text-gray-700">Manage student password reset requests and approvals.</p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          className="bg-white rounded-lg shadow-lg p-6 border border-[#800000]/10"
          variants={itemVariants}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#800000]" />
              <input
                type="text"
                placeholder="Search student..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#800000]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#800000] bg-white"
              />
            </div>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="1">Year 1</SelectItem>
                <SelectItem value="2">Year 2</SelectItem>
                <SelectItem value="3">Year 3</SelectItem>
                <SelectItem value="4">Year 4</SelectItem>
              </SelectContent>
            </Select>
            <Select value={semesterFilter} onValueChange={setSemesterFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by Semester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Semesters</SelectItem>
                <SelectItem value="1">Semester 1</SelectItem>
                <SelectItem value="2">Semester 2</SelectItem>
                <SelectItem value="3">Semester 3</SelectItem>
                <SelectItem value="4">Semester 4</SelectItem>
                <SelectItem value="5">Semester 5</SelectItem>
                <SelectItem value="6">Semester 6</SelectItem>
                <SelectItem value="7">Semester 7</SelectItem>
                <SelectItem value="8">Semester 8</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Password Reset Requests Table */}
        <motion.div
          className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#800000]/10"
          variants={itemVariants}
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>{request.staffId}</TableCell>
                    <TableCell className="font-medium">{request.staffName}</TableCell>
                    <TableCell>{request.department}</TableCell>
                    <TableCell>{request.role}</TableCell>
                    <TableCell>{request.email}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleResetPassword(request.id)}
                        >
                          <FaKey className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(request.id)}
                        >
                          <FaEye className="h-4 w-4" />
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

      {/* Reset Password Dialog */}
      <Dialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
            <DialogDescription>
              Generate and set a new password for the student.
            </DialogDescription>
          </DialogHeader>
          {selectedReset && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Student ID</Label>
                  <Input value={selectedReset.staffId} readOnly />
                </div>
                <div>
                  <Label>Student Name</Label>
                  <p className="mt-1 font-medium">{selectedReset.staffName}</p>
                </div>
                <div>
                  <Label>Department</Label>
                  <p className="mt-1">{selectedReset.department}</p>
                </div>
                <div>
                  <Label>Role</Label>
                  <p className="mt-1">{selectedReset.role}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p className="mt-1">{selectedReset.email}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="new-password">New Password</Label>
                  <div className="relative">
                    <Input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FaEyeSlash className="h-4 w-4" />
                      ) : (
                        <FaEye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="confirm-password"
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FaEyeSlash className="h-4 w-4" />
                      ) : (
                        <FaEye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowResetDialog(false)}>
              Cancel
            </Button>
            <Button
              className="bg-[#800000] text-white hover:bg-[#600000]"
              onClick={handleApproveReset}
            >
              <FaCheck className="mr-2" />
              Password Reset
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>View Details</DialogTitle>
            <DialogDescription>
              Update the student's details.
            </DialogDescription>
          </DialogHeader>
          {selectedReset && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Student ID</Label>
                  <Input value={selectedReset.staffId} readOnly />
                </div>
                <div>
                  <Label>Student Name</Label>
                  <Input value={selectedReset.staffName} readOnly />
                </div>
                <div>
                  <Label>Department</Label>
                  <Input value={selectedReset.department} readOnly />
                </div>
                <div>
                  <Label>Role</Label>
                  <Input value={selectedReset.role} readOnly />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={selectedReset.email} readOnly />
                </div>
                <div>
                  <Label>Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={selectedReset.staffId}
                      readOnly
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FaEyeSlash className="h-4 w-4" />
                      ) : (
                        <FaEye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
