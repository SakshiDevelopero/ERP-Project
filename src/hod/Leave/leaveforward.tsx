import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Label } from "@/components/ui/BasicUI";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { FileText, Forward, CheckCircle, XCircle, Clock, Trash2, Plus, RefreshCw, Download, AlertTriangle, Info, Calendar, User, Building, FileText as FileTextIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

interface LeaveApplication {
  _id: string;
  staffId: string;
  staffName: string;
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

interface LeaveBalance {
  casual: { used: number; total: number };
  sick: { used: number; total: number };
  earned: { used: number; total: number };
  special: { used: number; total: number };
}

const HODLeaveForward = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState<LeaveApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLeave, setSelectedLeave] = useState<LeaveApplication | null>(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [isForwardDialogOpen, setIsForwardDialogOpen] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [forwardRemarks, setForwardRemarks] = useState("");
  const [leaveBalance, setLeaveBalance] = useState<LeaveBalance | null>(null);
  const [activeTab, setActiveTab] = useState("details");

  // Fetch leaves from backend
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('authToken');
      
      if (!token) {
        toast.error("Authentication token not found. Please login again.");
        return;
      }

      const response = await fetch('/api/leaves?currentStage=hod&status=Pending at HOD', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setLeaves(data);
    } catch (error) {
      console.error('Error fetching leaves:', error);
      toast.error("Failed to fetch leave applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleViewDetails = async (leave: LeaveApplication) => {
    setSelectedLeave(leave);
    setIsDetailsDialogOpen(true);
    setActiveTab("details");
    
    // Fetch leave balance for the staff member
    await fetchLeaveBalance(leave.staffId);
  };

  const fetchLeaveBalance = async (staffId: string) => {
    try {
      const token = sessionStorage.getItem('authToken');
      if (!token) return;

      const response = await fetch(`/api/leaves?staffId=${staffId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const leaves = await response.json();
        const balance = {
          casual: { used: 0, total: 12 },
          sick: { used: 0, total: 10 },
          earned: { used: 0, total: 30 },
          special: { used: 0, total: 15 }
        };

        leaves.forEach((leave: any) => {
          if (leave.status === 'Approved by Principal') {
            const leaveType = leave.leaveType.toLowerCase().replace(/\s+/g, '');
            const days = Math.ceil(
              (new Date(leave.toDate).getTime() - new Date(leave.fromDate).getTime()) / 
              (1000 * 60 * 60 * 24)
            ) + 1;
            
            if (leaveType in balance) {
              (balance as any)[leaveType].used += days;
            }
          }
        });

        setLeaveBalance(balance);
      }
    } catch (error) {
      console.error('Error fetching leave balance:', error);
    }
  };

  const handleForwardClick = () => {
    if (!remarks.trim()) {
      toast.error("Please add remarks before forwarding");
      return;
    }
    setIsForwardDialogOpen(true);
  };

  const handleExportLeaves = async () => {
    try {
      const token = sessionStorage.getItem('authToken');
      
      if (!token) {
        toast.error("Authentication token not found. Please login again.");
        return;
      }

      const userData = JSON.parse(sessionStorage.getItem('userData') || '{}');
      const department = userData.department;
      
      const response = await fetch(`/api/leaves/export?department=${encodeURIComponent(department)}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `leaves_export_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success("Leave data exported successfully!");
    } catch (error) {
      console.error('Error exporting leaves:', error);
      toast.error("Failed to export leave data");
    }
  };

  const handleForwardSubmit = async () => {
    if (!forwardRemarks.trim()) {
      toast.error("Please add forwarding remarks");
      return;
    }
    if (selectedLeave) {
      try {
        const token = sessionStorage.getItem('authToken');
        
        if (!token) {
          toast.error("Authentication token not found. Please login again.");
          return;
        }

        const response = await fetch(`/api/leaves/${selectedLeave._id}/status`, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            status: 'Pending at Principal',
            currentStage: 'principal',
            remarks: forwardRemarks
          })
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to forward leave');
        }
        
        toast.success("Leave application forwarded to Principal successfully");
        setIsForwardDialogOpen(false);
        setIsDetailsDialogOpen(false);
        setRemarks("");
        setForwardRemarks("");
        
        // Refetch leaves from backend
        await fetchLeaves();
      } catch (err: any) {
        console.error('Error forwarding leave:', err);
        toast.error("Error forwarding leave: " + err.message);
      }
    }
  };

  const handleReject = async () => {
    if (!remarks.trim()) {
      toast.error("Please add remarks before rejecting");
      return;
    }
    if (selectedLeave) {
      try {
        const token = sessionStorage.getItem('authToken');
        
        if (!token) {
          toast.error("Authentication token not found. Please login again.");
          return;
        }

        const response = await fetch(`/api/leaves/${selectedLeave._id}/status`, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            status: 'Rejected by HOD',
            currentStage: 'completed',
            remarks
          })
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to reject leave');
        }
        
        toast.success("Leave application rejected successfully");
        setIsDetailsDialogOpen(false);
        setRemarks("");
        
        // Refetch leaves from backend
        await fetchLeaves();
      } catch (err: any) {
        console.error('Error rejecting leave:', err);
        toast.error("Error rejecting leave: " + err.message);
      }
    }
  };

  const calculateDuration = (fromDate: string, toDate: string) => {
    const from = new Date(fromDate);
    const to = new Date(toDate);
    const diffTime = Math.abs(to.getTime() - from.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays === 1 ? "1 day" : `${diffDays} days`;
  };

  const getLeaveBalanceStatus = (leaveType: string) => {
    if (!leaveBalance) return null;
    
    const type = leaveType.toLowerCase().replace(/\s+/g, '') as keyof LeaveBalance;
    if (!(type in leaveBalance)) return null;
    
    const balance = leaveBalance[type];
    const remaining = balance.total - balance.used;
    const requestDays = selectedLeave ? 
      Math.ceil((new Date(selectedLeave.toDate).getTime() - new Date(selectedLeave.fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1 : 0;
    
    return {
      used: balance.used,
      total: balance.total,
      remaining,
      requestDays,
      canApprove: remaining >= requestDays
    };
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Leave Forward
        </h1>
        <p className="text-muted-foreground text-lg">
          Review and forward leave applications
        </p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
          <CardTitle className="text-2xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Pending Leave Applications
          </CardTitle>
          <CardDescription className="text-lg">
            Review and take action on leave applications
          </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportLeaves}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchLeaves}
                disabled={loading}
                className="flex items-center gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Loading leave applications...</span>
              </div>
            </div>
          ) : leaves.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No pending leave applications</p>
              <p className="text-sm">All leave applications have been processed</p>
            </div>
          ) : (
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Staff ID</TableHead>
                  <TableHead className="font-semibold">Staff Name</TableHead>
                    <TableHead className="font-semibold">Department</TableHead>
                  <TableHead className="font-semibold">Leave Type</TableHead>
                  <TableHead className="font-semibold">Duration</TableHead>
                  <TableHead className="font-semibold">Submitted Date</TableHead>
                  <TableHead className="font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                  {leaves.map((leave) => (
                    <TableRow key={leave._id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium">{leave.staffId}</TableCell>
                      <TableCell>{leave.staffName}</TableCell>
                      <TableCell>{leave.department}</TableCell>
                    <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {leave.leaveType}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                          <span>{calculateDuration(leave.fromDate, leave.toDate)}</span>
                        <span className="text-xs text-muted-foreground">
                            {new Date(leave.fromDate).toLocaleDateString()} - {new Date(leave.toDate).toLocaleDateString()}
                        </span>
                      </div>
                    </TableCell>
                      <TableCell>{new Date(leave.applicationDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 hover:bg-primary/10"
                        onClick={() => handleViewDetails(leave)}
                      >
                        Review
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          )}
        </CardContent>
      </Card>

      {/* Enhanced Review Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader className="sticky top-0 bg-background z-10 pb-3 border-b">
            <DialogTitle className="text-lg font-semibold flex items-center gap-2">
              <FileTextIcon className="h-4 w-4" />
              Leave Application Review
            </DialogTitle>
            <DialogDescription className="text-xs">
              Review leave application details and take action
            </DialogDescription>
          </DialogHeader>
          
          {selectedLeave && (
            <div className="space-y-4 py-3">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 h-8">
                  <TabsTrigger value="details" className="text-xs">Details</TabsTrigger>
                  <TabsTrigger value="balance" className="text-xs">Balance</TabsTrigger>
                  <TabsTrigger value="history" className="text-xs">History</TabsTrigger>
                </TabsList>
                
                <TabsContent value="details" className="space-y-3">
                  {/* Staff Information */}
                  <div className="bg-muted/20 p-3 rounded-lg">
                    <h3 className="font-semibold text-xs mb-2 flex items-center gap-2">
                      <User className="h-3 w-3" />
                      Staff Information
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Staff ID</Label>
                        <p className="text-sm font-medium">{selectedLeave.staffId}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Staff Name</Label>
                        <p className="text-sm font-medium">{selectedLeave.staffName}</p>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Department</Label>
                        <p className="text-sm font-medium flex items-center gap-1">
                          <Building className="h-3 w-3" />
                          {selectedLeave.department}
                        </p>
                </div>
                <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Status</Label>
                        <Badge 
                          variant="default" 
                          className="bg-yellow-500/20 text-yellow-500"
                        >
                          {selectedLeave.status}
                  </Badge>
                </div>
                    </div>
                  </div>

                  {/* Leave Details */}
                  <div className="bg-muted/20 p-3 rounded-lg">
                    <h3 className="font-semibold text-xs mb-2 flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      Leave Details
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Leave Type</Label>
                        <Badge variant="outline" className="capitalize">
                          {selectedLeave.leaveType}
                        </Badge>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <div className="flex flex-col">
                          <p className="text-sm font-medium">{calculateDuration(selectedLeave.fromDate, selectedLeave.toDate)}</p>
                    <p className="text-xs text-muted-foreground">
                            {new Date(selectedLeave.fromDate).toLocaleDateString()} - {new Date(selectedLeave.toDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">From Date</Label>
                  <p className="text-sm font-medium">{new Date(selectedLeave.fromDate).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">To Date</Label>
                  <p className="text-sm font-medium">{new Date(selectedLeave.toDate).toLocaleDateString()}</p>
                </div>
                </div>
              </div>

                  {/* Reason for Leave */}
              <div className="space-y-2">
                    <Label className="text-xs font-medium flex items-center gap-2">
                      <Info className="h-3 w-3" />
                      Reason for Leave
                    </Label>
                <div className="bg-muted/30 p-2 rounded-lg min-h-[60px]">
                  <p className="text-xs whitespace-pre-wrap">{selectedLeave.reason}</p>
                </div>
              </div>

                  {/* Previous Remarks */}
                  {selectedLeave.remarks && (
                    <div className="space-y-2">
                      <Label className="text-xs font-medium">Previous Remarks</Label>
                      <div className="bg-muted/30 p-2 rounded-lg min-h-[40px]">
                        <p className="text-xs whitespace-pre-wrap">{selectedLeave.remarks}</p>
                      </div>
                    </div>
                  )}

                  {/* HOD Remarks */}
              <div className="space-y-2">
                    <Label className="text-xs font-medium">Your Remarks</Label>
                <Textarea 
                  placeholder="Add your remarks here..."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                      className="min-h-[60px] resize-none text-xs"
                />
              </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end gap-2 pt-3 border-t">
                <Button
                  variant="outline"
                  size="sm"
                      className="h-8 text-xs hover:bg-red-500/10 hover:text-red-500"
                  onClick={handleReject}
                >
                      <XCircle className="mr-1 h-3 w-3" />
                  Reject
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                      className="h-8 text-xs hover:bg-primary/10"
                  onClick={handleForwardClick}
                >
                      <Forward className="mr-1 h-3 w-3" />
                  Forward
                </Button>
              </div>
                </TabsContent>

                <TabsContent value="balance" className="space-y-3">
                  {leaveBalance ? (
                    <div className="space-y-3">
                      <div className="bg-muted/20 p-3 rounded-lg">
                        <h3 className="font-semibold text-xs mb-2">Leave Balance Overview</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {Object.entries(leaveBalance).map(([type, balance]) => {
                            const remaining = balance.total - balance.used;
                            const requestDays = selectedLeave ? 
                              Math.ceil((new Date(selectedLeave.toDate).getTime() - new Date(selectedLeave.fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1 : 0;
                            const canApprove = remaining >= requestDays;
                            
                                                         return (
                               <div key={type} className="space-y-1">
                                 <div className="flex justify-between items-center">
                                   <span className="text-xs font-medium capitalize">{type} Leave</span>
                                   <Badge variant={canApprove ? "default" : "destructive"} className="text-xs px-1">
                                     {canApprove ? "OK" : "Low"}
                                   </Badge>
                                 </div>
                                 <div className="text-lg font-bold">{remaining}</div>
                                 <div className="text-xs text-muted-foreground">
                                   {balance.used}/{balance.total}
                                 </div>
                                 {selectedLeave && selectedLeave.leaveType.toLowerCase().replace(/\s+/g, '') === type && (
                                   <div className="text-xs">
                                     <span className="font-medium">Need: {requestDays}d</span>
                                     {!canApprove && (
                                       <div className="text-red-500 mt-1">
                                         <AlertTriangle className="h-2 w-2 inline mr-1" />
                                         Insufficient
                                       </div>
                                     )}
                                   </div>
                                 )}
                               </div>
                             );
                          })}
                        </div>
                      </div>
                      
                                             {selectedLeave && (
                         <div className="bg-blue-50 p-2 rounded-lg border border-blue-200">
                           <h4 className="font-semibold text-xs mb-1 flex items-center gap-1">
                             <Info className="h-3 w-3" />
                             Balance Check
                           </h4>
                           <p className="text-xs text-blue-700">
                             {getLeaveBalanceStatus(selectedLeave.leaveType)?.canApprove 
                               ? "✅ Sufficient balance available"
                               : "⚠️ Insufficient balance - discuss with staff"}
                           </p>
                         </div>
                       )}
                    </div>
                                     ) : (
                     <div className="text-center py-4 text-muted-foreground">
                       <Clock className="h-6 w-6 mx-auto mb-1" />
                       <p className="text-xs">Loading leave balance...</p>
                     </div>
                   )}
                </TabsContent>

                <TabsContent value="history" className="space-y-3">
                  <div className="bg-muted/20 p-3 rounded-lg">
                    <h3 className="font-semibold text-xs mb-2">Application Timeline</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-xs font-medium">Application Submitted</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(selectedLeave.applicationDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <div>
                          <p className="text-xs font-medium">Pending at HOD</p>
                          <p className="text-xs text-muted-foreground">Awaiting review</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-50">
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                        <div>
                          <p className="text-xs font-medium">Pending at Principal</p>
                          <p className="text-xs text-muted-foreground">Not yet reached</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-50">
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                        <div>
                          <p className="text-xs font-medium">Final Decision</p>
                          <p className="text-xs text-muted-foreground">Not yet reached</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Forward Dialog */}
      <Dialog open={isForwardDialogOpen} onOpenChange={setIsForwardDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold flex items-center gap-2">
              <Forward className="h-5 w-5" />
              Forward to Principal
            </DialogTitle>
            <DialogDescription className="text-sm">
              Add remarks for forwarding to Principal
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Forwarding Remarks</Label>
              <Textarea
                placeholder="Add your remarks for the Principal..."
                value={forwardRemarks}
                onChange={(e) => setForwardRemarks(e.target.value)}
                className="min-h-[100px] resize-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsForwardDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleForwardSubmit}
                className="bg-primary hover:bg-primary/90"
              >
                <Forward className="mr-2 h-4 w-4" />
                Forward to Principal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HODLeaveForward;
