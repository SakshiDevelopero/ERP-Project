import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/BasicUI';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  RadialLinearScale,
  Filler
} from 'chart.js';
import { Bar, Pie, Line, Radar, Doughnut } from 'react-chartjs-2';
import { 
  Users, 
  GraduationCap, 
  Building2, 
  Utensils, 
  Bus, 
  Book, 
  Home, 
  Flower2,
  Trophy,
  UserCog
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  Filler,
  Title,
  Tooltip,
  Legend
);

// Sample data - Replace with actual data from your backend
const overallStats = {
  totalStudents: 19500,
  totalStaff: 1005,
  totalDepartments: 31,
  totalSubjects: 257,
  totalHostelers: 4000,
  totalTransport: 6000,
  internationalStudents: 250,
  researchProjects: 85,
};

const instituteData = [
  {
    name: "MBSE (Meena Bhujbal School of Excellence)",
    students: 1200,
    staff: 80,
    departments: 3,
    subjects: 25,
    totalBranches: 3
  },
  {
    name: "Institute of Engineering",
    students: 4800,
    staff: 250,
    departments: 6,
    subjects: 48,
    totalBranches: 6
  },
  {
    name: "Institute of Technology, Polytechnic",
    students: 3600,
    staff: 180,
    departments: 5,
    subjects: 40,
    totalBranches: 5
  },
  {
    name: "Institute of Management",
    students: 2400,
    staff: 120,
    departments: 4,
    subjects: 32,
    totalBranches: 4
  },
  {
    name: "Institute of Information Technology (C-DAC-ATC)",
    students: 1800,
    staff: 90,
    departments: 3,
    subjects: 24,
    totalBranches: 3
  },
  {
    name: "Institute of Pharmacy",
    students: 1500,
    staff: 75,
    departments: 2,
    subjects: 20,
    totalBranches: 2
  },
  {
    name: "Institute of D. Pharmacy",
    students: 1200,
    staff: 60,
    departments: 2,
    subjects: 18,
    totalBranches: 2
  },
  {
    name: "Bhujbal Academy of Science & Commerce",
    students: 2000,
    staff: 100,
    departments: 4,
    subjects: 30,
    totalBranches: 4
  },
  {
    name: "School of Architecture & Interior Design",
    students: 1000,
    staff: 50,
    departments: 2,
    subjects: 20,
    totalBranches: 2
  }
];

const admissionData = {
  labels: [
    'Regular Students',
    'Transport Users',
    'Hostel Residents',
    'Scholarship Students',
    'International Students',
    'Exchange Program',
  ],
  datasets: [{
    data: [15000, 8000, 5000, 3000, 500, 200],
    backgroundColor: [
      'rgba(255, 99, 132, 0.8)',
      'rgba(54, 162, 235, 0.8)',
      'rgba(255, 206, 86, 0.8)',
      'rgba(75, 192, 192, 0.8)',
      'rgba(153, 102, 255, 0.8)',
      'rgba(255, 159, 64, 0.8)',
    ],
    borderWidth: 1,
  }],
};

const staffDistributionData = {
  labels: ['Teaching Staff', 'Non-Teaching Staff', 'Administrative', 'Security', 'Maintenance', 'Canteen'],
  datasets: [{
    label: 'Staff Distribution',
    data: [800, 300, 150, 100, 100, 50],
    backgroundColor: [
      'rgba(255, 99, 132, 0.7)',
      'rgba(54, 162, 235, 0.7)',
      'rgba(255, 206, 86, 0.7)',
      'rgba(75, 192, 192, 0.7)',
      'rgba(153, 102, 255, 0.7)',
      'rgba(255, 159, 64, 0.7)',
    ],
    borderColor: [
      'rgba(255, 99, 132, 1)',
      'rgba(54, 162, 235, 1)',
      'rgba(255, 206, 86, 1)',
      'rgba(75, 192, 192, 1)',
      'rgba(153, 102, 255, 1)',
      'rgba(255, 159, 64, 1)',
    ],
    borderWidth: 1,
  }],
};

const yearlyTrendsBarData = {
  labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
  datasets: [
    {
      label: 'Admissions',
      data: [4500, 4800, 5200, 5500, 5700, 6000],
      backgroundColor: 'rgba(255, 99, 132, 0.7)',
    },
    {
      label: 'Placements',
      data: [4000, 4300, 4600, 4900, 5200, 5500],
      backgroundColor: 'rgba(53, 162, 235, 0.7)',
    },
  ],
};

