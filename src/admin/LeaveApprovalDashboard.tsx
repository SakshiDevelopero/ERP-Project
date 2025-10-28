import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Users, CheckCircle, XCircle, Clock, TrendingUp, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ApprovalStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  byDepartment: Record<string, { total: number; pending: number; approved: number; rejected: number }>;
  byRole: Record<string, { total: number; pending: number; approved: number; rejected: number }>;
  approvalHistory: Array<{
    leaveId: string;
    staffName: string;
    staffId: string;
    department: string;
    stage: string;
    action: string;
    approverName: string;
    approverRole: string;
    remarks: string;
    timestamp: string;
  }>;
}

interface ApprovalLog {
  leaveId: string;
  staffName: string;
  staffId: string;
  department: string;
  stage: string;
  action: string;
  approverName: string;
  approverRole: string;
  remarks: string;
  timestamp: string;
  currentStatus: string;
}

export default function LeaveApprovalDashboard() {
  const [stats, setStats] = useState<ApprovalStats | null>(null);
  const [logs, setLogs] = useState<ApprovalLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'logs'>('overview');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const { toast } = useToast();

  // Get user data from sessionStorage
  const userData = sessionStorage.getItem('userData');
  const user = userData ? JSON.parse(userData) : null;

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get status badge variant and color
  const getStatusBadge = (action: string) => {
    if (action === 'approved') {
      return { variant: "default", className: "bg-green-500 text-white" };
    } else if (action === 'rejected') {
      return { variant: "destructive", className: "bg-red-500 text-white" };
    } else {
      return { variant: "secondary", className: "bg-blue-500 text-white" };
    }
  };

  // Fetch approval statistics
  const fetchApprovalStats = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('token');
      const response = await fetch('/api/leaves/approvals', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch approval statistics');
      }
      
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching approval stats:', error);
      toast({
        title: "Error",
        description: "Failed to fetch approval statistics",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch approval logs
  const fetchApprovalLogs = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch('/api/leaves/logs/approvals', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch approval logs');
      }
      
      const data = await response.json();
      setLogs(data);
    } catch (error) {
      console.error('Error fetching approval logs:', error);
      toast({
        title: "Error",
        description: "Failed to fetch approval logs",
        variant: "destructive"
      });
    }
  };

  useEffect(() => {
    fetchApprovalStats();
    fetchApprovalLogs();
  }, []);

  const filteredHistory = stats?.approvalHistory.filter(item => 
    departmentFilter === 'all' ? true : item.department === departmentFilter
  ) || [];

  const filteredLogs = logs.filter(item => 
    departmentFilter === 'all' ? true : item.department === departmentFilter
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#800000]">Leave Approval Dashboard</h1>
          <p className="text-gray-600">Monitor and track leave approval activities</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="w-[200px] border-[#800000] focus:ring-[#800000]">
              <SelectValue placeholder="Filter by department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {stats && Object.keys(stats.byDepartment).map(dept => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={() => { fetchApprovalStats(); fetchApprovalLogs(); }} className="bg-[#800000] hover:bg-[#800000]/90">
            Refresh
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        <Button
          variant={activeTab === 'overview' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('overview')}
          className={activeTab === 'overview' ? 'bg-[#800000] text-white' : ''}
        >
          <TrendingUp className="h-4 w-4 mr-2" />
          Overview
        </Button>
        <Button
          variant={activeTab === 'history' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('history')}
          className={activeTab === 'history' ? 'bg-[#800000] text-white' : ''}
        >
          <FileText className="h-4 w-4 mr-2" />
          Approval History
        </Button>
        <Button
          variant={activeTab === 'logs' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('logs')}
          className={activeTab === 'logs' ? 'bg-[#800000] text-white' : ''}
        >
          <Calendar className="h-4 w-4 mr-2" />
          Activity Logs
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#800000]"></div>
        </div>
      ) : (
        <>
          {/* Overview Tab */}
          {activeTab === 'overview' && stats && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.total}</div>
                    <p className="text-xs text-muted-foreground">All time</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
                    <p className="text-xs text-muted-foreground">Awaiting approval</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Approved</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
                    <p className="text-xs text-muted-foreground">Successfully approved</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Rejected</CardTitle>
                    <XCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
                    <p className="text-xs text-muted-foreground">Declined requests</p>
                  </CardContent>
                </Card>
              </div>

              {/* Department Statistics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>By Department</CardTitle>
                    <CardDescription>Leave applications grouped by department</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Department</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead>Pending</TableHead>
                          <TableHead>Approved</TableHead>
                          <TableHead>Rejected</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Object.entries(stats.byDepartment).map(([dept, data]) => (
                          <TableRow key={dept}>
                            <TableCell className="font-medium">{dept}</TableCell>
                            <TableCell>{data.total}</TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                                {data.pending}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="default" className="bg-green-100 text-green-800">
                                {data.approved}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="destructive" className="bg-red-100 text-red-800">
                                {data.rejected}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>By Role</CardTitle>
                    <CardDescription>Leave applications grouped by staff role</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Role</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead>Pending</TableHead>
                          <TableHead>Approved</TableHead>
                          <TableHead>Rejected</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Object.entries(stats.byRole).map(([role, data]) => (
                          <TableRow key={role}>
                            <TableCell className="font-medium capitalize">{role}</TableCell>
                            <TableCell>{data.total}</TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                                {data.pending}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="default" className="bg-green-100 text-green-800">
                                {data.approved}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="destructive" className="bg-red-100 text-red-800">
                                {data.rejected}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Approval History Tab */}
          {activeTab === 'history' && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Approval History</CardTitle>
                <CardDescription>Latest approval actions taken on leave requests</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Approver</TableHead>
                      <TableHead>Stage</TableHead>
                      <TableHead>Remarks</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredHistory.slice(0, 20).map((item, index) => {
                      const statusBadge = getStatusBadge(item.action);
                      return (
                        <TableRow key={index}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.staffName}</div>
                              <div className="text-sm text-gray-500">{item.staffId}</div>
                            </div>
                          </TableCell>
                          <TableCell>{item.department}</TableCell>
                          <TableCell>
                            <Badge variant={statusBadge.variant as any} className={statusBadge.className}>
                              {item.action.charAt(0).toUpperCase() + item.action.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.approverName}</div>
                              <div className="text-sm text-gray-500 capitalize">{item.approverRole}</div>
                            </div>
                          </TableCell>
                          <TableCell className="capitalize">{item.stage}</TableCell>
                          <TableCell className="max-w-xs truncate">{item.remarks || '-'}</TableCell>
                          <TableCell>{formatDate(item.timestamp)}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Activity Logs Tab */}
          {activeTab === 'logs' && (
            <Card>
              <CardHeader>
                <CardTitle>Activity Logs</CardTitle>
                <CardDescription>Detailed logs of all approval activities</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Approver</TableHead>
                      <TableHead>Stage</TableHead>
                      <TableHead>Current Status</TableHead>
                      <TableHead>Remarks</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.slice(0, 50).map((item, index) => {
                      const statusBadge = getStatusBadge(item.action);
                      return (
                        <TableRow key={index}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.staffName}</div>
                              <div className="text-sm text-gray-500">{item.staffId}</div>
                            </div>
                          </TableCell>
                          <TableCell>{item.department}</TableCell>
                          <TableCell>
                            <Badge variant={statusBadge.variant as any} className={statusBadge.className}>
                              {item.action.charAt(0).toUpperCase() + item.action.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.approverName}</div>
                              <div className="text-sm text-gray-500 capitalize">{item.approverRole}</div>
                            </div>
                          </TableCell>
                          <TableCell className="capitalize">{item.stage}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={item.currentStatus.includes('Approved') ? 'default' : 
                                     item.currentStatus.includes('Rejected') ? 'destructive' : 'secondary'}
                              className={item.currentStatus.includes('Approved') ? 'bg-green-500 text-white' :
                                       item.currentStatus.includes('Rejected') ? 'bg-red-500 text-white' :
                                       'bg-yellow-500 text-white'}
                            >
                              {item.currentStatus}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{item.remarks || '-'}</TableCell>
                          <TableCell>{formatDate(item.timestamp)}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
} 