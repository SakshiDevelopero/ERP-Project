import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Star,
  Building,
  Phone,
  Mail,
  Briefcase,
  Calendar, 
  FileText,
  Users,
  BookOpen,
  Download,
  Clock,
  GraduationCap,
  DollarSign,
  BarChart2,
  UserCheck,
  Award,
  BookOpen as Book,
  Layers,
  TrendingUp,
  CheckCircle,
  Bell,
  Search,
  Filter,
  QrCode,
  Printer,
  Zap,
  User2,
  Droplet,
  Shield,
  Monitor,
  Lock,
} from "lucide-react";
import { Button, Card } from "@/components/ui/BasicUI";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React, { useState, ChangeEvent, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import html2canvas from 'html2canvas';
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Table, TableHeader, TableBody, TableCell, TableRow, TableHead } from "@/components/ui/table";

interface AttendanceData {
  id: number;
  name: string;
  present: boolean;
}

interface AssignmentStats {
  submitted: number;
  pending: number;
  graded: number;
  total: number;
}

interface AttendanceStats {
  present: number;
  absent: number;
  leave: number;
  total: number;
}

interface PlacementStats {
  placed: number;
  inProcess: number;
  notStarted: number;
  averageSalary: string;
}

interface AssignmentSummaryStats {
  totalAssignments: number;
  submitted: number;
  pending: number;
  overdue: number;
  submissionRate: number;
  graded: number;
}

interface StudentAssignmentDetail {
  id: string;
  name: string;
  submitted: number;
  pending: number;
  overdue: number;
  grade: number;
  aiScore: number;
}