const researchData = {
  labels: ['Publications', 'Patents', 'Research Grants', 'Industry Projects', 'PhD Scholars', 'Labs'],
  datasets: [{
    label: 'Research Metrics',
    data: [85, 65, 75, 80, 70, 90],
    backgroundColor: 'rgba(75, 192, 192, 0.2)',
    borderColor: 'rgba(75, 192, 192, 1)',
    pointBackgroundColor: 'rgba(75, 192, 192, 1)',
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: 'rgba(75, 192, 192, 1)',
  }],
};

const facilityUsageData = {
  labels: ['Library', 'Labs', 'Sports', 'Cafeteria', 'Hostels', 'Transport'],
  datasets: [{
    label: 'Facility Usage (%)',
    data: [92, 85, 78, 95, 88, 82],
    backgroundColor: 'rgba(255, 159, 64, 0.2)',
    borderColor: 'rgba(255, 159, 64, 1)',
    borderWidth: 2,
    fill: true,
  }],
};

const chartOptions = {
  responsive: true,
  interaction: {
    mode: 'index' as const,
    intersect: false,
  },
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Yearly Statistics'
    }
  },
  scales: {
    y: {
      type: 'linear' as const,
      display: true,
      position: 'left' as const,
    },
    y1: {
      type: 'linear' as const,
      display: true,
      position: 'right' as const,
      grid: {
        drawOnChartArea: false,
      },
    },
  },
};

