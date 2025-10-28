import { useState } from "react";
import { motion } from "framer-motion";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FaSearch, FaEye, FaDownload, FaFilter } from "react-icons/fa";
import { toast } from "sonner";

interface Feedback {
  id: string;
  staffName: string;
  department: string;
  feedbackType: "performance" | "behavior" | "suggestion";
  rating: number;
  comment: string;
  date: string;
  status: "pending" | "reviewed" | "addressed";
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

export default function HODStaffFeedback() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [feedbackType, setFeedbackType] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    {
      id: "1",
      staffName: "Dr. John Smith",
      department: "Computer Science",
      feedbackType: "performance",
      rating: 4,
      comment: "Excellent teaching methodology and student engagement",
      date: "2024-03-15",
      status: "reviewed",
    },
    {
      id: "2",
      staffName: "Prof. Sarah Johnson",
      department: "Electrical Engineering",
      feedbackType: "suggestion",
      rating: 5,
      comment: "Suggestion for improving lab facilities",
      date: "2024-03-10",
      status: "pending",
    },
    {
      id: "3",
      staffName: "Dr. Michael Brown",
      department: "Mechanical Engineering",
      feedbackType: "behavior",
      rating: 3,
      comment: "Need improvement in communication with students",
      date: "2024-03-05",
      status: "addressed",
    },
  ]);

  const handleViewFeedback = (feedback: Feedback) => {
    setSelectedFeedback(feedback);
    setShowViewDialog(true);
  };

  const handleUpdateStatus = (id: string, newStatus: Feedback["status"]) => {
    // Find the current feedback
    const feedback = feedbacks.find(f => f.id === id);
    
    // Check if trying to set "reviewed" or "addressed" status back to "pending"
    if ((feedback?.status === "reviewed" || feedback?.status === "addressed") && newStatus === "pending") {
      toast.error(`A ${feedback?.status} feedback cannot be set back to pending`);
      return;
    }
    
    // Check if trying to set "addressed" status back to "reviewed"
    if (feedback?.status === "addressed" && newStatus === "reviewed") {
      toast.error("An addressed feedback cannot be set back to reviewed");
      return;
    }
    
    setFeedbacks(
      feedbacks.map((f) =>
        f.id === id ? { ...f, status: newStatus } : f
      )
    );
    toast.success("Feedback status updated successfully");
  };

  const handleExportReport = () => {
    let csv = 'Staff Name,Department,Feedback Type,Rating,Date,Status,Comment\n';
    filteredFeedbacks.forEach(feedback => {
      const escapedComment = feedback.comment.replace(/"/g, '""');
      csv += `"${feedback.staffName}","${feedback.department}","${feedback.feedbackType}",`;
      csv += `${feedback.rating},"${feedback.date}","${feedback.status}","${escapedComment}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `staff_feedback_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Report exported successfully");
  };

  const filteredFeedbacks = feedbacks.filter(
    (feedback) =>
      (feedback.staffName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        feedback.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        feedback.comment.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (feedbackType === "all" || feedback.feedbackType === feedbackType) &&
      (status === "all" || feedback.status === status)
  );

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return "text-green-600";
    if (rating >= 3) return "text-yellow-600";
    return "text-red-600";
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
          <h1 className="text-3xl font-bold text-[#800000] mb-2">Staff Feedback</h1>
          <p className="text-gray-700">View and manage staff feedback and performance reviews.</p>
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
                placeholder="Search feedback..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#800000]/30 rounded-md focus:outline-none focus:ring-2 focus:ring-[#800000] bg-white"
              />
            </div>
            <Select value={feedbackType} onValueChange={setFeedbackType}>
              <SelectTrigger>
                <SelectValue placeholder="Feedback Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="behavior">Behavior</SelectItem>
                <SelectItem value="suggestion">Suggestion</SelectItem>
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="reviewed">Reviewed</SelectItem>
                <SelectItem value="addressed">Addressed</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              className="bg-[#800000] text-white hover:bg-[#600000]"
              onClick={handleExportReport}
            >
              <FaDownload className="mr-2" />
              Export Report
            </Button>
          </div>
        </motion.div>

        {/* Feedback Table */}
        <motion.div
          className="bg-white rounded-lg shadow-lg overflow-hidden border border-[#800000]/10"
          variants={itemVariants}
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFeedbacks.map((feedback) => (
                  <TableRow key={feedback.id}>
                    <TableCell className="font-medium">{feedback.staffName}</TableCell>
                    <TableCell>{feedback.department}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          feedback.feedbackType === "performance"
                            ? "default"
                            : feedback.feedbackType === "behavior"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {feedback.feedbackType}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className={`font-semibold ${getRatingColor(feedback.rating)}`}>
                        {feedback.rating}/5
                      </span>
                    </TableCell>
                    <TableCell>{feedback.date}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          feedback.status === "pending"
                            ? "default"
                            : feedback.status === "reviewed"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {feedback.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewFeedback(feedback)}
                        >
                          <FaEye className="h-4 w-4" />
                        </Button>
                        <Select
                          value={feedback.status}
                          onValueChange={(value: Feedback["status"]) =>
                            handleUpdateStatus(feedback.id, value)
                          }
                        >
                          <SelectTrigger className="w-[130px]">
                            <SelectValue placeholder="Update Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem 
                              value="pending" 
                              disabled={feedback.status === "reviewed" || feedback.status === "addressed"}
                            >
                              Pending
                            </SelectItem>
                            <SelectItem 
                              value="reviewed"
                              disabled={feedback.status === "addressed"}
                            >
                              Reviewed
                            </SelectItem>
                            <SelectItem value="addressed">Addressed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </motion.div>

      {/* View Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Feedback Details</DialogTitle>
            <DialogDescription>
              View detailed feedback information
            </DialogDescription>
          </DialogHeader>
          {selectedFeedback && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Staff Name</Label>
                  <p className="mt-1 font-medium">{selectedFeedback.staffName}</p>
                </div>
                <div>
                  <Label>Department</Label>
                  <p className="mt-1">{selectedFeedback.department}</p>
                </div>
                <div>
                  <Label>Feedback Type</Label>
                  <p className="mt-1">
                    <Badge
                      variant={
                        selectedFeedback.feedbackType === "performance"
                          ? "default"
                          : selectedFeedback.feedbackType === "behavior"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {selectedFeedback.feedbackType}
                    </Badge>
                  </p>
                </div>
                <div>
                  <Label>Rating</Label>
                  <p className={`mt-1 font-semibold ${getRatingColor(selectedFeedback.rating)}`}>
                    {selectedFeedback.rating}/5
                  </p>
                </div>
                <div>
                  <Label>Date</Label>
                  <p className="mt-1">{selectedFeedback.date}</p>
                </div>
                <div>
                  <Label>Status</Label>
                  <p className="mt-1">
                    <Badge
                      variant={
                        selectedFeedback.status === "pending"
                          ? "default"
                          : selectedFeedback.status === "reviewed"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {selectedFeedback.status}
                    </Badge>
                  </p>
                </div>
              </div>
              <div>
                <Label>Comment</Label>
                <p className="mt-1 text-gray-700">{selectedFeedback.comment}</p>
              </div>
            </div>
          )}
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setShowViewDialog(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
