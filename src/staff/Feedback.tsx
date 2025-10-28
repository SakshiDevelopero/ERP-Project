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

const StaffFeedback = () => {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");

  // Placeholder data structure for summarized feedback
  const feedbackSummary = {
    subjectRatings: {
      "Database Management": {
        "Teaching Quality": "4.5 / 5",
        "Course Content": "4.2 / 5",
        "Student Engagement": "4.0 / 5",
        strengthsCount: 45,
        improvementsCount: 25,
        additionalCommentsCount: 15,
      },
      // ... other subjects
    }
  };

  // Update the feedbackData object with more specific data
  const feedbackData = {
    teachingQuality: {
      pieData: [
        { name: 'Excellent', value: 35 },
        { name: 'Good', value: 40 },
        { name: 'Average', value: 20 },
        { name: 'Needs Improvement', value: 5 }
      ]
    },
    courseContent: {
      barData: [
        { name: 'Content Clarity', value: 4.3 },
        { name: 'Practical Examples', value: 4.1 },
        { name: 'Assignment Quality', value: 4.4 },
        { name: 'Resource Availability', value: 4.2 },
        { name: 'Learning Outcomes', value: 4.5 }
      ]
    },
    studentResponses: {
      question1: {
        question: "What aspects of the teaching did you find most helpful?",
        responses: [
          "Clear explanation of complex topics",
          "Regular practice sessions",
          "Interactive teaching methods",
          // ... more responses
        ]
      },
      question2: {
        question: "What improvements would you suggest for the teaching?",
        responses: [
          "More practical examples",
          "Additional study materials",
          "More interactive sessions",
          // ... more responses
        ]
      },
      question3: {
        question: "Any additional comments about your learning experience?",
        responses: [
          "The teaching methodology is very effective",
          "Would appreciate more real-world examples",
          "The course structure is well organized",
          // ... more responses
        ]
      }
    },
    overallStats: {
      totalStudents: 120,
      responseRate: "85%",
      averageRating: "4.3/5",
      topStrengths: [
        "Clear Communication",
        "Well-structured Lectures",
        "Helpful Study Materials",
        "Regular Practice Sessions"
      ],
      areasForImprovement: [
        "More Practical Examples",
        "Additional Study Resources",
        "More Interactive Sessions",
        "Regular Feedback Sessions"
      ]
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-[#800000] mb-8">Teaching Feedback Summary</h1>
      
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger id="subject">
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dbms">Database Management</SelectItem>
              <SelectItem value="os">Operating Systems</SelectItem>
              <SelectItem value="cn">Computer Networks</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="year">Year</Label>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger id="year">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="semester">Semester</Label>
          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger id="semester">
              <SelectValue placeholder="Select semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Semester 1</SelectItem>
              <SelectItem value="2">Semester 2</SelectItem>
              <SelectItem value="3">Semester 3</SelectItem>
              <SelectItem value="4">Semester 4</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="batch">Batch</Label>
          <Select value={selectedBatch} onValueChange={setSelectedBatch}>
            <SelectTrigger id="batch">
              <SelectValue placeholder="Select batch" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="A">Batch A</SelectItem>
              <SelectItem value="B">Batch B</SelectItem>
              <SelectItem value="C">Batch C</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {(selectedSubject || selectedYear || selectedSemester || selectedBatch) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Overall Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Overall Statistics</CardTitle>
              <CardDescription>Summary of feedback metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold text-[#800000]">{feedbackData.overallStats.totalStudents}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-[#800000]">{feedbackData.overallStats.responseRate}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold text-[#800000]">{feedbackData.overallStats.averageRating}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Teaching Quality Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Teaching Quality Distribution</CardTitle>
              <CardDescription>Overall ratings from student feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={feedbackData.teachingQuality.pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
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
            </CardContent>
          </Card>

          {/* Course Content Ratings */}
          <Card>
            <CardHeader>
              <CardTitle>Course Content Ratings</CardTitle>
              <CardDescription>Detailed breakdown of course aspects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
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
            </CardContent>
          </Card>

          {/* Student Responses */}
          <Card>
            <CardHeader>
              <CardTitle>Student Responses</CardTitle>
              <CardDescription>Detailed feedback from students</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(feedbackData.studentResponses).map(([key, data]) => (
                  <div key={key} className="space-y-4">
                    <h4 className="font-semibold text-lg text-[#800000]">{data.question}</h4>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Responses: {data.responses.length}</span>
                      <button 
                        className="px-4 py-2 bg-[#800000] text-white rounded-md hover:bg-[#800000]/90 transition-colors"
                        onClick={() => {/* Add modal or expand view logic */}}
                      >
                        View Responses
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths and Areas for Improvement */}
          <Card>
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
              <CardDescription>Strengths and areas for improvement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg text-[#800000] mb-2">Top Strengths</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {feedbackData.overallStats.topStrengths.map((strength, index) => (
                      <li key={index}>{strength}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#800000] mb-2">Areas for Improvement</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {feedbackData.overallStats.areasForImprovement.map((area, index) => (
                      <li key={index}>{area}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {!(selectedSubject || selectedYear || selectedSemester || selectedBatch) && (
        <div className="mt-6 p-4 text-center text-gray-500">
          No filters selected. Please select a subject, year, semester, or batch to view feedback summary.
        </div>
      )}
    </div>
  );
};

export default StaffFeedback;