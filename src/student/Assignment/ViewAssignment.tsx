import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Eye, Star, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";

interface Submission {
  _id: string;
  assignmentId: {
    _id: string;
    title: string;
    subject: string;
    dueDate: string;
    status: string;
  };
  title: string;
  detail: string;
  submittedAt: string;
  status: string;
  aiMark?: number;
  staffMark?: number;
  remark?: string;
  rating?: number;
  files: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
  images: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
}

const StudentViewAssignment = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const viewedSubmission = submissions.find(s => s._id === selectedSubmission);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('authToken');
      const response = await fetch('/api/submissions/student', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setSubmissions(data.submissions);
      }
    } catch (error) {
      console.error('Error fetching submissions:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch submissions',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "complete":
      case "completed":
      case "graded": return "bg-green-500";
      case "pending": return "bg-yellow-500";
      case "late": return "bg-red-500";
      case "submitted": return "bg-blue-500";
      default: return "bg-yellow-500"; // Default to pending
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "complete":
      case "completed":
      case "graded": return "Complete";
      case "pending": return "Pending";
      case "late": return "Late";
      case "submitted": return "Submitted";
      default: return "Pending";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderStars = (rating: number | undefined) => {
    if (!rating) return "-";
    
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`h-4 w-4 ${i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} 
          />
        ))}
      </div>
    );
  };

  const handleDownload = (file: { filename: string; originalName: string; url: string }) => {
    // Create a temporary link to download the file
    const link = document.createElement('a');
            link.href = `${file.url}`;
    link.download = file.originalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold tracking-tight">View Assignments</h1>
      <p className="text-muted-foreground">Track your assignments and check feedback.</p>
      
      <Card className="shadow-lg transition-all hover:shadow-xl">
        <CardHeader className="bg-gradient-to-r from-[#800000]/90 to-[#800000]/70 text-white">
          <CardTitle>Assignment Submissions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Submitted At</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>AI Mark</TableHead>
                <TableHead>Staff Mark</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8">
                    <div className="flex items-center justify-center">
                      <Loader2 className="h-6 w-6 animate-spin mr-2" />
                      Loading submissions...
                    </div>
                  </TableCell>
                </TableRow>
              ) : submissions.length > 0 ? (
                submissions.map((submission) => (
                  <TableRow key={submission._id} className="hover:bg-gray-50 transition-colors">
                    <TableCell className="font-medium">
                      {submission.assignmentId?.subject || 'N/A'}
                    </TableCell>
                    <TableCell>{submission.assignmentId?.title || submission.title}</TableCell>
                    <TableCell>
                      {submission.assignmentId?.dueDate ? formatDate(submission.assignmentId.dueDate) : 'N/A'}
                    </TableCell>
                    <TableCell>{formatDate(submission.submittedAt)}</TableCell>
                    <TableCell>
                      <Badge
                        className={`${getStatusColor(submission.status)} text-white`}
                      >
                        {getStatusText(submission.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {submission.aiMark !== undefined ? submission.aiMark : '-'}
                    </TableCell>
                    <TableCell>
                      {submission.staffMark !== undefined ? submission.staffMark : '-'}
                    </TableCell>
                    <TableCell>
                      {renderStars(submission.rating)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => setSelectedSubmission(submission._id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {(submission.files.length > 0 || submission.images.length > 0) && (
                          <Button variant="outline" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                    No submissions found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!selectedSubmission} onOpenChange={(open) => !open && setSelectedSubmission(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {viewedSubmission?.assignmentId?.title || viewedSubmission?.title}
            </DialogTitle>
            <DialogDescription>
              {viewedSubmission?.assignmentId?.subject} - Due on {viewedSubmission?.assignmentId?.dueDate ? formatDate(viewedSubmission.assignmentId.dueDate) : 'N/A'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-1">Description</h4>
              <p className="text-sm">{viewedSubmission?.detail || 'No description provided'}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-1">Status</h4>
                <Badge className={`${getStatusColor(viewedSubmission?.status || "pending")} text-white`}>
                  {getStatusText(viewedSubmission?.status || "pending")}
                </Badge>
              </div>
              
              <div>
                <h4 className="font-semibold mb-1">Submitted On</h4>
                <p className="text-sm">{viewedSubmission?.submittedAt ? formatDate(viewedSubmission.submittedAt) : 'N/A'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-1">AI Mark</h4>
                <p className="text-sm">{viewedSubmission?.aiMark !== undefined ? viewedSubmission.aiMark : 'Not graded'}</p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-1">Staff Mark</h4>
                <p className="text-sm">{viewedSubmission?.staffMark !== undefined ? viewedSubmission.staffMark : 'Not graded'}</p>
              </div>
            </div>

            {viewedSubmission?.files && viewedSubmission.files.length > 0 && (
              <div>
                <h4 className="font-semibold mb-1">Submitted Files</h4>
                <div className="space-y-2">
                  {viewedSubmission.files.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-gray-100 p-2 rounded">
                      <span className="text-sm">{file.originalName}</span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownload(file)}
                      >
                        <Download className="h-4 w-4 mr-1" /> Download
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewedSubmission?.images && viewedSubmission.images.length > 0 && (
              <div>
                <h4 className="font-semibold mb-1">Submitted Images</h4>
                <div className="space-y-2">
                  {viewedSubmission.images.map((image, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-gray-100 p-2 rounded">
                      <span className="text-sm">{image.originalName}</span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownload(image)}
                      >
                        <Download className="h-4 w-4 mr-1" /> Download
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewedSubmission?.rating && (
              <div>
                <h4 className="font-semibold mb-1">Professor's Rating</h4>
                <div className="flex items-center">
                  {renderStars(viewedSubmission.rating)}
                  <span className="ml-2 text-sm">{viewedSubmission.rating}/5</span>
                </div>
              </div>
            )}

            {viewedSubmission?.remark && (
              <div>
                <h4 className="font-semibold mb-1">Professor's Remarks</h4>
                <div className="bg-gray-50 p-3 rounded border text-sm">
                  {viewedSubmission.remark}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentViewAssignment;
