import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Upload, Plus, FileText, History, Calendar as CalendarIcon, ChevronLeft, ChevronRight, X, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface LeaveApplication {
  leaveType: string;
  duration: string;
  fromDate: string;
  toDate: string;
  reason: string;
  attachment: File | null;
  substitutions: Array<{
    fromDate: string; 
    toDate: string;
    substitute: string;
  }>;
}

interface LeaveHistory {
  id: string;
  leaveType: string;
  fromDate: string;
  toDate: string;
  duration: string;
  status: string;
  submittedDate: string;
}

interface LeaveEvent {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  type: string;
  status: string;
  duration: string;
  isUpcoming: boolean;
}

const HODLeaves = () => {
  const [activeTab, setActiveTab] = useState("apply");
  const [leaveApplication, setLeaveApplication] = useState<LeaveApplication>({
    leaveType: "",
    duration: "",
    fromDate: "",
    toDate: "",
    reason: "",
    attachment: null,
    substitutions: [{
      fromDate: "",
      toDate: "",
      substitute: ""
    }]
  });

  const [leaveHistory, setLeaveHistory] = useState<LeaveHistory[]>([]);
  const [allDepartmentLeaves, setAllDepartmentLeaves] = useState<any[]>([]);

  const [selectedLeave, setSelectedLeave] = useState<LeaveHistory | null>(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<File | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [leaveEvents, setLeaveEvents] = useState<LeaveEvent[]>([]);

  // Update leave balance state with initial values
  const [leaveBalances, setLeaveBalances] = useState({
    casual: { used: 0, total: 12 },
    sick: { used: 0, total: 10 },
    earned: { used: 0, total: 30 },
    special: { used: 0, total: 15 }
  });

  // Convert leave history to calendar events
  const updateLeaveEvents = () => {
    const events = leaveHistory.map(leave => ({
      id: leave.id,
      title: leave.leaveType,
      startDate: leave.fromDate,
      endDate: leave.toDate,
      type: leave.leaveType.toLowerCase().replace(/\s+/g, ''),
      status: leave.status.toLowerCase(),
      duration: leave.duration,
      isUpcoming: false
    }));
    setLeaveEvents(events);
  };

  // Update leave events when leave history changes
  useEffect(() => {
    updateLeaveEvents();
  }, [leaveHistory]);

  // Update the useEffect to calculate leave balances
  useEffect(() => {
    const calculateLeaveBalances = () => {
      const balances = {
        casual: { used: 0, total: 12 },
        sick: { used: 0, total: 10 },
        earned: { used: 0, total: 30 },
        special: { used: 0, total: 15 }
      };

      leaveHistory.forEach(leave => {
        const leaveType = leave.leaveType.toLowerCase().replace(/\s+/g, '');
        if (leaveType in balances) {
          const days = Math.ceil(
            (new Date(leave.toDate).getTime() - new Date(leave.fromDate).getTime()) / 
            (1000 * 60 * 60 * 24)
          ) + 1;
          balances[leaveType as keyof typeof balances].used += days;
        }
      });

      setLeaveBalances(balances);
    };

    calculateLeaveBalances();
  }, [leaveHistory]);

  // Fetch all department leaves for HOD
  const fetchAllDepartmentLeaves = async () => {
    try {
      const userData = JSON.parse(sessionStorage.getItem('userData') || '{}');
      const token = sessionStorage.getItem('authToken');
      
      if (!userData.department) {
        console.error('Department not found in user data');
        return;
      }
      
      if (!token) {
        console.error('Auth token not found in sessionStorage');
        return;
      }
      
      const res = await fetch(`/api/leaves/department/${encodeURIComponent(userData.department)}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      setAllDepartmentLeaves(data);
    } catch (error) {
      console.error('Error fetching department leaves:', error);
    }
  };

  useEffect(() => {
    fetchLeaveHistory();
    if (activeTab === "department") {
      fetchAllDepartmentLeaves();
    }
  }, [activeTab]);

  const handleInputChange = (field: keyof LeaveApplication, value: string) => {
    setLeaveApplication(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubstitutionChange = (index: number, field: string, value: string) => {
    setLeaveApplication(prev => ({
      ...prev,
      substitutions: prev.substitutions.map((sub, i) => 
        i === index ? { ...sub, [field]: value } : sub
      )
    }));
  };

  const handleRemoveSubstitution = (index: number) => {
    setLeaveApplication(prev => ({
      ...prev,
      substitutions: prev.substitutions.filter((_, i) => i !== index)
    }));
  };

  const handleAddSubstitution = () => {
    setLeaveApplication(prev => ({
      ...prev,
      substitutions: [...prev.substitutions, {
        fromDate: "",
        toDate: "",
        substitute: ""
      }]
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File size should be less than 2MB");
        return;
      }
      setLeaveApplication(prev => ({
        ...prev,
        attachment: file
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields (excluding dates)
    if (!leaveApplication.leaveType || !leaveApplication.duration || !leaveApplication.reason) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Validate date range only if both dates are provided
    if (leaveApplication.fromDate && leaveApplication.toDate) {
      const fromDate = new Date(leaveApplication.fromDate);
      const toDate = new Date(leaveApplication.toDate);
      if (toDate < fromDate) {
        toast.error("End date cannot be before start date");
        return;
      }
    }

    // Get user info from sessionStorage (correct location)
    const userData = JSON.parse(sessionStorage.getItem('userData') || '{}');
    const token = sessionStorage.getItem('authToken');
    
    if (!userData.id || !userData.name || !userData.department) {
      toast.error("User session not found. Please login again.");
      return;
    }
    
    if (!token) {
      toast.error("Authentication token not found. Please login again.");
      return;
    }
    
    try {
      const response = await fetch('/api/leaves', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          staffId: userData.id,
          staffName: userData.name,
          department: userData.department,
          leaveType: leaveApplication.leaveType,
          fromDate: leaveApplication.fromDate,
          toDate: leaveApplication.toDate,
          reason: leaveApplication.reason
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit leave');
      }
      
      const newLeave = await response.json();
      
      toast.success("Leave application submitted successfully!");
      
      // Reset form
      setLeaveApplication({
        leaveType: "",
        duration: "",
        fromDate: "",
        toDate: "",
        reason: "",
        attachment: null,
        substitutions: [{
          fromDate: "",
          toDate: "",
          substitute: ""
        }]
      });

      // Switch to history tab
      setActiveTab("history");
      
      // Refresh leave history
      await fetchLeaveHistory();
    } catch (err: any) {
      console.error('Error submitting leave:', err);
      toast.error("Error submitting leave: " + err.message);
    }
  };

  const handleSaveDraft = () => {
    // Here you would typically save the draft to local storage or backend
    console.log("Saving draft:", leaveApplication);
    toast.success("Draft saved successfully!");
  };

  const handleViewDetails = (leave: LeaveHistory) => {
    setSelectedLeave(leave);
    setIsDetailsDialogOpen(true);
  };

  const handleViewDocument = () => {
    if (selectedDocument) {
      const fileUrl = URL.createObjectURL(selectedDocument);
      window.open(fileUrl, '_blank');
    } else {
      toast.error("No document available");
    }
  };

  const handleCancelApplication = () => {
    if (selectedLeave) {
      // Update the leave status in the history
      setLeaveHistory(prev => 
        prev.map(leave => 
          leave.id === selectedLeave.id 
            ? { ...leave, status: "Cancelled" }
            : leave
        )
      );
      toast.success("Leave application cancelled successfully");
      setIsDetailsDialogOpen(false);
    }
  };

  const handleEditApplication = () => {
    if (selectedLeave) {
      // Switch to apply tab and populate the form
      setActiveTab("apply");
      setIsDetailsDialogOpen(false);
      setLeaveApplication({
        leaveType: selectedLeave.leaveType,
        duration: selectedLeave.duration === "1 day" ? "fullDay" : "multipleDays",
        fromDate: selectedLeave.fromDate,
        toDate: selectedLeave.toDate,
        reason: "",
        attachment: selectedDocument,
        substitutions: [{
          fromDate: "",
          toDate: "",
          substitute: ""
        }]
      });
    }
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const days = [];
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  };

  const getEventsForDate = (date: Date) => {
    return leaveHistory.map(leave => {
      const startDate = new Date(leave.fromDate);
      const endDate = new Date(leave.toDate);
      
      // Reset time part to ensure date-only comparison
      const currentDate = new Date(date);
      currentDate.setHours(0, 0, 0, 0);
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(0, 0, 0, 0);
      
      // Check if the current date falls within the leave period
      if (currentDate >= startDate && currentDate <= endDate) {
        return {
          id: leave.id,
          title: leave.leaveType,
          type: leave.leaveType.toLowerCase().replace(/\s+/g, ''),
          status: leave.status.toLowerCase(),
          duration: leave.duration,
          isUpcoming: currentDate > new Date(new Date().setHours(0, 0, 0, 0)),
          startDate: leave.fromDate,
          endDate: leave.toDate
        };
      }
      return null;
    }).filter(Boolean);
  };

  const getEventColor = (type: string, status: string) => {
    if (status === 'approved') {
      switch (type) {
        case "casualleave":
          return "bg-blue-500/20 text-blue-500";
        case "sickleave":
          return "bg-red-500/20 text-red-500";
        case "earnedleave":
          return "bg-green-500/20 text-green-500";
        case "studyleave":
          return "bg-purple-500/20 text-purple-500";
        default:
          return "bg-gray-500/20 text-gray-500";
      }
    } else if (status === 'pending') {
      return "bg-yellow-500/20 text-yellow-500";
    } else if (status === 'rejected') {
      return "bg-destructive/20 text-destructive";
    }
    return "bg-gray-500/20 text-gray-500";
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  // Fetch leave history from backend
  const fetchLeaveHistory = async () => {
    try {
      const userData = JSON.parse(sessionStorage.getItem('userData') || '{}');
      const token = sessionStorage.getItem('authToken');
      
      if (!userData.id) {
        console.error('User data not found in sessionStorage');
        return;
      }
      
      if (!token) {
        console.error('Auth token not found in sessionStorage');
        return;
      }
      
      const res = await fetch(`/api/leaves?staffId=${userData.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      
      // Transform backend data to match frontend format
      const transformedData = data.map((leave: any) => ({
        id: leave._id,
        leaveType: leave.leaveType,
        fromDate: leave.fromDate,
        toDate: leave.toDate,
        duration: leave.fromDate && leave.toDate ? 
          `${Math.ceil((new Date(leave.toDate).getTime() - new Date(leave.fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1} days` : 
          "1 day",
        status: leave.status,
        submittedDate: leave.applicationDate
      }));
      
      setLeaveHistory(transformedData);
    } catch (error) {
      console.error('Error fetching leave history:', error);
    }
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Leave Management
        </h1>
        <p className="text-muted-foreground text-lg">
          Apply for leaves and view leave history
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 border-primary/20 group">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-primary">
              <Calendar className="h-4 w-4" />
              Casual Leave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold group-hover:text-primary transition-colors">
              {leaveBalances.casual.used} / {leaveBalances.casual.total}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.max(0, leaveBalances.casual.total - leaveBalances.casual.used)} days remaining
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 border-primary/20 group">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-primary">
              <Calendar className="h-4 w-4" />
              Sick Leave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold group-hover:text-primary transition-colors">
              {leaveBalances.sick.used} / {leaveBalances.sick.total}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.max(0, leaveBalances.sick.total - leaveBalances.sick.used)} days remaining
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 border-primary/20 group">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-primary">
              <Calendar className="h-4 w-4" />
              Earned Leave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold group-hover:text-primary transition-colors">
              {leaveBalances.earned.used} / {leaveBalances.earned.total}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.max(0, leaveBalances.earned.total - leaveBalances.earned.used)} days remaining
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 border-primary/20 group">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-primary">
              <Calendar className="h-4 w-4" />
              Special Leave
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold group-hover:text-primary transition-colors">
              {leaveBalances.special.used} / {leaveBalances.special.total}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.max(0, leaveBalances.special.total - leaveBalances.special.used)} days remaining
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-muted/30 p-1 rounded-lg">
          <TabsTrigger 
            value="apply" 
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-all duration-200 flex items-center gap-2"
          >
            <FileText className="h-4 w-4" />
            Apply for Leave
          </TabsTrigger>
          <TabsTrigger 
            value="history" 
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-all duration-200 flex items-center gap-2"
          >
            <History className="h-4 w-4" />
            Leave History
          </TabsTrigger>
          <TabsTrigger 
            value="calendar" 
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-all duration-200 flex items-center gap-2"
          >
            <CalendarIcon className="h-4 w-4" />
            Leave Calendar
          </TabsTrigger>
          <TabsTrigger 
            value="department" 
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-all duration-200 flex items-center gap-2"
          >
            <FileText className="h-4 w-4" />
            Department Leaves
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="apply" className="mt-6">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Leave Application
              </CardTitle>
              <CardDescription className="text-lg">Submit a new leave request</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="leaveType" className="text-base">Leave Type *</Label>
                      <Select
                        value={leaveApplication.leaveType}
                        onValueChange={(value) => handleInputChange("leaveType", value)}
                      >
                        <SelectTrigger id="leaveType" className="w-full h-12">
                          <SelectValue placeholder="Select leave type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="casual">Casual Leave</SelectItem>
                          <SelectItem value="sick">Sick Leave</SelectItem>
                          <SelectItem value="earned">Earned Leave</SelectItem>
                          <SelectItem value="special">Special Leave</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 flex gap-2">
                      <div className="flex-[2] min-w-0">
                        <Label htmlFor="duration" className="text-base">Duration *</Label>
                        <Select
                          value={leaveApplication.duration}
                          onValueChange={(value) => handleInputChange("duration", value)}
                        >
                          <SelectTrigger id="duration" className="w-full h-12 max-w-[220px]">
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="halfDay">Half Day</SelectItem>
                            <SelectItem value="fullDay">Full Day</SelectItem>
                            <SelectItem value="multipleDays">Multiple Days</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex-[1] min-w-0">
                        <Label htmlFor="time" className="text-base">Time</Label>
                        <Input
                          type="time"
                          id="time"
                          className="w-full h-12"
                          // Add value and onChange as needed for your state
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fromDate" className="text-base">From Date (Optional)</Label>
                      <Input
                        type="date"
                        id="fromDate"
                        value={leaveApplication.fromDate}
                        onChange={(e) => handleInputChange("fromDate", e.target.value)}
                        className="w-full h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="toDate" className="text-base">To Date (Optional)</Label>
                      <Input
                        type="date"
                        id="toDate"
                        value={leaveApplication.toDate}
                        onChange={(e) => handleInputChange("toDate", e.target.value)}
                        className="w-full h-12"
                        disabled={leaveApplication.duration === "fullDay"}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reason" className="text-base">Reason for Leave *</Label>
                    <Textarea
                      id="reason"
                      value={leaveApplication.reason}
                      onChange={(e) => handleInputChange("reason", e.target.value)}
                      placeholder="Enter reason for leave"
                      className="min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="attachment" className="text-base">Attachment (if any)</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="file"
                        id="attachment"
                        onChange={handleFileChange}
                        className="w-full h-12"
                      />
                      {leaveApplication.attachment && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => handleInputChange("attachment", null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="p-6 border rounded-lg space-y-4 bg-muted/30">
                    <h3 className="font-medium text-lg flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Substitution Arrangement (Optional)
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Please specify substitution arrangements for your classes during leave period (if required)
                    </p>
                    <div className="overflow-x-auto rounded-lg border">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50">
                            <TableHead className="font-semibold">From Date</TableHead>
                            <TableHead className="font-semibold">To Date</TableHead>
                            <TableHead className="font-semibold">Substitute</TableHead>
                            <TableHead className="font-semibold">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {leaveApplication.substitutions.map((sub, index) => (
                            <TableRow key={index}>
                              <TableCell>
                                <Input
                                  type="date"
                                  value={sub.fromDate}
                                  onChange={(e) => handleSubstitutionChange(index, "fromDate", e.target.value)}
                                  className="w-full"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="date"
                                  value={sub.toDate}
                                  onChange={(e) => handleSubstitutionChange(index, "toDate", e.target.value)}
                                  className="w-full"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="text"
                                  value={sub.substitute}
                                  onChange={(e) => handleSubstitutionChange(index, "substitute", e.target.value)}
                                  placeholder="Enter substitute name"
                                  className="w-full"
                                />
                              </TableCell>
                              <TableCell>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon"
                                  onClick={() => handleRemoveSubstitution(index)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      onClick={handleAddSubstitution}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Substitution
                    </Button>
                  </div>
                </div>
                
                <CardFooter className="flex justify-end pt-6">
                  <Button 
                    type="submit"
                    className="h-12 px-6 bg-primary hover:bg-primary/90"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Submit Application
                  </Button>
                </CardFooter>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="history" className="mt-6">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Leave History
              </CardTitle>
              <CardDescription className="text-lg">Track your leave applications and their status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-x-auto rounded-lg border">
              <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Application ID</TableHead>
                      <TableHead className="font-semibold">Leave Type</TableHead>
                      <TableHead className="font-semibold">From Date</TableHead>
                      <TableHead className="font-semibold">To Date</TableHead>
                      <TableHead className="font-semibold">Duration</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Submitted Date</TableHead>
                      <TableHead className="font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                    {leaveHistory.map((leave) => (
                      <TableRow key={leave.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium">{leave.id}</TableCell>
                        <TableCell>{leave.leaveType}</TableCell>
                        <TableCell>{new Date(leave.fromDate).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(leave.toDate).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span>{leave.duration}</span>
                            <span className="text-xs text-muted-foreground">
                              {Math.ceil((new Date(leave.toDate).getTime() - new Date(leave.fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1} days total
                            </span>
                          </div>
                        </TableCell>
                      <TableCell>
                        <Badge
                            variant="default" 
                            className={
                              leave.status === "Approved" ? "bg-green-500/20 text-green-500" :
                              leave.status === "Pending" ? "bg-yellow-500/20 text-yellow-500" :
                              "bg-red-500/20 text-red-500"
                          }
                        >
                          {leave.status}
                        </Badge>
                      </TableCell>
                        <TableCell>{new Date(leave.submittedDate).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 hover:bg-primary/10"
                            onClick={() => handleViewDetails(leave)}
                          >
                            View Details
                          </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="calendar" className="mt-6">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Leave Calendar
              </CardTitle>
              <CardDescription className="text-lg">View your leaves and team's leave schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-muted/30 p-3 rounded-lg">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 hover:bg-primary/10"
                    onClick={handlePrevMonth}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <h3 className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </h3>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 hover:bg-primary/10"
                    onClick={handleNextMonth}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2 bg-muted/30 rounded-lg">
                      {day}
                    </div>
                  ))}
                  
                  {getDaysInMonth(currentMonth).map((date, index) => {
                    const currentDate = date ? new Date(date) : null;
                    const isToday = currentDate && 
                      currentDate.toDateString() === new Date().toDateString();
                    
                    return (
                      <div 
                        key={index} 
                        className={`min-h-[100px] p-2 border rounded-lg transition-all duration-200 ${
                          date ? 'bg-card hover:bg-card/80' : 'bg-muted/30'
                        } ${isToday ? 'ring-2 ring-primary/50' : ''}`}
                      >
                        {date && (
                          <>
                            <div className="text-sm font-medium mb-1 flex items-center justify-between">
                              <span>{date.getDate()}</span>
                              {isToday && (
                                <span className="text-xs text-primary">Today</span>
                              )}
                            </div>
                            <div className="space-y-1">
                              {getEventsForDate(date).map(event => (
                                <div 
                                  key={event.id}
                                  className={`text-xs p-1 rounded transition-all duration-200 hover:opacity-80 ${getEventColor(event.type, event.status)} ${
                                    event.isUpcoming ? 'ring-1 ring-primary/30' : ''
                                  }`}
                                >
                                  <div className="flex items-center gap-1">
                                    <span className="truncate">{event.title}</span>
                                    {event.status === 'pending' && (
                                      <span className="text-[10px]">(Pending)</span>
                                    )}
                                    {event.isUpcoming && (
                                      <span className="text-[10px] text-primary">(Upcoming)</span>
                                    )}
                                  </div>
                                  <div className="text-[10px] opacity-75">
                                    {event.duration}
                                    <span className="block">
                                      {Math.ceil((new Date(event.endDate).getTime() - new Date(event.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1} days
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground">Leave Types</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500/20"></div>
                        <span className="text-sm">Casual Leave</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                        <span className="text-sm">Sick Leave</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                        <span className="text-sm">Earned Leave</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-purple-500/20"></div>
                        <span className="text-sm">Special Leave</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground">Status</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                        <span className="text-sm">Pending</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-destructive/20"></div>
                        <span className="text-sm">Rejected</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground">Today's Indicator</h4>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full ring-2 ring-primary/50"></div>
                      <span className="text-sm">Current Date</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground">Upcoming Leaves</h4>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full ring-1 ring-primary/30"></div>
                      <span className="text-sm">Future Leave</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="department" className="mt-6">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Department Leaves
              </CardTitle>
              <CardDescription className="text-lg">View all leaves in your department</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Application ID</TableHead>
                      <TableHead className="font-semibold">Staff Name</TableHead>
                      <TableHead className="font-semibold">Leave Type</TableHead>
                      <TableHead className="font-semibold">From Date</TableHead>
                      <TableHead className="font-semibold">To Date</TableHead>
                      <TableHead className="font-semibold">Duration</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Submitted Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allDepartmentLeaves.map((leave) => (
                      <TableRow key={leave._id} className="hover:bg-muted/30 transition-colors">
                        <TableCell className="font-medium">{leave._id}</TableCell>
                        <TableCell>{leave.staffName}</TableCell>
                        <TableCell>{leave.leaveType}</TableCell>
                        <TableCell>{new Date(leave.fromDate).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(leave.toDate).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span>{leave.duration}</span>
                            <span className="text-xs text-muted-foreground">
                              {Math.ceil((new Date(leave.toDate).getTime() - new Date(leave.fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1} days total
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="default" 
                            className={
                              leave.status === "Approved" ? "bg-green-500/20 text-green-500" :
                              leave.status === "Pending" ? "bg-yellow-500/20 text-yellow-500" :
                              "bg-red-500/20 text-red-500"
                          }
                        >
                          {leave.status}
                        </Badge>
                        </TableCell>
                        <TableCell>{new Date(leave.applicationDate).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Leave Application Details
            </DialogTitle>
            <DialogDescription className="text-sm">
              Detailed information about the leave application
            </DialogDescription>
          </DialogHeader>
          
          {selectedLeave && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Application ID</Label>
                  <p className="text-sm font-medium">{selectedLeave.id}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Status</Label>
                  <Badge 
                    variant="default" 
                    className={
                      selectedLeave.status === "Approved" ? "bg-green-500/20 text-green-500" :
                      selectedLeave.status === "Pending" ? "bg-yellow-500/20 text-yellow-500" :
                      "bg-red-500/20 text-red-500"
                    }
                  >
                    {selectedLeave.status}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Leave Type</Label>
                  <p className="text-sm font-medium">{selectedLeave.leaveType}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <p className="text-sm font-medium">{selectedLeave.duration}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">From Date</Label>
                  <p className="text-sm font-medium">{new Date(selectedLeave.fromDate).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">To Date</Label>
                  <p className="text-sm font-medium">{new Date(selectedLeave.toDate).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Submitted Date</Label>
                  <p className="text-sm font-medium">{new Date(selectedLeave.submittedDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Substitution Arrangement</Label>
                <div className="overflow-x-auto rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="font-semibold text-xs">Date</TableHead>
                        <TableHead className="font-semibold text-xs">Substitute</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="text-xs">2023-05-15</TableCell>
                        <TableCell className="text-xs">Prof. David Wilson</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Supporting Documents</Label>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleViewDocument}
                    disabled={!selectedDocument}
                    className="h-8 px-3 text-xs hover:bg-primary/10"
                  >
                    <FileText className="mr-2 h-3 w-3" />
                    View Document
                  </Button>
                  {selectedDocument && (
                    <span className="text-xs text-muted-foreground">
                      {selectedDocument.name}
                    </span>
                  )}
                </div>
              </div>

              {selectedLeave.status === "Pending" && (
                <div className="flex justify-end pt-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-8 px-3 text-xs hover:bg-destructive/10 hover:text-destructive"
                    onClick={handleCancelApplication}
                  >
                    Cancel Application
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HODLeaves;
