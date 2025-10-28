import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  FaDownload,
  FaIdCard,
  FaUniversity,
  FaCalendarAlt,
  FaEnvelope,
  FaPhone,
  FaCamera,
  FaStar,
  FaRegStar,
  FaUserGraduate,
  FaCheckCircle,
  FaKey,
} from "react-icons/fa";
import html2canvas from "html2canvas";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/BasicUI";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Star } from "lucide-react";

export interface User {
  id: string;
  name: string;
  year: string;
  role: string;
  division: string;
  email: string;
  phone: string;
  attendance: number;
  cgpa: number;
  semester: number;
  department: string;
  avatar?: string;
  prnNo?: string;
  rollNo?: string;
  bloodGroup?: string;
  admissiondate: string;
}

// Sample/Enhanced Data
const assignmentResults = [
  {
    subject: "Database Management Systems",
    score: 87,
    classAverage: 80,
    rank: 8,
    maxMarks: 100,
    submissionDate: "2025-03-05",
  },
  {
    subject: "Computer Networks",
    score: 75,
    classAverage: 78,
    rank: 12,
    maxMarks: 100,
    submissionDate: "2025-03-10",
  },
  {
    subject: "Operating Systems",
    score: 82,
    classAverage: 79,
    rank: 9,
    maxMarks: 100,
    submissionDate: "2025-03-12",
  },
  {
    subject: "Web Development",
    score: 90,
    classAverage: 85,
    rank: 4,
    maxMarks: 100,
    submissionDate: "2025-03-15",
  },
  {
    subject: "Data Structures",
    score: 78,
    classAverage: 75,
    rank: 10,
    maxMarks: 100,
    submissionDate: "2025-03-18",
  },
];

// Placement summary with company descriptions
const placementSummary = [
  {
    company: "Capgemini",
    description:
      "Capgemini is a global leader in consulting, digital transformation, technology and engineering services.",
    status: "Placed",
    ctc: "5.5 LPA",
    role: "Software Engineer",
    date: "2025-03-15",
  },
  {
    company: "TCS",
    description:
      "TCS is a global IT services, consulting and business solutions organization.",
    status: "Not Placed",
    ctc: "-",
    role: "-",
    date: "-",
  },
  {
    company: "Infosys",
    description:
      "Infosys is a global leader in next-generation digital services and consulting.",
    status: "Placed",
    ctc: "4.8 LPA",
    role: "Systems Engineer",
    date: "2025-03-10",
  },
];

const attendanceData = [
  { month: "Jan", present: 20, total: 22 },
  { month: "Feb", present: 18, total: 20 },
  { month: "Mar", present: 22, total: 22 },
  { month: "Apr", present: 20, total: 21 },
  { month: "May", present: 21, total: 22 },
  { month: "Jun", present: 19, total: 20 },
  { month: "Jul", present: 22, total: 23 },
  { month: "Aug", present: 20, total: 23 },
  { month: "Sep", present: 21, total: 22 },
  { month: "Oct", present: 20, total: 21 },
  { month: "Nov", present: 19, total: 20 },
  { month: "Dec", present: 18, total: 19 },
];

const academicProgress = [
  { semester: 1, cgpa: 8.5, credits: 24, sgpa: 8.2, backlogs: 0 },
  { semester: 2, cgpa: 8.8, credits: 26, sgpa: 8.7, backlogs: 0 },
  { semester: 3, cgpa: 9.0, credits: 25, sgpa: 9.2, backlogs: 0 },
  { semester: 4, cgpa: 8.9, credits: 27, sgpa: 8.8, backlogs: 1 },
  { semester: 5, cgpa: 9.1, credits: 28, sgpa: 9.0, backlogs: 0 },
  { semester: 6, cgpa: 9.2, credits: 26, sgpa: 9.1, backlogs: 0 },
  { semester: 7, cgpa: 9.3, credits: 27, sgpa: 9.2, backlogs: 0 },
  { semester: 8, cgpa: 9.4, credits: 24, sgpa: 9.3, backlogs: 0 },
];

// Subject-wise performance data
const subjectPerformance = assignmentResults.map((item) => ({
  name: item.subject,
  value: item.score,
}));

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

