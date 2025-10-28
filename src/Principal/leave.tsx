import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useState, useEffect } from "react";
import { Check, X, Clock, FileText, Calendar, User, Building } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface LeaveRequest {
  _id: string;
  staffId: string;
  staffName: string;
  role?: string;
  department: string;
  leaveType: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: string;
  currentStage: string;
  applicationDate: string;
  remarks?: string;
}

export default function Principalleaves() {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [remarks, setRemarks] = useState("");
  const { toast } = useToast();

  // Get user data from sessionStorage
  const userData = sessionStorage.getItem('userData');
  const user = userData ? JSON.parse(userData) : null;

  // Calculate duration in days
  const calculateDuration = (fromDate: string, toDate: string) => {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  // Get status badge variant and color
  const getStatusBadge = (status: string) => {
    if (status.includes('Approved')) {
      return { variant: "default", className: "bg-green-500 text-white" };
    } else if (status.includes('Rejected')) {
      return { variant: "destructive", className: "bg-red-500 text-white" };
    } else {
      return { variant: "secondary", className: "bg-yellow-500 text-white" };
    }
  };

  // Fetch leaves from backend for Principal
  const fetchPrincipalLeaves = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('authToken');
      
      if (!token) {
        console.error('Auth token not found in sessionStorage');
        toast({
          title: "Authentication Error",
          description: "Please login again to access leave management",
          variant: "destructive"
        });
        return;
      }
      
      const response = await fetch('/api/leaves/principal', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch leaves');
      }
      
      const data = await response.json();
      setLeaveRequests(data);
    } catch (error) {
      console.error('Error fetching leaves:', error);
      toast({
        title: "Error",
        description: "Failed to fetch leave requests",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrincipalLeaves();
  }, []);

  const handleApprove = async (id: string) => {
    try {
      const token = sessionStorage.getItem('authToken');
      
      if (!token) {
        toast({
          title: "Authentication Error",
          description: "Please login again to approve leave",
          variant: "destructive"
        });
        return;
      }
      
      const response = await fetch(`/api/leaves/${id}/status`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          status: 'Approved by Principal',
          currentStage: 'completed',
          remarks: remarks || 'Approved by Principal'
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to approve leave');
      }
      
      const updatedLeave = await response.json();
      
      // Log the approval action
      console.log(`[PRINCIPAL APPROVAL] ${new Date().toISOString()}`);
      console.log(`Leave ID: ${id}`);
      console.log(`Staff: ${updatedLeave.staffName} (${updatedLeave.staffId})`);
      console.log(`Department: ${updatedLeave.department}`);
      console.log(`Status: ${updatedLeave.status}`);
      console.log(`Remarks: ${remarks || 'Approved by Principal'}`);
      console.log('---');
      
      toast({
        title: "Success",
        description: "Leave request approved successfully",
      });
      
      setRemarks("");
      await fetchPrincipalLeaves();
    } catch (error) {
      console.error('Error approving leave:', error);
      toast({
        title: "Error",
        description: "Failed to approve leave request: " + error.message,
        variant: "destructive"
      });
    }
  };

  const handleReject = async (id: string) => {
    try {
      const token = sessionStorage.getItem('authToken');
      
      if (!token) {
        toast({
          title: "Authentication Error",
          description: "Please login again to reject leave",
          variant: "destructive"
        });
        return;
      }
      
      const response = await fetch(`/api/leaves/${id}/status`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          status: 'Rejected by Principal',
          currentStage: 'completed',
          remarks: remarks || 'Rejected by Principal'
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to reject leave');
      }
      
      const updatedLeave = await response.json();
      
      // Log the rejection action
      console.log(`[PRINCIPAL REJECTION] ${new Date().toISOString()}`);
      console.log(`Leave ID: ${id}`);
      console.log(`Staff: ${updatedLeave.staffName} (${updatedLeave.staffId})`);
      console.log(`Department: ${updatedLeave.department}`);
      console.log(`Status: ${updatedLeave.status}`);
      console.log(`Remarks: ${remarks || 'Rejected by Principal'}`);
      console.log('---');
      
      toast({
        title: "Success",
        description: "Leave request rejected successfully",
      });
      
      setRemarks("");
      await fetchPrincipalLeaves();
    } catch (error) {
      console.error('Error rejecting leave:', error);
      toast({
        title: "Error",
        description: "Failed to reject leave request: " + error.message,
        variant: "destructive"
      });
    }
  };

  const filteredRequests = leaveRequests.filter(request => {
    if (statusFilter === "all") return true;
    if (statusFilter === "pending") return request.status.includes('Pending');
    if (statusFilter === "approved") return request.status.includes('Approved');
    if (statusFilter === "rejected") return request.status.includes('Rejected');
    return true;
  });

  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-[#800000] flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            Principal Leave Management
          </CardTitle>
          <CardDescription>Review and manage forwarded leave requests from HODs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-4">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px] border-[#800000] focus:ring-[#800000]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#800000]"></div>
            </div>
          ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#800000]/5">
                <TableHead className="text-[#800000]">Staff ID</TableHead>
                <TableHead className="text-[#800000]">Staff Name</TableHead>
                <TableHead className="text-[#800000]">Role</TableHead>
                <TableHead className="text-[#800000]">Department</TableHead>
                <TableHead className="text-[#800000]">Duration</TableHead>
                <TableHead className="text-[#800000]">Application Date</TableHead>
                <TableHead className="text-[#800000]">Status</TableHead>
                <TableHead className="text-[#800000]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
                {filteredRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      No leave requests found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRequests.map((request) => {
                    const statusBadge = getStatusBadge(request.status);
                    const duration = calculateDuration(request.fromDate, request.toDate);
                    
                    return (
                      <TableRow key={request._id}>
                        <TableCell className="font-medium">{request.staffId}</TableCell>
                  <TableCell>{request.staffName}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-[#800000] text-[#800000]">
                            {request.role || 'Staff'}
                          </Badge>
                        </TableCell>
                  <TableCell>{request.department}</TableCell>
                  <TableCell>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium">
                              {formatDate(request.fromDate)} - {formatDate(request.toDate)}
                            </span>
                            <span className="text-xs text-gray-500">
                              {duration} day{duration > 1 ? 's' : ''}
                            </span>
                          </div>
                  </TableCell>
                        <TableCell>{formatDate(request.applicationDate)}</TableCell>
                  <TableCell>
                    <Badge
                            variant={statusBadge.variant as any}
                            className={`cursor-pointer hover:opacity-80 ${statusBadge.className}`}
                            onClick={() => {
                              if (request.status.includes('Pending')) {
                                setSelectedRequest(request);
                              }
                            }}
                    >
                            {request.status.includes('Pending') ? 'Pending' : 
                             request.status.includes('Approved') ? 'Approved' : 'Rejected'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedRequest(request)}
                            className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                          >
                            <FileText className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                                  <DialogTitle className="text-[#800000] flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Leave Request Details
                                  </DialogTitle>
                          </DialogHeader>
                                
                                <Tabs defaultValue="details" className="w-full">
                                  <TabsList className="grid w-full grid-cols-3">
                                    <TabsTrigger value="details">Details</TabsTrigger>
                                    <TabsTrigger value="timeline">Timeline</TabsTrigger>
                                    <TabsTrigger value="approval">Approval</TabsTrigger>
                                  </TabsList>
                                  
                                  <TabsContent value="details" className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                          <User className="h-4 w-4 text-[#800000]" />
                                          <span className="font-medium text-[#800000]">Staff Information</span>
                                        </div>
                                        <div className="pl-6 space-y-1">
                                          <p><span className="font-medium">Name:</span> {request.staffName}</p>
                                          <p><span className="font-medium">ID:</span> {request.staffId}</p>
                                          <p><span className="font-medium">Role:</span> {request.role || 'Staff'}</p>
                                        </div>
                                      </div>
                                      
                                      <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                          <Building className="h-4 w-4 text-[#800000]" />
                                          <span className="font-medium text-[#800000]">Department</span>
                            </div>
                                        <div className="pl-6">
                              <p>{request.department}</p>
                            </div>
                                      </div>
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-[#800000]" />
                                        <span className="font-medium text-[#800000]">Leave Details</span>
                                      </div>
                                      <div className="pl-6 space-y-2">
                                        <p><span className="font-medium">Type:</span> {request.leaveType}</p>
                                        <p><span className="font-medium">Duration:</span> {formatDate(request.fromDate)} - {formatDate(request.toDate)} ({duration} days)</p>
                                        <p><span className="font-medium">Reason:</span> {request.reason}</p>
                                        <p><span className="font-medium">Application Date:</span> {formatDate(request.applicationDate)}</p>
                                      </div>
                                    </div>
                                  </TabsContent>
                                  
                                  <TabsContent value="timeline" className="space-y-4">
                                    <div className="space-y-3">
                                      <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        <div>
                                          <p className="font-medium">Application Submitted</p>
                                          <p className="text-sm text-gray-500">{formatDate(request.applicationDate)}</p>
                                        </div>
                                      </div>
                                      
                                      <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <div>
                                          <p className="font-medium">Forwarded to Principal</p>
                                          <p className="text-sm text-gray-500">Pending approval</p>
                                        </div>
                            </div>
                                      
                                      {request.status.includes('Approved') && (
                                        <div className="flex items-center gap-3">
                                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <div>
                                            <p className="font-medium">Approved by Principal</p>
                                            <p className="text-sm text-gray-500">Leave approved</p>
                                          </div>
                            </div>
                                      )}
                                      
                                      {request.status.includes('Rejected') && (
                                        <div className="flex items-center gap-3">
                                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <div>
                                            <p className="font-medium">Rejected by Principal</p>
                                            <p className="text-sm text-gray-500">Leave rejected</p>
                            </div>
                          </div>
                                      )}
                                    </div>
                                  </TabsContent>
                                  
                                  <TabsContent value="approval" className="space-y-4">
                                    {request.status.includes('Pending') ? (
                                      <div className="space-y-4">
                                        <div>
                                          <label className="text-sm font-medium text-[#800000]">Remarks (Optional)</label>
                                          <Textarea
                                            placeholder="Add any remarks for approval/rejection..."
                                            value={remarks}
                                            onChange={(e) => setRemarks(e.target.value)}
                                            className="mt-1"
                                          />
                                        </div>
                                        
                                        <div className="flex gap-2">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button 
                                                className="bg-green-500 hover:bg-green-600 text-white"
                              >
                                                <Check className="h-4 w-4 mr-2" />
                                                Approve
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-[#800000]">Approve Leave Request</AlertDialogTitle>
                                <AlertDialogDescription>
                                                  Are you sure you want to approve this leave request for {request.staffName}?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                                  onClick={() => handleApprove(request._id)}
                                                  className="bg-green-500 hover:bg-green-600"
                                >
                                  Approve
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                              >
                                                <X className="h-4 w-4 mr-2" />
                                                Reject
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-[#800000]">Reject Leave Request</AlertDialogTitle>
                                <AlertDialogDescription>
                                                  Are you sure you want to reject this leave request for {request.staffName}?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                                  onClick={() => handleReject(request._id)}
                                                  className="bg-red-500 hover:bg-red-600"
                                >
                                  Reject
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="text-center py-4">
                                        <Badge
                                          variant={statusBadge.variant as any}
                                          className={statusBadge.className}
                                        >
                                          {request.status}
                                        </Badge>
                                        {request.remarks && (
                                          <p className="mt-2 text-sm text-gray-600">
                                            <span className="font-medium">Remarks:</span> {request.remarks}
                                          </p>
                                        )}
                                      </div>
                      )} 
                                  </TabsContent>
                                </Tabs>
                              </DialogContent>
                            </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
                    );
                  })
                )}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