const StaffHome = () => {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showIdCard, setShowIdCard] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [lastLoginTime, setLastLoginTime] = useState<string>("");

  // Mock aggregated data for professional endeavors
  const [professionalEndeavorsStats, setProfessionalEndeavorsStats] = useState({
    research: [
      { name: 'Journal Papers', count: 5 },
      { name: 'Conference Papers', count: 8 },
      { name: 'Book Chapters', count: 2 },
    ],
    conferences: [
      { name: 'Conferences', count: 10 },
      { name: 'Workshops', count: 15 },
      { name: 'FDPs', count: 7 },
    ],
    teaching: {
      coursesTaught: 5,
      projectsGuided: 8,
    },
    awards: [
      { name: 'International', count: 1 },
      { name: 'National', count: 3 },
      { name: 'University', count: 5 },
    ],
  });

  // Add state for training and career development data
  const [trainingDevelopmentData, setTrainingDevelopmentData] = useState([
    { id: 1, type: 'Workshop', title: 'Advanced React Hooks', date: '2023-10-26', status: 'Completed' },
    { id: 2, type: 'Certification', title: 'AWS Cloud Practitioner', date: '2024-01-15', status: 'In Progress' },
    { id: 3, type: 'Seminar', title: 'AI in Education', date: '2023-11-20', status: 'Completed' },
  ]);

  // Add useEffect to handle last login time
  useEffect(() => {
    // Get last login time from localStorage
    const lastLogin = localStorage.getItem('lastLoginTime');
    if (lastLogin) {
      setLastLoginTime(lastLogin);
    }
    
    // Set current login time
    const currentLoginTime = new Date().toLocaleString();
    localStorage.setItem('lastLoginTime', currentLoginTime);
  }, []);

  // Add state for profile data
  const [profileData, setProfileData] = useState({
    personal: {
      firstName: "",
      middleName: "",
      lastName: "",
      subjects: [],
      dateOfBirth: "",
      bloodGroup: "",
    },
    contact: {
      email: "",
      phone: ""
    },
    employment: {
      institute: "",
      department: "",
      branch: "",
      joiningDate: "",
      experience: "",
    }
  });

  // Load profile data from localStorage when component mounts
  useEffect(() => {
    const savedProfileData = localStorage.getItem('staffProfileData');
    if (savedProfileData) {
      setProfileData(JSON.parse(savedProfileData));
    }
  }, []);

  // I will add state hooks for material upload and attendance data
  const [materialName, setMaterialName] = useState("");
  const [materialFile, setMaterialFile] = useState<File | null>(null);
  const [attendanceData, setAttendanceData] = useState<AttendanceData[]>([
    { id: 1, name: "John Doe", present: false },
    { id: 2, name: "Jane Smith", present: false },
  ]);
  // Add state for assignment submission
  const [assignmentFile, setAssignmentFile] = useState<File | null>(null);
  const [assignmentComments, setAssignmentComments] = useState("");
  // Load saved avatar from localStorage or use placeholder
  const initialAvatar = typeof window !== 'undefined' ? localStorage.getItem('staffAvatarSrc') : null;
  const [avatarSrc, setAvatarSrc] = useState<string>(initialAvatar || '/placeholder-avatar.jpg');
  // Handler for avatar file input and persist to localStorage
  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          const src = reader.result as string;
          setAvatarSrc(src);
          localStorage.setItem('staffAvatarSrc', src);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Mock data for analytics
  const assignmentStats = {
    submitted: 85,
    pending: 15,
    graded: 70,
    total: 100,
  };

  const attendanceStats = {
    present: 90,
    absent: 5,
    leave: 5,
    total: 100,
  };

  const placementStats = {
    placed: 75,
    inProcess: 15,
    notStarted: 10,
    averageSalary: "8.5 LPA",
  };

  // Mock data for assignment summary
  const assignmentSummaryStats: AssignmentSummaryStats = {
    totalAssignments: 120,
    submitted: 110,
    pending: 5,
    overdue: 5,
    submissionRate: 92,
    graded: 110,
  };

  const studentAssignmentDetails: StudentAssignmentDetail[] = [
    { id: 'STU001', name: 'A. Sharma', submitted: 12, pending: 1, overdue: 0, grade: 8.7, aiScore: 9 },
    { id: 'STU002', name: 'B. Patel', submitted: 11, pending: 2, overdue: 1, grade: 7.9, aiScore: 8 },
    { id: 'STU003', name: 'C. Singh', submitted: 13, pending: 0, overdue: 0, grade: 9.1, aiScore: 9 },
    { id: 'STU004', name: 'D. Kumar', submitted: 10, pending: 3, overdue: 2, grade: 8.2, aiScore: 7 },
    { id: 'STU005', name: 'E. Gupta', submitted: 12, pending: 1, overdue: 0, grade: 7.5, aiScore: 8 },
  ];

  // Mock data for AI vs Staff Marks chart
  const marksChartData = [
    { month: 'Jan', aiMarks: 78, staffMarks: 80 },
    { month: 'Feb', aiMarks: 82, staffMarks: 85 },
    { month: 'Mar', aiMarks: 87, staffMarks: 90 },
    { month: 'Apr', aiMarks: 89, staffMarks: 92 },
    { month: 'May', aiMarks: 90, staffMarks: 93 },
  ];

  // Mock handlers for interactive features
  const handleMarkAttendance = () => {
    // Add attendance marking logic
    console.log("Marking attendance...");
  };

  const handleGenerateReport = () => {
    // Add report generation logic
    console.log("Generating report...");
  };

  const handleUploadMaterial = () => {
    // Add material upload logic
    console.log("Uploading material...");
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Add search logic here if needed
    console.log("Searching assignments:", query);
  };

  const handleFilterChange = (value: string) => {
    setSelectedFilter(value);
    // Add filter logic
    console.log("Filter changed:", value);
  };

  const handleDownloadId = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
  
    // ID Card dimensions (standard CR80 size in pixels at 300 dpi)
    canvas.width = 1016;
    canvas.height = 648;
  
    // Utility function to draw rounded rectangle
    const drawRoundedRect = (x: number, y: number, width: number, height: number, radius: number) => {
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + width - radius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
      ctx.lineTo(x + width, y + height - radius);
      ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      ctx.lineTo(x + radius, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    };
  
    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  
    // Border (same as dialog border)
    ctx.strokeStyle = '#C4302B'; // Dark red border color
    ctx.lineWidth = 10; // Border thickness
    ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
  
    // Title Section
    ctx.textAlign = 'center';
    ctx.fillStyle = '#DC2626'; // Red color for text
    ctx.font = 'bold 50px Arial'; // Increased font size
    ctx.fillText('MET Bhujbal Knowledge City', canvas.width / 2, 100);
  
    // Underline below title
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 150, 110);
    ctx.lineTo(canvas.width / 2 + 150, 110);
    ctx.stroke();
  
    // Staff Photo
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = avatarSrc;
  
    img.onload = () => {
      const photoSize = 200; // Increased photo size for better clarity
      const photoX = (canvas.width - photoSize) / 2;
      const photoY = 150;
  
      // Draw square image with rounded corners
      ctx.save();
    ctx.beginPath();
      drawRoundedRect(photoX, photoY, photoSize, photoSize, 20); // Rounded corners
      ctx.clip();
      ctx.drawImage(img, photoX, photoY, photoSize, photoSize);
      ctx.restore();
  
      // Draw border around photo
    ctx.strokeStyle = '#C4302B';
      ctx.lineWidth = 5;
    ctx.stroke();
  
      // Staff Details
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1a202c'; // Dark text color
      ctx.font = 'bold 35px Arial'; // Font size for name
      const staffName = String([profileData.personal.firstName, profileData.personal.middleName, profileData.personal.lastName].filter(Boolean).join(' ').trim() || 'Prof. Staff');
      ctx.fillText(
        staffName,
        canvas.width / 2,
        photoY + photoSize + 50 // Position below photo
      );
  
      ctx.fillStyle = '#DC2626'; // Red color for title
      ctx.font = '25px Arial'; // Font size for title
      ctx.fillText('STAFF', canvas.width / 2, photoY + photoSize + 85); // Position below name
  
      ctx.textAlign = 'left';
      ctx.fillStyle = '#4b5563'; // Gray text color
      ctx.font = '22px Arial';
      let detailY = photoY + photoSize + 130;
    const details = [
        `ID: ${user?.id || 'STAFF00001'}`,
        `Dept: ${profileData.employment.department || 'Computer Science & Engineering'}`,
        `Email: ${profileData.contact.email || 'staff@university.edu'}`,
        `Contact: ${profileData.contact.phone || '+91 9876543210'}`,
    ];
      details.forEach(detail => {
        ctx.fillText(detail, canvas.width / 2 - 180, detailY); // Position details
        detailY += 35;
    });
  
      // Barcode Representation (replicate dialog's visual style)
      const barcodeWidth = 300; // Match dialog width
      const barcodeHeight = 60; // Match dialog height
      const barcodeX = (canvas.width - barcodeWidth) / 2;
      const barcodeY = detailY + 40; // Position below details, adjusted spacing
  
      // Draw barcode lines (replicating the gradient effect)
      ctx.fillStyle = 'black';
      const barInterval = 4; // Interval between bars
      const barThin = 1; // Thin bar width
      const barThick = 3; // Thick bar width (simulated by skipping intervals)
  
      for (let i = 0; i < barcodeWidth; i += barInterval) {
        const barHeight = barcodeHeight; // Uniform height
        ctx.fillRect(barcodeX + i, barcodeY, barThin, barHeight);
        // Simulate thicker bars by sometimes skipping drawing in the interval
        if (Math.random() > 0.5 && i + barThin + barInterval <= barcodeWidth) {
            ctx.fillRect(barcodeX + i + barInterval, barcodeY, barThin, barHeight);
        }
      }
  
      // Draw ID below barcode
    ctx.textAlign = 'center';
      ctx.fillStyle = '#4b5563';
      ctx.font = '20px Arial'; // Keep consistent font size
      ctx.fillText(user?.id || 'STAFF00001', canvas.width / 2, barcodeY + barcodeHeight + 30);

      // Download Image
      const link = document.createElement('a');
      link.download = 'Staff_ID_Card.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
  };
  
  const [profileImage, setProfileImage] = useState<string>("/placeholder-avatar.jpg");
  const [isUploading, setIsUploading] = useState(false);

  // Handler to download attendance data as CSV
  const handleDownloadAttendance = () => {
    const header = "ID,Name,Present\n";
    const rows = attendanceData
      .map((d) => `${d.id},${d.name},${d.present ? "Yes" : "No"}`)
      .join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "attendance.csv";
    link.click();
  };

  const IdCard = () => (
    <div className="w-[650px] h-[420px] bg-white border-4 border-[#C4302B] shadow-2xl rounded-xl relative overflow-hidden font-sans">
      {/* Header with Logo and Institute Info */}
      <div className="flex items-center p-6 border-b border-gray-200">
        {/* Assuming you have a logo, replace with your image source */}
        <img src="/met-logo.png" alt="MET BKC Logo" className="h-16 w-16 mr-4" />
        <div>
          <h3 className="font-bold text-3xl text-[#C4302B]">MET BKC</h3>
          <p className="text-gray-600 text-sm">Institute of Engineering, Nashik</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex p-6">
        {/* Left Section: Photo and Personal Details */}
        <div className="w-1/3 flex flex-col items-center pr-6 border-r border-gray-200">
          {/* Photo */}
          <div className="w-36 h-36 rounded-md overflow-hidden border-2 border-[#C4302B] shadow-md">
          <Avatar className="h-36 w-32 border-4 border-white/20 rounded-md overflow-hidden">
                <AvatarImage src={profileImage} alt="Staff" className="object-cover h-full w-full rounded-md" />
                <AvatarFallback className="bg-white text-[#DC2626] text-xl rounded-md">STAFF</AvatarFallback>
              </Avatar>
          </div>

          {/* Personal Details */}
          <div className="mt-6 text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800">
              {[profileData.personal.firstName, profileData.personal.middleName, profileData.personal.lastName]
                .filter(Boolean)
                .join(' ') || 'Staff Name'}
            </h2>
            <p className="text-sm text-gray-600">ID: {user?.id || 'Not Set'}</p>
            {/* Add other relevant staff details here if available in profileData, e.g., Department, Blood Group */}
             <p className="text-sm text-gray-600">Dept: {profileData.employment.department || 'Not Set'}</p>
             <p className="text-sm text-gray-600">Blood Group: {profileData.personal.bloodGroup || 'Not Set'}</p>
          </div>
        </div>

        {/* Right Section: Other Details */}
        <div className="w-2/3 pl-6 space-y-4">
          {/* Assuming these details are relevant or placeholders for staff */}
          <div>
            <p className="text-sm text-gray-500">PRN Number</p>
            <p className="font-semibold text-gray-800">STAFFPRN123</p> {/* Placeholder */}
          </div>
          <div>
            <p className="text-sm text-gray-500">Joining Date</p>
            <p className="font-semibold text-gray-800">{profileData.employment.joiningDate || 'Not Set'}</p>
          </div>
           <div>
            <p className="text-sm text-gray-500">Experience</p>
            <p className="font-semibold text-gray-800">{profileData.employment.experience || 'Not Set'} Years</p>
          </div>
           <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold text-gray-800">{profileData.contact.email || 'Not Set'}</p>
          </div>
           <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="font-semibold text-gray-800">{profileData.contact.phone || 'Not Set'}</p>
          </div>
        </div>
      </div>

      {/* Footer with Valid Until and Barcode */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between items-center p-6 border-t border-gray-200 bg-gray-50">
        <div>
          <p className="text-sm text-gray-600">Valid Until</p>
          <p className="font-semibold text-gray-800">31/12/2025</p> {/* Placeholder/Static */}
        </div>
        <div className="bg-gray-300 px-6 py-2 rounded-md text-gray-700 font-semibold text-sm">
          BARCODE {/* Placeholder */}
        </div>
      </div>
    </div>
  );
  

  return (
    <div className="space-y-6 p-6">
      {/* Staff Information Card */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-[#800000] to-[#cb2020] text-white p-6">
          <div className="flex items-center gap-6">
            {/* Left: Avatar and Status */}
            <div className="flex flex-col items-center gap-2">
              <Avatar className="h-36 w-32 border-4 border-white/20 rounded-md overflow-hidden">
                <AvatarImage src={profileImage} alt="Staff" className="object-cover h-full w-full rounded-md" />
                <AvatarFallback className="bg-white text-[#DC2626] text-xl rounded-md">STAFF</AvatarFallback>
              </Avatar>
              {/* Active Badge */}
              <Badge className="border-green-600 text-green-800 flex items-center justify-center gap-1 bg-green-200 font-bold px-4 py-0.5 rounded-full shadow-green-400 shadow-lg transition-all duration-200 hover:bg-green-300 hover:ring-2 hover:ring-green-500 hover:shadow-green-500/50 cursor-pointer w-[120px]">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                <span className="whitespace-nowrap">Profile Active</span>
              </Badge>
              {/* Last Login */}
              <div className="flex items-center gap-2 text-sm text-white/90 mt-2">
                <span className="font-semibold">Last Login:</span>
                <span>{lastLoginTime || 'First Login'}</span>
              </div>
            </div>

            {/* Right: Information and Action Buttons */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center justify-between w-full">
                {/* Heading */}
                <div className="text-2xl font-extrabold text-white leading-tight">MET BHUJBAL KNOWLEDGE CITY</div>
                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="secondary"
                        className="group relative bg-white text-[#DC2626] hover:bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626]/0 via-[#DC2626]/10 to-[#DC2626]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        <div className="relative flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-[#DC2626]/10 group-hover:bg-[#DC2626]/20 transition-colors duration-300">
                            <QrCode className="h-4 w-4 text-[#DC2626] group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          <span className="font-semibold tracking-wide">View ID Card</span>
                        </div>
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="w-[400px] p-6 bg-white rounded-lg shadow-xl border-4 border-[#C4302B] overflow-hidden">
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold text-[#DC2626]">ID Card Preview</h3>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-4">
                        {/* Logo/Title Section */}
                        <div className="text-center">
                          <h2 className="text-2xl font-bold text-[#C4302B]">MET Bhujbal Knowledge City</h2>
                          <div className="h-1 w-16 bg-[#C4302B] mx-auto mt-1"></div>
                        </div>

                        {/* Photo */}
                        <div className="w-28 h-28 rounded-md overflow-hidden border-4 border-[#C4302B] shadow-md">
                        <Avatar className="h-36 w-32 border-4 border-white/20 rounded-md overflow-hidden">
                      <AvatarImage src={profileImage} alt="Staff" className="object-cover h-full w-full rounded-md" />
                      <AvatarFallback className="bg-white text-[#DC2626] text-xl rounded-md justify-center align-middle">STAFF</AvatarFallback>
                        </Avatar>
                        </div>

                        {/* Staff Details */}
                        <div className="text-center space-y-1">
                          <p className="text-lg font-semibold text-[#DC2626]">
                            {[profileData.personal.firstName, profileData.personal.middleName, profileData.personal.lastName]
                              .filter(Boolean)
                              .join(' ')
                              .trim() || 'Prof. Staff'}
                          </p>
                          <p className="text-sm text-red-600">STAFF</p> {/* Placeholder */}
                          <p className="text-sm text-gray-600 mt-2">ID: <span className="font-medium text-red-600">{user?.id || 'STAFF00001'}</span></p>
                          <p className="text-sm text-gray-600">Dept: {profileData.employment.department || 'Computer Science & Engineering'}</p>
                          <p className="text-sm text-gray-600">Email: {profileData.contact.email || 'staff@university.edu'}</p>
                          <p className="text-sm text-gray-600">Contact: {profileData.contact.phone || '+91 9876543210'}</p>
                        </div>

                        {/* Barcode Placeholder */}
                        <div className="mt-6 w-full max-w-[200px] h-12 bg-[repeating-linear-gradient(to_right,black_0px,black_1px,transparent_1px,transparent_3px)] bg-size-[10px_100%] relative">
                          {/* Visual representation of barcode */}
                          <div className="absolute inset-0 bg-[repeating-linear-gradient(to_right,black_0px,black_1px,transparent_1px,transparent_3px)] mix-blend-multiply"></div>
                          <p className="text-center text-xs text-gray-600 mt-1 absolute bottom-[-20px] left-0 right-0">{user?.id || 'STAFF00001'}</p>
                        </div>
                      </div>

                      <DialogFooter>
                        <Button variant="outline" onClick={handleDownloadId}>
                          <Download className="h-4 w-4 mr-2 mt-2" />
                          Download ID Card
                        </Button>
                        {/* Add a close button if needed */}
                        {/* <Button variant="secondary">Close</Button> */}
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="secondary"
                        className="group relative bg-white text-[#DC2626] hover:bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626]/0 via-[#DC2626]/10 to-[#DC2626]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        <div className="relative flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-[#DC2626]/10 group-hover:bg-[#DC2626]/20 transition-colors duration-300">
                            <User2 className="h-4 w-4 text-[#DC2626] group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          <span className="font-semibold tracking-wide">View Login</span>
                        </div>
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md p-0 overflow-hidden">
                      <DialogHeader className="p-6 bg-gradient-to-br from-[#800000] to-[#991B1B] text-white">
                        <DialogTitle className="text-xl font-bold">Login Information</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h3 className="font-semibold mb-3">Account Details</h3>
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm text-gray-500">Username</p>
                              <p className="font-medium">{user?.id || 'Not Set'}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Email</p>
                              <p className="font-medium">{profileData.contact.email || 'Not Set'}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Last Login</p>
                              <p className="font-medium">Today at 09:30 AM</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h3 className="font-semibold mb-3">Security Status</h3>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Two-Factor Authentication</span>
                              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                Enabled
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Password Last Changed</span>
                              <span className="text-sm text-gray-500">30 days ago</span>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h3 className="font-semibold mb-3">Active Sessions</h3>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-white rounded-md">
                              <div className="flex items-center gap-2">
                                <div className="h-2 w-2 bg-green-500 rounded-full" />
                                <span className="text-sm">Current Session</span>
                              </div>
                              <span className="text-sm text-gray-500">Windows PC</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={handleGenerateReport}>Generate</Button>
                        <Button>Manage Security</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              {/* Other Information */}
              <div className="flex flex-col gap-2">
                <div className="text-base text-white/90 font-semibold mb-1">
                  Department of {profileData.employment.department || 'Department'}
                  <span className="mx-2">|</span>
                  Branch of {profileData.employment.branch || 'Branch'}
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <h2 className="text-2xl font-bold text-white">
                    {[profileData.personal.firstName, profileData.personal.middleName, profileData.personal.lastName]
                      .filter(Boolean)
                      .join(' ')
                      .trim() || 'Staff Name'}
                  </h2>
                  <Badge variant="outline" className="border-amber-500 text-amber-500 flex items-center gap-1 bg-white/10">
                    <Star className="h-4 w-4 fill-amber-500" />
                    STAFF
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/90 mt-1">
                  <Mail className="h-4 w-4 text-white" />
                  <span className="font-semibold">Email:</span>
                  <span>{profileData.contact.email || 'Not Set'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <Phone className="h-4 w-4 text-white" />
                  <span className="font-semibold">Phone:</span>
                  <span>{profileData.contact.phone || 'Not Set'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <User2 className="h-4 w-4 text-white" />
                  <span className="font-semibold">ID:</span>
                  <span>{user?.id || 'Not Set'}</span>
                </div>

                {/* Subject Badges */}
                <div className="flex gap-2 mt-2">
                  {profileData.personal.subjects && profileData.personal.subjects.length > 0 ? (
                    profileData.personal.subjects.map((subject, index) => (
                      <Badge
                        key={index}
                        className="border-red-500 text-white bg-black font-semibold px-3 py-1 rounded-md transition-colors duration-200 hover:bg-white/20 cursor-pointer"
                      >
                        {subject}
                      </Badge>
                    ))
                  ) : (
                    <Badge className="border-red-500 text-white bg-black font-semibold px-3 py-1 rounded-md transition-colors duration-200 hover:bg-white/20 cursor-pointer">
                      No Subjects Assigned
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white">
          <div className="space-y-2 hover:bg-gray-50 p-4 rounded-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:shadow-md">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="p-2 rounded-lg bg-red-50">
                <Calendar className="h-5 w-5 text-red-600" />
              </div>
              <span className="text-sm font-semibold">Date of Birth</span>
            </div>
            <p className="font-medium text-gray-800 pl-11">{profileData.personal.dateOfBirth || 'Not Set'}</p>
          </div>
          <div className="space-y-2 hover:bg-gray-50 p-4 rounded-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:shadow-md">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="p-2 rounded-lg bg-blue-50">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-sm font-semibold">Joining Date</span>
            </div>
            <p className="font-medium text-gray-800 pl-11">{profileData.employment.joiningDate || 'Not Set'}</p>
          </div>
          <div className="space-y-2 hover:bg-gray-50 p-4 rounded-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:shadow-md">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="p-2 rounded-lg bg-green-50">
                <Droplet className="h-5 w-5 text-green-600" />
              </div>
              <span className="text-sm font-semibold">Blood Group</span>
            </div>
            <p className="font-medium text-gray-800 pl-11">{profileData.personal.bloodGroup || 'Not Set'}</p>
          </div>
          <div className="space-y-2 hover:bg-gray-50 p-4 rounded-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:shadow-md">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="p-2 rounded-lg bg-purple-50">
                <Briefcase className="h-5 w-5 text-purple-600" />
              </div>
              <span className="text-sm font-semibold">Experience</span>
            </div>
            <p className="font-medium text-gray-800 pl-11">{profileData.employment.experience || 'Not Set'} Years</p>
          </div>
        </div>


        <div className="space-y-2 hover:bg-gray-50 p-4 rounded-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:shadow-md">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[{
                  title: "Teaching Load",
                  value: "24 hrs/week",
                  change: "+2 hrs from last semester",
                  trend: "up",
                  icon: <BookOpen className="h-5 w-5" />
                },
                {
                  title: "Research Projects",
                  value: "3 Active",
                  change: "1 completed this month",
                  trend: "up",
                  icon: <FileText className="h-5 w-5" />
                },
                {
                  title: "Student Performance",
                  value: "85%",
                  change: "+5% from last term",
                  trend: "up",
                  icon: <TrendingUp className="h-5 w-5" />
                },
                {
                  title: "Attendance Rate",
                  value: "95%",
                  change: "Above department average",
                  trend: "up",
                  icon: <UserCheck className="h-5 w-5" />
              }].map((stat, index) => (
                <Card key={index} className="p-4 hover:shadow-md transition-all bg-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{stat.title}</p>
                      <p className="text-2xl font-bold mt-1 text-[#DC2626]">{stat.value}</p>
                      <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                    </div>
                    <div className="p-2 rounded-full bg-[#DC2626]/10 text-[#DC2626]">
                      {stat.icon}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Card>

    {/* Activity Summary Section */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-white">
        <div className="p-6">
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <Calendar className="h-5 w-5 text-[#DC2626]" />
            Today's Schedule
          </h3>
          <div className="space-y-4">
            {[{
              time: "10:00 AM",
              title: "Database Systems Lecture",
              location: "Room 301"
            },
            {
              time: "02:00 PM",
              title: "Department Meeting",
              location: "Conference Room"
            },
            {
              time: "04:00 PM",
              title: "Student Consultation",
              location: "Office"
            }].map((event, index) => (
              <div key={index} className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-20 text-sm font-medium text-[#DC2626]">{event.time}</div>
                <div>
                  <p className="font-medium">{event.title}</p>
                  <p className="text-sm text-gray-500">{event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="bg-white">
        <div className="p-6">
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-[#DC2626]" />
            Pending Tasks
          </h3>
          <div className="space-y-4">
            {[{
              task: "Grade Assignment 3",
              course: "CS401",
              deadline: "Today"
            },
            {
              task: "Review Research Paper",
              type: "Research",
              deadline: "Tomorrow"
            },
            {
              task: "Submit Course Plan",
              course: "CS402",
              deadline: "In 2 days"
            }].map((task, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-medium">{task.task}</p>
                  <p className="text-sm text-gray-500">{task.course || task.type}</p>
                </div>
                <Badge variant={task.deadline === "Today" ? "destructive" : "secondary"}>
                  {task.deadline}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="bg-white">
        <div className="p-6">
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <Star className="h-5 w-5 text-[#DC2626]" />
            Recent Activities
          </h3>
          <div className="space-y-4">
            {[{
              action: "Updated course materials",
              time: "2 hours ago",
              course: "CS401"
            },
            {
              action: "Submitted research report",
              time: "5 hours ago",
              type: "Research"
            },
            {
              action: "Marked attendance",
              time: "1 day ago",
              course: "CS402"
            }].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="p-2 rounded-full bg-[#DC2626]/10">
                  <CheckCircle className="h-4 w-4 text-[#DC2626]" />
                </div>
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>


    {/* Assignment Summary Section */}
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
        <FileText className="h-6 w-6 text-[#DC2626]" />
        Assignment Summary
      </h2>
      {/* Quick Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center bg-red-50 shadow-sm border-red-500 hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Total Assignments</p>
          <p className="text-2xl font-bold text-[#DC2626] mt-1">{assignmentSummaryStats.totalAssignments}</p>
        </Card>
        <Card className="p-4 text-center bg-red-50 shadow-sm border-red-500 hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Submitted</p>
          <p className="text-2xl font-bold text-[#DC2626] mt-1">{assignmentSummaryStats.submitted}</p>
        </Card>
        <Card className="p-4 text-center bg-red-50 shadow-sm border-red-500 hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-[#DC2626] mt-1">{assignmentSummaryStats.pending}</p>
        </Card>
        <Card className="p-4 text-center bg-red-50 border-red-500 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Overdue</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{assignmentSummaryStats.overdue}</p>
        </Card>
    </div>

    {/* Assignment Analysis Details */}
    <Card className="p-6 bg-white shadow-md hover:shadow-lg transition-all duration-300 ">
      <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#DC2626]" />
                  Assignment Analysis
                </h3>
              </div>
      {/* Analysis Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 text-center bg-red-50 border border-red-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Total Assignments</p>
          <p className="text-2xl font-bold text-[#DC2626] mt-1">{assignmentSummaryStats.totalAssignments}</p>
        </Card>
        <Card className="p-4 text-center bg-red-50 border border-red-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Submission Rate</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{assignmentSummaryStats.submissionRate}%</p>
        </Card>
        <Card className="p-4 text-center bg-red-50 border border-red-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Graded</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{assignmentSummaryStats.graded}</p>
        </Card>
        <Card className="p-4 text-center bg-red-50 border border-red-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
          <p className="text-sm text-muted-foreground">Overdue</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{assignmentSummaryStats.overdue}</p>
        </Card>
                    </div>

      {/* AI vs Staff Marks Chart */}
      <div className="mb-6">
        <h4 className="text-md font-semibold mb-3">Marks Comparison (AI vs Staff)</h4>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={marksChartData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="aiMarks" fill="#3b82f6" name="AI Marks" />
            <Bar dataKey="staffMarks" fill="#f59e0b" name="Staff Marks" />
          </BarChart>
        </ResponsiveContainer>
                    </div>

      {/* Student Details Table */}
              <div className="space-y-4">
            <div className="flex justify-between items-center">
               <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Search student by name or ID..." className="pl-10" />
                  </div>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
                </div>
            <div className="relative overflow-x-auto rounded-md border">
              <Table>
                <TableHeader className="bg-[#800000] hover:bg-red-700">
                  <TableRow>
                    <TableHead className="text-white">Name</TableHead>
                    <TableHead className="text-white">ID</TableHead>
                    <TableHead className="text-white">Grade</TableHead>
                    <TableHead className="text-white">AI Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentAssignmentDetails.map((student, index) => (
                    <TableRow key={student.id} className={index % 2 === 1 ? '' : ''}>
                      <TableCell className="font-medium text-[#DC2626]">{student.name}</TableCell>
                      <TableCell>{student.id}</TableCell>
                      
                      <TableCell>{student.grade}</TableCell>
                      <TableCell>{student.aiScore}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
                </div>
              </div>
            </Card>
    </div>

    {/* Professional Endeavors Summary */}
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Professional Endeavors Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Research & Publications Chart */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Research & Publications Summary
                </h3>
              <p className="text-sm text-muted-foreground">Publications by Type</p>
              </div>
                      </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={professionalEndeavorsStats.research}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
          </Card>

        {/* Conferences & Workshops Chart */}
        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 hover:shadow-lg transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Conferences & Workshops Summary
                </h3>
              <p className="text-sm text-muted-foreground">Events by Type</p>
              </div>
                      </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={professionalEndeavorsStats.conferences}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Teaching Activities Summary */}
        <Card className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 hover:shadow-lg transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Book className="h-5 w-5 text-yellow-600" />
                Teaching Activities Summary
            </h3>
              <p className="text-sm text-muted-foreground">Overview</p>
                    </div>
                    </div>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center">
                <span className="text-sm text-muted-foreground">Courses Taught</span>
                <span className="text-3xl font-bold text-yellow-700">{professionalEndeavorsStats.teaching.coursesTaught}</span>
                  </div>
              <div className="flex flex-col items-center">
                <span className="text-sm text-muted-foreground">Projects Guided</span>
                <span className="text-3xl font-bold text-yellow-700">{professionalEndeavorsStats.teaching.projectsGuided}</span>
                </div>
                  </div>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={[
                { name: 'Courses', count: professionalEndeavorsStats.teaching.coursesTaught },
                { name: 'Projects', count: professionalEndeavorsStats.teaching.projectsGuided },
              ]}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                {/* <Legend /> */}
                <Bar dataKey="count" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
            </div>
          </Card>

        {/* Awards & Recognitions Summary */}
        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-600" />
                Awards & Recognitions Summary
            </h3>
              <p className="text-sm text-muted-foreground">Awards by Level</p>
                </div>
                </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={professionalEndeavorsStats.awards}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#a78bfa"
                label
              >
                {professionalEndeavorsStats.awards.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={['#a78bfa', '#c084fc', '#e9d5ff'][index % 3]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
              </div>
            </div>

      {/* Training & Career Development Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-[#DC2626]" />
          Training & Career Development
        </h2>
        {/* Training Details Table */}
        <Card className="p-6 bg-white shadow-md hover:shadow-lg transition-all duration-300">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#DC2626]" />
              Training and Development Activities
            </h3>
            {/* Add any buttons for this section here if needed, e.g., Add New */}
          </div>
          <div className="relative overflow-x-auto rounded-md border">
            <Table>
              <TableHeader className="bg-[#800000] hover:bg-red-700">
                <TableRow>
                  <TableHead className="text-white">Type</TableHead>
                  <TableHead className="text-white">Title</TableHead>
                  <TableHead className="text-white">Date</TableHead>
                  <TableHead className="text-white">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trainingDevelopmentData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium text-[#DC2626]">{item.type}</TableCell>
                    <TableCell>{item.title}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          item.status === 'Completed'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : item.status === 'In Progress'
                            ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                            : 'bg-gray-50 text-gray-700 border-gray-200'
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StaffHome;