// Data for grade distribution chart
const gradeDistribution = [
  { name: "A+", value: 11 },
  { name: "A", value: 22 },
  { name: "A-", value: 17 },
  { name: "B+", value: 33 },
  { name: "B", value: 17 },
];
const GRADE_COLORS = ["#8B0000", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

const academicCalendar = [
  { date: "2025-03-01", event: "Semester Start", type: "academic" },
  { date: "2025-03-15", event: "Mid-term Examinations", type: "exam" },
  {
    date: "2025-04-01",
    event: "Project Submission Deadline",
    type: "deadline",
  },
  { date: "2025-04-15", event: "End-term Examinations", type: "exam" },
  { date: "2025-05-01", event: "Semester End", type: "academic" },
  { date: "2025-05-15", event: "Results Declaration", type: "result" },
  { date: "2025-06-01", event: "Next Semester Start", type: "academic" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

// Sample semester result data
const semesterResults = [
  {
    subject: "Database Management Systems",
    ct1: 8,
    mid: 25,
    ct2: 9,
    final: 45,
    total: 87,
    grade: "A",
    status: "Passed",
  },
  {
    subject: "Computer Networks",
    ct1: 7,
    mid: 20,
    ct2: 8,
    final: 40,
    total: 75,
    grade: "B+",
    status: "Passed",
  },
  {
    subject: "Operating Systems",
    ct1: 9,
    mid: 22,
    ct2: 8,
    final: 43,
    total: 82,
    grade: "A-",
    status: "Passed",
  },
  {
    subject: "Web Development",
    ct1: 10,
    mid: 24,
    ct2: 10,
    final: 46,
    total: 90,
    grade: "A+",
    status: "Passed",
  },
  {
    subject: "Data Structures",
    ct1: 8,
    mid: 21,
    ct2: 7,
    final: 42,
    total: 78,
    grade: "B+",
    status: "Passed",
  },
];
const totalSemesterMarks = semesterResults.reduce((sum, r) => sum + r.total, 0);
const maxSemesterMarks = semesterResults.length * 100;
const semesterGPA = parseFloat(
  ((totalSemesterMarks / maxSemesterMarks) * 10).toFixed(2)
); // rough GPA scale
const semesterCredits = semesterResults.length * 4; // assume 4 credits per subject

const StudentHome = () => {
  const { user, isLoading } = useAuth();
  const [profileImage, setProfileImage] = useState<string>(user?.avatar || "");
  const [notifications, setNotifications] = useState<string[]>([]);
  const [realTimeData, setRealTimeData] = useState<{
    taskCompletion: number;
    newAssignment: number;
  }>({ taskCompletion: 0, newAssignment: 0 });
  const [selectedTimeRange, setSelectedTimeRange] = useState("week");
  const [showIdCardPreview, setShowIdCardPreview] = useState(false);
  const [academicStats, setAcademicStats] = useState({
    totalCredits: 102,
    completedCredits: 75,
    pendingCredits: 27,
    currentCGPA: 8.8,
  });
  const [showTimetable, setShowTimetable] = useState(false);
  const [showAssignments, setShowAssignments] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showFeePayment, setShowFeePayment] = useState(false);
  const [showAcademicCalendar, setShowAcademicCalendar] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedSemester, setSelectedSemester] = useState(4);
  const [selectedPlacement, setSelectedPlacement] = useState<
    (typeof placementSummary)[0] | null
  >(null);

  // Add avatar preview state and upload handler
  const [avatarPreview, setAvatarPreview] = useState<string>("");

  // State for last login time
  const [lastLoginTime, setLastLoginTime] = useState<string | null>(null);

  useEffect(() => {
    if (user?.avatar) {
      setAvatarPreview(user.avatar);
    }
  }, [user]);

  useEffect(() => {
    // Read last logout time from localStorage on component mount
    const storedLastLogoutTime = localStorage.getItem("lastLogoutTime");
    if (storedLastLogoutTime) {
      setLastLoginTime(storedLastLogoutTime);
    }
  }, []); // Empty dependency array means this effect runs once on mount

  useEffect(() => {
    const intervalId = setInterval(() => {
      setRealTimeData({
        taskCompletion: Math.floor(Math.random() * 100),
        newAssignment: Math.floor(Math.random() * 10),
      });
    }, 5000);
    return () => clearInterval(intervalId);
  }, []);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  // Barcode generation function
  const generateBarcode = (text: string): string => {
    // This is a simple barcode generation function
    // In a real application, you would use a proper barcode library
    return text
      .split("")
      .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join("");
  };

  // Barcode drawing function
  const drawBarcode = (
    ctx: CanvasRenderingContext2D,
    barcode: string,
    x: number,
    y: number,
    width: number,
    height: number
  ) => {
    const barWidth = width / barcode.length;
    ctx.fillStyle = "#000000";

    for (let i = 0; i < barcode.length; i++) {
      if (barcode[i] === "1") {
        ctx.fillRect(x + i * barWidth, y, barWidth, height);
      }
    }
  };

  const downloadIdCard = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 500;
    canvas.height = 250;

    // Draw ID card on canvas
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw border
    ctx.strokeStyle = "#e53e3e";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

    // Draw header with gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, "#c53030");
    gradient.addColorStop(1, "#9b2c2c");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, 120);

    // Draw college logo (placeholder)
    const logoImg = new Image();
    logoImg.src = "/college-logo.png"; // Add your college logo
    logoImg.onload = () => {
      ctx.drawImage(logoImg, 30, 20, 80, 80);
    };

    // Draw college name and details
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 36px Arial";
    ctx.textAlign = "center";
    ctx.fillText("MET BKC", canvas.width / 2, 50);
    ctx.font = "20px Arial";
    ctx.fillText("Institute of Engineering, Nashik", canvas.width / 2, 80);
    ctx.fillText("An Autonomous Institute", canvas.width / 2, 105);

    // Draw profile photo
    const avatarImg = new Image();
    avatarImg.crossOrigin = "anonymous";
    avatarImg.onload = () => {
      // Draw square profile photo with border
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.strokeRect(70, 140, 160, 160);
      ctx.drawImage(avatarImg, 70, 140, 160, 160);

      // Draw student details
      ctx.fillStyle = "#1a202c";
      ctx.font = "bold 24px Arial";
      ctx.textAlign = "left";
      ctx.fillText("STUDENT ID CARD", 250, 170);

      // Draw student information with icons
      const details = [
        { label: "Name", value: user.name },
        { label: "GR Number", value: user.id },
        {
          label: "PRN Number",
          value: user.prnNo?.toString() || " ",
        },
        { label: "Roll Number", value: user.rollNo?.toString() || " " },
        {
          label: "Department",
          value: user.department || " ",
        },
        { label: "Year", value: user.year || " " },
        { label: "Division", value: user.division || " " },
        { label: "Blood Group", value: user.bloodGroup?.toString() || " " },
        { label: "Contact", value: user.phone || " " },
      ];

      let y = 200;
      details.forEach((detail) => {
        ctx.font = "bold 16px Arial";
        ctx.fillText(`${detail.label}:`, 250, y);
        ctx.font = "16px Arial";
        ctx.fillText(detail.value, 400, y);
        y += 30;
      });

      // Draw barcode
      ctx.fillStyle = "#1a202c";
      ctx.fillRect(250, 470, 350, 40);

      // Generate and draw barcode
      const barcode = generateBarcode(user.id); // You'll need to implement this function
      drawBarcode(ctx, barcode, 250, 470, 350, 40);

      // Draw footer
      const footerGradient = ctx.createLinearGradient(
        0,
        canvas.height - 50,
        canvas.width,
        canvas.height - 50
      );
      footerGradient.addColorStop(0, "#c53030");
      footerGradient.addColorStop(1, "#9b2c2c");
      ctx.fillStyle = footerGradient;
      ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
      ctx.fillStyle = "#ffffff";
      ctx.font = "16px Arial";
      ctx.textAlign = "center";
      ctx.fillText(
        "Valid until: 31/12/2025",
        canvas.width / 2,
        canvas.height - 20
      );

      // Create download link
      const link = document.createElement("a");
      link.download = `${user.name.replace(/\s+/g, "_")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
    avatarImg.src = avatarPreview || user.avatar || "/placeholder-avatar.jpg";
  };

  // Function to export assignment results as CSV
  const downloadAssignmentsCSV = () => {
    const header = ["Subject", "Your Score", "Class Avg", "Rank", "Status"];
    const rows = assignmentResults.map((a) => [
      a.subject,
      `${a.score}/${a.maxMarks}`,
      a.classAverage.toString(),
      a.rank.toString(),
      a.score > a.classAverage ? "Above Avg" : "Below Avg",
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "assignment_results.csv");
    link.click();
  };

  // Filter academic progress based on time range selections
  const filteredProgress = React.useMemo(() => {
    switch (selectedTimeRange) {
      case "week":
        return academicProgress.slice(-2);
      case "month":
        return academicProgress.slice(-4);
      case "semester":
      default:
        return academicProgress;
    }
  }, [selectedTimeRange]);

  // Compute summary stats for selected semester
  const currentSem = academicProgress[selectedSemester - 1] || {
    credits: 0,
    backlogs: 0,
    cgpa: 0,
    sgpa: 0,
  };
  const totalCredits = currentSem.credits;
  const pendingCredits = currentSem.backlogs * 4; // assuming 4 credits per backlog
  const completedCredits = totalCredits - pendingCredits;
  const currentCGPAVal = currentSem.cgpa;

  // Prepare attendance metrics
  const attendanceStats = React.useMemo(() => {
    const enhanced = attendanceData.map((d) => ({
      month: d.month,
      present: d.present,
      absent: d.total - d.present,
      percent: Math.round((d.present / d.total) * 100),
    }));
    const current = enhanced[enhanced.length - 1];
    const last = enhanced[enhanced.length - 2] || current;
    const average = Math.round(
      enhanced.reduce((sum, x) => sum + x.percent, 0) / enhanced.length
    );
    return { enhanced, current, last, average };
  }, [attendanceData]);

  // Prepare placement statistics
  const placementStats = React.useMemo(() => {
    const total = placementSummary.length;
    const placedCount = placementSummary.filter(
      (p) => p.status === "Placed"
    ).length;
    const notPlacedCount = total - placedCount;
    return { total, placedCount, notPlacedCount };
  }, [placementSummary]);

  // Function to export placement summary as CSV
  const downloadPlacementCSV = () => {
    const header = ["Company", "Role", "Status", "CTC", "Date"];
    const rows = placementSummary.map((p) => [
      p.company,
      p.role,
      p.status,
      p.ctc,
      p.date,
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "placement_summary.csv");
    link.click();
  };

  return (
    <Motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="md:p-10 max-w-7xl mx-auto space-y-10"
    >
      {/* Header - Matching Coordinator UI */}
      <Motion.div
        className="bg-gradient-to-r from-red-800 to-red-600 text-white p-8 rounded-xl shadow-xl"
        variants={itemVariants}
      >
        <div className="flex items-center space-x-8">
          <div className="flex flex-col items-center gap-2 min-w-[140px] order-2 md:order-none">
            <div className="relative inline-block">
              <Avatar className="h-36 w-32 border-4 border-white/20 rounded-md overflow-hidden">
                <AvatarImage
                  src={profileImage}
                  alt="Staff"
                  className="object-cover h-full w-full rounded-md"
                />
                <AvatarFallback className="bg-white text-[#DC2626] text-xl rounded-md">
                  STUDENT
                </AvatarFallback>
              </Avatar>
            </div>
            {/* Active Badge */}
            <Badge className="border-green-600 text-green-800 flex items-center gap-1 bg-green-200  font-bold px-4 py-1 rounded-full shadow-green-400 shadow-lg transition-all duration-200 hover:bg-green-300 hover:ring-2 hover:ring-green-500 hover:shadow-green-500/50 cursor-pointer">
              <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
              Profile Active
            </Badge>
            {/* Last Login */}
            <p className="text-xs text-white/80 mt-1">
              Last Login:{" "}
              {lastLoginTime ? new Date(lastLoginTime).toLocaleString() : "N/A"}
            </p>
          </div>

          {/* Profile Details and Badges - Matching Coordinator */}
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <h2 className="text-3xl font-bold text-white mr-2">
                {user.name}
              </h2>
              <Badge
                variant="outline"
                className="border-amber-500 text-amber-500 flex items-center gap-1 bg-white/10"
              >
                <Star className="h-4 w-4 fill-amber-500" />
                STUDENT
              </Badge>
            </div>
            <div className="text-white/90 text-sm mb-3">
              <p className="flex items-center mb-1">
                <FaUniversity className="mr-2" /> MET'S 
              </p>
              <p className="flex items-center mb-1">
                <FaUserGraduate className="mr-2" /> Department
                of  | Branch of 
                Design
              </p>
            </div>
            <div className="text-white/90 text-sm mb-3 grid grid-cols-4 gap-y-1">
              <p className="flex items-center">
                <FaEnvelope className="mr-2" /> EMAIL: {user.email || " "}
              </p>
              <p className="flex items-center">
                <FaPhone className="mr-2" /> PHONE: {user.phone || " "}
              </p>
              <p className="flex items-center">
                <FaIdCard className="mr-2" /> ID: {user.id || " " 
              }
              </p>
              <p className="flex items-center">
                <FaIdCard className="mr-2" /> PRN NO: {user.prnNo || " "}
              </p>
              <p className="flex items-center">
                <FaUserGraduate className="mr-2" /> ROLL NO:{" "}
                {user.rollNo || " "}
              </p>
              <p className="flex items-center">
                <FaCalendarAlt className="mr-2" /> YEAR:{" "}
                {user.year || " "}
              </p>
              <p className="flex items-center">
                <FaCalendarAlt className="mr-2" /> SEMESTER:{" "}
                {user.semester || " "}
              </p>
              <p className="flex items-center">
                <FaUserGraduate className="mr-2" /> DIVISON:{" "}
                {user.division || " "}
              </p>
            </div>
          </div>

          {/* Buttons - Matching Coordinator */}
          <div className="flex flex-col space-y-4 ml-auto">
            <Button
              onClick={() => setShowIdCardPreview(true)}
              className="bg-white text-red-600 px-6 py-3 rounded-lg flex items-center shadow-lg hover:bg-gray-200 transition-all duration-300"
            >
              <FaIdCard className="mr-2 text-xl" /> View ID Card
            </Button>

            <Button
              onClick={() => {
                /* TODO: Implement View Login logic */ alert(
                  "View Login clicked"
                );
              }}
              className="bg-white text-red-600 px-6 py-3 rounded-lg flex items-center shadow-lg hover:bg-gray-200 transition-all duration-300"
            >
              <FaKey className="mr-2 text-xl" /> View Login
            </Button>
          </div>
        </div>
      </Motion.div>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-gray-600 text-sm ">
        {/* Department Card */}
        <div className="flex items-center space-x-4 bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200 ">
          <FaUniversity className="text-red-600 text-xl flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600">Date Of Birth</p>
            <p className="text-sm font-bold text-red-800">{" "}</p>
          </div>
        </div>

        {/* Attendance Card */}
        <div className="flex items-center space-x-4 bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
          <FaUserGraduate className="text-red-600 text-xl flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600">Admission Date</p>
            <p className="text-sm font-bold text-red-800">
              {user.admissiondate || " "}
            </p>
          </div>
        </div>

        {/* Email Card */}
        <div className="flex items-center space-x-4 bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
          <FaEnvelope className="text-red-600 text-xl flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600">Current Year </p>
            <p className="text-sm font-bold text-red-800 truncate">
              {" "}
            </p>
          </div>
        </div>
        {/* Blood Group Card */}
        <div className="flex items-center space-x-4 bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
          <FaIdCard className="text-red-600 text-xl flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600">Blood Group</p>
            <p className="text-sm font-bold text-red-800">
              {user.bloodGroup?.toString() || " "}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics - Matching Coordinator UI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white rounded-xl shadow-md border border-gray-200">
        {/* Total Credits Card */}
        <div className="flex items-center space-x-4 bg-red-100 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
          <FaStar className="text-red-600 text-2xl" />
          <div>
            <p className="text-sm text-gray-600">Total Credits</p>
            <p className="text-2xl font-bold text-red-800">{totalCredits}</p>
            <p className="text-sm text-gray-500">Required for graduation</p>
          </div>
        </div>
        {/* Completed Credits Card */}
        <div className="flex items-center space-x-4 bg-red-100 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
          <FaStar className="text-red-600 text-2xl" />
          <div>
            <p className="text-sm text-gray-600">Completed Credits</p>
            <p className="text-2xl font-bold text-red-800">
              {completedCredits}
            </p>
            <p className="text-sm text-gray-500">Successfully earned</p>
          </div>
        </div>
        {/* Current CGPA Card */}
        <div className="flex items-center space-x-4 bg-red-100 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
          <FaStar className="text-red-600 text-2xl" />
          <div>
            <p className="text-sm text-gray-600">Current CGPA</p>
            <p className="text-2xl font-bold text-red-800">{currentCGPAVal}</p>
            <p className="text-sm text-gray-500">Overall performance</p>
          </div>
        </div>
        {/* Attendance Card */}
        <div className="flex items-center space-x-4 bg-red-100 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
          <FaStar className="text-red-600 text-2xl" />
          <div>
            <p className="text-sm text-gray-600">Attendance</p>
            <p className="text-2xl font-bold text-red-800">
              {user.attendance || "85%"}
            </p>
            <p className="text-sm text-gray-500">Current semester</p>
          </div>
        </div>
      </div>

      {/* Detailed Assignment Analysis */}
      <Motion.div
        className="bg-white rounded-xl shadow-xl p-6 space-y-6"
        variants={itemVariants}
      >
        <h2 className="text-xl font-bold text-red-800 mb-4">
          📘 Detailed Assignment Analysis
        </h2>
        <div className="overflow-x-auto bg-red-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
          <table className="w-full text-sm table-auto text-center">
            <thead className="bg-red-800 text-white">
              <tr>
                <th className="py-2 px-4">Subject</th>
                <th className="py-2 px-4">Your Score</th>
                <th className="py-2 px-4">AI Score</th>
                <th className="py-2 px-4">Remarks</th>
                <th className="py-2 px-4">Rank</th>
                <th className="py-2 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignmentResults.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{item.subject}</td>
                  <td className="py-2 px-4 font-semibold text-red-600">
                    {item.score}/{item.maxMarks}
                  </td>
                  <td className="py-2 px-4 font-semibold text-red-600">
                    {Math.round(item.score * 0.9)}/{item.maxMarks}
                  </td>
                  <td className="py-2 px-4 flex justify-center items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) =>
                      i < Math.round((item.score / item.maxMarks) * 5) ? (
                        <FaStar key={i} className="text-red-800" />
                      ) : (
                        <FaRegStar key={i} className="text-red-400" />
                      )
                    )}
                  </td>
                  <td className="py-2 px-4">{item.rank}</td>
                  <td className="py-2 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        item.score > item.classAverage
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {item.score > item.classAverage
                        ? "Above Avg"
                        : "Below Avg"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Motion.div>

      {/* Academic Progress */}
      <Motion.div
        className="bg-white rounded-xl shadow-xl p-6 space-y-6"
        variants={itemVariants}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            📈 Academic Progress
          </h2>
          <div className="flex space-x-2">
            <select
              className="border rounded-lg px-3 py-1 shadow-sm"
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="semester">This Semester</option>
            </select>
            <select
              className="border rounded-lg px-3 py-1 shadow-sm"
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(Number(e.target.value))}
            >
              <option value={1}>Semester 1</option>
              <option value={2}>Semester 2</option>
              <option value={3}>Semester 3</option>
              <option value={4}>Semester 4</option>
              <option value={5}>Semester 5</option>
              <option value={6}>Semester 6</option>
              <option value={7}>Semester 7</option>
              <option value={8}>Semester 8</option>
            </select>
          </div>
        </div>
        {/* Tabs */}
        <div className="mb-6 border-b">
          <div className="flex space-x-4">
            <button
              className={`py-2 px-4 font-medium ${
                activeTab === "overview"
                  ? "text-red-600 border-b-2 border-red-600"
                  : "text-gray-500 hover:text-red-600"
              }`}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
            <button
              className={`py-2 px-4 font-medium ${
                activeTab === "semester"
                  ? "text-red-600 border-b-2 border-red-600"
                  : "text-gray-500 hover:text-red-600"
              }`}
              onClick={() => setActiveTab("semester")}
            >
              Semester Details
            </button>

            <button
              className={`py-2 px-4 font-medium ${
                activeTab === "performance"
                  ? "text-red-600 border-b-2 border-red-600"
                  : "text-gray-500 hover:text-red-600"
              }`}
              onClick={() => setActiveTab("performance")}
            >
              Performance Trends
            </button>
          </div>
        </div>
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Summary Metric Cards - Maroon Theme */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-4 bg-red-50 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200 flex-grow">
                <FaStar className="text-red-600 text-2xl flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600">Total Credits</p>
                  <p className="text-2xl font-bold text-red-800">
                    {totalCredits}
                  </p>
                  <p className="text-xs text-gray-500">
                    Required for graduation
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-red-50 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200 flex-grow">
                <FaCheckCircle className="text-green-600 text-2xl flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600">Completed Credits</p>
                  <p className="text-2xl font-bold text-red-800">
                    {completedCredits}
                  </p>
                  <p className="text-xs text-gray-500">Successfully earned</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-red-50 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200 flex-grow">
                <FaRegStar className="text-yellow-600 text-2xl flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600">Pending Credits</p>
                  <p className="text-2xl font-bold text-red-800">
                    {pendingCredits}
                  </p>
                  <p className="text-xs text-gray-500">
                    Remaining for graduation
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-red-50 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200 flex-grow">
                <FaUserGraduate className="text-blue-600 text-2xl flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600">Current CGPA</p>
                  <p className="text-2xl font-bold text-red-800">
                    {currentCGPAVal}
                  </p>
                  <p className="text-xs text-gray-500">Overall performance</p>
                </div>
              </div>
            </div>
            {/* Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200 w-full">
                <h3 className="font-semibold mb-4 text-center text-red-800">
                  CGPA Progression
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={filteredProgress}>
                    <XAxis dataKey="semester" />
                    <YAxis domain={[7, 10]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="cgpa"
                      stroke="#800000"
                      name="CGPA"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200 w-full">
                <h3 className="font-semibold mb-4 text-center text-red-800">
                  Subject Performance
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={subjectPerformance}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#800000" name="Total Marks" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
        {activeTab === "semester" && (
          <div className="space-y-6">
            <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold mb-2 text-red-800">
                Semester {selectedSemester} Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-red-800 hover:shadow-md transition-shadow duration-200 flex-grow">
                  <p className="text-sm text-red-700">SGPA</p>
                  <p className="text-xl font-bold text-red-800">
                    {currentSem.sgpa}
                  </p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-red-800 hover:shadow-md transition-shadow duration-200 flex-grow">
                  <p className="text-sm text-red-700">Credits</p>
                  <p className="text-xl font-bold text-red-800">
                    {currentSem.credits}
                  </p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-red-800 hover:shadow-md transition-shadow duration-200 flex-grow">
                  <p className="text-sm text-red-700">Backlogs</p>
                  <p className="text-xl font-bold text-red-800">
                    {currentSem.backlogs}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-800 hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold mb-4 text-red-800">
                Semester-wise Performance
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={academicProgress}>
                  <XAxis dataKey="semester" />
                  <YAxis domain={[7, 10]} />
                  <Tooltip />
                  <Bar dataKey="sgpa" fill="#800000" name="SGPA" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {activeTab === "subjects" && (
          <div className="space-y-6">
            <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold mb-4 text-red-800">
                Subject-wise Analysis
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm table-auto text-left">
                  <thead className="bg-red-800 text-white rounded-t-lg">
                    <tr>
                      <th className="py-3 px-4">Subject</th>
                      <th className="py-3 px-4">Your Score</th>
                      <th className="py-3 px-4">Remarks</th>
                      <th className="py-3 px-4">Rank</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignmentResults.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b hover:bg-red-100 transition-colors duration-150"
                      >
                        <td className="py-2 px-4">{item.subject}</td>
                        <td className="py-2 px-4 font-semibold text-red-800">
                          {item.score}/{item.maxMarks}
                        </td>
                        <td className="py-2 px-4 flex justify-center items-center space-x-1">
                          {Array.from({ length: 5 }).map((_, i) =>
                            i < Math.round((item.score / item.maxMarks) * 5) ? (
                              <FaStar key={i} className="text-yellow-500" />
                            ) : (
                              <FaRegStar key={i} className="text-gray-400" />
                            )
                          )}
                        </td>
                        <td className="py-2 px-4">{item.submissionDate}</td>
                        <td className="py-2 px-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              item.score > item.classAverage
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {item.score > item.classAverage
                              ? "Above Avg"
                              : "Below Avg"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {activeTab === "performance" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 w-full">
                <h3 className="font-semibold mb-4 text-red-800 text-center">
                  CGPA vs SGPA Comparison
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={filteredProgress}>
                    <XAxis dataKey="semester" />
                    <YAxis domain={[7, 10]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="cgpa"
                      stroke="#800000"
                      name="CGPA"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="sgpa"
                      stroke="#A52A2A"
                      name="SGPA"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 w-full">
                <h3 className="font-semibold mb-4 text-red-800 text-center">
                  Grade Distribution
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={gradeDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {gradeDistribution.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={GRADE_COLORS[index % GRADE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </Motion.div>

      {/* Enhanced Attendance Analysis */}
      <Motion.div
        className="bg-white rounded-xl shadow-xl p-6 border-l-4 border-red-800"
        variants={itemVariants}
      >
        <h2 className="text-xl font-bold text-red-800 mb-4">
          📅 Attendance Analysis
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stacked Bar Chart */}
          <div className="bg-red-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
            <h3 className="font-semibold mb-4 text-red-800">
              Monthly Attendance
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceStats.enhanced} className="mx-auto">
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend verticalAlign="top" align="right" />
                <Bar
                  dataKey="present"
                  stackId="a"
                  fill="#800000"
                  name="Present"
                />
                <Bar
                  dataKey="absent"
                  stackId="a"
                  fill="#E2E8F0"
                  name="Absent"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Summary & Alerts */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
                <p className="text-sm text-red-700">Current Month</p>
                <p className="text-2xl font-bold text-red-800">
                  {attendanceStats.current.percent}%
                </p>
              </div>
              <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
                <p className="text-sm text-red-700">Last Month</p>
                <p className="text-2xl font-bold text-red-800">
                  {attendanceStats.last.percent}%
                </p>
              </div>
              <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
                <p className="text-sm text-red-700">Average Attendance</p>
                <p className="text-2xl font-bold text-red-800">
                  {attendanceStats.average}%
                </p>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2 text-red-600">
                Attendance Alerts
              </h3>
              {attendanceStats.enhanced
                .filter((d) => d.percent < 75)
                .map((d) => (
                  <p key={d.month} className="text-sm text-red-600">
                    ⚠️ {d.month} attendance is {d.percent}%
                  </p>
                ))}
              <p className="text-sm text-red-600">
                🔗 Digital ERP: View detailed attendance in your ERP portal
              </p>
            </div>
          </div>
        </div>
      </Motion.div>
      {/* Placement & Career Development */}
      <Motion.div
        className="bg-white rounded-xl shadow-xl p-6 space-y-6"
        variants={itemVariants}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-red-800">
            🎯 Placement & Career Development
          </h2>
          <button
            onClick={downloadPlacementCSV}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            <FaDownload className="inline-block mr-1" />
            CSV
          </button>
        </div>
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
            <p className="text-sm text-red-700">Total Companies</p>
            <p className="text-2xl font-bold text-red-800">
              {placementStats.total}
            </p>
          </div>
          <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
            <p className="text-sm text-red-700">Placed</p>
            <p className="text-2xl font-bold text-red-800">
              {placementStats.placedCount}
            </p>
          </div>
          <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
            <p className="text-sm text-red-700">Not Placed</p>
            <p className="text-2xl font-bold text-red-800">
              {placementStats.notPlacedCount}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="overflow-x-auto bg-red-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
            <table className="w-full text-sm table-auto text-center">
              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="py-2 px-4">Company</th>
                  <th className="py-2 px-4">Role</th>
                  <th className="py-2 px-4">Status</th>
                  <th className="py-2 px-4">CTC</th>
                </tr>
              </thead>
              <tbody>
                {placementSummary.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-red-50 cursor-pointer"
                    onClick={() => setSelectedPlacement(item)}
                  >
                    <td className="py-2 px-4 text-red-800 font-semibold">
                      {item.company}
                    </td>
                    <td className="py-2 px-4">{item.role}</td>
                    <td
                      className={`py-2 px-4 font-semibold ${
                        item.status === "Placed"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {item.status}
                    </td>
                    <td className="py-2 px-4">{item.ctc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-4">
            <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold mb-2 text-red-800">
                Upcoming Placements
              </h3>
              <ul className="space-y-2 text-sm text-red-700">
                <li>• Google - Software Engineer (15 May)</li>
                <li>• Microsoft - Full Stack Developer (20 May)</li>
                <li>• Amazon - Cloud Architect (25 May)</li>
              </ul>
            </div>
            <div className="bg-red-50 border-l-4 border-red-800 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold mb-2 text-red-800">
                Career Development
              </h3>
              <ul className="space-y-2 text-sm text-red-700">
                <li>• Resume Building Workshop (10 May)</li>
                <li>• Mock Interview Session (12 May)</li>
                <li>• Industry Expert Talk (15 May)</li>
              </ul>
            </div>
          </div>
        </div>
      </Motion.div>

      {/* Company Details Dialog */}
      <Dialog
        open={!!selectedPlacement}
        onOpenChange={() => setSelectedPlacement(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedPlacement?.company}</DialogTitle>
          </DialogHeader>
          <div className="p-4 text-sm text-gray-700">
            {selectedPlacement?.description}
          </div>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setSelectedPlacement(null)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ID Card Preview Modal */}
      <AnimatePresence>
        {showIdCardPreview && (
          <Motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Motion.div
              className="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-auto overflow-hidden"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <div className="bg-gradient-to-r from-red-700 to-red-900 text-white px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl font-bold flex items-center">
                  <FaIdCard className="mr-3 text-2xl" /> Student ID Card Preview
                </h2>
                <button
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  onClick={() => setShowIdCardPreview(false)}
                  aria-label="Close ID Card Preview"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Left Column - Photo and College Info */}
                <div className="flex flex-col items-center md:items-start space-y-6">
                  <div className="w-32 h-32 rounded-xl overflow-hidden shadow-lg border-4 border-red-100">
                    <Avatar className="w-full h-full rounded-xl">
                      <AvatarImage
                        src={
                          avatarPreview ||
                          user.avatar ||
                          "/placeholder-avatar.jpg"
                        }
                        alt="Student"
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-red-100 text-red-800 text-4xl font-bold">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  {/* College Header */}
                  <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start mb-2">
                      <img
                        src="/college-logo.png"
                        alt="College Logo"
                        className="w-10 h-10 mr-3 rounded-full"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-red-800">
                          MET BKC
                        </h3>
                        <p className="text-sm text-gray-600">
                          Institute of Engineering, Nashik
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      An Autonomous Institute
                    </p>
                  </div>
                </div>

                {/* Right Column - Student Details and Barcode */}
                <div className="space-y-6 w-full">
                  <h3 className="text-2xl font-bold text-red-800 mb-4 border-b pb-2 border-red-100">
                    STUDENT ID CARD
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        Name:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">{user.name}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        ID:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {user.id || "Not Set"}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        PRN Number:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {user.prnNo?.toString() || "2152441257001"}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        Roll Number:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {user.rollNo?.toString() || "1"}
                      </span>
                    </div>
                    <div className="flex items-center col-span-1 sm:col-span-2">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        Department:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {user.department || "Not Set"}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        Year:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {"2025-2026"}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        Division:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {user.division || "Not Set"}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        Blood Group:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {user.bloodGroup?.toString() || "A+"}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold text-gray-700 min-w-[100px]">
                        Contact:
                      </span>{" "}
                      <span className="text-gray-800 flex-1">
                        {user.phone || "+91 9876543210"}
                      </span>
                    </div>
                  </div>

                  {/* Barcode and Validity */}
                  <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-end">
                    <div>
                      <p className="text-xs text-gray-500">Valid Until</p>
                      <p className="text-sm font-semibold text-gray-800">
                        31/12/2025
                      </p>
                    </div>
                    <div className="w-36 h-12 bg-gray-200 flex items-center justify-center rounded-md shadow-sm">
                      {/* Placeholder for Barcode */}
                      <span className="text-xs text-gray-600 font-mono">
                        BARCODE AREA
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-3 bg-gray-50 px-6 py-4">
                <Button
                  variant="outline"
                  onClick={() => setShowIdCardPreview(false)}
                  className="px-4 py-2 text-sm rounded-lg"
                >
                  Cancel
                </Button>
                <Button
                  onClick={downloadIdCard}
                  className="bg-red-600 text-white px-4 py-2 text-sm rounded-lg hover:bg-red-700 transition-colors duration-200"
                >
                  <FaDownload className="mr-2" /> Download ID Card
                </Button>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.div>
  );
};

export default StudentHome;
