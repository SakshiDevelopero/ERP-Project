import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Printer, Info, Users, GraduationCap, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Button } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/BasicUI";

interface TimeSlot {
  subject: string;
  type: 'lecture' | 'lab' | 'break' | 'project' | 'sports';
  batch?: string;
  room?: string;
}

interface SubjectInfo {
  code: string;
  name: string;
  professor: string;
  room?: string;
}

const HODStudentTimetable: React.FC = () => { 
  const [timeSlots, setTimeSlots] = useState([
    '08:00-09:00',
    '09:00-10:00',
    '10:00-11:00',
    '11:00-12:00',
    '12:00-12:30',
    '12:30-1:30',
    '01:30-2:30'
  ]);

  const [headerText, setHeaderText] = useState({
    title: "MET's BHUJBAL KNOWLEDGE CITY",
    subtitle: "Institute of Technology (P)-BTech, ADGAON NASHIK-422003",
    department: "Department of Computer Science And Design",
    timetableInfo: "First Year -TIME-TABLE(2024-2025) | Semester: 1"
  });

  const [subjects, setSubjects] = useState<Record<string, SubjectInfo>>({
    BCT: { code: 'BCT', name: 'Blockchain Technology', professor: 'Prof. M. B. Sonje', room: '604' },
    DSO: { code: 'DSO', name: 'Data Science Optimization', professor: 'Prof. V. B. Bhamare', room: '604' },
    ACV: { code: 'ACV', name: 'Advanced Computer Vision', professor: 'Prof. S. P. Khairnar', room: '604' },
    VR: { code: 'VR', name: 'Virtual Reality', professor: 'Prof. G. V. Sonawane', room: '604' },
    NLP: { code: 'NLP', name: 'Natural Language Processing', professor: 'Prof. S. S. Shaikh', room: '604' }
  });

  const timetableData: Record<string, TimeSlot[]> = {
    MON: [
      { subject: 'BCT', type: 'lecture' },
      { subject: 'DSO', type: 'lecture' },
      { subject: 'ACV', type: 'lecture' },
      { subject: 'VR', type: 'lecture' },
      { subject: 'RECESS', type: 'break' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B3-NLP, B4-DATA ENGG LAB B1&B2-PROJECT PHASE -1' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B3-NLP, B4-DATA ENGG LAB B1&B2-PROJECT PHASE -1' }
    ],
    TUE: [
      { subject: 'DSO', type: 'lecture' },
      { subject: 'NLP', type: 'lecture' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B4-NLP, B2-DATA ENGG LAB B1&B3-PROJECT PHASE -1' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B4-NLP, B2-DATA ENGG LAB B1&B3-PROJECT PHASE -1' },
      { subject: 'RECESS', type: 'break' },
      { subject: 'ACV', type: 'lecture' },
      { subject: 'VR', type: 'lecture' }
    ],
    WED: [
      { subject: 'VR', type: 'lecture' },
      { subject: 'ACV', type: 'lecture' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B2-NLP, B1-DATA ENGG LAB B4&B3-PROJECT PHASE -1' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B2-NLP, B1-DATA ENGG LAB B4&B3-PROJECT PHASE -1' },
      { subject: 'RECESS', type: 'break' },
      { subject: 'NLP', type: 'lecture' },
      { subject: 'BCT', type: 'lecture' }
    ],
    THUR: [
      { subject: 'DSO', type: 'lecture' },
      { subject: 'BCT', type: 'lecture' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B1-NLP, B4-DATA ENGG LAB B1&B2-PROJECT PHASE -1' },
      { subject: 'BTECH LAB', type: 'lab', batch: 'B1-NLP, B4-DATA ENGG LAB B1&B2-PROJECT PHASE -1' },
      { subject: 'RECESS', type: 'break' },
      { subject: 'NLP', type: 'lecture' },
      { subject: 'SPORTS', type: 'sports' }
    ],
    FRI: [
      { subject: 'Project Phase-1 (ALL BATCHES)', type: 'project', batch: 'ALL BATCHES' },
      { subject: 'Project Phase-1 (ALL BATCHES)', type: 'project', batch: 'ALL BATCHES' },
      { subject: 'Project Phase-1 (ALL BATCHES)', type: 'project', batch: 'ALL BATCHES' },
      { subject: 'Project Phase-1 (ALL BATCHES)', type: 'project', batch: 'ALL BATCHES' },
      { subject: 'RECESS', type: 'break' },
      { subject: 'Project Phase-1 (ALL BATCHES)', type: 'project', batch: 'ALL BATCHES' },
      { subject: 'Project Phase-1 (ALL BATCHES)', type: 'project', batch: 'ALL BATCHES' }
    ]
  };

  // State for editable timetable
  const [timetableState, setTimetableState] = useState<Record<string, TimeSlot[]>>(timetableData);
  const handleTimetableChange = (day: string, idx: number, newSubject: string, newBatch?: string) => {
    setTimetableState(prev => ({
      ...prev,
      [day]: prev[day].map((slot, i) =>
        i === idx ? { ...slot, subject: newSubject, batch: newBatch } : slot
      )
    }));
  };

  const batchInfo = [
    { name: 'B1', rollNumbers: 'Roll no 1-20' },
    { name: 'B2', rollNumbers: 'Roll no 21-40' },
    { name: 'B3', rollNumbers: 'Roll no 41-60' },
    { name: 'B4', rollNumbers: 'Roll no 60 onwards' }
  ];

  // State for editable batch info
  const [batchState, setBatchState] = useState(batchInfo);
  const [batchSaved, setBatchSaved] = useState<Record<number, boolean>>({});
  const handleBatchChange = (idx: number, field: 'name' | 'rollNumbers', value: string) => {
    setBatchState(prev => prev.map((b, i) => i === idx ? { ...b, [field]: value } : b));
  };
  const handleSaveBatch = (idx: number) => {
    console.log(`Saved batch ${idx}:`, batchState[idx]);
    setBatchSaved(prev => ({ ...prev, [idx]: true }));
    setTimeout(() => setBatchSaved(prev => ({ ...prev, [idx]: false })), 2000);
  };

  const labInfo: Record<string, { room: string; professor: string }> = {
    'DSOT Lab': { room: '204-B', professor: 'Prof. V. B. Bhamare (B1&B2)' },
    'NLP Lab': { room: '308-B', professor: 'Prof. S. P. Khairnar (B3&B4)' }
  };

  const handlePrint = () => window.print();

  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const handleSaveSubject = (code: string) => {
    console.log(`Saved ${code}:`, subjects[code]);
    setSaved(prev => ({ ...prev, [code]: true }));
    setTimeout(() => setSaved(prev => ({ ...prev, [code]: false })), 2000);
  };

  const handleSendTimetable = () => {
    // Collect only subjects that have been edited
    const changes: { day: string; time: string; subject: string }[] = [];
    Object.entries(timetableState).forEach(([day, slots]) => {
      slots.forEach((slot, idx) => {
        const original = timetableData[day][idx]?.subject;
        if (slot.subject !== original) {
          changes.push({ day, time: timeSlots[idx], subject: slot.subject });
        }
      });
    });
    if (changes.length === 0) {
      alert('No changes to send');
      return;
    }
    console.log('Sending edited timetable entries:', changes);
    // send changes payload to server or API here
    alert('Edited subjects sent!');
  };

  const handleSubjectChange = (code: string, field: 'name' | 'professor', value: string) => {
    setSubjects(prev => ({
      ...prev,
      [code]: { ...prev[code], [field]: value },
    }));
  };

  // Add edit mode state and global handlers
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveAll = () => {
    console.log('Saved all changes', { subjects, batchState, timetableState });
    setIsEditing(false);
    alert('Changes saved!');
  };

  const handleSendAll = async () => {
    const payload = {
      department: headerText.department,
      year: selectedYear,
      semester: selectedSemester,
      headerText,
      timeSlots,
      timetableData: timetableState,
      subjects,
      batchInfo: batchState,
      lastUpdated: new Date().toISOString()
    };
    try {
      const res = await fetch('http://localhost:5000/api/timetable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        alert('Timetable saved to database!');
      } else {
        alert('Failed to save timetable');
      }
    } catch (err) {
      alert('Error connecting to backend');
    }
    setIsEditing(false);
  };

  // Add time slot editing functionality
  const handleTimeSlotChange = (index: number, newTime: string) => {
    setTimeSlots(prev => prev.map((time, i) => i === index ? newTime : time));
  };

  const handleSaveTimeSlots = () => {
    console.log('Saved time slots:', timeSlots);
    alert('Time slots saved!');
  };

  const handleSendTimeSlots = () => {
    console.log('Sending time slots:', timeSlots);
    alert('Time slots sent!');
  };

  const handleHeaderChange = (field: keyof typeof headerText, value: string) => {
    setHeaderText(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDownload = () => {
    // Generate HTML content for download
    const content = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${headerText.title} - Timetable</title>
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
            <h1>${headerText.title}</h1>
            <h2>${headerText.subtitle}</h2>
            <div class="info">
              <p>${headerText.department}</p>
              <p>${headerText.timetableInfo}</p>
            </div>
          </div>
          <h2>Timetable</h2>
          <table>
            <thead>
              <tr>
                <th>DAY\TIME</th>
                ${timeSlots.map(time => `<th>${time}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${Object.entries(timetableState).map(([day, slots]) => `
                <tr>
                  <td>${day}</td>
                  ${slots.map(slot => `<td>${slot.subject}${slot.batch ? `<br/><span style='font-size:10px;'>${slot.batch}</span>` : ''}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
          <h2>Batch Information</h2>
          <table>
            <thead>
              <tr><th>Batch</th><th>Roll Numbers</th></tr>
            </thead>
            <tbody>
              ${batchState.map(batch => `<tr><td>${batch.name}</td><td>${batch.rollNumbers}</td></tr>`).join('')}
            </tbody>
          </table>
          <h2>Subject Information</h2>
          <table>
            <thead>
              <tr><th>Code</th><th>Subject</th><th>Professor</th></tr>
            </thead>
            <tbody>
              ${Object.values(subjects).map(sub => `<tr><td>${sub.code}</td><td>${sub.name}</td><td>${sub.professor}</td></tr>`).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;
    const blob = new Blob([content], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timetable_${headerText.timetableInfo.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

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

  // Compute display text for header
  const yearLabel = yearOptions.find(y => y.value === selectedYear)?.label || "Final Year";
  const semesterLabel = semesterOptions.find(s => s.value === selectedSemester)?.label || "Semester: 7";
  const timetableInfo = `${yearLabel} - TIME-TABLE(2024-2025) | ${semesterLabel}`;

  // Add subject code editing functionality
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [editingCodeValue, setEditingCodeValue] = useState<string>("");
  const handleSubjectCodeChange = (oldCode: string, newCode: string) => {
    if (!newCode || newCode === oldCode) return;
    setSubjects(prev => {
      const { [oldCode]: oldSubject, ...rest } = prev;
      return {
        ...rest,
        [newCode]: { ...oldSubject, code: newCode },
      };
    });
    // Update timetableState to use new code
    setTimetableState(prev => {
      const updated: Record<string, TimeSlot[]> = {};
      Object.entries(prev).forEach(([day, slots]) => {
        updated[day] = slots.map(slot =>
          slot.subject === oldCode ? { ...slot, subject: newCode } : slot
        );
      });
      return updated;
    });
  };

  // Fetch timetable
  const fetchTimetable = async () => {
    const res = await fetch(`/api/timetable?department=${headerText.department}&year=${selectedYear}&semester=${selectedSemester}`);
    const data = await res.json();
    if (data.success && data.timetable) {
      setBatchState(data.timetable.batchInfo || []);
      setTimeSlots(data.timetable.timeSlots || []);
      setHeaderText(data.timetable.headerText || headerText);
      setSelectedYear(data.timetable.year || selectedYear);
      setSelectedSemester(data.timetable.semester || selectedSemester);
      setTimetableState(data.timetable.timetableData || timetableData);
      setSubjects(data.timetable.subjects || subjects);
      alert('Timetable fetched from database!');
    }
  };

  // Save timetable
  const saveTimetable = async (timetableData) => {
    await fetch('/api/timetable', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(timetableData)
    });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8 print:hidden">
        {isEditing ? (
          <div className="space-y-4">
            <Input
              value={headerText.title}
              onChange={(e) => handleHeaderChange('title', e.target.value)}
              className="text-2xl font-bold text-red-900 text-center"
            />
            <Input
              value={headerText.subtitle}
              onChange={(e) => handleHeaderChange('subtitle', e.target.value)}
              className="text-xl text-red-800 text-center"
            />
            <Input
              value={headerText.department}
              onChange={(e) => handleHeaderChange('department', e.target.value)}
              className="text-lg text-red-800 text-center"
            />
            <Input
              value={timetableInfo}
              onChange={(e) => handleHeaderChange('timetableInfo', e.target.value)}
              className="text-md text-red-700 text-center"
            />
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-red-900">{headerText.title}</h1>
            <h2 className="text-xl text-red-800">{headerText.subtitle}</h2>
            <h3 className="text-lg text-red-800">{headerText.department}</h3>
            <p className="text-md text-red-700 mt-2">{timetableInfo}</p>
          </>
        )}
      </div>

      {/* Actions + Year/Semester Dropdowns */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 print:hidden gap-4">
        <div className="flex flex-row gap-4 order-2 md:order-1">
          <Button onClick={handleSendAll} variant="outline" className="bg-red-900 text-white hover:bg-red-700 border-none hover:text-white">
            Send All
          </Button>
          <button onClick={handleDownload} className="flex items-center px-4 py-2 bg-[#800] text-white rounded-md hover:bg-red-700">
            <Download className="w-4 h-4 mr-2" /> Download
          </button>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)} variant="outline" className="bg-red-900 text-white hover:bg-red-700 border-none hover:text-white">
              Edit
            </Button>
          ) : (
            <>
              <Button onClick={handleSaveAll} variant="outline" className="bg-red-900 text-white hover:bg-red-700 border-none hover:text-white">
                Save All
              </Button>
              <Button onClick={() => setIsEditing(false)} variant="ghost" className="bg-red-900 text-white hover:bg-red-700 border-none hover:text-white">
                Cancel
              </Button>
            </>
          )}
        </div>
        <div className="flex flex-row gap-4 order-1 md:order-2 w-full md:w-auto justify-center md:justify-end">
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
      </div>

      {/* Print-only header */}
      <div className="text-center mb-8 hidden print:block">
        <h1 className="text-2xl font-bold text-red-900">{headerText.title}</h1>
        <h2 className="text-xl text-red-800">{headerText.subtitle}</h2>
        <h3 className="text-lg text-red-800">{headerText.department}</h3>
        <p className="text-md text-red-700 mt-2">{headerText.timetableInfo}</p>
      </div>

      {/* Timetable */}
      <Card className="overflow-hidden print:block">
        <CardHeader>
          <CardTitle className="text-red-900">Timetable</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-sm font-medium text-red-800">DAY\TIME</th>
                {timeSlots.map((time, index) => (
                  <th key={time} className="border px-4 py-2 text-sm font-medium text-red-700">
                    {isEditing ? (
                      <Input
                        value={time}
                        onChange={e => handleTimeSlotChange(index, e.target.value)}
                        className="text-sm p-1 print:hidden"
                      />
                    ) : (
                      <span className="print:block">{time}</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(timetableState).map(([day, slots]) => (
                <tr key={day}>
                  <td className="border px-4 py-2 font-medium bg-gray-50 text-red-800">{day}</td>
                  {slots.map((slot, idx) => (
                    <td key={idx} className={`border px-4 py-2 ${
                      slot.type === 'break' ? 'bg-gray-50' :
                      slot.type === 'lab' ? 'bg-blue-50' :
                      slot.type === 'project' ? 'bg-green-50' : ''
                    }`}>
                      <div className="text-sm">
                        {slot.type === 'break' ? (
                          <div className="font-medium">{slot.subject}</div>
                        ) : (
                          <>
                            {isEditing ? (
                              <>
                                <Input
                                  value={slot.subject}
                                  onChange={e => handleTimetableChange(day, idx, e.target.value, slot.batch)}
                                  className="text-sm p-1 print:hidden"
                                />
                                {slot.batch !== undefined && (
                                  <Input
                                    value={slot.batch}
                                    onChange={e => handleTimetableChange(day, idx, slot.subject, e.target.value)}
                                    className="text-xs p-1 mt-1 print:hidden"
                                  />
                                )}
                              </>
                            ) : (
                              <>
                                <div className="font-medium print:hidden">{slot.subject}</div>
                                {slot.batch && <div className="text-xs text-gray-500 mt-1">{slot.batch}</div>}
                              </>
                            )}
                            <div className="font-medium hidden print:block">{slot.subject}</div>
                          </>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Print-only Subject Information */}
      <Card className="mt-6 hidden print:block">
        <CardHeader>
          <CardTitle>Subject Information</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-left text-xs font-medium text-gray-500">Code</th>
                <th className="border px-4 py-2 text-left text-xs font-medium text-gray-500">Subject</th>
                <th className="border px-4 py-2 text-left text-xs font-medium text-gray-500">Professor</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(subjects).map(sub => (
                <tr key={sub.code} className="border-t">
                  <td className="px-4 py-2 text-sm">{sub.code}</td>
                  <td className="px-4 py-2 text-sm">{sub.name}</td>
                  <td className="px-4 py-2 text-sm">{sub.professor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Faculty & Batch Information (view mode) */}
      {!isEditing && (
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
                {Object.values(subjects).map(sub => (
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
                {batchState.map(batch => (
                  <tr key={batch.name} className="border-t">
                    <td className="px-4 py-2 text-sm">{batch.name}</td>
                    <td className="px-4 py-2 text-sm">{batch.rollNumbers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
      {/* Faculty & Batch Information (edit mode) */}
      {isEditing && (
        <Card className="mt-6 print:hidden">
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
                {Object.entries(subjects).map(([code, subject]) => (
                  <tr key={code} className="border-t">
                    <td className="px-4 py-2 text-sm">
                      <Input
                        value={subject.code}
                        onChange={e => {
                          const newCode = e.target.value;
                          if (!newCode || newCode === code) return;
                          // Update subject code in state and timetableState
                          setSubjects(prev => {
                            const { [code]: oldSubject, ...rest } = prev;
                            return {
                              ...rest,
                              [newCode]: { ...oldSubject, code: newCode },
                            };
                          });
                          setTimetableState(prev => {
                            const updated: Record<string, TimeSlot[]> = {};
                            Object.entries(prev).forEach(([day, slots]) => {
                              updated[day] = slots.map(slot =>
                                slot.subject === code ? { ...slot, subject: newCode } : slot
                              );
                            });
                            return updated;
                          });
                        }}
                        className="flex-1"
                      />
                    </td>
                    <td className="px-4 py-2 text-sm">
                      <Input
                        value={subject.name}
                        onChange={e => handleSubjectChange(code, 'name', e.target.value)}
                        className="flex-1"
                      />
                    </td>
                    <td className="px-4 py-2 text-sm">
                      <Input
                        value={subject.professor}
                        onChange={e => handleSubjectChange(code, 'professor', e.target.value)}
                        className="flex-1"
                      />
                    </td>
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
                {batchState.map((batch, idx) => (
                  <tr key={batch.name} className="border-t">
                    <td className="px-4 py-2 text-sm">
                      <Input
                        className="flex-1 print:hidden"
                        value={batch.name}
                        onChange={e => handleBatchChange(idx, 'name', e.target.value)}
                      />
                      <span className="hidden print:inline">{batch.name}</span>
                    </td>
                    <td className="px-4 py-2 text-sm">
                      <Input
                        className="flex-1 print:hidden"
                        value={batch.rollNumbers}
                        onChange={e => handleBatchChange(idx, 'rollNumbers', e.target.value)}
                      />
                      <span className="hidden print:inline">{batch.rollNumbers}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
};

export default HODStudentTimetable;