import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Printer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Button } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const timeSlots = [
  '08:00-09:00',
  '09:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-12:30',
  '12:30-1:30',
  '01:30-2:30'
];
const days = ['MON', 'TUE', 'WED', 'THUR', 'FRI'];

// Example staff assignments data
const allAssignments = [
  // Prof. S. P. Khairnar
  { staff: 'Prof. Staff A', day: 'MON', time: '10:00-11:00', subject: 'ACV', type: 'lecture', batch: '', room: '604' },
  { staff: 'Prof. Staff A', day: 'WED', time: '09:00-10:00', subject: 'ACV', type: 'lecture', batch: '', room: '604' },
  { staff: 'Prof. Staff A', day: 'TUE', time: '12:30-1:30', subject: 'NLP Lab', type: 'lab', batch: 'B3', room: '308-B' },
  // Prof. V. B. Bhamare
  { staff: 'Prof. Staff B', day: 'MON', time: '09:00-10:00', subject: 'DSO', type: 'lecture', batch: '', room: '604' },
  { staff: 'Prof. Staff B', day: 'THUR', time: '08:00-09:00', subject: 'DSO', type: 'lecture', batch: '', room: '604' },
  { staff: 'Prof. Staff B', day: 'TUE', time: '10:00-11:00', subject: 'DSO', type: 'lecture', batch: '', room: '604' },
  // Prof. M. B. Sonje
  { staff: 'Prof. Staff c', day: 'MON', time: '08:00-09:00', subject: 'BCT', type: 'lecture', batch: '', room: '604' },
  { staff: 'Prof. Staff c', day: 'THUR', time: '09:00-10:00', subject: 'BCT', type: 'lecture', batch: '', room: '604' },
  { staff: 'Prof. Staff c', day: 'WED', time: '01:30-2:30', subject: 'BCT', type: 'lecture', batch: '', room: '604' },
  // Add more assignments for other staff as needed
];

const staffList = [
  'Prof. Staff A',
  'Prof. Staff B',
  'Prof. Staff c',
  // Add more staff here
];

const CoordinatorStaffTimetable: React.FC = () => {
  const [selectedStaff, setSelectedStaff] = useState(staffList[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [assignments, setAssignments] = useState(allAssignments);

  // Helper to get assignment for a staff, day, and time
  const getSlot = (staff: string, day: string, time: string) =>
    assignments.find(a => a.staff === staff && a.day === day && a.time === time);

  const handleSlotChange = (day: string, time: string, field: 'subject' | 'batch' | 'room', value: string) => {
    setAssignments(prev => prev.map(a =>
      a.staff === selectedStaff && a.day === day && a.time === time
        ? { ...a, [field]: value }
        : a
    ));
  };

  const handleAddOrEditSlot = (day: string, time: string, field: 'subject' | 'batch' | 'room', value: string) => {
    const exists = assignments.some(a => a.staff === selectedStaff && a.day === day && a.time === time);
    if (exists) {
      handleSlotChange(day, time, field, value);
    } else {
      setAssignments(prev => [
        ...prev,
        { staff: selectedStaff, day, time, subject: field === 'subject' ? value : '', batch: field === 'batch' ? value : '', room: field === 'room' ? value : '', type: 'lecture' }
      ]);
    }
  };

  const handleSaveAll = () => {
    console.log('Saved all changes for', selectedStaff, assignments.filter(a => a.staff === selectedStaff));
    setIsEditing(false);
    alert('Changes saved!');
  };

  const handleSendAll = () => {
    console.log('Sending all changes for', selectedStaff, assignments.filter(a => a.staff === selectedStaff));
    alert('All changes sent!');
    setIsEditing(false);
  };

  const handlePrint = () => window.print();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8 print:hidden">
        <h1 className="text-2xl font-bold text-red-900 ">Staff Timetable</h1>
        <h2 className="text-xl text-red-800">Department of Computer Science And Design</h2>
        <p className="text-md text-red-700 mt-2">Final Year -TIME-TABLE(2024-2025) | W.E.F. 23/09/2024 | Semester: 7</p>
      </div>
      <div className="flex items-center justify-between mb-6 print:hidden">
        <div className="flex-1 max-w-xs">
          <Select value={selectedStaff} onValueChange={setSelectedStaff}>
            <SelectTrigger id="staff">
              <SelectValue placeholder="Select staff" />
            </SelectTrigger>
            <SelectContent>
              {staffList.map(staff => (
                <SelectItem key={staff} value={staff}>{staff}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex space-x-4">
          <Button onClick={handleSendAll} variant="outline" className="bg-red-900 text-white hover:bg-red-700 border-none hover:text-white">
            Send All
          </Button>
          <button onClick={handlePrint} className="flex items-center px-4 py-2 bg-[#800] text-white rounded-md hover:bg-red-700">
            <Printer className="w-4 h-4 mr-2" /> Print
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
      </div>
      <Card className="overflow-hidden print:block">
        <CardHeader>
          <CardTitle className="text-red-900">Timetable ({selectedStaff})</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border px-4 py-2 text-sm font-medium text-red-800">DAY\TIME</th>
                {timeSlots.map(time => (
                  <th key={time} className="border px-4 py-2 text-sm font-medium text-red-700">{time}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map(day => (
                <tr key={day}>
                  <td className="border px-4 py-2 font-medium bg-gray-50 text-red-800">{day}</td>
                  {timeSlots.map(time => {
                    const slot = getSlot(selectedStaff, day, time);
                    return (
                      <td key={time} className={`border px-4 py-2 ${
                        slot?.type === 'break' ? 'bg-gray-50' :
                        slot?.type === 'lab' ? 'bg-blue-50' :
                        slot?.type === 'project' ? 'bg-green-50' : ''
                      }`}>
                        <div className="text-sm">
                          {isEditing ? (
                            <>
                              <Input
                                value={slot?.subject || ''}
                                onChange={e => handleAddOrEditSlot(day, time, 'subject', e.target.value)}
                                className="text-sm p-1 print:hidden mb-1"
                                placeholder="Subject"
                              />
                              <Input
                                value={slot?.room || ''}
                                onChange={e => handleAddOrEditSlot(day, time, 'room', e.target.value)}
                                className="text-xs p-1 print:hidden mb-1"
                                placeholder="Room"
                              />
                              <Input
                                value={slot?.batch || ''}
                                onChange={e => handleAddOrEditSlot(day, time, 'batch', e.target.value)}
                                className="text-xs p-1 print:hidden"
                                placeholder="Batch"
                              />
                            </>
                          ) : slot && slot.subject ? (
                            <>
                              <div className="font-medium print:hidden">{slot.subject}</div>
                              <div className="font-medium hidden print:block">{slot.subject}</div>
                              {slot.room && <div className="text-xs text-gray-500">Room: {slot.room}</div>}
                              {slot.batch && <div className="text-xs text-gray-500 mt-1">{slot.batch}</div>}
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
    </motion.div>
  );
};

export default CoordinatorStaffTimetable;
