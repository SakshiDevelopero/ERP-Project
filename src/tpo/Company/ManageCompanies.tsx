import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter, Input, Label } from "@/components/ui/BasicUI";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
    Building, 
    Calendar, 
    ExternalLink, 
    MapPin, 
    Search, 
    Users, 
    X, 
    MoreVertical, 
    Pencil, 
    Trash,
    FileText,
    Mail,
    Edit,
    ChartLine,
    Briefcase
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { toast } from "sonner";

interface AddCompanyFormData {
    name: string;
    position: string;
    package: string;
    date: string;
    applicationDeadline: string;
    eligibility: {
        cgpa: number;
        backlogs: number;
        branches: string[];
        yearOfPassing: string;
        requiredYear: string;
        requiredSemester: string;
    };
    jobType: 'full-time' | 'part-time' | 'internship';
    workLocation: 'remote' | 'hybrid' | 'onsite';
    locationDetails: string;
    jobDescription: string;
    requiredSkills: string[];
    additionalInfo: string;
    links?: string[];
}

interface Company {
    id: string;
    name: string;
    position: string;
    package: string;
    date: string;
    status: 'upcoming' | 'ongoing' | 'completed';
    applicationDeadline: string;
    eligibility: {
        cgpa: number;
        backlogs: number;
        branches: string[];
        yearOfPassing: string;
        requiredYear: string;
        requiredSemester: string;
    };
    jobType: 'full-time' | 'part-time' | 'internship';
    workLocation: 'remote' | 'hybrid' | 'onsite';
    locationDetails: string;
    jobDescription: string;
    requiredSkills: string[];
    additionalInfo: string;
    rounds?: {
        id: string;
        name: string;
        date: string;
        time: string;
        venue: string;
        status: 'pending' | 'completed';
    }[];
    links?: string[];
}

interface StudentApplication {
    id: string;
    studentName: string;
    studentId: string;
    branch: string;
    cgpa: number;
    companyName: string;
    position: string;
    applicationDate: string;
    status: 'ongoing' | 'shortlisted' | 'registered' | 'waitlisted' | 'rejected';
    roundStatus: {
        aptitude: 'pending' | 'qualified' | 'disqualified';
        gd: 'pending' | 'qualified' | 'disqualified';
        coding: 'pending' | 'qualified' | 'disqualified';
        hr: 'pending' | 'qualified' | 'disqualified';
    };
    resume: string;
}

interface PlacementDrive {
    id: string;
    companyName: string;
    companyPosition: string;
    companyPackage: string;
    eligibility: {
        cgpa: number;
        backlogs: number;
        branches: string[];
        yearOfPassing: string;
    };
    jobType: 'full-time' | 'part-time' | 'internship';
    workLocation: 'remote' | 'hybrid' | 'onsite';
    date: string;
    venue: string;
    registeredStudents: number;
    status: 'upcoming' | 'ongoing' | 'completed';
    rounds: {
        id: string;
        name: string;
        date: string;
        time: string;
        venue: string;
        status: 'pending' | 'completed';
    }[];
    registrationDeadline: string;
    description: string;
    requirements: string;
    contactPerson: string;
    contactEmail: string;
    maxRegistrations: number;
}

interface DriveRound {
    name: string;
    date: string;
    time: string;
    venue: string;
}

interface ScheduleDriveData {
    rounds: DriveRound[];
}

// Add type for application status update
type ApplicationStatusUpdate = {
    applicationId: string;
    newStatus: 'ongoing' | 'shortlisted' | 'registered' | 'waitlisted' | 'rejected';
    roundType?: 'aptitude' | 'gd' | 'coding' | 'hr';
    roundStatus?: 'pending' | 'qualified' | 'disqualified';
};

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

const buttonStyles = "bg-[#800000] text-white hover:bg-[#600000] transition-colors";
const secondaryButtonStyles = "border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white transition-colors";

const API_URL = '/api/companies';
const APPLICATIONS_API_URL = '/api/applications';

