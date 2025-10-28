import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/BasicUI';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/BasicUI";

// Define a TimeSlot matching staff-side layout
interface TimeSlot {
  subject: string;
  type: 'lecture' | 'lab' | 'break' | 'project' | 'sports';
  batch?: string;
}

interface SubjectInfo {
  code: string;
  name: string;
  professor: string;
}

interface BatchInfo {
  name: string;
  rollNumbers: string;
}

const CoordinatorStudentTimetable: React.FC = () => {
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [timetableData, setTimetableData] = useState<Record<string, TimeSlot[]>>({});
  const [subjects, setSubjects] = useState<SubjectInfo[]>([]);
  const [batchInfo, setBatchInfo] = useState<BatchInfo[]>([]);
  const [labInfo, setLabInfo] = useState<any>(null);
  const [headerText, setHeaderText] = useState({
    title: "MET's BHUJBAL KNOWLEDGE CITY",
    subtitle: "Institute of Technology (P)-BTech, ADGAON NASHIK-422003",
    department: "Department of Computer Science And Design",
    timetableInfo: "First Year -TIME-TABLE(2024-2025) | Semester: 1"
  });

  const yearOptions = [
    { value: "1", label: "First Year" },
    { value: "2", label: "Second Year" },
    { value: "3", label: "Third Year" },
    { value: "4", label: "Fourth Year" },
  ];
  const semesterOptions = [
    { value: "1", label: "Semester 1" },
    { value: "2", label: "Semester 2" },
    { value: "3", label: "Semester 3" },
    { value: "4", label: "Semester 4" },
    { value: "5", label: "Semester 5" },
    { value: "6", label: "Semester 6" },
    { value: "7", label: "Semester 7" },
    { value: "8", label: "Semester 8" },
  ];
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const yearLabel = yearOptions.find(y => y.value === selectedYear)?.label || "First Year";
  const semesterLabel = semesterOptions.find(s => s.value === selectedSemester)?.label || "Semester: 1";
  const timetableInfo = `${yearLabel} - TIME-TABLE(2024-2025) | ${semesterLabel}`;

  useEffect(() => {
    const fetchTimetable = async () => {
      if (!headerText.department || !selectedYear || !selectedSemester) return;
      try {
        const res = await fetch(`http://localhost:5000/api/timetable?department=${encodeURIComponent(headerText.department)}&year=${selectedYear}&semester=${selectedSemester}`);
        const data = await res.json();
        if (data.success && data.timetable) {
          setTimeSlots(data.timetable.timeSlots || []);
          setTimetableData(data.timetable.timetableData || {});
          setSubjects(Array.isArray(data.timetable.subjects) ? data.timetable.subjects : Object.values(data.timetable.subjects || {}));
          setBatchInfo(data.timetable.batchInfo || []);
          setHeaderText(data.timetable.headerText || headerText);
          setLabInfo(data.timetable.labInfo || null);
        }
      } catch (err) {
        console.error('Failed to fetch timetable:', err);
      }
    };
    fetchTimetable();
    // eslint-disable-next-line
  }, [headerText.department, selectedYear, selectedSemester]);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-red-900">{headerText.title}</h1>
        <h2 className="text-xl text-red-800">{headerText.subtitle}</h2>
        <h3 className="text-lg text-red-700">{headerText.department}</h3>
        <p className="text-md text-red-700 mt-2">{timetableInfo}</p>
      </div>

      <div className="flex flex-row gap-4 w-full md:w-auto justify-center md:justify-end mb-6">
        <div className="flex flex-col w-40">
          <Label htmlFor="selectYear" className="text-base text-[#800000] mb-1">Year</Label>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger id="selectYear" className="h-10 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300 bg-white">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent className="bg-white border-2 border-[#800000]/10">
              {yearOptions.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col w-40">
          <Label htmlFor="selectSemester" className="text-base text-[#800000] mb-1">Semester</Label>
          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger id="selectSemester" className="h-10 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300 bg-white">
              <SelectValue placeholder="Select Semester" />
            </SelectTrigger>
            <SelectContent className="bg-white border-2 border-[#800000]/10">
              {semesterOptions.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Timetable */}
      <Card>
        <CardHeader>
          <CardTitle className='text-red-900'>Timetable</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-sm font-medium text-red-800">DAY\TIME</th>
                {timeSlots.map(time => (
                  <th key={time} className="border px-4 py-2 text-sm font-medium text-red-800">{time}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(timetableData).map(([day, slots]) => (
                <tr key={day}>
                  <td className="border px-4 py-2 font-medium bg-gray-50 text-red-800">{day}</td>
                  {slots.map((slot, idx) => (
                    <td key={idx} className={`border px-4 py-2 text-center ${
                      slot.type === 'break' ? 'bg-gray-50' :
                      slot.type === 'lab' ? 'bg-blue-50' :
                      slot.type === 'project' ? 'bg-green-50' : ''
                    }`}>
                      <div className="text-sm">
                        <div className="font-medium">{slot.subject}</div>
                        {slot.batch && <div className="text-xs text-gray-500 mt-1">{slot.batch}</div>}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Faculty & Batch Information (HOD-style layout) */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-red-900">Faculty & Batch Information</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="min-w-full border border-gray-200 mb-4">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-left text-xs font-medium text-red-700">Subject Code</th>
                <th className="border px-4 py-2 text-left text-xs font-medium text-red-700">Subject</th>
                <th className="border px-4 py-2 text-left text-xs font-medium text-red-700">Professor</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map(sub => (
                <tr key={sub.code} className="border-t">
                  <td className="px-4 py-2 text-sm">{sub.code}</td>
                  <td className="px-4 py-2 text-sm">{sub.name}</td>
                  <td className="px-4 py-2 text-sm">{sub.professor}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-left text-xs font-medium text-red-700">Batch</th>
                <th className="border px-4 py-2 text-left text-xs font-medium text-red-700">Roll Numbers</th>
              </tr>
            </thead>
            <tbody>
              {batchInfo.map(batch => (
                <tr key={batch.name} className="border-t">
                  <td className="px-4 py-2 text-sm">{batch.name}</td>
                  <td className="px-4 py-2 text-sm">{batch.rollNumbers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Lab Information (if present) */}
      {labInfo && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className='text-red-900'>Lab Information</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="min-w-full border border-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left text-xs font-medium text-red-800">Lab</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-red-800">Room</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-red-800">Professor</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(labInfo).map(([lab, info]: any) => (
                  <tr key={lab} className="border-t">
                    <td className="px-4 py-2 text-sm">{lab}</td>
                    <td className="px-4 py-2 text-sm">{info.room}</td>
                    <td className="px-4 py-2 text-sm">{info.professor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CoordinatorStudentTimetable;
