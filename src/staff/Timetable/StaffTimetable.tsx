import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Button } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const timeSlots = [
  '08:00-09:00',
  '09:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-12:30', // Recess period
  '12:30-1:30',
  '01:30-2:30'
];
const days = ['MON', 'TUE', 'WED', 'THUR', 'FRI'];

const yearList = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
const semesterList = ['1', '2', '3', '4', '5', '6', '7', '8'];

const initialSubjects = [
  { code: 'BCT', subject: 'Blockchain Technology', professor: 'Prof. M. B. Sonje' },
  { code: 'DSO', subject: 'Data Science Optimization', professor: 'Prof. V. B. Bhamare' },
  { code: 'ACV', subject: 'Advanced Computer Vision', professor: 'Prof. S. P. Khairnar' },
  { code: 'VR', subject: 'Virtual Reality', professor: 'Prof. G. V. Sonawane' },
  { code: 'NLP', subject: 'Natural Language Processing', professor: 'Prof. S. S. Shaikh' },
];

interface Assignment {
  year: string;
  semester: string;
  day: string;
  time: string;
  subject?: string;
  room?: string;
  type?: string; // e.g., 'lab', 'project', etc.
}

const StaffTimetable: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState(yearList[0]);
  const [selectedSemester, setSelectedSemester] = useState(semesterList[0]);

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [subjects, setSubjects] = useState(initialSubjects);
  const [heading, setHeading] = useState({
    title: "Academics Timetable",
    department: "Department of Computer Science And Design",
    academicYear: "2025-2026",
    wef: "23/06/2025"
  });

  useEffect(() => {
    const loadData = async () => {
      const data = await getTimetableData();
      if (data && Array.isArray(data)) {
        setAssignments(data);
      }
    };
    loadData();
    const interval = setInterval(loadData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const getSlot = (year: string, semester: string, day: string, time: string): Assignment | undefined =>
    assignments.find(a => a.year === year && a.semester === semester && a.day === day && a.time === time);

  const handleDownload = () => {
    // Create a table element for the timetable
    const table = document.createElement('table');
    table.className = 'min-w-full border border-gray-200';
    
    // Add header
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = `
      <th class="border px-4 py-2 text-sm font-medium text-red-800">DAY\\TIME</th>
      ${timeSlots.map(time => `
        <th class="border px-4 py-2 text-sm font-medium">
          ${time}
          ${time === '12:00-12:30' ? '<span class="block text-xs text-red-600">(Recess)</span>' : ''}
        </th>
      `).join('')}
    `;
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Add body
    const tbody = document.createElement('tbody');
    days.forEach(day => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td class="border px-4 py-2 font-medium bg-gray-50 text-red-800">${day}</td>
        ${timeSlots.map(time => {
          const slot = getSlot(selectedYear, selectedSemester, day, time);
          const isRecess = time === '12:00-12:30';
          return `
            <td class="border px-4 py-2 ${isRecess ? 'bg-red-50' : ''}">
              ${isRecess ? 
                '<div class="text-center text-red-600 font-medium">Recess</div>' :
                slot && slot.subject ? 
                  `<div class="font-medium">${slot.subject}</div>
                   ${slot.room ? `<div class="text-xs text-gray-500">Room: ${slot.room}</div>` : ''}` :
                '<span class="text-gray-400">Slots</span>'
              }
            </td>
          `;
        }).join('')}
      `;
      tbody.appendChild(row);
    });
    table.appendChild(tbody);

    // Create a table for subject information
    const subjectTable = document.createElement('table');
    subjectTable.className = 'min-w-full border border-gray-200 mt-8';
    subjectTable.innerHTML = `
      <thead>
        <tr class="bg-gray-50">
          <th class="border px-4 py-2 text-sm font-medium text-red-800">Code</th>
          <th class="border px-4 py-2 text-sm font-medium text-red-800">Subject</th>
          <th class="border px-4 py-2 text-sm font-medium text-red-800">Professor</th>
        </tr>
      </thead>
      <tbody>
        ${subjects.map(subj => `
          <tr>
            <td class="border px-4 py-2">${subj.code}</td>
            <td class="border px-4 py-2">${subj.subject}</td>
            <td class="border px-4 py-2">${subj.professor}</td>
          </tr>
        `).join('')}
      </tbody>
    `;

    // Create the HTML content
    const content = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Timetable - ${selectedYear} Semester ${selectedSemester}</title>
          <style>
            body { font-family: Arial, sans-serif; }
            table { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f5f5f5; }
            .header { text-align: center; margin-bottom: 20px; }
            .header h1 { color: #800; font-size: 24px; }
            .header h2 { color: #800; font-size: 18px; }
            .info { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${heading.title}</h1>
            <h2>${heading.department}</h2>
            <div class="info">
              <p>Academic Year: ${heading.academicYear}</p>
              <p>W.E.F: ${heading.wef}</p>
              <p>Year: ${selectedYear}, Semester: ${selectedSemester}</p>
            </div>
          </div>
          ${table.outerHTML}
          ${subjectTable.outerHTML}
        </body>
      </html>
    `;

    // Create blob and download
    const blob = new Blob([content], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timetable_${selectedYear}_sem${selectedSemester}.html`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8 print:hidden border-b-4 border-red-900 pb-6">
        <div className="mb-4">
          <h1 className="text-4xl font-extrabold text-red-900 tracking-tight mb-3 bg-gradient-to-r from-red-900 to-red-700 bg-clip-text text-transparent">
            {heading.title}
          </h1>
          <h2 className="text-2xl text-red-800 font-semibold mb-2">
            {heading.department}
          </h2>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4 text-lg text-red-700 bg-red-50 p-4 rounded-lg shadow-sm">
          <div className="flex items-center space-x-2">
            <span className="font-semibold">Year:</span>
            <span className="bg-white px-3 py-1 rounded-md shadow-sm">{selectedYear}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold">Semester:</span>
            <span className="bg-white px-3 py-1 rounded-md shadow-sm">{selectedSemester}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold">Academic Year:</span>
            <span className="bg-white px-3 py-1 rounded-md shadow-sm">{heading.academicYear}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold">W.E.F:</span>
            <span className="bg-white px-3 py-1 rounded-md shadow-sm">{heading.wef}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-6 print:hidden">
        <div className="flex space-x-4 w-full justify-center">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger id="year" className="w-40">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              {yearList.map(year => (
                <SelectItem key={year} value={year}>{year}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger id="semester" className="w-32">
              <SelectValue placeholder="Select semester" />
            </SelectTrigger>
            <SelectContent>
              {semesterList.map(sem => (
                <SelectItem key={sem} value={sem}>{sem}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex space-x-4">
          <button onClick={handleDownload} className="flex items-center px-4 py-2 bg-[#800] text-white rounded-md hover:bg-red-700">
            <Download className="w-4 h-4 mr-2" /> Download
          </button>
        </div>
      </div>
      <Card className="overflow-hidden print:block shadow-lg mb-8">
        <CardHeader className="bg-red-50 border-b border-red-100">
          <CardTitle className="text-red-900">
            Timetable ({selectedYear}, Semester {selectedSemester})
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-sm font-medium text-red-800">DAY\TIME</th>
                {timeSlots.map(time => (
                  <th key={time} className={`border px-4 py-2 text-sm font-medium`}>
                    {time}
                    {time === '12:00-12:30' && <span className="block text-xs text-red-600">(Recess)</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map(day => (
                <tr key={day}>
                  <td className="border px-4 py-2 font-medium bg-gray-50 text-red-800">{day}</td>
                  {timeSlots.map(time => {
                    const slot = getSlot(selectedYear, selectedSemester, day, time);
                    const isRecess = time === '12:00-12:30';
                    return (
                      <td key={time} className={`border px-4 py-2 ${
                        isRecess ? 'bg-red-50' :
                        slot?.type === 'lab' ? 'bg-blue-50' :
                        slot?.type === 'project' ? 'bg-green-50' : ''
                      }`}>
                        <div className="text-sm">
                          {isRecess ? (
                            <div className="text-center text-red-600 font-medium">Recess</div>
                          ) : slot && slot.subject ? (
                            <>
                              <div className="font-medium">{slot.subject}</div>
                              {slot.room && <div className="text-xs text-gray-500">Room: {slot.room}</div>}
                            </>
                          ) : (
                            <span className="text-gray-400">Free</span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card className="mb-8 print:block">
        <CardHeader>
          <CardTitle className="text-red-900">Subject Information</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-sm font-medium text-red-800">Code</th>
                <th className="border px-4 py-2 text-sm font-medium text-red-800">Subject</th>
                <th className="border px-4 py-2 text-sm font-medium text-red-800">Professor</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subj, idx) => (
                <tr key={idx}>
                  <td className="border px-4 py-2">{subj.code}</td>
                  <td className="border px-4 py-2">{subj.subject}</td>
                  <td className="border px-4 py-2">{subj.professor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default StaffTimetable;
async function getTimetableData(): Promise<Assignment[] | null> {
  // Mock implementation: Replace with actual API call or data fetching logic
  return [
    { year: '1st Year', semester: '1', day: 'MON', time: '08:00-09:00', subject: 'Blockchain Technology', room: '101', type: 'lecture' },
    { year: '1st Year', semester: '1', day: 'TUE', time: '09:00-10:00', subject: 'Data Science Optimization', room: '102', type: 'lecture' },
  ];
}