// Export applications as CSV or similar (no-op for now)
const handleExportApplications = (applications: StudentApplication[]) => {
    try {
        // Manual CSV export implementation
        const headers = [
            'Student Name',
            'Student ID',
            'Branch',
            'CGPA',
            'Company',
            'Position',
            'Application Date',
            'Status'
        ];
        const rows = applications.map(app => [
            app.studentName,
            app.studentId,
            app.branch,
            app.cgpa,
            app.companyName,
            app.position,
            app.applicationDate,
            app.status
        ]);
        const csv = [headers, ...rows].map(row => row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `applications_${new Date().toISOString()}.csv`;
        link.click();
        toast.success('Applications exported successfully');
    } catch (error) {
        console.error('Error exporting applications:', error);
        toast.error('Failed to export applications. Please try again.');
    }
};

// Send updates to students (no-op for now)
const handleSendUpdates = (applications: StudentApplication[]) => {
    try {
        // Implementation for sending updates
        // This could be an API call to send emails or notifications
        toast.success(`Updates will be sent to ${applications.length} students`);
    } catch (error) {
        console.error('Error sending updates:', error);
        toast.error('Failed to send updates. Please try again.');
    }
};

// View resume (no-op for now)
const handleViewResume = (resumeUrl: string) => {
  window.open(resumeUrl, '_blank');
};

// Edit application (no-op for now)
const handleEditApplication = (application: StudentApplication) => {
  toast.success('Edit application (demo)');
};

// Add this function near the top of the file, after the interfaces
const getDriveStatus = (dateString: string): 'upcoming' | 'ongoing' | 'completed' => {
    if (!dateString) return 'upcoming';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const driveDate = new Date(dateString);
    driveDate.setHours(0, 0, 0, 0);
    if (driveDate > today) return 'upcoming';
    if (driveDate.getTime() === today.getTime()) return 'ongoing';
    if (driveDate < today) return 'completed';
    return 'upcoming';
};

export default function ManageCompanies() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // State declarations
    const [companies, setCompanies] = useState<Company[]>([]);
    
    const [applications, setApplications] = useState<StudentApplication[]>([]);

    const [activeTab, setActiveTab] = useState('overview');
    const [showAddCompanyModal, setShowAddCompanyModal] = useState(false);
    const [showEditCompanyModal, setShowEditCompanyModal] = useState(false);
    const [showScheduleDriveModal, setShowScheduleDriveModal] = useState(false);
    const [showCompanyDetails, setShowCompanyDetails] = useState(false);
    const [showStudentModal, setShowStudentModal] = useState(false);
    const [showDriveModal, setShowDriveModal] = useState(false);
    const [showManageApplicationsModal, setShowManageApplicationsModal] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
    const [selectedStudent, setSelectedStudent] = useState<StudentApplication | null>(null);
    const [selectedDrive, setSelectedDrive] = useState<PlacementDrive | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedApplications, setSelectedApplications] = useState<string[]>([]);

    // Fetch companies from backend on mount
    useEffect(() => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setCompanies(data))
            .catch(() => setCompanies([]));
    }, []);

    // Save to localStorage whenever companies or applications change
    useEffect(() => {
        localStorage.setItem('companies', JSON.stringify(companies));
    }, [companies]);

    useEffect(() => {
        localStorage.setItem('applications', JSON.stringify(applications));
    }, [applications]);

    // Add this useEffect to update status periodically
    useEffect(() => {
        const updateCompanyStatuses = () => {
            const updatedCompanies = companies.map(company => ({
                ...company,
                status: getDriveStatus(company.date)
            }));
            
            // Only update if there are changes
            if (JSON.stringify(updatedCompanies) !== JSON.stringify(companies)) {
                setCompanies(updatedCompanies);
                localStorage.setItem('companies', JSON.stringify(updatedCompanies));
            }
        };

        // Update immediately
        updateCompanyStatuses();

        // Update every minute
        const interval = setInterval(updateCompanyStatuses, 60000);
        return () => clearInterval(interval);
    }, [companies]);

    // Fetch applications from backend on mount and when needed
    const fetchApplications = () => {
        fetch(APPLICATIONS_API_URL)
            .then(res => res.json())
            .then(data => setApplications(data))
            .catch(() => setApplications([]));
    };
    useEffect(() => {
        fetchApplications();
    }, []);

    // Company management functions
    const addCompany = async (newCompany: Company) => {
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newCompany)
            });
            if (!res.ok) throw new Error('Failed to add company');
            const saved = await res.json();
            setCompanies(prev => [...prev, saved]);
        } catch {
            toast.error('Failed to add company');
        }
    };

    const updateCompany = async (updatedCompany: Company) => {
        try {
            const res = await fetch(`${API_URL}/${updatedCompany._id || updatedCompany.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedCompany)
            });
            if (!res.ok) throw new Error('Failed to update company');
            const saved = await res.json();
            setCompanies(prev => prev.map(company => (company._id || company.id) === (saved._id || saved.id) ? saved : company));
        } catch {
            toast.error('Failed to update company');
        }
    };

    const deleteCompany = async (companyId: string) => {
        try {
            const res = await fetch(`${API_URL}/${companyId}`, { method: 'DELETE' });
            if (!res.ok) throw new Error('Failed to delete company');
            setCompanies(prev => prev.filter(company => (company._id || company.id) !== companyId));
        } catch {
            toast.error('Failed to delete company');
        }
    };

    // Application management functions
    const updateApplications = (updatedApps: StudentApplication[]) => {
        setApplications(updatedApps);
    };

    // Single function to handle all application status updates
    const updateApplicationStatus = async (update: ApplicationStatusUpdate) => {
        try {
            const res = await fetch(`${APPLICATIONS_API_URL}/${update.applicationId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(update.roundType ? {
                    roundStatus: { [update.roundType]: update.roundStatus },
                    status: update.newStatus
                } : { status: update.newStatus })
            });
            if (!res.ok) throw new Error('Failed to update application');
            fetchApplications(); // Refetch applications after update
            toast.success('Application status updated');
        } catch {
            toast.error('Failed to update application');
        }
    };

    // Handle setting selected company with proper type
    const handleSelectCompany = (company: Company) => {
        const updatedCompany: Company = {
            ...company,
            eligibility: {
                ...company.eligibility,
                requiredYear: company.eligibility.requiredYear || '',
                requiredSemester: company.eligibility.requiredSemester || ''
            }
        };
        setSelectedCompany(updatedCompany);
    };

    // Add handleAddCompanySubmit function
    const handleAddCompanySubmit = async (data: AddCompanyFormData) => {
        const newCompany = {
            ...data,
            status: getDriveStatus(data.date)
            // Do NOT include id here!
        };
        await addCompany(newCompany);
        setShowAddCompanyModal(false);
        toast.success('Company added successfully');
    };

    // Add handleEditCompanySubmit function
    const handleEditCompanySubmit = async (updatedData: AddCompanyFormData) => {
        if (!selectedCompany) return;
        const updatedCompany: Company = {
            ...selectedCompany,
            ...updatedData,
            status: getDriveStatus(updatedData.date)
        };
        await updateCompany(updatedCompany);
        setShowEditCompanyModal(false);
        toast.success('Company updated successfully');
    };

    // Add handleDeleteCompany function
    const handleDeleteCompany = async (companyId: string) => {
        await deleteCompany(companyId);
        toast.success('Company deleted successfully');
    };

    // Add handleViewResume function
    const handleViewResume = (resumeUrl: string) => {
        window.open(resumeUrl, '_blank');
    };

    // Add handleEditApplication function
    const handleEditApplication = (application: StudentApplication) => {
        setSelectedStudent(application);
        setShowStudentModal(true);
    };

    // Add handleSendUpdates function
    const handleSendUpdates = (applications: StudentApplication[]) => {
        toast.success(`Updates will be sent to ${applications.length} students`);
    };

    // Add handleUpdateDriveStatus function
    const handleUpdateDriveStatus = (driveId: string, roundIndex: number, newStatus: 'pending' | 'completed') => {
        // Find the company by driveId
        const company = companies.find(c => c.id === driveId);
        if (!company || !company.rounds) return;

        // Update the round status
        const updatedRounds = company.rounds.map((round, idx) =>
            idx === roundIndex ? { ...round, status: newStatus } : round
        );

        // Update the company object
        const updatedCompany = { ...company, rounds: updatedRounds };

        // Persist the update
        updateCompany(updatedCompany);

        toast.success('Drive round status updated successfully');
    };

    // Add handleScheduleDriveSubmit function
    const handleScheduleDriveSubmit = (data: ScheduleDriveData) => {
        if (!selectedCompany) return;

        // Create new rounds with unique IDs and correct status typing
        const newRounds = data.rounds.map((round: DriveRound) => ({
            id: `r${Math.random().toString(36).substr(2, 9)}`,
            name: round.name,
            date: round.date,
            time: round.time,
            venue: round.venue,
            status: 'pending' as 'pending'
        }));

        // Merge with existing rounds (or replace, as per your logic)
        const updatedCompany = {
            ...selectedCompany,
            rounds: [...(selectedCompany.rounds || []), ...newRounds]
        };

        updateCompany(updatedCompany); // Persist to context/localStorage

        setShowScheduleDriveModal(false);
        setSelectedCompany(null);
        toast.success('Drive scheduled successfully');
    };

    // Filter applications based on search and status
    const filteredApplications = applications.filter(app => {
        const matchesSearch = app.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            companies.find(c => c.id === app.companyName)?.name.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });

    // Filter companies based on search and status
    const filteredCompanies = companies.filter(company => {
        const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            company.position.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || company.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="container mx-auto p-6">
            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="companies">Companies</TabsTrigger>
                    <TabsTrigger value="students">Students</TabsTrigger>
                    <TabsTrigger value="drives">Placement Drives</TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent value="overview">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Upcoming Drives Section */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Upcoming Drives</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {companies.length === 0 && <p className="text-muted-foreground">No upcoming drives.</p>}
                                    {companies
                                        .filter(company => company.status === 'upcoming')
                                        .map(company => (
                                            <div
                                                key={company.id}
                                                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
                                                onClick={() => {
                                                    handleSelectCompany(company);
                                                    setShowCompanyDetails(true);
                                                }}
                                            >
                                                <div className="space-y-1">
                                                    <h3 className="font-semibold">{company.name}</h3>
                                                    <p className="text-sm text-muted-foreground">{company.position}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold">{company.package}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {new Date(company.date).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </CardContent>
                        </Card>
                        {/* Placement Statistics Section */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Placement Statistics</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {[
                                        { dept: "Computer Science", rate: 90 },
                                        { dept: "Electronics", rate: 85 },
                                        { dept: "Mechanical", rate: 80 },
                                        { dept: "Civil", rate: 75 },
                                    ].map((dept, index) => (
                                        <div key={index} className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span>{dept.dept}</span>
                                                <span>{dept.rate}%</span>
                                            </div>
                                            <div className="h-2 rounded-full bg-muted overflow-hidden">
                                                <div
                                                    className="h-full bg-blue-500"
                                                    style={{ width: `${dept.rate}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                {/* Companies Tab */}
                <TabsContent value="companies">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                        <h1 className="text-2xl font-bold">Company Management</h1>
                        <Button onClick={() => setShowAddCompanyModal(true)}>
                            Add New Company
                        </Button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="flex-1">
                            <Input
                                placeholder="Search companies..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="upcoming">Upcoming</SelectItem>
                                <SelectItem value="ongoing">Ongoing</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredCompanies.map((company) => (
                            <Card key={company.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle>{company.name}</CardTitle>
                                            <CardDescription>{company.position}</CardDescription>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => {
                                                    handleSelectCompany(company);
                                                    setShowEditCompanyModal(true);
                                                }}>
                                                    <Edit className="mr-2 h-4 w-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => {
                                                    handleSelectCompany(company);
                                                    setShowScheduleDriveModal(true);
                                                }}>
                                                    <Calendar className="mr-2 h-4 w-4" />
                                                    Schedule Drive
                                                </DropdownMenuItem>
                                                <DropdownMenuItem 
                                                    className="text-red-600"
                                                    onClick={() => handleDeleteCompany(company.id)}
                                                >
                                                    <Trash className="mr-2 h-4 w-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Briefcase className="h-4 w-4" />
                                            <span>{company.package}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>Deadline: {new Date(company.applicationDeadline).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4" />
                                            <span>{company.locationDetails}</span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex justify-between">
                                    <Button 
                                        variant="outline" 
                                        onClick={() => {
                                            handleSelectCompany(company);
                                            setShowCompanyDetails(true);
                                        }}
                                    >
                                        View Details
                                    </Button>
                                    <Button 
                                        variant="outline"
                                        onClick={() => {
                                            handleSelectCompany(company);
                                            setShowManageApplicationsModal(true);
                                        }}
                                    >
                                        Manage Applications
                                    </Button>
                                    <Badge className={cn(
                                        "capitalize",
                                        getStatusColor(getDriveStatus(company.date))
                                    )}>
                                        {getDriveStatus(company.date)}
                                    </Badge>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                {/* Students Tab */}
                <TabsContent value="students">
                    <Card>
                        <CardHeader>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div>
                                    <CardTitle>Student Applications</CardTitle>
                                    <CardDescription>View and manage student applications</CardDescription>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={() => handleExportApplications(applications)}>
                                        <FileText className="mr-2 h-4 w-4" />
                                        Export
                                    </Button>
                                    <Button variant="outline" onClick={() => handleSendUpdates(applications)}>
                                        <Mail className="mr-2 h-4 w-4" />
                                        Send Updates
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                    <div className="flex-1">
                                        <Input 
                                            placeholder="Search applications..." 
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                    <Select 
                                        value={statusFilter}
                                        onValueChange={setStatusFilter}
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Filter by status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Status</SelectItem>
                                            <SelectItem value="ongoing">Ongoing</SelectItem>
                                            <SelectItem value="shortlisted">Shortlisted</SelectItem>
                                            <SelectItem value="registered">Registered</SelectItem>
                                            <SelectItem value="waitlisted">Waitlisted</SelectItem>
                                            <SelectItem value="rejected">Rejected</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {/* Table for sm+ screens */}
                                <div className="overflow-x-auto hidden sm:block">
                                <Table className="rounded-lg overflow-hidden shadow-sm">
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Student</TableHead>
                                            <TableHead>Company & Position</TableHead>
                                            <TableHead>Application Date</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>CGPA</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody className="divide-y divide-gray-100">
                                        {filteredApplications.map((application) => (
                                            <TableRow key={application._id}>
                                                <TableCell>
                                                    <div>
                                                        <p className="font-medium">{application.studentName}</p>
                                                        <p className="text-sm text-muted-foreground">{application.studentId}</p>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div>
                                                        <p className="font-medium">
                                                            {(companies.find(c => c._id === application.companyName)?.name) || application.companyName}
                                                            <div className="text-xs text-muted-foreground">
                                                                {(companies.find(c => c._id === application.companyName)?.position) || application.position}
                                                            </div>
                                                        </p>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {new Date(application.applicationDate).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="space-y-2">
                                                    <Select
                                                        value={application.status}
                                                        onValueChange={newStatus => handleStatusChange(application._id, newStatus)}
                                                    >
                                                            <SelectTrigger className="w-[130px]">
                                                            <SelectValue>
                                                                <Badge className={getStatusColor(application.status)}>
                                                                    {application.status}
                                                                </Badge>
                                                            </SelectValue>
                                                        </SelectTrigger>
                                                            <SelectContent>
                                                            <SelectItem value="ongoing">Ongoing</SelectItem>
                                                            <SelectItem value="shortlisted">Shortlisted</SelectItem>
                                                            <SelectItem value="registered">Registered</SelectItem>
                                                            <SelectItem value="waitlisted">Waitlisted</SelectItem>
                                                            <SelectItem value="rejected">Rejected</SelectItem>
                                                        </SelectContent>
                                                    </Select>

                                                        <div className="flex gap-2">
                                                            <Select
                                                                onValueChange={roundType => {
                                                                    if (roundType === 'aptitude' || roundType === 'gd' || roundType === 'coding' || roundType === 'hr') {
                                                                        updateApplicationStatus({ 
                                                                            applicationId: application._id, 
                                                                            newStatus: 'ongoing', 
                                                                            roundType 
                                                                        });
                                                                    }
                                                                }}
                                                            >
                                                                <SelectTrigger className="w-[100px]">
                                                                    <SelectValue placeholder="Round" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="aptitude">Aptitude</SelectItem>
                                                                    <SelectItem value="gd">GD</SelectItem>
                                                                    <SelectItem value="coding">Coding</SelectItem>
                                                                    <SelectItem value="hr">HR</SelectItem>
                                                                </SelectContent>
                                                            </Select>

                                                            <Select
                                                                onValueChange={roundStatus => {
                                                                    if (roundStatus === 'pending' || roundStatus === 'qualified' || roundStatus === 'disqualified') {
                                                                        updateApplicationStatus({ 
                                                                            applicationId: application._id, 
                                                                            newStatus: 'ongoing', 
                                                                            roundStatus 
                                                                        });
                                                                    }
                                                                }}
                                                            >
                                                                <SelectTrigger className="w-[120px]">
                                                                    <SelectValue placeholder="Status" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="pending">Pending</SelectItem>
                                                                    <SelectItem value="qualified">Qualified</SelectItem>
                                                                    <SelectItem value="disqualified">Disqualified</SelectItem>
                                                                </SelectContent>
                                                            </Select>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{application.cgpa}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon"
                                                        onClick={() => handleViewResume(application.resume)}
                                                    >
                                                        <FileText className="h-4 w-4" />
                                                    </Button>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon"
                                                        onClick={() => handleEditApplication(application)}
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                </div>
                                {/* Card/List view for mobile */}
                                <div className="block sm:hidden space-y-4">
                                    {filteredApplications.map((application) => (
                                        <div key={application.id} className="rounded-lg border p-4 shadow-sm bg-white">
                                            <div className="flex justify-between items-center mb-2">
                                                <div>
                                                    <div className="font-semibold">{application.studentName}</div>
                                                    <div className="text-xs text-muted-foreground">{application.studentId}</div>
                                                </div>
                                                <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
                                            </div>
                                            <div className="mb-1">
                                                <span className="font-medium">{companies.find(c => c._id === application.companyName)?.name || application.companyName}</span>
                                                <span className="ml-2 text-xs text-muted-foreground">
                                                    {(companies.find(c => c._id === application.companyName)?.position) || application.position}
                                                </span>
                                            </div>
                                            <div className="mb-1 text-xs text-muted-foreground">
                                                Applied: {new Date(application.applicationDate).toLocaleDateString()}
                                            </div>
                                            <div className="mb-1 text-xs text-muted-foreground">
                                                CGPA: {application.cgpa}
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon"
                                                    onClick={() => handleViewResume(application.resume)}
                                                >
                                                    <FileText className="h-4 w-4" />
                                                </Button>
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon"
                                                    onClick={() => handleEditApplication(application)}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Placement Drives Tab */}
                <TabsContent value="drives">
                    <Card>
                        <CardHeader>
                            <CardTitle>Placement Drives</CardTitle>
                            <CardDescription>View and manage upcoming placement drives</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                <Button className="mb-4" onClick={() => setShowScheduleDriveModal(true)}>
                                    Schedule New Drive
                                </Button>
                                {/* Table for sm+ screens */}
                                <div className="overflow-x-auto hidden sm:block">
                                    <Table className="rounded-lg overflow-hidden shadow-sm">
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Company</TableHead>
                                                <TableHead>Round</TableHead>
                                                <TableHead>Date</TableHead>
                                                <TableHead>Time</TableHead>
                                                <TableHead>Venue</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead>Action</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {companies.flatMap(company =>
                                                (company.rounds || []).map(round => (
                                                    <TableRow key={company.id + round.id}>
                                                        <TableCell>{company.name}</TableCell>
                                                        <TableCell>{round.name}</TableCell>
                                                        <TableCell>{round.date}</TableCell>
                                                        <TableCell>{round.time}</TableCell>
                                                        <TableCell>{round.venue}</TableCell>
                                                        <TableCell>
                                                            <Badge className={round.status === 'pending' ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'}>
                                                                {round.status}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => {
                                                                    setSelectedDrive({
                                                                        id: company.id,
                                                                        companyName: company.name,
                                                                        companyPosition: company.position,
                                                                        companyPackage: company.package,
                                                                        eligibility: company.eligibility,
                                                                        jobType: company.jobType,
                                                                        workLocation: company.workLocation,
                                                                        date: company.date,
                                                                        venue: company.locationDetails,
                                                                        registeredStudents: 0,
                                                                        status: company.status,
                                                                        rounds: company.rounds || [],
                                                                        registrationDeadline: company.applicationDeadline,
                                                                        description: company.jobDescription,
                                                                        requirements: company.requiredSkills.join(', '),
                                                                        contactPerson: '',
                                                                        contactEmail: '',
                                                                        maxRegistrations: 0
                                                                    });
                                                                    setShowDriveModal(true);
                                                                }}
                                                            >
                                                                Manage
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))
                                            )}
                                        </TableBody>
                                    </Table>
                                </div>
                                {/* Card/List view for mobile */}
                                <div className="block sm:hidden space-y-4">
                                    {companies.flatMap(company =>
                                        (company.rounds || []).map(round => (
                                            <div key={company.id + round.id} className="rounded-lg border p-4 shadow-sm bg-white">
                                                <div className="flex justify-between items-center mb-2">
                                                    <div>
                                                        <div className="font-semibold">{company.name}</div>
                                                        <div className="text-xs text-muted-foreground">{round.name}</div>
                                                    </div>
                                                    <Badge className={round.status === 'pending' ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'}>{round.status}</Badge>
                                                </div>
                                                <div className="mb-1 text-xs text-muted-foreground">
                                                    Date: {round.date} | Time: {round.time}
                                                </div>
                                                <div className="mb-1 text-xs text-muted-foreground">
                                                    Venue: {round.venue}
                                                </div>
                                                <div className="flex gap-2 mt-2">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => {
                                                            setSelectedDrive({
                                                                id: company.id,
                                                                companyName: company.name,
                                                                companyPosition: company.position,
                                                                companyPackage: company.package,
                                                                eligibility: company.eligibility,
                                                                jobType: company.jobType,
                                                                workLocation: company.workLocation,
                                                                date: company.date,
                                                                venue: company.locationDetails,
                                                                registeredStudents: 0,
                                                                status: company.status,
                                                                rounds: company.rounds || [],
                                                                registrationDeadline: company.applicationDeadline,
                                                                description: company.jobDescription,
                                                                requirements: company.requiredSkills.join(', '),
                                                                contactPerson: '',
                                                                contactEmail: '',
                                                                maxRegistrations: 0
                                                            });
                                                            setShowDriveModal(true);
                                                        }}
                                                    >
                                                        Manage
                                                    </Button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Modals */}
            <AddCompanyModal
                isOpen={showAddCompanyModal}
                onClose={() => setShowAddCompanyModal(false)}
                onSubmit={handleAddCompanySubmit}
            />
            <AddCompanyModal
                isOpen={showEditCompanyModal}
                onClose={() => {
                    setShowEditCompanyModal(false);
                    setSelectedCompany(null);
                }}
                onSubmit={handleEditCompanySubmit}
                initialData={selectedCompany}
            />
            <ScheduleDriveModal
                isOpen={showScheduleDriveModal}
                onClose={() => setShowScheduleDriveModal(false)}
                onSubmit={handleScheduleDriveSubmit}
                company={selectedCompany}
            />
            <CompanyDetailsModal
                isOpen={showCompanyDetails}
                onClose={() => {
                    setShowCompanyDetails(false);
                    setSelectedCompany(null);
                }}
                company={selectedCompany}
                onEdit={() => {
                    console.log('Editing company:', selectedCompany);
                    setShowEditCompanyModal(true);
                }}
            />
            <StudentDetailsModal
                isOpen={showStudentModal}
                onClose={() => setShowStudentModal(false)}
                student={selectedStudent}
            />
            <DriveManagementModal
                isOpen={showDriveModal}
                onClose={() => setShowDriveModal(false)}
                drive={selectedDrive}
                onUpdateStatus={handleUpdateDriveStatus}
                applications={applications}
            />
            <ManageApplicationsModal
                isOpen={showManageApplicationsModal}
                onClose={() => setShowManageApplicationsModal(false)}
                company={selectedCompany}
                applications={applications}
                onUpdateStatus={updateApplicationStatus}
                companies={companies}
            />
        </div>
    );
}

// Add missing helper function
const getStatusColor = (status: string) => {
    switch (status) {
        case 'upcoming':
            return 'bg-blue-500 text-white';
        case 'ongoing':
            return 'bg-green-500 text-white';
        case 'completed':
            return 'bg-gray-500 text-white';
        default:
            return 'bg-gray-500 text-white';
    }
};

// Add the AddCompanyModal component definition
const AddCompanyModal = ({ isOpen, onClose, onSubmit, initialData }: { 
    isOpen: boolean; 
    onClose: () => void; 
    onSubmit: (data: AddCompanyFormData) => void;
    initialData?: Company;
}) => {
    const [formData, setFormData] = useState<AddCompanyFormData>(() => ({
        name: initialData?.name || '',
        position: initialData?.position || '',
        package: initialData?.package || '',
        date: initialData?.date || '',
        applicationDeadline: initialData?.applicationDeadline || '',
            eligibility: {
            cgpa: initialData?.eligibility?.cgpa || 0,
            backlogs: initialData?.eligibility?.backlogs || 0,
            branches: initialData?.eligibility?.branches || [],
            yearOfPassing: initialData?.eligibility?.yearOfPassing || '',
            requiredYear: initialData?.eligibility?.requiredYear || '',
            requiredSemester: initialData?.eligibility?.requiredSemester || '',
        },
        jobType: initialData?.jobType || 'full-time',
        workLocation: initialData?.workLocation || 'onsite',
        locationDetails: initialData?.locationDetails || '',
        jobDescription: initialData?.jobDescription || '',
        requiredSkills: initialData?.requiredSkills || [],
        additionalInfo: initialData?.additionalInfo || '',
        links: initialData?.links || [],
    }));

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name,
                position: initialData.position,
                package: initialData.package,
                date: initialData.date,
                applicationDeadline: initialData.applicationDeadline,
                eligibility: {
                    cgpa: initialData.eligibility.cgpa,
                    backlogs: initialData.eligibility.backlogs,
                    branches: initialData.eligibility.branches,
                    yearOfPassing: initialData.eligibility.yearOfPassing,
                    requiredYear: initialData.eligibility.requiredYear || '',
                    requiredSemester: initialData.eligibility.requiredSemester || '',
                },
                jobType: initialData.jobType,
                workLocation: initialData.workLocation,
                locationDetails: initialData.locationDetails,
                jobDescription: initialData.jobDescription,
                requiredSkills: initialData.requiredSkills,
                additionalInfo: initialData.additionalInfo,
                links: initialData.links || [],
            });
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
        onClose();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEligibilityChange = (field: keyof typeof formData.eligibility, value: any) => {
        setFormData(prev => ({
            ...prev,
            eligibility: {
                ...prev.eligibility,
                [field]: value
            }
        }));
    };

    const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const skills = e.target.value.split(',').map(skill => skill.trim()).filter(Boolean);
        setFormData(prev => ({
            ...prev,
            requiredSkills: skills
        }));
    };

    const handleLinksChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const links = e.target.value.split(',').map(link => link.trim()).filter(Boolean);
        setFormData(prev => ({
            ...prev,
            links: links
        }));
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{initialData ? 'Edit Company' : 'Add New Company'}</DialogTitle>
                    <DialogDescription>
                        {initialData ? 'Update company information' : 'Fill in the details to add a new company'}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="Name">Company Name</Label>
                                <Input
                                    id="Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="border-gray-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="Position">Position</Label>
                                <Input
                                    id="Position"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleInputChange}
                                    className="border-gray-300"
                                />
                            </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="Package">Package (LPA)</Label>
                            <Input
                                id="Package"
                                name="package"
                                value={formData.package}
                                onChange={handleInputChange}
                                className="border-gray-300"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="Date">Drive Date</Label>
                            <Input
                                id="Date"
                                name="date"
                                type="date"
                                value={formData.date}
                                onChange={handleInputChange}
                                className="border-gray-300"
                            />
                        </div>
                    </div>

                        <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="ApplicationDeadline">Application Deadline</Label>
                            <Input
                                id="ApplicationDeadline"
                                name="applicationDeadline"
                                type="datetime-local"
                                value={formData.applicationDeadline}
                                onChange={handleInputChange}
                                className="border-gray-300"
                            />
                        </div>
                            <div className="space-y-2">
                                <Label htmlFor="JobType">Job Type</Label>
                                <Select
                                    value={formData.jobType}
                                onValueChange={(value) => setFormData(prev => ({ ...prev, jobType: value as 'full-time' | 'part-time' | 'internship' }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select job type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="full-time">Full Time</SelectItem>
                                        <SelectItem value="part-time">Part Time</SelectItem>
                                        <SelectItem value="internship">Internship</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="WorkLocation">Work Location</Label>
                                <Select
                                    value={formData.workLocation}
                                onValueChange={(value) => setFormData(prev => ({ ...prev, workLocation: value as 'remote' | 'hybrid' | 'onsite' }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select work location" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="onsite">On-site</SelectItem>
                                        <SelectItem value="remote">Remote</SelectItem>
                                        <SelectItem value="hybrid">Hybrid</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="LocationDetails">Location Details</Label>
                                <Input
                                    id="LocationDetails"
                                    name="locationDetails"
                                    value={formData.locationDetails}
                                    onChange={handleInputChange}
                                    className="border-gray-300"
                                />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Eligibility Criteria</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="Cgpa">Minimum CGPA</Label>
                                <Input
                                    id="Cgpa"
                                    name="eligibility.cgpa"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    max="10"
                                    value={formData.eligibility.cgpa}
                                    onChange={(e) => handleEligibilityChange('cgpa', parseFloat(e.target.value))}
                                    className="border-gray-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="Backlogs">Maximum Backlogs</Label>
                                <Input
                                    id="Backlogs"
                                    name="eligibility.backlogs"
                                    type="number"
                                    min="0"
                                    value={formData.eligibility.backlogs}
                                    onChange={(e) => handleEligibilityChange('backlogs', parseInt(e.target.value))}
                                    className="border-gray-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="YearOfPassing">Year of Passing</Label>
                                <Input
                                    id="YearOfPassing"
                                    name="eligibility.yearOfPassing"
                                    value={formData.eligibility.yearOfPassing}
                                    onChange={(e) => handleEligibilityChange('yearOfPassing', e.target.value)}
                                    className="border-gray-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="Branches">Eligible Branches</Label>
                                <Input
                                    id="Branches"
                                    name="eligibility.branches"
                                    value={formData.eligibility.branches.join(', ')}
                                    onChange={(e) => handleEligibilityChange('branches', e.target.value.split(',').map(b => b.trim()))}
                                    className="border-gray-300"
                                />
                        </div>
                            <div className="space-y-2">
                                <Label htmlFor="RequiredYear">Required Year of Study</Label>
                                <Input
                                    id="RequiredYear"
                                    name="eligibility.requiredYear"
                                    value={formData.eligibility.requiredYear}
                                    onChange={(e) => handleEligibilityChange('requiredYear', e.target.value)}
                                    className="border-gray-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="RequiredSemester">Required Semester</Label>
                                <Input
                                    id="RequiredSemester"
                                    name="eligibility.requiredSemester"
                                    value={formData.eligibility.requiredSemester}
                                    onChange={(e) => handleEligibilityChange('requiredSemester', e.target.value)}
                                    className="border-gray-300"
                                />
                            </div>
                        </div>
                    </div>

                            <div className="space-y-2">
                                <Label htmlFor="JobDescription">Job Description</Label>
                                <Textarea
                                    id="JobDescription"
                            name="jobDescription"
                                    value={formData.jobDescription}
                            onChange={handleInputChange}
                                    className="border-gray-300"
                            rows={4}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="RequiredSkills">Required Skills (comma-separated)</Label>
                                <Input
                                    id="RequiredSkills"
                                    name="requiredSkills"
                                    value={formData.requiredSkills.join(', ')}
                            onChange={handleSkillsChange}
                                    className="border-gray-300"
                            placeholder="e.g., JavaScript, React, Node.js"
                            required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="AdditionalInfo">Additional Information</Label>
                                <Textarea
                                    id="AdditionalInfo"
                            name="additionalInfo"
                                    value={formData.additionalInfo}
                            onChange={handleInputChange}
                                    className="border-gray-300"
                                    rows={3}
                                    placeholder="Any additional information about the job or selection process"
                                />
                            </div>

                    <div className="space-y-2">
                        <Label htmlFor="Links">Important Links (comma-separated)</Label>
                        <Input
                            id="Links"
                            name="links"
                            value={formData.links?.join(', ') || ''}
                            onChange={handleLinksChange}
                            className="border-gray-300"
                        />
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" className={buttonStyles}>
                            {initialData ? 'Update Company' : 'Add Company'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

// Add ScheduleDriveModal component
const ScheduleDriveModal = ({
  isOpen,
  onClose,
  onSubmit,
  company
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ScheduleDriveData) => void;
  company: Company | null;
}) => {
  const [rounds, setRounds] = useState<DriveRound[]>([
    { name: '', date: '', time: '', venue: '' }
  ]);

  const handleRoundChange = (index: number, field: string, value: string) => {
    setRounds(prev => prev.map((r, i) => i === index ? { ...r, [field]: value } : r));
  };

  const handleAddRound = () => {
    setRounds(prev => [...prev, { name: '', date: '', time: '', venue: '' }]);
  };

  const handleRemoveRound = (index: number) => {
    setRounds(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ rounds });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Schedule Drive {company ? `for ${company.name}` : ''}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Drive Rounds</h3>
            {rounds.map((round, idx) => (
              <div key={idx} className="grid grid-cols-4 gap-2 items-end">
                <div>
                  <Label>Round Name</Label>
                  <Input value={round.name} onChange={e => handleRoundChange(idx, 'name', e.target.value)} required />
                </div>
                <div>
                  <Label>Date</Label>
                  <Input type="date" value={round.date} onChange={e => handleRoundChange(idx, 'date', e.target.value)} required />
                </div>
                <div>
                  <Label>Time</Label>
                  <Input type="time" value={round.time} onChange={e => handleRoundChange(idx, 'time', e.target.value)} required />
                </div>
                <div>
                  <Label>Venue</Label>
                  <Input value={round.venue} onChange={e => handleRoundChange(idx, 'venue', e.target.value)} required />
                </div>
                <Button type="button" variant="outline" onClick={() => handleRemoveRound(idx)} disabled={rounds.length === 1} className="mt-2">Remove</Button>
              </div>
            ))}
            <Button type="button" variant="outline" onClick={handleAddRound}>Add Round</Button>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Schedule Drive</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Add CompanyDetailsModal component
const CompanyDetailsModal = ({ isOpen, onClose, company, onEdit }: {
    isOpen: boolean;
    onClose: () => void;
    company: Company | null;
    onEdit: () => void;
}) => {
    if (!company) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="h-16 w-16 rounded-lg border flex items-center justify-center bg-muted">
                                <Building className="h-8 w-8" />
                            </div>
                            <div>
                                <DialogTitle className="text-2xl">{company.name}</DialogTitle>
                                <DialogDescription>{company.position}</DialogDescription>
                            </div>
                        </div>
                        <Badge className={cn(
                            "capitalize",
                            getStatusColor(getDriveStatus(company.date))
                        )}>
                            {getDriveStatus(company.date)}
                        </Badge>
                    </div>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Key Details Section */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Package</p>
                            <p className="font-semibold text-lg">{company.package}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Job Type</p>
                            <p className="font-semibold">{company.jobType}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Work Location</p>
                            <p className="font-semibold">{company.workLocation}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Location Details</p>
                            <p className="font-semibold">{company.locationDetails || 'Not specified'}</p>
                        </div>
                    </div>

                    {/* Important Dates */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Important Dates</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 border rounded-lg">
                                <p className="text-sm text-muted-foreground">Drive Date</p>
                                <p className="font-semibold">
                                    {new Date(company.date).toLocaleDateString('en-US', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                            <div className="p-4 border rounded-lg">
                                <p className="text-sm text-muted-foreground">Application Deadline</p>
                                <p className="font-semibold">
                                    {new Date(company.applicationDeadline).toLocaleDateString('en-US', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Eligibility Criteria */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Eligibility Criteria</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 border rounded-lg">
                                <p className="text-sm text-muted-foreground">Minimum CGPA</p>
                                <p className="font-semibold">{company.eligibility.cgpa}</p>
                            </div>
                            <div className="p-4 border rounded-lg">
                                <p className="text-sm text-muted-foreground">Maximum Backlogs</p>
                                <p className="font-semibold">{company.eligibility.backlogs}</p>
                            </div>
                            <div className="p-4 border rounded-lg col-span-2">
                                <p className="text-sm text-muted-foreground">Eligible Branches</p>
                                <p className="font-semibold">
                                    {company.eligibility.branches.length > 0 
                                        ? company.eligibility.branches.join(', ')
                                        : 'All branches eligible'}
                                </p>
                            </div>
                            <div className="p-4 border rounded-lg col-span-2">
                                <p className="text-sm text-muted-foreground">Year of Passing</p>
                                <p className="font-semibold">{company.eligibility.yearOfPassing}</p>
                            </div>
                        </div>
                    </div>

                    {/* Job Description */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Job Description</h3>
                        <div className="prose max-w-none">
                            <p className="whitespace-pre-wrap">{company.jobDescription}</p>
                        </div>
                    </div>

                    {/* Required Skills */}
                    {company.requiredSkills.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Required Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {company.requiredSkills.map((skill, index) => (
                                    <Badge key={index} variant="secondary">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Additional Information */}
                    {company.additionalInfo && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Additional Information</h3>
                            <div className="prose max-w-none">
                                <p className="whitespace-pre-wrap">{company.additionalInfo}</p>
                            </div>
                        </div>
                    )}

                    {/* Drive Rounds */}
                    {company.rounds && company.rounds.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Drive Rounds</h3>
                            <div className="space-y-4">
                                {company.rounds.map((round, index) => (
                                    <div key={round.id} className="p-4 border rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-medium">{round.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {new Date(round.date).toLocaleDateString()} at {round.time}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    Venue: {round.venue}
                                                </p>
                                            </div>
                                            <Badge className={cn(
                                                "capitalize",
                                                round.status === 'pending' ? "bg-yellow-500" : "bg-green-500"
                                            )}>
                                                {round.status}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                    <Button onClick={onEdit}>
                        Edit Details
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

// Add StudentDetailsModal component
const StudentDetailsModal = ({ isOpen, onClose, student }: {
    isOpen: boolean;
    onClose: () => void;
    student: StudentApplication | null;
}) => {
    if (!student) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Student Application Details</DialogTitle>
                    <DialogDescription>View and manage student application</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Student Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Student Information</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Name</p>
                                <p className="font-medium">{student.studentName}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Student ID</p>
                                <p className="font-medium">{student.studentId}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Branch</p>
                                <p className="font-medium">{student.branch}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">CGPA</p>
                                <p className="font-medium">{student.cgpa}</p>
                            </div>
                        </div>
                    </div>

                    {/* Application Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Application Details</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Company</p>
                                <p className="font-medium">{student.companyName}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Position</p>
                                <p className="font-medium">{student.position}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Application Date</p>
                                <p className="font-medium">
                                    {new Date(student.applicationDate).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Status</p>
                                <Badge className={getStatusColor(student.status)}>
                                    {student.status}
                                </Badge>
                            </div>
                        </div>
                    </div>

                    {/* Resume Preview */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Resume</h3>
                        <div className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-muted-foreground">{student.resume}</p>
                                <Button variant="outline" onClick={() => window.open(student.resume, '_blank')}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    View Resume
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

// Add DriveManagementModal component
const DriveManagementModal = ({ 
    isOpen, 
    onClose, 
    drive,
    onUpdateStatus,
    applications 
}: {
    isOpen: boolean;
    onClose: () => void;
    drive: PlacementDrive | null;
    onUpdateStatus: (driveId: string, roundIndex: number, newStatus: 'pending' | 'completed') => void;
    applications: StudentApplication[];
}) => {
    if (!drive) return null;

    // Get all applications for this company
    const driveApplications = applications.filter(app => app.companyName === drive.id);
    
    // Get qualified students for each round
    const getQualifiedStudents = (roundIndex: number) => {
        if (roundIndex === 0) {
            // For first round, all registered students are eligible
            return driveApplications;
        }

        // For subsequent rounds, only students who qualified the previous round
        return driveApplications.filter(app => {
            const roundType = drive.rounds[roundIndex - 1].name.toLowerCase();
            return app.roundStatus?.[roundType as 'aptitude' | 'gd' | 'coding' | 'hr'] === 'qualified';
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Manage Drive: {drive.companyName}</DialogTitle>
                    <DialogDescription>
                        {new Date(drive.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Drive Overview */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 bg-muted rounded-lg">
                            <p className="text-sm text-muted-foreground">Venue</p>
                            <p className="font-medium">{drive.venue}</p>
                        </div>
                        <div className="p-4 bg-muted rounded-lg">
                            <p className="text-sm text-muted-foreground">Registered Students</p>
                            <p className="font-medium">{driveApplications.length}</p>
                        </div>
                        <div className="p-4 bg-muted rounded-lg">
                            <p className="text-sm text-muted-foreground">Total Rounds</p>
                            <p className="font-medium">{drive.rounds.length}</p>
                        </div>
                    </div>

                    {/* Rounds Timeline */}
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium">Schedule</h4>
                        <div className="space-y-4">
                            {drive.rounds.map((round, index) => {
                                const qualifiedStudents = getQualifiedStudents(index);
                                const previousRoundCompleted = index === 0 || drive.rounds[index - 1].status === 'completed';
                                
                                return (
                                <div key={index} className="flex items-center gap-4">
                                    <div className="w-12 text-sm text-muted-foreground">
                                        {round.time}
                                    </div>
                                    <div className="flex-1 p-4 border rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-medium">{round.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {round.venue}
                                                </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        Eligible Students: {qualifiedStudents.length}
                                                    </p>
                                            </div>
                                            <Select
                                                value={round.status}
                                                    onValueChange={(value) => {
                                                        if (!previousRoundCompleted) {
                                                            toast.error("Complete previous round first");
                                                            return;
                                                        }
                                                        onUpdateStatus(drive.id, index, value as 'pending' | 'completed');
                                                    }}
                                                    disabled={!previousRoundCompleted}
                                            >
                                                <SelectTrigger className="w-[130px]">
                                                    <SelectValue>
                                                            <Badge className={cn(
                                                                "capitalize",
                                                                round.status === 'pending' ? "bg-blue-500" : "bg-green-500"
                                                            )}>
                                                            {round.status}
                                                        </Badge>
                                                    </SelectValue>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="pending">Pending</SelectItem>
                                                    <SelectItem value="completed">Completed</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                            {round.status === 'completed' && (
                                                <div className="mt-4">
                                                    <p className="text-sm font-medium mb-2">Qualified Students</p>
                                                    <div className="text-sm text-muted-foreground">
                                                        {qualifiedStudents.filter(app => 
                                                            app.roundStatus?.[round.name.toLowerCase() as 'aptitude' | 'gd' | 'coding' | 'hr'] === 'qualified'
                                                        ).length} students qualified
                                    </div>
                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

// Add ManageApplicationsModal component
const ManageApplicationsModal = ({ 
    isOpen, 
    onClose, 
    company, 
    applications,
    onUpdateStatus,
    companies
}: {
    isOpen: boolean;
    onClose: () => void;
    company: Company | null;
    applications: StudentApplication[];
    onUpdateStatus: (update: ApplicationStatusUpdate) => void;
    companies: Company[];
}) => {
    if (!company) return null;

    const companyApplications = applications.filter(app => app.companyName === company._id);

    const handleStatusChange = (applicationId: string, newStatus: 'ongoing' | 'shortlisted' | 'registered' | 'waitlisted' | 'rejected') => {
        onUpdateStatus({ applicationId, newStatus });
    };

    const handleRoundStatusChange = (
        applicationId: string,
        roundType: 'aptitude' | 'gd' | 'coding' | 'hr',
        roundStatus: 'pending' | 'qualified' | 'disqualified'
    ) => {
        onUpdateStatus({ applicationId, newStatus: 'ongoing', roundType, roundStatus });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Manage Applications - {company.name}</DialogTitle>
                    <DialogDescription>View and manage student applications for {company.position}</DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Total Applications</p>
                            <p className="text-2xl font-bold">{companyApplications.length}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleExportApplications(companyApplications)}
                            >
                                <FileText className="mr-2 h-4 w-4" />
                                Export List
                            </Button>
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleSendUpdates(companyApplications)}
                            >
                                <Mail className="mr-2 h-4 w-4" />
                                Send Updates
                            </Button>
                        </div>
                    </div>

                    {/* Desktop View */}
                    <div className="hidden sm:block">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead>Company & Position</TableHead>
                                    <TableHead>Application Date</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>CGPA</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {companyApplications.map((application) => {
                                    const companyObj = companies.find(c => c._id === application.companyName);
                                    return (
                                        <TableRow key={application._id}>
                                            <TableCell>{application.studentName}</TableCell>
                                            <TableCell>
                                                {companyObj ? (
                                                    <>
                                                        <div>{companyObj.name}</div>
                                                        <div className="text-xs text-muted-foreground">{companyObj.position}</div>
                                                    </>
                                                ) : (
                                                    <>
                                                        <div>{application.companyName}</div>
                                                        <div className="text-xs text-muted-foreground">{application.position}</div>
                                                    </>
                                                )}
                                            </TableCell>
                                            <TableCell>{new Date(application.applicationDate).toLocaleDateString()}</TableCell>
                                            <TableCell>{application.status}</TableCell>
                                            <TableCell>{application.cgpa}</TableCell>
                                            <TableCell>
                                                {/* Status update example */}
                                                <Button onClick={() => handleStatusChange(application._id, 'shortlisted')}>Shortlist</Button>
                                                {/* Add more actions as needed */}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile View */}
                    <div className="block sm:hidden space-y-4">
                        {companyApplications.map((application) => (
                            <div key={application.id} className="p-4 border rounded-lg space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold">{application.studentName}</h3>
                                        <p className="text-sm text-muted-foreground">{application.studentId}</p>
                                    </div>
                                    <Badge className={getStatusColor(application.status)}>
                                        {application.status}
                                    </Badge>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div>
                                        <p className="text-muted-foreground">Branch</p>
                                        <p>{application.branch}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">CGPA</p>
                                        <p>{application.cgpa}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Application Date</p>
                                        <p>{new Date(application.applicationDate).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Select
                                        value={application.status}
                                        onValueChange={newStatus => handleStatusChange(application._id, newStatus)}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue>
                                                <Badge className={getStatusColor(application.status)}>
                                                    {application.status}
                                                </Badge>
                                            </SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ongoing">Ongoing</SelectItem>
                                            <SelectItem value="shortlisted">Shortlisted</SelectItem>
                                            <SelectItem value="registered">Registered</SelectItem>
                                            <SelectItem value="waitlisted">Waitlisted</SelectItem>
                                            <SelectItem value="rejected">Rejected</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    <div className="flex gap-2">
                                        <Select
                                            onValueChange={roundType => {
                                                if (roundType === 'aptitude' || roundType === 'gd' || roundType === 'coding' || roundType === 'hr') {
                                                    updateApplicationStatus({
                                                        applicationId: application._id,
                                                        newStatus: 'ongoing',
                                                        roundType
                                                    });
                                                }
                                            }}
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Round" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="aptitude">Aptitude</SelectItem>
                                                <SelectItem value="gd">GD</SelectItem>
                                                <SelectItem value="coding">Coding</SelectItem>
                                                <SelectItem value="hr">HR</SelectItem>
                                            </SelectContent>
                                        </Select>

                                        <Select
                                            onValueChange={roundStatus => {
                                                if (roundStatus === 'pending' || roundStatus === 'qualified' || roundStatus === 'disqualified') {
                                                    updateApplicationStatus({
                                                        applicationId: application._id,
                                                        newStatus: 'ongoing',
                                                        roundStatus
                                                    });
                                                }
                                            }}
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="qualified">Qualified</SelectItem>
                                                <SelectItem value="disqualified">Disqualified</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <Button 
                                        variant="ghost" 
                                        size="icon"
                                        onClick={() => handleViewResume(application.resume)}
                                    >
                                        <FileText className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                        variant="ghost" 
                                        size="icon"
                                        onClick={() => handleEditApplication(application)}
                                    >
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

const handleStatusChange = (applicationId, newStatus) => {
  updateApplicationStatus({ applicationId, newStatus });
};