export default function AdminHome() {
  const navigate = useNavigate();

  const quickAccessModules = [
    { 
      title: 'HOD Portal', 
      icon: UserCog, 
      path: '/admin/hod',
      bgColor: 'from-purple-500 to-purple-600',
      description: 'Department Head Access'
    },
    { 
      title: 'Principal', 
      icon: GraduationCap, 
      path: '/admin/principal',
      bgColor: 'from-blue-500 to-blue-600',
      description: 'Principal Dashboard'
    },
    { 
      title: 'Library', 
      icon: Book, 
      path: '/admin/library',
      bgColor: 'from-yellow-500 to-yellow-600',
      description: 'Library Management'
    },
    { 
      title: 'Hostel', 
      icon: Home, 
      path: '/admin/hostel',
      bgColor: 'from-green-500 to-green-600',
      description: 'Hostel Administration'
    },
    { 
      title: 'Canteen', 
      icon: Utensils, 
      path: '/admin/canteen',
      bgColor: 'from-red-500 to-red-600',
      description: 'Canteen Management'
    },
    { 
      title: 'Garden', 
      icon: Flower2, 
      path: '/admin/garden',
      bgColor: 'from-emerald-500 to-emerald-600',
      description: 'Garden Maintenance'
    },
    { 
      title: 'Transport', 
      icon: Bus, 
      path: '/admin/transport',
      bgColor: 'from-orange-500 to-orange-600',
      description: 'Transport System'
    },
    { 
      title: 'Sports', 
      icon: Trophy, 
      path: '/admin/sports',
      bgColor: 'from-cyan-500 to-cyan-600',
      description: 'Sports Management'
    },
    { 
      title: 'Staff', 
      icon: Users, 
      path: '/admin/masters/staff',
      bgColor: 'from-indigo-500 to-indigo-600',
      description: 'Staff Management'
    },
    { 
      title: 'Students', 
      icon: GraduationCap, 
      path: '/admin/masters/student',
      bgColor: 'from-pink-500 to-pink-600',
      description: 'Student Management'
    },
  ];

  return (
    <div className="container mx-auto p-4 space-y-4 bg-gray-50">
      <motion.div 
        className="text-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Admin Dashboard</h1>
        <p className="text-sm text-gray-600">University Statistics Overview</p>
      </motion.div>

      {/* Top Stats Row */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg">
          <h3 className="text-xs font-semibold opacity-90">Total Students</h3>
          <p className="text-2xl font-bold mt-1">{overallStats.totalStudents}</p>
          <div className="mt-1 text-xs opacity-75">Across all institutes</div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg">
          <h3 className="text-xs font-semibold opacity-90">Total Staff</h3>
          <p className="text-2xl font-bold mt-1">{overallStats.totalStaff}</p>
          <div className="mt-1 text-xs opacity-75">Teaching & non-teaching</div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg">
          <h3 className="text-xs font-semibold opacity-90">Research Projects</h3>
          <p className="text-2xl font-bold mt-1">{overallStats.researchProjects}</p>
          <div className="mt-1 text-xs opacity-75">Active projects</div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg">
          <h3 className="text-xs font-semibold opacity-90">International Students</h3>
          <p className="text-2xl font-bold mt-1">{overallStats.internationalStudents}</p>
          <div className="mt-1 text-xs opacity-75">From 25+ countries</div>
        </Card>
      </motion.div>

      {/* Quick Access Modules */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {quickAccessModules.map((module, index) => {
            const Icon = module.icon;
            return (
              <motion.div
                key={module.title}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(module.path)}
                className={`cursor-pointer`}
              >
                <Card className={`p-4 bg-gradient-to-br ${module.bgColor} text-white hover:shadow-lg transition-shadow duration-200`}>
                  <div className="flex flex-col items-center text-center space-y-2">
                    <Icon className="w-8 h-8 mb-2" />
                    <h3 className="font-semibold">{module.title}</h3>
                    <p className="text-xs opacity-90">{module.description}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* First Row of Charts */}
        <motion.div 
          className="col-span-12 md:col-span-6 lg:col-span-3 bg-white p-4 rounded-lg shadow-lg"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-sm font-bold mb-2 text-gray-800">Student Distribution</h2>
          <div className="h-[200px] flex items-center justify-center">
            <Doughnut 
              data={admissionData}
              options={{
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                  legend: {
                    position: 'bottom',
                    labels: {
                      boxWidth: 12,
                      font: { size: 10 }
                    }
                  }
                }
              }}
            />
          </div>
        </motion.div>

        <motion.div 
          className="col-span-12 md:col-span-6 lg:col-span-3 bg-white p-4 rounded-lg shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-sm font-bold mb-2 text-gray-800">Staff Categories</h2>
          <div className="h-[200px] flex items-center justify-center">
            <Pie 
              data={staffDistributionData}
              options={{
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                    labels: {
                      boxWidth: 12,
                      font: { size: 10 }
                    }
                  }
                }
              }}
            />
          </div>
        </motion.div>

        <motion.div 
          className="col-span-12 md:col-span-6 lg:col-span-3 bg-white p-4 rounded-lg shadow-lg"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-sm font-bold mb-2 text-gray-800">Research Performance</h2>
          <div className="h-[200px] flex items-center justify-center">
            <Radar 
              data={researchData}
              options={{
                maintainAspectRatio: false,
                scales: {
                  r: {
                    ticks: { font: { size: 8 } },
                    pointLabels: { font: { size: 8 } }
                  }
                },
                plugins: {
                  legend: {
                    display: false
                  }
                }
              }}
            />
          </div>
        </motion.div>

        <motion.div 
          className="col-span-12 md:col-span-6 lg:col-span-3 bg-white p-4 rounded-lg shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-sm font-bold mb-2 text-gray-800">Facility Usage</h2>
          <div className="h-[200px] flex items-center justify-center">
            <Bar 
              data={facilityUsageData}
              options={{
                maintainAspectRatio: false,
                indexAxis: 'y' as const,
                plugins: {
                  legend: {
                    display: false
                  }
                },
                scales: {
                  x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { font: { size: 10 } }
                  },
                  y: {
                    ticks: { font: { size: 10 } }
                  }
                }
              }}
            />
          </div>
        </motion.div>

        {/* Trends Chart - Full Width */}
        <motion.div 
          className="col-span-12 bg-white p-4 rounded-lg shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-sm font-bold mb-2 text-gray-800">Admission & Placement Trends</h2>
          <div className="h-[250px]">
            <Bar 
              data={yearlyTrendsBarData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'top',
                    labels: {
                      boxWidth: 12,
                      font: { size: 10 }
                    }
                  },
                  title: {
                    display: false
                  }
                },
                scales: {
                  x: {
                    stacked: false,
                    ticks: { font: { size: 10 } }
                  },
                  y: {
                    beginAtZero: true,
                    stacked: false,
                    ticks: { font: { size: 10 } }
                  }
                }
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Institute Cards Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        {instituteData.map((institute, index) => (
          <Card key={index} className="p-4 bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">{institute.name}</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="bg-blue-50 p-2 rounded-lg">
                <p className="text-xs text-gray-600">Students</p>
                <p className="text-lg font-bold text-blue-600">{institute.students}</p>
              </div>
              <div className="bg-green-50 p-2 rounded-lg">
                <p className="text-xs text-gray-600">Staff</p>
                <p className="text-lg font-bold text-green-600">{institute.staff}</p>
              </div>
              <div className="bg-purple-50 p-2 rounded-lg">
                <p className="text-xs text-gray-600">Departments</p>
                <p className="text-lg font-bold text-purple-600">{institute.departments}</p>
              </div>
              <div className="bg-orange-50 p-2 rounded-lg">
                <p className="text-xs text-gray-600">Subjects</p>
                <p className="text-lg font-bold text-orange-600">{institute.subjects}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-600">Total Branches:</p>
              <p className="text-lg font-bold text-gray-800">{institute.totalBranches}</p>
            </div>
          </Card>
        ))}
      </motion.div>
    </div>
  );
} 