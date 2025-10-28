import { Badge } from "@/components/ui/badge";
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input, Label } from "@/components/ui/BasicUI";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Briefcase, Calendar, MapPin, Building, Users, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";

import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

interface User {
    id: string;
    name: string;
    branch: string;
    cgpa: number;
}

interface Company {
    _id: string;
    name: string;
    position: string;
    package: string;
    date: string;
    status: 'upcoming' | 'ongoing' | 'completed';
    applicationDeadline: string;
    locationDetails: string;
    type?: string;
    openPositions?: number;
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

interface ApplicationFormData {
    resume: File | null;
    referralCode: string;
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

const API_URL = '/api/companies';
const APPLICATIONS_API_URL = '/api/applications';

const HODViewCompany = () => {
    const { user } = useAuth();
    const [companies, setCompanies] = useState<Company[]>([]);
    const [applications, setApplications] = useState<StudentApplication[]>([]);
    const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
    const [showCompanyDetails, setShowCompanyDetails] = useState(false);
    const [showApplyConfirmation, setShowApplyConfirmation] = useState(false);
    const [showApplicationForm, setShowApplicationForm] = useState(false);
    const [applicationFormData, setApplicationFormData] = useState<ApplicationFormData>({
        resume: null,
        referralCode: ''
    });

    useEffect(() => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setCompanies(data))
            .catch(() => setCompanies([]));
    }, []);

    useEffect(() => {
        fetch(APPLICATIONS_API_URL)
            .then(res => res.json())
            .then(data => setApplications(data))
            .catch(() => setApplications([]));
    }, []);

    const studentApplications = applications.filter(app => app.studentId === user?.id) as StudentApplication[];

    const handleViewCompany = (company: Company) => {
        setSelectedCompany(company);
        setShowCompanyDetails(true);
    };

    const handleApplyClick = (company: Company) => {
        setSelectedCompany(company);
        setShowApplicationForm(true);
    };

    const handleFormSubmit = (formData: ApplicationFormData) => {
        setApplicationFormData(formData);
        setShowApplicationForm(false);
        setShowApplyConfirmation(true);
    };

    const handleApply = async (company: Company) => {
        if (!applicationFormData || !user) return;

        const alreadyApplied = applications.some(app => app.studentId === user.id && app.companyName === company._id);
        if (alreadyApplied) {
            toast.error("You have already applied to this company");
            return;
        }

        const newApplication = {
            studentName: user.name,
            studentId: user.id,
            branch: user.branch ?? '',
            cgpa: user.cgpa ?? '',
            companyName: company._id,
            position: company.position,
            applicationDate: new Date().toISOString().split('T')[0],
            status: 'ongoing',
            roundStatus: {
                aptitude: 'pending',
                gd: 'pending',
                coding: 'pending',
                hr: 'pending'
            },
            resume: applicationFormData.resume ? URL.createObjectURL(applicationFormData.resume) : ''
        };

        try {
            const res = await fetch(APPLICATIONS_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newApplication)
            });
            if (!res.ok) throw new Error('Failed to apply');
            const saved = await res.json();
            setApplications(prev => [...prev, saved]);
            toast.success(`Successfully applied to ${company.name}`);
        } catch {
            toast.error('Failed to apply');
        }
        setShowApplyConfirmation(false);
        setSelectedCompany(null);
        setApplicationFormData({ resume: null, referralCode: '' });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'ongoing':
                return 'bg-blue-500 text-white';
            case 'shortlisted':
                return 'bg-purple-500 text-white';
            case 'registered':
                return 'bg-green-500 text-white';
            case 'waitlisted':
                return 'bg-orange-500 text-white';
            case 'rejected':
                return 'bg-red-500 text-white';
            default:
                return 'bg-gray-500 text-white';
        }
    };

    return (
        <div className="container mx-auto p-6">
            <Tabs defaultValue="companies" className="space-y-6">
                <TabsList>
                    <TabsTrigger value="companies">Available Companies</TabsTrigger>
                    <TabsTrigger value="applications">My Applications</TabsTrigger>
                </TabsList>

                <TabsContent value="companies">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {companies
                            .filter(company => company.status === 'upcoming')
                            .map((company) => (
                                <Card key={company._id} className="hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <CardTitle>{company.name}</CardTitle>
                                                <CardDescription>{company.position}</CardDescription>
                                            </div>
                                            <Badge className={cn(
                                                "capitalize",
                                                company.status === 'upcoming' && "bg-blue-500",
                                                company.status === 'ongoing' && "bg-green-500",
                                                company.status === 'completed' && "bg-gray-500"
                                            )}>
                                                {company.status}
                                            </Badge>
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
                                            onClick={() => handleViewCompany(company)}
                                        >
                                            View Details
                                        </Button>
                                        <Button 
                                            onClick={() => handleApplyClick(company)}
                                            disabled={studentApplications.some(app => app.companyName === company._id)}
                                        >
                                            Apply Now
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                    </div>
                </TabsContent>

                <TabsContent value="applications">
                    <Card>
                        <CardHeader>
                            <CardTitle>My Applications</CardTitle>
                            <CardDescription>Track your job applications and their status</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Company</TableHead>
                                        <TableHead>Position</TableHead>
                                        <TableHead>Applied Date</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Round Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {studentApplications.map((application) => {
                                        const company = companies.find(c => c._id === application.companyName);
                                        return (
                                            <TableRow key={application.id}>
                                                <TableCell>{company?.name}</TableCell>
                                                <TableCell>{application.position}</TableCell>
                                                <TableCell>
                                                    {new Date(application.applicationDate).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge className={getStatusColor(application.status)}>
                                                        {application.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {Object.entries(application.roundStatus || {}).map(([round, status]) => (
                                                            <div key={round} className="flex items-center gap-1.5 bg-gray-50 p-1.5 rounded">
                                                                <div className="flex flex-col">
                                                                    <span className="text-xs text-gray-500 capitalize">{round}</span>
                                                                    <Badge className={cn(
                                                                        "mt-1",
                                                                        status === 'pending' && "bg-yellow-500 hover:bg-yellow-600",
                                                                        status === 'qualified' && "bg-green-500 hover:bg-green-600",
                                                                        status === 'disqualified' && "bg-red-500 hover:bg-red-600"
                                                                    )}>
                                                                        {status}
                                                                    </Badge>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button 
                                                        variant="outline" 
                                                        size="sm"
                                                        onClick={() => window.open(application.resume, '_blank')}
                                                    >
                                                        View Resume
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Modals */}
            <CompanyDetailsModal
                isOpen={showCompanyDetails}
                onClose={() => setShowCompanyDetails(false)}
                company={selectedCompany}
                onApply={() => {
                    setShowCompanyDetails(false);
                    handleApplyClick(selectedCompany!);
                }}
                studentApplications={studentApplications}
            />
            <ApplicationFormModal
                isOpen={showApplicationForm}
                onClose={() => setShowApplicationForm(false)}
                onSubmit={handleFormSubmit}
                company={selectedCompany}
            />
            <ApplyConfirmationModal
                isOpen={showApplyConfirmation}
                onClose={() => setShowApplyConfirmation(false)}
                onApply={() => selectedCompany && handleApply(selectedCompany)}
                company={selectedCompany}
            />
        </div>
    );
};

const CompanyDetailsModal = ({ isOpen, onClose, company, onApply, studentApplications }: { 
    isOpen: boolean; 
    onClose: () => void; 
    company: Company | null;
    onApply: () => void;
    studentApplications: StudentApplication[];
}) => {
    if (!company) return null;

    const alreadyApplied = studentApplications.some(app => app.companyName === company._id);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                                <DialogTitle className="text-2xl">{company.name}</DialogTitle>
                                <DialogDescription>{company.position}</DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-2">Job Details</h3>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Briefcase className="h-4 w-4" />
                                    <span>Package: {company.package || 'Not specified'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>Deadline: {company.applicationDeadline ? new Date(company.applicationDeadline).toLocaleDateString() : 'Not specified'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4" />
                                    <span>{company.locationDetails || 'Location not specified'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Building className="h-4 w-4" />
                                    <span>{company.type || 'Type not specified'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4" />
                                    <span>Open Positions: {company.openPositions || 'Not specified'}</span>
                                </div>
                            </div>
                        </div>
                        {company.rounds && company.rounds.length > 0 && (
                            <div>
                                <h3 className="font-semibold mb-2">Drive Schedule / Rounds</h3>
                                <div className="space-y-2">
                                    {company.rounds.map((round) => (
                                        <div key={round.id} className="p-2 border rounded mb-2">
                                            <div className="font-medium">{round.name}</div>
                                            <div className="text-sm text-muted-foreground">
                                                Date: {round.date} | Time: {round.time} | Venue: {round.venue} | Status: {round.status}
                        </div>
                        </div>
                                    ))}
                        </div>
                    </div>
                        )}
                        <div>
                            <h3 className="font-semibold mb-2">Company Links</h3>
                            <div className="space-y-2">
                                {company.links && company.links.length > 0 ? (
                                    company.links.map((link, idx) => (
                                        <a
                                            key={idx}
                                            href={link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-blue-600 hover:underline"
                                        >
                                            {link}
                                        </a>
                                    ))
                                ) : (
                                    <p className="text-muted-foreground">No company links available</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                    <Button onClick={onApply} disabled={alreadyApplied}>
                        {alreadyApplied ? 'Already Applied' : 'Apply Now'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

interface ApplyConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onApply: (company: Company) => void;
    company: Company | null;
}

const ApplyConfirmationModal = ({ isOpen, onClose, onApply, company }: ApplyConfirmationModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">
                    Confirm Application
                </h3>
                <p className="mb-4">
                    Are you sure you want to apply to {company?.name}?
                </p>
                <div className="flex justify-end gap-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onApply(company)}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Apply
                    </button>
                </div>
            </div>
        </Modal>
    );
};

const ApplicationFormModal = ({ 
    isOpen, 
    onClose, 
    onSubmit, 
    company 
}: { 
    isOpen: boolean; 
    onClose: () => void; 
    onSubmit: (data: ApplicationFormData) => void;
    company: Company | null;
}) => {
    const [formData, setFormData] = useState<ApplicationFormData>({
        resume: null,
        referralCode: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Apply to {company?.name}</DialogTitle>
                    <DialogDescription>
                        Please upload your resume and provide a referral code if you have one.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        {/* Resume Upload */}
                        <div className="space-y-2">
                            <Label htmlFor="resume">Resume</Label>
                            <Input
                                id="resume"
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={(e) => {
                                    const file = e.target.files?.[0] || null;
                                    setFormData(prev => ({ ...prev, resume: file }));
                                }}
                                required
                            />
                            <p className="text-sm text-muted-foreground">
                                Accepted formats: PDF, DOC, DOCX
                            </p>
                        </div>

                        {/* Referral Code */}
                        <div className="space-y-2">
                            <Label htmlFor="referralCode">Referral Code (Optional)</Label>
                            <Input
                                id="referralCode"
                                type="text"
                                placeholder="Enter referral code if you have one"
                                value={formData.referralCode}
                                onChange={(e) => setFormData(prev => ({ ...prev, referralCode: e.target.value }))}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose} className="text-[#800000] border-[#800000] hover:bg-[#800000] hover:text-white">
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-[#800000] hover:bg-[#800000]/90">
                            Submit Application
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default HODViewCompany;
