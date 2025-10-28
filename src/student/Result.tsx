import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

const subjectsData = [
  {
    subject: "Database Management Systems",
    code: "CS301",
    classTest1: 8,
    midSem: 18,
    classTest2: 9,
    final: 55,
    total: 90,
    grade: "A",
    status: "Passed",
    credits: 4
  },
  {
    subject: "Computer Networks",
    code: "CS302",
    classTest1: 9,
    midSem: 17,
    classTest2: 8,
    final: 58,
    total: 92,
    grade: "A+",
    status: "Passed",
    credits: 4
  },
  {
    subject: "Operating Systems",
    code: "CS303",
    classTest1: 7,
    midSem: 19,
    classTest2: 9,
    final: 52,
    total: 87,
    grade: "A-",
    status: "Passed",
    credits: 4
  },
  {
    subject: "Web Development",
    code: "CS304",
    classTest1: 10,
    midSem: 20,
    classTest2: 10,
    final: 60,
    total: 100,
    grade: "A+",
    status: "Passed",
    credits: 3
  },
  {
    subject: "Data Structures",
    code: "CS305",
    classTest1: 8,
    midSem: 16,
    classTest2: 8,
    final: 54,
    total: 86,
    grade: "A",
    status: "Passed",
    credits: 4
  }
];

const semesterGPAData = [
  { semester: "Sem 1", gpa: 7.8 },
  { semester: "Sem 2", gpa: 8.2 },
  { semester: "Sem 3", gpa: 8.5 },
  { semester: "Sem 4", gpa: 8.3 },
  { semester: "Sem 5", gpa: 8.7 },
  { semester: "Sem 6", gpa: 8.3 },
  { semester: "Sem 7", gpa: 9.7 },
  { semester: "Sem 8", gpa: 8.9 },
];

