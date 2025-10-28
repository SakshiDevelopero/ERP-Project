import { Button } from "@/components/ui/BasicUI";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Download, FileText, Search, Upload, Eye, Sun, Moon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import React, { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Progress } from "@/components/ui/progress";

const staffCOLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const StaffResult = () => {
  // State for dropdowns
  const [year, setYear] = useState("1");
  const [semester, setSemester] = useState("1");
  const [subject, setSubject] = useState("Database Management Systems");
  const [session, setSession] = useState("2023-24");
  const [resultType, setResultType] = useState("CT1");
  const [search, setSearch] = useState("");

  // State for student results
  const [studentResults, setStudentResults] = useState([
    { id: "N04112100064", name: "Aarav Sharma", ct1: "", ct2: "", midsem: "", final: "" },
    { id: "N04112100065", name: "Priya Singh", ct1: "", ct2: "", midsem: "", final: "" },
  ]);

  // Function to update student marks
  const updateStudentMarks = (studentId, resultType, value) => {
    // Map result type to the correct property name
    const resultTypeMap = {
      "CT1": "ct1",
      "CT2": "ct2",
      "Mid Sem": "midsem",
      "Final": "final"
    };

    const propertyName = resultTypeMap[resultType];
    if (!propertyName) return;

    setStudentResults(prevResults => 
      prevResults.map(student => 
        student.id === studentId 
          ? { ...student, [propertyName]: value }
          : student
      )
    );
  };

  // Get the correct property name for the current result type
  const getCurrentResultProperty = (resultType) => {
    const resultTypeMap = {
      "CT1": "ct1",
      "CT2": "ct2",
      "Mid Sem": "midsem",
      "Final": "final"
    };
    return resultTypeMap[resultType] || "";
  };

  // Calculate total marks for a student
  const calculateTotal = (student) => {
    const ct1 = parseInt(student.ct1) || 0;
    const ct2 = parseInt(student.ct2) || 0;
    const midsem = parseInt(student.midsem) || 0;
    const final = parseInt(student.final) || 0;
    return ct1 + ct2 + midsem + final;
  };

  // Calculate CGPA based on total marks
  const calculateCGPA = (total) => {
    if (total >= 90) return "10.0";
    if (total >= 80) return "9.0";
    if (total >= 70) return "8.0";
    if (total >= 60) return "7.0";
    if (total >= 50) return "6.0";
    return "5.0";
  };

  // Dummy student data
  const students = [
    { id: "N04112100064", name: "Aarav Sharma", result: "" },
    { id: "N04112100065", name: "Priya Singh", result: "" },
  ];

  // Helper for year suffix
  const yearSuffix = (y) => {
    if (y === "1") return "1st";
    if (y === "2") return "2nd";
    if (y === "3") return "3rd";
    return `${y}th`;
  };

  // Filter students by search
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // Only the two subjects the staff teaches, with realistic Indian student data
  const staffSubjectsData = [
    {
      subject: "Database Management Systems",
      code: "CS301",
      students: [
        { name: "Aarav Sharma", marks: 92, grade: "A+" },
        { name: "Priya Singh", marks: 86, grade: "A" },
        { name: "Rahul Verma", marks: 78, grade: "B+" },
        { name: "Sneha Patil", marks: 67, grade: "B" },
        { name: "Vikas Gupta", marks: 59, grade: "C+" },
        { name: "Meera Iyer", marks: 73, grade: "B" },
        { name: "Rohan Das", marks: 81, grade: "A" },
        { name: "Simran Kaur", marks: 65, grade: "C+" },
        { name: "Aditya Pillai", marks: 88, grade: "A" },
        { name: "Fatima Khan", marks: 54, grade: "C" },
      ],
      average: 74, // Lowered average for DBMS
      credits: 4
    },
    {
      subject: "Web Development",
      code: "CS304",
      students: [
        { name: "Ishaan Deshmukh", marks: 91, grade: "A+" },
        { name: "Ananya Joshi", marks: 84, grade: "A" },
        { name: "Karan Mehta", marks: 77, grade: "B+" },
        { name: "Riya Nair", marks: 69, grade: "B" },
        { name: "Siddharth Rao", marks: 62, grade: "C+" },
        { name: "Pooja Sinha", marks: 74, grade: "B" },
        { name: "Manav Jain", marks: 80, grade: "A" },
        { name: "Neha Kulkarni", marks: 59, grade: "C+" },
        { name: "Arjun Reddy", marks: 87, grade: "A" },
        { name: "Divya Bhatt", marks: 53, grade: "C" },
      ],
      average: 78, // Higher average for Web Development
      credits: 3
    }
  ];
  // Flatten for analytics
  const allStudents = staffSubjectsData.flatMap(sub => sub.students.map(s => ({ ...s, subject: sub.subject, code: sub.code })));
  const staffGradeDistributionData = [
    { name: "A+", value: allStudents.filter(s => s.grade === "A+").length },
    { name: "A", value: allStudents.filter(s => s.grade === "A").length },
    { name: "B+", value: allStudents.filter(s => s.grade === "B+").length },
    { name: "B", value: allStudents.filter(s => s.grade === "B").length },
    { name: "C+", value: allStudents.filter(s => s.grade === "C+").length },
    { name: "C", value: allStudents.filter(s => s.grade === "C").length },
  ];
  const staffSubjectPerformanceData = staffSubjectsData.map(sub => ({ subject: sub.subject, score: sub.average }));
  // Custom radar data for a different pattern
  const staffRadarData = [
    { subject: "Database Management Systems", score: 65 },
    { subject: "Web Development", score: 85 },
  ];
  const staffComponentBreakdownData = [
    { name: "Database Management Systems", value: staffSubjectsData[0].average },
    { name: "Web Development", value: staffSubjectsData[1].average },
  ];
  const staffPrimaryColor = "#800000";
  // Topper per subject
  const toppers = staffSubjectsData.map(sub => {
    const topStudent = sub.students.reduce((max, s) => (s.marks > max.marks ? s : max), sub.students[0]);
    return { subject: sub.subject, name: topStudent.name, marks: topStudent.marks };
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Result Management</h1>
      <p className="text-muted-foreground">Manage examination results for students.</p>
      
      <Tabs defaultValue="upload">
        <div className="w-full flex justify-start">
          <TabsList
            className="flex mb-6 rounded-md p-1 shadow-md bg-transparent"
          >
            <TabsTrigger
              value="upload"
              className="px-6 py-2 rounded-md transition-all duration-200 border border-[#800000] focus:outline-none cursor-pointer h-11 min-w-[140px] flex items-center justify-center
                data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#ff512f] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:font-bold data-[state=active]:shadow
                data-[state=inactive]:bg-white data-[state=inactive]:text-[#800000] data-[state=inactive]:font-medium"
            >
              Upload Results
            </TabsTrigger>
            <TabsTrigger
              value="view"
              className="px-6 py-2 rounded-md transition-all duration-200 border border-[#800000] focus:outline-none cursor-pointer h-11 min-w-[140px] flex items-center justify-center
                data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#ff512f] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:font-bold data-[state=active]:shadow
                data-[state=inactive]:bg-white data-[state=inactive]:text-[#800000] data-[state=inactive]:font-medium"
            >
              View Results
            </TabsTrigger>
            <TabsTrigger
              value="analysis"
              className="px-6 py-2 rounded-md transition-all duration-200 border border-[#800000] focus:outline-none cursor-pointer h-11 min-w-[140px] flex items-center justify-center
                data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#ff512f] data-[state=active]:text-white data-[state=active]:border-0 data-[state=active]:font-bold data-[state=active]:shadow
                data-[state=inactive]:bg-white data-[state=inactive]:text-[#800000] data-[state=inactive]:font-medium"
            >
              Result Analysis
            </TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="upload">
          <Card style={{ borderColor: '#800000', background: '#fff' }}>
            <CardHeader style={{ backgroundColor: '#f5e6e6' }}>
              <CardTitle style={{ color: '#800000' }}>Upload Examination Results</CardTitle>
              <CardDescription>Upload and publish results for a specific course and class</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-x-6 gap-y-4 items-end py-4 px-6 rounded-t-lg mb-6">
                <div className="flex flex-col min-w-[180px]">
                  <Label htmlFor="SearchName">Search</Label>
                  <Input
                    id="SearchName"
                    placeholder="Search by student name..."
                    className="w-full"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
                <div className="flex flex-col min-w-[110px]">
                  <Label htmlFor="YearSelect">Year</Label>
                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger id="YearSelect" className="w-full">
                      <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-[120px]">
                  <Label htmlFor="SemesterSelect">Semester</Label>
                  <Select value={semester} onValueChange={setSemester}>
                    <SelectTrigger id="SemesterSelect" className="w-full">
                      <SelectValue placeholder="Semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {[...Array(8)].map((_, i) => (
                        <SelectItem key={i+1} value={(i+1).toString()}>{i+1}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-[220px]">
                  <Label htmlFor="SubjectSelect">Subject</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger id="SubjectSelect" className="w-full">
                      <SelectValue placeholder="Subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Database Management Systems">Database Management Systems</SelectItem>
                      <SelectItem value="Web Development">Web Development</SelectItem>
                      <SelectItem value="Advanced DBMS">Advanced DBMS</SelectItem>
                      <SelectItem value="Software Engineering">Software Engineering</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-[130px]">
                  <Label htmlFor="SessionSelect">Session</Label>
                  <Select value={session} onValueChange={setSession}>
                    <SelectTrigger id="SessionSelect" className="w-full">
                      <SelectValue placeholder="Session" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2023-24">2023-24</SelectItem>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2025-26">2025-26</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-[120px]">
                  <Label htmlFor="ResultTypeSelect">Result</Label>
                  <Select value={resultType} onValueChange={setResultType}>
                    <SelectTrigger id="ResultTypeSelect" className="w-full">
                      <SelectValue placeholder="Result" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CT1">CT1</SelectItem>
                      <SelectItem value="CT2">CT2</SelectItem>
                      <SelectItem value="Mid Sem">Mid Sem</SelectItem>
                      <SelectItem value="Final">Final</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="p-0 mb-2">
                <h3 className="font-semibold mb-2" style={{ color: '#800000', fontSize: '1.1rem' }}>
                  Upload Result of {yearSuffix(year)} year {semester} semester, {subject} of {session}
                </h3>
              </div>
              <Table className="border-collapse w-full border border-[#800000]">
                <TableHeader>
                  <TableRow className="border-b-2 border-[#800000] bg-[#80000010]">
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Student ID</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Name</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left">
                      {resultType === "CT1" ? "Class Test 1 (10)" :
                       resultType === "CT2" ? "Class Test 2 (10)" :
                       resultType === "Mid Sem" ? "Mid-Sem (20)" :
                       "Final (60)"}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id} className="border-b border-[#80000020] hover:bg-[#f3f4f6] transition-colors">
                      <TableCell className="font-medium py-3 px-4 border-r border-[#80000020]">{student.id}</TableCell>
                      <TableCell className="py-3 px-4 border-r border-[#80000020]">{student.name}</TableCell>
                      <TableCell className="py-3 px-4">
                        <Input 
                          type="number" 
                          placeholder={`Enter ${resultType} marks`} 
                          className="w-20"
                          value={studentResults.find(s => s.id === student.id)?.[getCurrentResultProperty(resultType)] || ""}
                          onChange={(e) => updateStudentMarks(student.id, resultType, e.target.value)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outline">Save</Button>
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="view">
          <Card style={{ borderColor: '#800000', background: '#fff' }}>
            <CardHeader style={{ backgroundColor: '#f5e6e6' }}>
              <CardTitle style={{ color: '#800000' }}>View Examination Results</CardTitle>
              <CardDescription>Browse and manage uploaded examination results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-x-6 gap-y-4 items-end py-4 px-6 rounded-t-lg mb-6">
                <div className="flex flex-col min-w-[180px]">
                  <Label htmlFor="ViewSearchName">Search</Label>
                  <Input
                    id="ViewSearchName"
                    placeholder="Search by student name..."
                    className="w-full"
                  />
                </div>
                <div className="flex flex-col min-w-[110px]">
                  <Label htmlFor="ViewYearSelect">Year</Label>
                  <Select value={year} onValueChange={setYear}>
                    <SelectTrigger id="ViewYearSelect" className="w-full">
                      <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-[120px]">
                  <Label htmlFor="ViewSemesterSelect">Semester</Label>
                  <Select value={semester} onValueChange={setSemester}>
                    <SelectTrigger id="ViewSemesterSelect" className="w-full">
                      <SelectValue placeholder="Semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {[...Array(8)].map((_, i) => (
                        <SelectItem key={i+1} value={(i+1).toString()}>{i+1}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-[220px]">
                  <Label htmlFor="ViewSubjectSelect">Subject</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger id="ViewSubjectSelect" className="w-full">
                      <SelectValue placeholder="Subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Database Management Systems">Database Management Systems</SelectItem>
                      <SelectItem value="Web Development">Web Development</SelectItem>
                      <SelectItem value="Advanced DBMS">Advanced DBMS</SelectItem>
                      <SelectItem value="Software Engineering">Software Engineering</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col min-w-[130px]">
                  <Label htmlFor="ViewSessionSelect">Session</Label>
                  <Select value={session} onValueChange={setSession}>
                    <SelectTrigger id="ViewSessionSelect" className="w-full">
                      <SelectValue placeholder="Session" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2023-24">2023-24</SelectItem>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2025-26">2025-26</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="p-0 mb-2">
                <h3 className="font-semibold mb-2" style={{ color: '#800000', fontSize: '1.1rem' }}>
                  Displaying Result of {yearSuffix(year)} year {semester} semester, {subject} of {session}
                </h3>
              </div>
              <Table className="border-collapse w-full border border-[#800000]">
                <TableHeader>
                  <TableRow className="border-b-2 border-[#800000] bg-[#80000010]">
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Student ID</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Name</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Class Test 1 (10)</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Mid-Sem (20)</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Class Test 2 (10)</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Final (60)</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left border-r border-[#80000020]">Total (100)</TableHead>
                    <TableHead className="font-bold py-3 px-4 text-left">CGPA</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentResults.map((student) => (
                    <TableRow key={student.id} className="border-b border-[#80000020] hover:bg-[#f3f4f6] transition-colors">
                      <TableCell className="font-medium py-3 px-4 border-r border-[#80000020]">{student.id}</TableCell>
                      <TableCell className="py-3 px-4 border-r border-[#80000020]">{student.name}</TableCell>
                      <TableCell className="py-3 px-4 border-r border-[#80000020]">{student.ct1 || "-"}</TableCell>
                      <TableCell className="py-3 px-4 border-r border-[#80000020]">{student.midsem || "-"}</TableCell>
                      <TableCell className="py-3 px-4 border-r border-[#80000020]">{student.ct2 || "-"}</TableCell>
                      <TableCell className="py-3 px-4 border-r border-[#80000020]">{student.final || "-"}</TableCell>
                      <TableCell className="font-semibold py-3 px-4 border-r border-[#80000020]">
                        {calculateTotal(student) || "-"}
                      </TableCell>
                      <TableCell className="py-3 px-4">
                        {calculateTotal(student) ? calculateCGPA(calculateTotal(student)) : "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analysis">
          <Card style={{ borderColor: staffPrimaryColor, boxShadow: '0 2px 8px 0 rgba(128,0,0,0.08)', background: '#fff' }} className="p-6">
            <CardHeader style={{ backgroundColor: '#fff' }} className="rounded-t-lg">
              <CardTitle style={{ color: staffPrimaryColor, textAlign: 'center', fontSize: '1.5rem' }}>Result Analysis</CardTitle>
              <CardDescription style={{ textAlign: 'center' }}>Subject-wise analysis for your assigned subjects</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {toppers.map(top => (
                  <Card key={top.subject} style={{ borderColor: staffPrimaryColor, boxShadow: '0 2px 8px 0 rgba(128,0,0,0.08)' }} className="p-6 flex flex-col items-center justify-center h-40">
                    <CardHeader className="pb-2 w-full text-center">
                      <CardTitle className="text-base font-semibold" style={{ color: staffPrimaryColor, textAlign: 'center' }}>Topper - {top.subject}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center">
                      <div className="text-xl font-bold" style={{ color: staffPrimaryColor }}>{top.name}</div>
                      <div className="text-md mt-1">Marks: <span className="font-semibold">{top.marks}</span></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2">
                <Card style={{ borderColor: staffPrimaryColor, boxShadow: '0 2px 8px 0 rgba(128,0,0,0.08)' }} className="p-6 flex flex-col justify-center h-[350px]">
                  <CardHeader style={{ backgroundColor: '#f5e6e6', padding: '0.75rem 1rem', borderRadius: '0.5rem' }} className="text-center">
                    <CardTitle style={{ color: staffPrimaryColor, textAlign: 'center', fontWeight: 600 }}>Subject Performance</CardTitle>
                    <CardDescription style={{ textAlign: 'center' }}>Average marks in your subjects</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={staffSubjectPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="subject" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} />
                        <Bar dataKey="score" name="Average Marks" fill={staffPrimaryColor} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <Card style={{ borderColor: staffPrimaryColor, boxShadow: '0 2px 8px 0 rgba(128,0,0,0.08)' }} className="p-6 flex flex-col justify-center h-[350px]">
                  <CardHeader style={{ backgroundColor: '#f5e6e6', padding: '0.75rem 1rem', borderRadius: '0.5rem' }} className="text-center">
                    <CardTitle style={{ color: staffPrimaryColor, textAlign: 'center', fontWeight: 600 }}>Grade Distribution</CardTitle>
                    <CardDescription style={{ textAlign: 'center' }}>Grades in your subjects</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ResponsiveContainer width="100%" height={220}>
                      <PieChart>
                        <Pie
                          data={staffGradeDistributionData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {staffGradeDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? staffPrimaryColor : staffCOLORS[index % staffCOLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <Card style={{ borderColor: staffPrimaryColor, boxShadow: '0 2px 8px 0 rgba(128,0,0,0.08)' }} className="p-6 flex flex-col justify-center h-[350px]">
                  <CardHeader style={{ backgroundColor: '#f5e6e6', padding: '0.75rem 1rem', borderRadius: '0.5rem' }} className="text-center">
                    <CardTitle style={{ color: staffPrimaryColor, textAlign: 'center', fontWeight: 600 }}>Subject Comparison</CardTitle>
                    <CardDescription style={{ textAlign: 'center' }}>Compare average marks between your subjects</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={staffSubjectPerformanceData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 100]} />
                        <YAxis dataKey="subject" type="category" width={160} />
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} />
                        <Bar dataKey="score" name="Average Marks" fill={staffPrimaryColor} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <Card style={{ borderColor: staffPrimaryColor, boxShadow: '0 2px 8px 0 rgba(128,0,0,0.08)' }} className="p-6 flex flex-col justify-center h-[350px] md:col-span-2">
                  <CardHeader style={{ backgroundColor: '#f5e6e6', padding: '0.75rem 1rem', borderRadius: '0.5rem' }} className="text-center">
                    <CardTitle style={{ color: staffPrimaryColor, textAlign: 'center', fontWeight: 600 }}>Assessment Component Analysis</CardTitle>
                    <CardDescription style={{ textAlign: 'center' }}>Average marks by subject</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={staffComponentBreakdownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} />
                        <Bar dataKey="value" name="Average Marks" fill={staffPrimaryColor} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
              <div className="flex justify-center mt-8">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Full Analysis Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StaffResult;
