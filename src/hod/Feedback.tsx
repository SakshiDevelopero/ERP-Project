import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer, 
  LineChart,
  Line
} from 'recharts';

const HODFeedback = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  // Placeholder data structure for summarized feedback
  const feedbackSummary = {
    departmentRatings: {
      "Computer Science": {
        "Teaching Quality": "4.5 / 5",
        "Course Content": "4.2 / 5",
        strengthsCount: 55,
        improvementsCount: 30,
        additionalCommentsCount: 15,
      },
      // ... other departments
    }
  };

  // Update the feedbackData object with more specific data
  const feedbackData = {
    teachingQuality: {
      pieData: [
        { name: 'Excellent', value: 35 },
        { name: 'Good', value: 45 },
        { name: 'Average', value: 15 },
        { name: 'Needs Improvement', value: 5 }
      ]
    },
    courseContent: {
      barData: [
        { name: 'Industry Relevance', value: 4.3 },
        { name: 'Practical Use', value: 4.1 },
        { name: 'Materials', value: 4.4 },
        { name: 'Assignments', value: 4.2 },
        { name: 'Outcomes', value: 4.5 }
      ]
    },
    studentResponses: {
      question1: {
        question: "What aspects of the department's teaching did you find most beneficial?",
        responses: [
          "The department's focus on practical learning",
          "Regular industry interactions",
          "Well-structured curriculum",
          // ... more responses
        ]
      },
      question2: {
        question: "What improvements would you suggest for the department?",
        responses: [
          "More industry collaborations",
          "Additional lab facilities",
          "More research opportunities",
          // ... more responses
        ]
      },
      question3: {
        question: "Any additional comments or suggestions for the department?",
        responses: [
          "The department's support for student activities is excellent",
          "Would appreciate more international exposure",
          "The faculty-student ratio is good",
          // ... more responses
        ]
      }
    },
    overallPieData: [
      { name: 'Strengths', value: 55 },
      { name: 'Improvements', value: 30 },
      { name: 'Additional', value: 15 }
    ],
    lineData: [
      { month: 'Jan', rating: 4.2 },
      { month: 'Feb', rating: 4.3 },
      { month: 'Mar', rating: 4.1 },
      { month: 'Apr', rating: 4.4 },
      { month: 'May', rating: 4.5 }
    ]
  };

  const COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444'];

  // Dummy data for dropdowns
  const departments = Object.keys(feedbackSummary.departmentRatings);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight text-[#800000]">Department Feedback Summary</h1>
        <p className="text-gray-600 mt-2">Overview of department-wise feedback analysis.</p>
      </motion.div>

      <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 bg-white">
        <CardHeader className="bg-white rounded-t-lg border-b border-gray-100">
          <CardTitle className="text-2xl text-[#800000]">Department Feedback Analysis</CardTitle>
          <CardDescription className="text-base text-gray-500">View aggregated feedback for departments.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label htmlFor="selectDepartment" className="text-base text-[#800000]">Select Department</Label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger id="selectDepartment" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent className="bg-white border-2 border-[#800000]/10">
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="selectYear" className="text-base text-[#800000]">Select Year</Label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger id="selectYear" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent className="bg-white border-2 border-[#800000]/10">
                  <SelectItem value="1">First Year</SelectItem>
                  <SelectItem value="2">Second Year</SelectItem>
                  <SelectItem value="3">Third Year</SelectItem>
                  <SelectItem value="4">Fourth Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="selectSemester" className="text-base text-[#800000]">Select Semester</Label>
              <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                <SelectTrigger id="selectSemester" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                  <SelectValue placeholder="Select Semester" />
                </SelectTrigger>
                <SelectContent className="bg-white border-2 border-[#800000]/10">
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

            <div className="space-y-2">
              <Label htmlFor="selectSubject" className="text-base text-[#800000]">Select Subject</Label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger id="selectSubject" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent className="bg-white border-2 border-[#800000]/10">
                  <SelectItem value="dbms">Database Management Systems</SelectItem>
                  <SelectItem value="os">Operating Systems</SelectItem>
                  <SelectItem value="cn">Computer Networks</SelectItem>
                  <SelectItem value="dsa">Data Structures and Algorithms</SelectItem>
                  <SelectItem value="se">Software Engineering</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Graphs and Summaries Layout */}
          {(selectedDepartment || selectedYear || selectedSemester || selectedSubject) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100 space-y-6"
            >
              <div className="space-y-8">
                {/* Teaching Quality Section - Pie Chart */}
                <div className="bg-white rounded-lg border border-gray-100 p-6">
                  <h3 className="text-2xl font-bold text-[#800000] mb-6">Teaching Quality Analysis</h3>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={feedbackData.teachingQuality.pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={150}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {feedbackData.teachingQuality.pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Course Content Section - Bar Chart */}
                <div className="bg-white rounded-lg border border-gray-100 p-6">
                  <h3 className="text-2xl font-bold text-[#800000] mb-6">Course Content Analysis</h3>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={feedbackData.courseContent.barData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis domain={[0, 5]} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" fill="#800000" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Overall Feedback Distribution and Rating Trends Section */}
                <div className="bg-white rounded-lg border border-gray-100 p-6">
                  <h3 className="text-2xl font-bold text-[#800000] mb-6">Overall Feedback & Trends</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Overall Feedback Distribution - Pie Chart */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg text-[#800000]">Feedback Type Distribution</h4>
                      <p className="text-gray-700 text-sm">Breakdown of feedback categories</p>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={feedbackData.overallPieData} 
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                              {feedbackData.overallPieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    {/* Trend Analysis - Line Chart */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg text-[#800000]">Rating Trends</h4>
                      <p className="text-gray-700 text-sm">Monthly rating trends over time</p>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={feedbackData.lineData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis domain={[0, 5]} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="rating" stroke="#800000" strokeWidth={2} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Student Responses Section */}
                <div className="bg-white rounded-lg border border-gray-100 p-6">
                  <h3 className="text-2xl font-bold text-[#800000] mb-6">Student Responses</h3>
                  <div className="space-y-6">
                    {/* Question 1 */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg text-[#800000]">Question 1</h4>
                      <p className="text-gray-700">{feedbackData.studentResponses.question1.question}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Responses: {feedbackData.studentResponses.question1.responses.length}</span>
                        <button 
                          className="px-4 py-2 bg-[#800000] text-white rounded-md hover:bg-[#800000]/90 transition-colors"
                          onClick={() => {/* Add modal or expand view logic */}}
                        >
                          View Responses
                        </button>
                      </div>
                    </div>

                    {/* Question 2 */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg text-[#800000]">Question 2</h4>
                      <p className="text-gray-700">{feedbackData.studentResponses.question2.question}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Responses: {feedbackData.studentResponses.question2.responses.length}</span>
                        <button 
                          className="px-4 py-2 bg-[#800000] text-white rounded-md hover:bg-[#800000]/90 transition-colors"
                          onClick={() => {/* Add modal or expand view logic */}}
                        >
                          View Responses
                        </button>
                      </div>
                    </div>

                    {/* Question 3 */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg text-[#800000]">Question 3</h4>
                      <p className="text-gray-700">{feedbackData.studentResponses.question3.question}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Responses: {feedbackData.studentResponses.question3.responses.length}</span>
                        <button 
                          className="px-4 py-2 bg-[#800000] text-white rounded-md hover:bg-[#800000]/90 transition-colors"
                          onClick={() => {/* Add modal or expand view logic */}}
                        >
                          View Responses
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overall Comments Summary */}
              <div className="mt-6 p-4 bg-white rounded-lg border border-gray-100 space-y-4">
                <h3 className="font-semibold text-lg text-[#800000]">Overall Comments</h3>
                <p className="text-gray-700">View aggregated comments from students.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-700">
                  <div className="flex flex-col space-y-2">
                    <span className="font-semibold">Total Strengths Comments:</span>
                    <div className="flex items-center gap-2">
                      <span>[Count]</span>
                      <button className="text-sm text-[#800000] hover:underline">View Text</button>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <span className="font-semibold">Total Improvements Comments:</span>
                    <div className="flex items-center gap-2">
                      <span>[Count]</span>
                      <button className="text-sm text-[#800000] hover:underline">View Text</button>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <span className="font-semibold">Total Additional Comments:</span>
                    <div className="flex items-center gap-2">
                      <span>[Count]</span>
                      <button className="text-sm text-[#800000] hover:underline">View Text</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          {!(selectedDepartment || selectedYear || selectedSemester || selectedSubject) && (
            <div className="mt-6 p-4 text-center text-gray-500">
              No filters selected. Please select a department, year, semester, or subject to view aggregated feedback.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default HODFeedback;