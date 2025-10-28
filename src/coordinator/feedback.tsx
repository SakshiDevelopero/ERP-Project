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

const CoordinatorFeedback = () => {
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");

  // Placeholder data structure for summarized feedback
  const feedbackSummary = {
    programRatings: {
      "Cultural Program": {
        "Event Organization": "4.5 / 5",
        "Student Participation": "4.2 / 5",
        "Resource Management": "3.8 / 5",
        strengthsCount: 55,
        improvementsCount: 30,
        additionalCommentsCount: 15,
      },
      // ... other programs
    }
  };

  // Update the feedbackData object with more specific data
  const feedbackData = {
    eventOrganization: {
      pieData: [
        { name: 'Excellent', value: 45 },
        { name: 'Good', value: 30 },
        { name: 'Average', value: 20 },
        { name: 'Needs Improvement', value: 5 }
      ]
    },
    studentParticipation: {
      barData: [
        { name: 'Cultural Events', value: 4.5 },
        { name: 'Technical Events', value: 4.3 },
        { name: 'Sports Events', value: 4.2 },
        { name: 'Workshops', value: 4.4 },
        { name: 'Seminars', value: 4.1 }
      ]
    },
    studentResponses: {
      question1: {
        question: "What aspects of the events did you find most engaging?",
        responses: [
          "The variety of cultural events",
          "Technical workshops were very informative",
          "Sports competitions were well organized",
          // ... more responses
        ]
      },
      question2: {
        question: "What improvements would you suggest for future events?",
        responses: [
          "More interactive sessions",
          "Better time management",
          "Additional technical workshops",
          // ... more responses
        ]
      },
      question3: {
        question: "Any additional comments about your event experience?",
        responses: [
          "The coordinator team was very supportive",
          "Would appreciate more international events",
          "The event management was excellent",
          // ... more responses
        ]
      }
    },
    resourceManagement: {
      histogramData: [
        { 
          question: 'Venue Management',
          excellent: 25,
          good: 30,
          average: 15,
          poor: 5,
          veryPoor: 2
        },
        { 
          question: 'Equipment Setup',
          excellent: 20,
          good: 35,
          average: 20,
          poor: 3,
          veryPoor: 1
        },
        { 
          question: 'Budget Allocation',
          excellent: 30,
          good: 25,
          average: 10,
          poor: 2,
          veryPoor: 1
        },
        { 
          question: 'Staff Coordination',
          excellent: 15,
          good: 25,
          average: 20,
          poor: 8,
          veryPoor: 4
        },
        { 
          question: 'Student Support',
          excellent: 22,
          good: 28,
          average: 18,
          poor: 4,
          veryPoor: 2
        }
      ]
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
  const programs = Object.keys(feedbackSummary.programRatings);
  const activities = ["Cultural Events", "Technical Events", "Sports Events", "Workshops", "Seminars"];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight text-[#800000]">Program Coordination Feedback Summary</h1>
        <p className="text-gray-600 mt-2">Overview of program coordination and event management feedback analysis.</p>
      </motion.div>

      <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 bg-white">
        <CardHeader className="bg-white rounded-t-lg border-b border-gray-100">
          <CardTitle className="text-2xl text-[#800000]">Program Feedback Analysis</CardTitle>
          <CardDescription className="text-base text-gray-500">View aggregated feedback for program coordination.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label htmlFor="selectProgram" className="text-base text-[#800000]">Select Program</Label>
              <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                <SelectTrigger id="selectProgram" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                  <SelectValue placeholder="Select Program" />
                </SelectTrigger>
                <SelectContent className="bg-white border-2 border-[#800000]/10">
                  {programs.map((program) => (
                    <SelectItem key={program} value={program}>{program}</SelectItem>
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
              <Label htmlFor="selectActivity" className="text-base text-[#800000]">Select Activity</Label>
              <Select value={selectedActivity} onValueChange={setSelectedActivity}>
                <SelectTrigger id="selectActivity" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                  <SelectValue placeholder="Select Activity" />
                </SelectTrigger>
                <SelectContent className="bg-white border-2 border-[#800000]/10">
                  {activities.map((activity) => (
                    <SelectItem key={activity} value={activity}>{activity}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Graphs and Summaries Layout */}
          {(selectedProgram || selectedYear || selectedSemester || selectedActivity) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100 space-y-6"
            >
              <div className="space-y-8">
                {/* Event Organization Section - Pie Chart */}
                <div className="bg-white rounded-lg border border-gray-100 p-6">
                  <h3 className="text-2xl font-bold text-[#800000] mb-6">Event Organization Analysis</h3>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={feedbackData.eventOrganization.pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={150}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {feedbackData.eventOrganization.pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Student Participation Section - Bar Chart */}
                <div className="bg-white rounded-lg border border-gray-100 p-6">
                  <h3 className="text-2xl font-bold text-[#800000] mb-6">Student Participation Analysis</h3>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={feedbackData.studentParticipation.barData}>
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

                {/* Resource Management Section - Histogram */}
                <div className="bg-white rounded-lg border border-gray-100 p-6">
                  <h3 className="text-2xl font-bold text-[#800000] mb-6">Resource Management Analysis</h3>
                  <div className="h-[500px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={feedbackData.resourceManagement.histogramData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        barGap={0}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="question" 
                          angle={-45}
                          textAnchor="end"
                          height={100}
                          interval={0}
                        />
                        <YAxis 
                          label={{ value: 'Number of Responses', angle: -90, position: 'insideLeft' }}
                        />
                        <Tooltip />
                        <Legend />
                        <Bar 
                          dataKey="excellent" 
                          stackId="a" 
                          fill="#22c55e" 
                          name="Excellent"
                        />
                        <Bar 
                          dataKey="good" 
                          stackId="a" 
                          fill="#eab308" 
                          name="Good"
                        />
                        <Bar 
                          dataKey="average" 
                          stackId="a" 
                          fill="#f97316" 
                          name="Average"
                        />
                        <Bar 
                          dataKey="poor" 
                          stackId="a" 
                          fill="#ef4444" 
                          name="Poor"
                        />
                        <Bar 
                          dataKey="veryPoor" 
                          stackId="a" 
                          fill="#7f1d1d" 
                          name="Very Poor"
                        />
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
          {!(selectedProgram || selectedYear || selectedSemester || selectedActivity) && (
            <div className="mt-6 p-4 text-center text-gray-500">
              No filters selected. Please select a program, year, semester, or activity to view aggregated feedback.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CoordinatorFeedback;