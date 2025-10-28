import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/BasicUI';
import { useAuth } from '@/contexts/AuthContext';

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

const StudentTimetable: React.FC = () => {
  const { user } = useAuth();
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [timetableData, setTimetableData] = useState<Record<string, TimeSlot[]>>({});
  const [subjects, setSubjects] = useState<SubjectInfo[]>([]);
  const [batchInfo, setBatchInfo] = useState<BatchInfo[]>([]);
  const [headerText, setHeaderText] = useState({
    title: "MET's BHUJBAL KNOWLEDGE CITY",
    subtitle: "Institute of Technology (P)-BTech, ADGAON NASHIK-422003",
    department: "Department of Computer Science And Design",
    timetableInfo: "First Year -TIME-TABLE(2024-2025) | Semester: 1"
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Try to get year/semester from sessionStorage (set by profile page or login)
  const getYearSemester = () => {
    // Try sessionStorage first
    const admissionData = sessionStorage.getItem('studentAdmission');
    if (admissionData) {
      try {
        const parsed = JSON.parse(admissionData);
        return { year: parsed.year, semester: parsed.semester };
      } catch {}
    }
    // Fallback: try user object (if extended)
    if (user && (user as any).year && (user as any).semester) {
      return { year: (user as any).year, semester: (user as any).semester };
    }
    // Fallback: prompt or default
    return { year: '', semester: '' };
  };

  useEffect(() => {
    const fetchTimetable = async () => {
      setLoading(true);
      setError(null);
      if (!user || !user.department) {
        setError('User info not loaded.');
        setLoading(false);
        return;
      }
      const { year, semester } = getYearSemester();
      if (!year || !semester) {
        setError('Year or semester not set. Please update your profile.');
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(
          `/api/timetable?department=${encodeURIComponent(user.department)}&year=${year}&semester=${semester}`
        );
        const data = await res.json();
        if (data.success && data.timetable) {
          setTimeSlots(data.timetable.timeSlots || []);
          setTimetableData(data.timetable.timetableData || {});
          setSubjects(
            data.timetable.subjects
              ? Object.values(data.timetable.subjects)
              : []
          );
          setBatchInfo(data.timetable.batchInfo || []);
          setHeaderText(data.timetable.headerText || headerText);
        } else {
          setError('No timetable found for your department/year/semester.');
        }
      } catch (err) {
        setError('Failed to fetch timetable.');
      }
      setLoading(false);
    };
    fetchTimetable();
    // eslint-disable-next-line
  }, [user]);

  if (loading) return <div className="text-center py-10">Loading timetable...</div>;
  if (error) return <div className="text-center text-red-600 py-10">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-red-900">{headerText.title}</h1>
        <h2 className="text-xl text-red-800">{headerText.subtitle}</h2>
        <h3 className="text-lg text-red-700">{headerText.department}</h3>
        <p className="text-md text-red-700 mt-2">{headerText.timetableInfo}</p>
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
    </div>
  );
};

export default StudentTimetable;