const gradeDistributionData = [
  { name: "A+", value: 2 },
  { name: "A", value: 4 },
  { name: "A-", value: 3 },
  { name: "B+", value: 6 },
  { name: "B", value: 3 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
const primaryColor = "#800000";

const StudentResult = () => {
  const [selectedYear, setSelectedYear] = useState("1");
  const [selectedSemester, setSelectedSemester] = useState("1");

  const totalCredits = subjectsData.reduce((acc, subject) => acc + subject.credits, 0);
  const earnedCredits = subjectsData.filter(subject => subject.status === "Passed").reduce((acc, subject) => acc + subject.credits, 0);
  const totalMarks = subjectsData.reduce((acc, subject) => acc + subject.total, 0);
  const averageMarks = totalMarks / subjectsData.length;

  const calculateGPA = (results) => {
    const gradePoints = {
      "A+": 10, "A": 9, "A-": 8,
      "B+": 7, "B": 6, "B-": 5,
      "C+": 4, "C": 3, "C-": 2,
      "D": 1, "F": 0
    };

    const totalPoints = results.reduce((acc, subject) => acc + (gradePoints[subject.grade] * subject.credits), 0);
    const totalCredits = results.reduce((acc, subject) => acc + subject.credits, 0);

    return (totalPoints / totalCredits).toFixed(2);
  };

  const currentGPA = calculateGPA(subjectsData);

  const subjectPerformanceData = subjectsData.map(subject => ({
    subject: subject.subject.split(' ').slice(0, 2).join(' '),
    score: subject.total
  }));

  const componentBreakdownData = [
    { name: "Class Test 1", value: subjectsData.reduce((acc, subject) => acc + subject.classTest1, 0) },
    { name: "Mid-Sem", value: subjectsData.reduce((acc, subject) => acc + subject.midSem, 0) },
    { name: "Class Test 2", value: subjectsData.reduce((acc, subject) => acc + subject.classTest2, 0) },
    { name: "Final", value: subjectsData.reduce((acc, subject) => acc + subject.final, 0) },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight" style={{ color: primaryColor }}>Academic Results</h1>
      <p className="text-muted-foreground">View your semester-wise academic performance.</p>

      <div className="flex gap-4">
        <div className="w-40">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger style={{ borderColor: primaryColor }}>
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Year 1</SelectItem>
              <SelectItem value="2">Year 2</SelectItem>
              <SelectItem value="3">Year 3</SelectItem>
              <SelectItem value="4">Year 4</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="w-40">
          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger style={{ borderColor: primaryColor }}>
              <SelectValue placeholder="Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Semester 1</SelectItem>
              <SelectItem value="2">Semester 2</SelectItem>
              <SelectItem value="3">Semester 3</SelectItem>
              <SelectItem value="4">Semester 4</SelectItem>
              <SelectItem value="5">Semester 5</SelectItem>
              <SelectItem value="6">Semester 6</SelectItem>
              <SelectItem value="7">Semester 7</SelectItem>
              <SelectItem value="8">Semester 8</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card style={{ borderColor: primaryColor }}>
        <CardHeader style={{ backgroundColor: `${primaryColor}10` }}>
          <CardTitle style={{ color: primaryColor }}>Results - Year {selectedYear}, Semester {selectedSemester}</CardTitle>
          <CardDescription>GPA: {currentGPA}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow style={{ backgroundColor: `${primaryColor}20` }}>
                <TableHead>Subject</TableHead>
                <TableHead>Class Test 1 (10)</TableHead>
                <TableHead>Mid-Sem (20)</TableHead>
                <TableHead>Class Test 2 (10)</TableHead>
                <TableHead>Final (60)</TableHead>
                <TableHead>Total (100)</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subjectsData.map((subject, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{subject.subject}</TableCell>
                  <TableCell>{subject.classTest1}/10</TableCell>
                  <TableCell>{subject.midSem}/20</TableCell>
                  <TableCell>{subject.classTest2}/10</TableCell>
                  <TableCell>{subject.final}/60</TableCell>
                  <TableCell>{subject.total}/100</TableCell>
                  <TableCell>{subject.grade}</TableCell>
                  <TableCell>
                    <Badge
                      variant={subject.status === "Passed" ? "default" : "destructive"}
                      style={{ backgroundColor: subject.status === "Passed" ? primaryColor : undefined }}
                    >
                      {subject.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card style={{ borderColor: primaryColor }}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium" style={{ color: primaryColor }}>Total Marks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalMarks}/{subjectsData.length * 100}</div>
              </CardContent>
            </Card>

            <Card style={{ borderColor: primaryColor }}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium" style={{ color: primaryColor }}>CGPA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentGPA}</div>
                <Progress
                  className={`mt-2 bg-[${primaryColor}30] [&>div]:bg-[${primaryColor}]`}
                  value={parseFloat(currentGPA) * 10}
                />
              </CardContent>
            </Card>

            <Card style={{ borderColor: primaryColor }}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium" style={{ color: primaryColor }}>Credits Earned</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{earnedCredits}/{totalCredits}</div>
                <Progress
                  className="mt-2 bg-[${primaryColor}30] [&>div]:bg-[${primaryColor}]"
                  value={(earnedCredits / totalCredits) * 100}
                />
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Performance Analytics Section */}
      <h2 className="text-xl font-bold mt-8" style={{ color: primaryColor }}>Performance Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <Card style={{ borderColor: primaryColor }}>
          <CardHeader style={{ backgroundColor: `${primaryColor}10` }}>
            <CardTitle style={{ color: primaryColor }}>Semester GPA Trend</CardTitle>
            <CardDescription>Your academic progress over semesters</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={semesterGPAData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semester" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="gpa"
                  name="GPA"
                  stroke={primaryColor}
                  activeDot={{ r: 8 }}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card style={{ borderColor: primaryColor }}>
          <CardHeader style={{ backgroundColor: `${primaryColor}10` }}>
            <CardTitle style={{ color: primaryColor }}>Subject Performance</CardTitle>
            <CardDescription>Current semester performance by subject</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={subjectsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="code" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" name="Total Marks" fill={primaryColor} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card style={{ borderColor: primaryColor }}>
          <CardHeader style={{ backgroundColor: `${primaryColor}10` }}>
            <CardTitle style={{ color: primaryColor }}>Grade Distribution</CardTitle>
            <CardDescription>Overall grade performance</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={gradeDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {gradeDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? primaryColor : COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card style={{ borderColor: primaryColor }}>
          <CardHeader style={{ backgroundColor: `${primaryColor}10` }}>
            <CardTitle style={{ color: primaryColor }}>Subject Radar Analysis</CardTitle>
            <CardDescription>Performance across different subjects</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart outerRadius={90} data={subjectPerformanceData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke={primaryColor}
                  fill={primaryColor}
                  fillOpacity={0.6}
                />
                <Tooltip />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card style={{ borderColor: primaryColor }} className="md:col-span-2">
          <CardHeader style={{ backgroundColor: `${primaryColor}10` }}>
            <CardTitle style={{ color: primaryColor }}>Assessment Component Analysis</CardTitle>
            <CardDescription>Breakdown of marks by assessment component</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={componentBreakdownData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" name="Total Marks" fill={primaryColor} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentResult;