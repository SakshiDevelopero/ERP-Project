import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import DashboardLayout from '@/components/layout/DashboardLayout';
// import { SidebarItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, Button, Input, Label } from '@/components/ui/BasicUI';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/use-toast';
import { Home, FileText, Book, Settings, Upload, Calendar, Clock, X as XIcon, Eye, Loader2 } from 'lucide-react';
import dayjs from 'dayjs';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

interface Subject {
  _id: string;
  code: string;
  fullName: string;
  shortName: string;
  semester: number;
  status: string;
}

const CoordinatorUploadAssignment: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [subjects, setSubjects] = useState<Subject[]>([ ]);
  const [formData, setFormData] = useState({
    title: '',
    jobdesc: '',
    detail: '',
    conclusion: '',
    subject: '',
    semester: '',
    dueDate: '',
    dueTime: '23:59'
  });
  
  // New state variables for the additional form fields
  const [date, setDate] = useState('');
  const [time, setTime] = useState('01:00');
  const [ampm, setAmpm] = useState('AM');
  const [session, setSession] = useState('2025-26');
  const [year, setYear] = useState('');
  const [semester, setSemester] = useState('');
  
  const [images, setImages] = useState<File[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [answerTitle, setAnswerTitle] = useState('');
  const [answerDesc, setAnswerDesc] = useState('');
  const [answerDetail, setAnswerDetail] = useState('');
  const [answerConclusion, setAnswerConclusion] = useState('');
  const [answerImages, setAnswerImages] = useState<File[]>([]);
  const [answerFiles, setAnswerFiles] = useState<File[]>([]);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [previewType, setPreviewType] = useState<'image' | 'file' | null>(null);
  // const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in and is a staff
    if (!isAuthenticated || !['staff', 'tpo', 'hod'].includes(user?.role || '')) {
      // navigate('/login');
      return;
    }

    fetchSubjects();
  }, [isAuthenticated, user?.role]);

  const fetchSubjects = async () => {
    try {
      const response = await fetch('/api/admin/master/subjects');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setSubjects(data.subjects);
      } else {
        toast({
          title: 'Error',
          description: data.message || 'Failed to fetch subjects',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Error fetching subjects:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch subjects',
        variant: 'destructive'
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleAnswerImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAnswerImages(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleAnswerFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAnswerFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleRemoveFile = (idx: number) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveImage = (idx: number) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveAnswerFile = (idx: number) => {
    setAnswerFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveAnswerImage = (idx: number) => {
    setAnswerImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate all required fields
    if (
      !formData.title ||
      !formData.subject ||
      !formData.jobdesc ||
      !formData.detail ||
      !formData.conclusion ||
      !date ||
      !time ||
      !ampm ||
      !session ||
      !year ||
      !semester
    ) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();
      // Add basic form data
      formDataToSend.append('title', formData.title);
      formDataToSend.append('jobdesc', formData.jobdesc);
      formDataToSend.append('detail', formData.detail);
      formDataToSend.append('conclusion', formData.conclusion);
      formDataToSend.append('subject', formData.subject);
     
      // Convert 12-hour time to 24-hour format for proper date parsing
      let [hour, minute] = time.split(':').map(Number);
      if (ampm === 'PM' && hour < 12) hour += 12;
      if (ampm === 'AM' && hour === 12) hour = 0;
      const hourStr = hour.toString().padStart(2, '0');
      const minuteStr = minute.toString().padStart(2, '0');
      const dueDateTime = `${date}T${hourStr}:${minuteStr}:00`; // e.g., "2025-07-11T13:00:00"
      formDataToSend.append('dueDate', dueDateTime);
      formDataToSend.append('session', session);
      formDataToSend.append('year', year);
      formDataToSend.append('semester', semester);

      // Add answer key data
      if (answerTitle || answerDesc || answerDetail || answerConclusion) {
        formDataToSend.append('answerTitle', answerTitle);
        formDataToSend.append('answerDesc', answerDesc);
        formDataToSend.append('answerDetail', answerDetail);
        formDataToSend.append('answerConclusion', answerConclusion);
      }

      // Add files
      images.forEach(file => {
        formDataToSend.append('images', file);
      });
      files.forEach(file => {
        formDataToSend.append('files', file);
      });
      answerImages.forEach(file => {
        formDataToSend.append('answerImages', file);
      });
      answerFiles.forEach(file => {
        formDataToSend.append('answerFiles', file);
      });

      const token = sessionStorage.getItem('authToken');
      const response = await fetch('/api/assignments', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Success',
          description: 'Assignment created successfully!'
        });
        // Reset form (reset new fields too)
        setFormData({
          title: '',
          jobdesc: '',
          detail: '',
          conclusion: '',
          subject: '',
          semester: '',
          dueDate: '',
          dueTime: '23:59'
        });
        setDate('');
        setTime('01:00');
        setAmpm('AM');
        setSession('2025-26');
        setYear('');
        setSemester('');
        setImages([]);
        setFiles([]);
        setAnswerTitle('');
        setAnswerDesc('');
        setAnswerDetail('');
        setAnswerConclusion('');
        setAnswerImages([]);
        setAnswerFiles([]);
      } else {
        toast({
          title: 'Error',
          description: data.message || 'Failed to create assignment',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Error creating assignment:', error);
      toast({
        title: 'Error',
        description: 'Failed to create assignment',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  // Only allow upcoming dates
  const today = dayjs().format('YYYY-MM-DD');

  return (
    <div className="p-2 sm:p-4 md:p-6 min-h-screen flex flex-col items-center justify-center w-full">
      {/* Main Card with animated shadow, rounded corners, and glassmorphism effect */}
      <Card
        className="mb-8 w-full max-w-5xl shadow-2xl border-2 border-[#800000] animate-fade-in-up"
        style={{
          boxShadow: '0 8px 32px 0 rgba(128,0,0,0.15), 0 1.5px 8px 0 rgba(128,0,0,0.10)',
          borderRadius: 0,
        }}
      >
        <CardHeader
          className="bg-gradient-to-r from-[#800000] to-[#cb2020]"
          style={{
            color: 'white',
            borderRadius: 0,
            animation: 'slide-down 0.7s cubic-bezier(.68,-0.55,.27,1.55)'
          }}
        >
          <CardTitle className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide drop-shadow animate-text-pop">
            Upload New Assignment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10 mt-4 sm:mt-8 w-full">
            {/* Debug Authentication Status */}
           

            {!isAuthenticated ? (
              <div className="text-center py-8">
                <p className="text-gray-500">Please log in to access this feature.</p>
              </div>
            ) : (
              <>
                {/* Title and Subject */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 w-full">
                  <div className="space-y-2 animate-fade-in-up w-full min-w-0">
                    <Label htmlFor="title" className="text-[#800000] font-semibold">Title *</Label>
                    <div className="flex items-center rounded-t-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] w-full min-h-[44px]" style={{ borderColor: '#800000', maxWidth: '100%' }}>
                      <Input
                        id="title"
                        placeholder="Enter title"
                        required
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="border-none bg-transparent text-base sm:text-sm md:text-base text-black focus:outline-none w-full min-w-0 placeholder-black placeholder:font-normal"
                        style={{ fontSize: '0.95rem', height: 32, boxShadow: 'none', maxWidth: '100%' }}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2 animate-fade-in-up w-full min-w-0" style={{ animationDelay: '0.1s' }}>
                    <Label htmlFor="subject" className="text-[#800000]">Subject *</Label>
                    <div className="flex items-center rounded-t-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] w-full min-h-[44px]" style={{ borderColor: '#800000', maxWidth: '100%' }}>
                      <select
                        id="subject"
                        required
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        className="appearance-none border-none bg-transparent text-base sm:text-sm md:text-base font-bold text-[#800000] focus:outline-none w-full min-w-0"
                        style={{ fontWeight: 400, transition: 'none', fontSize: '0.95rem', height: 32, boxShadow: 'none', background: 'transparent', maxWidth: '100%' }}
                      >
                        <option value="">Select subject</option>
                        {subjects.map((subject) => (
                          <option key={subject._id} value={subject.fullName}>
                            {subject.code} - {subject.fullName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2 animate-fade-in-up w-full min-w-0" style={{ animationDelay: '0.2s' }}>
                  <Label htmlFor="jobdesc" className="text-[#800000] font-semibold">Description</Label>
                  <div className="flex items-center rounded-t-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] w-full min-h-[44px]" style={{ borderColor: '#800000', maxWidth: '100%' }}>
                    <textarea
                      id="jobdesc"
                      placeholder="Enter description"
                      value={formData.jobdesc}
                      onChange={(e) => handleInputChange('jobdesc', e.target.value)}
                      rows={1}
                      className="border-none bg-transparent text-base sm:text-sm md:text-base text-black focus:outline-none w-full min-w-0 resize-none placeholder-gray-400 placeholder:font-normal"
                      style={{ fontSize: '0.95rem', height: 32, boxShadow: 'none', minHeight: 36, maxHeight: 200, background: 'transparent', overflow: 'hidden' }}
                      onInput={e => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = '36px';
                        target.style.height = target.scrollHeight + 'px';
                      }}
                    />
                  </div>
                </div>

                {/* Detail & Conclusion */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <Label htmlFor="detail" className="text-[#800000] font-semibold">Detail</Label>
                    <Input
                      id="detail"
                      placeholder="Enter detail"
                      required
                      value={formData.detail}
                      onChange={e => handleInputChange('detail', e.target.value)}
                      className="rounded-xl border-2 focus:ring-2 focus:ring-[#800000]/40 transition-all duration-300 hover:scale-[1.03] focus:border-[#800000] focus:ring-0"
                      style={{ borderColor: '#800000', boxShadow: 'none' }}
                    />
                  </div>
                  <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <Label htmlFor="conclusion" className="text-[#800000] font-semibold">Conclusion</Label>
                    <Input
                      id="conclusion"
                      placeholder="Enter conclusion"
                      required
                      value={formData.conclusion}
                      onChange={e => handleInputChange('conclusion', e.target.value)}
                      className="rounded-xl border-2 focus:ring-2 focus:ring-[#800000]/40 transition-all duration-300 hover:scale-[1.03] focus:border-[#800000] focus:ring-0"
                      style={{ borderColor: '#800000', boxShadow: 'none' }}
                    />
                  </div>
                </div>

                {/* Date, Time, Session, Year, Semester */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  {/* Date */}
                  <div className="flex flex-col items-center space-y-1 w-full">
                    <Label htmlFor="date" className="text-xs text-[#800000] font-semibold">Date</Label>
                    <div
                      className="flex items-center justify-center gap-1 rounded-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] transition-all duration-300 hover:scale-[1.03] animate-pulse-slow w-full"
                      style={{ borderColor: '#800000', minHeight: 38 }}
                    >
                      <Input
                        id="date"
                        type="date"
                        min={today}
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        required
                        className="appearance-none border-none bg-transparent text-base font-bold text-[#800000] focus:outline-none text-center"
                        style={{ fontSize: '0.95rem', padding: 0, width: '100%' }}
                      />
                      <Calendar className="w-4 h-4 text-[#800000] ml-1 animate-pulse-slow" />
                    </div>
                  </div>
                  {/* Time */}
                  <div className="flex flex-col items-center space-y-1 w-full">
                    <Label htmlFor="time" className="text-xs text-[#800000] font-semibold">Time</Label>
                    <div
                      className="flex items-center justify-center gap-1 rounded-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] transition-all duration-300 hover:scale-[1.03] animate-pulse-slow w-full"
                      style={{ borderColor: '#800000', minHeight: 38, maxWidth: 150 }}
                    >
                      {/* Hour */}
                      <select
                        id="hour"
                        value={time.split(':')[0] || '01'}
                        onChange={e => {
                          const minute = time.split(':')[1] || '00';
                          setTime(`${e.target.value}:${minute}`);
                        }}
                        className="appearance-none border-none bg-transparent text-base font-bold text-[#800000] focus:outline-none"
                        style={{ width: 36, textAlign: 'center', padding: 0 }}
                      >
                        {Array.from({ length: 12 }, (_, i) => {
                          const hour = (i + 1).toString().padStart(2, '0');
                          return <option key={hour} value={hour}>{hour}</option>;
                        })}
                      </select>
                      <span className="text-base font-bold text-[#800000]">:</span>
                      {/* Minute */}
                      <select
                        id="minute"
                        value={time.split(':')[1] || '00'}
                        onChange={e => {
                          const hour = time.split(':')[0] || '01';
                          setTime(`${hour}:${e.target.value}`);
                        }}
                        className="appearance-none border-none bg-transparent text-base font-bold text-[#800000] focus:outline-none"
                        style={{ width: 36, textAlign: 'center', padding: 0 }}
                      >
                        {Array.from({ length: 60 }, (_, i) => {
                          const minute = i.toString().padStart(2, '0');
                          return <option key={minute} value={minute}>{minute}</option>;
                        })}
                      </select>
                      {/* AM/PM */}
                      <select
                        id="ampm"
                        value={ampm}
                        onChange={e => setAmpm(e.target.value)}
                        className="appearance-none border-none bg-transparent text-base font-bold text-[#800000] focus:outline-none"
                        style={{ width: 38, textAlign: 'center', padding: 0 }}
                      >
                        <option value="AM">AM</option>
                        <option value="PM">PM</option>
                      </select>
                      <Clock className="w-4 h-4 text-[#800000] ml-1 animate-spin-slow" />
                    </div>
                  </div>
                  {/* Session */}
                  <div className="flex flex-col items-center space-y-1 w-full">
                    <Label htmlFor="session" className="text-xs text-[#800000] font-semibold">Session</Label>
                    <div
                      className="flex items-center justify-center gap-1 rounded-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] transition-all duration-300 hover:scale-[1.03] animate-pulse-slow w-full"
                      style={{ borderColor: '#800000', minHeight: 38 }}
                    >
                      <select
                        id="session"
                        value={session}
                        onChange={e => setSession(e.target.value)}
                        className="appearance-none border-none bg-transparent text-base font-bold text-[#800000] focus:outline-none text-center"
                        style={{ width: '100%', textAlign: 'center', padding: 0 }}
                        required
                      >
                        <option value="2025-26">2025-26</option>
                        <option value="2024-25">2024-25</option>
                        <option value="2023-24">2023-24</option>
                      </select>
                      <Calendar className="w-4 h-4 text-[#800000] ml-1 animate-pulse-slow" />
                    </div>
                  </div>
                  {/* Year */}
                  <div className="flex flex-col items-center space-y-1 w-full">
                    <Label htmlFor="year" className="text-xs text-[#800000] font-semibold">Year</Label>
                    <div
                      className="flex items-center justify-center gap-1 rounded-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] transition-all duration-300 hover:scale-[1.03] animate-pulse-slow w-full"
                      style={{ borderColor: '#800000', minHeight: 38 }}
                    >
                      <select
                        id="year"
                        value={year}
                        onChange={e => setYear(e.target.value)}
                        className="appearance-none border-none bg-transparent text-base font-bold text-[#800000] focus:outline-none text-center"
                        style={{ width: '100%', textAlign: 'center', padding: 0 }}
                        required
                      >
                        <option value="">Year</option>
                        <option value="1st">1 Year</option>
                        <option value="2nd">2 Year</option>
                        <option value="3rd">3 Year</option>
                        <option value="4th">4 Year</option>
                      </select>
                      
                    </div>
                  </div>
                  {/* Semester */}
                  <div className="flex flex-col items-center space-y-1 w-full">
                    <Label htmlFor="semester" className="text-xs text-[#800000] font-semibold">Semester</Label>
                    <div
                      className="flex items-center justify-center gap-1 rounded-xl border-2 shadow-md px-2 py-1 bg-gradient-to-r from-[#fff] to-[#ffe5e5] transition-all duration-300 hover:scale-[1.03] animate-pulse-slow w-full"
                      style={{ borderColor: '#800000', minHeight: 38 }}
                    >
                      <select
                        id="semester"
                        value={semester}
                        onChange={e => setSemester(e.target.value)}
                        className="appearance-none border-none bg-transparent text-base font-bold text-[#800000] focus:outline-none text-center"
                        style={{ width: '100%', textAlign: 'center', padding: 0 }}
                        required
                      >
                        <option value="">Semester</option>
                        <option value="1">1st</option>
                        <option value="2nd">2nd</option>
                        <option value="3">3rd</option>
                        <option value="4">4th</option>
                        <option value="5">5th</option>
                        <option value="6">6th</option>
                        <option value="7">7th</option>
                        <option value="8">8th</option>
                      </select>
                     
                    </div>
                  </div>
                </div>

                {/* Upload Images & Files */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 w-full">
                  <div className="border-2 rounded-2xl p-3 sm:p-4 bg-gradient-to-br from-[#e3f2fd] to-[#f8fafc] shadow-md transition-all duration-300 hover:scale-[1.02] animate-fade-in-up w-full min-w-0">
                    <Label className="text-[#800000] font-semibold">Upload Images</Label>
                    <Input type="file" accept="image/*" multiple onChange={handleImageUpload} className="mt-2 w-full min-w-0" />
                    <div className="text-xs text-gray-500 mt-1">You can upload multiple images.</div>
                    {images.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {images.map((file, idx) => (
                          <span key={idx} className="inline-flex items-center bg-blue-100 text-blue-800 rounded px-2 py-1 text-xs shadow animate-pop-in max-w-full overflow-x-auto">
                            {file.name}
                            <button type="button" className="ml-1 text-blue-800 hover:text-red-600 transition-colors" onClick={() => handleRemoveImage(idx)}>
                              <XIcon className="w-3 h-3" />
                            </button>
                            <button type="button" className="ml-1 text-blue-800 hover:text-blue-600 transition-colors" onClick={() => { setPreviewFile(file); setPreviewType('image'); }}>
                              <Eye className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="border-2 rounded-2xl p-3 sm:p-4 bg-gradient-to-br from-[#f8fafc] to-[#eaffea] shadow-md transition-all duration-300 hover:scale-[1.02] animate-fade-in-up w-full min-w-0" style={{ animationDelay: '0.1s' }}>
                    <Label className="text-[#800000] font-semibold">Upload Files (doc/pdf)</Label>
                    <Input type="file" accept=".pdf,.doc,.docx,.txt" multiple onChange={handleFileUpload} className="mt-2 w-full min-w-0" />
                    <div className="text-xs text-gray-500 mt-1">You can upload multiple files (doc/pdf).</div>
                    {files.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {files.map((file, idx) => (
                          <span key={idx} className="inline-flex items-center bg-green-100 text-green-800 rounded px-2 py-1 text-xs shadow animate-pop-in max-w-full overflow-x-auto">
                            {file.name}
                            <button type="button" className="ml-1 text-green-800 hover:text-red-600 transition-colors" onClick={() => handleRemoveFile(idx)}>
                              <XIcon className="w-3 h-3" />
                            </button>
                            {file.type === 'application/pdf' && (
                              <button type="button" className="ml-1 text-green-800 hover:text-green-600 transition-colors" onClick={() => { setPreviewFile(file); setPreviewType('file'); }}>
                                <Eye className="w-3 h-3" />
                              </button>
                            )}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Upload Answer Sheet (Optional) */}
                <div className="mt-6 sm:mt-8 w-full">
                  <h2 className="text-base sm:text-lg font-bold text-[#800000] mb-2 sm:mb-4">Upload Answer Sheet (Optional)</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 w-full">
                    <div className="border-2 rounded-2xl p-3 sm:p-4 bg-gradient-to-br from-[#e3f2fd] to-[#f8fafc] shadow-md transition-all duration-300 hover:scale-[1.02] animate-fade-in-up w-full min-w-0">
                      <Label className="text-[#800000] font-semibold">Answer Images</Label>
                      <Input type="file" accept="image/*" multiple onChange={handleAnswerImageUpload} className="mt-2 w-full min-w-0" />
                      <div className="text-xs text-gray-500 mt-1">You can upload multiple images.</div>
                      {answerImages.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {answerImages.map((file, idx) => (
                            <span key={idx} className="inline-flex items-center bg-blue-100 text-blue-800 rounded px-2 py-1 text-xs shadow animate-pop-in max-w-full overflow-x-auto">
                              {file.name}
                              <button type="button" className="ml-1 text-blue-800 hover:text-red-600 transition-colors" onClick={() => handleRemoveAnswerImage(idx)}>
                                <XIcon className="w-3 h-3" />
                              </button>
                              <button type="button" className="ml-1 text-blue-800 hover:text-blue-600 transition-colors" onClick={() => { setPreviewFile(file); setPreviewType('image'); }}>
                                <Eye className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="border-2 rounded-2xl p-3 sm:p-4 bg-gradient-to-br from-[#f8fafc] to-[#eaffea] shadow-md transition-all duration-300 hover:scale-[1.02] animate-fade-in-up w-full min-w-0" style={{ animationDelay: '0.1s' }}>
                      <Label className="text-[#800000] font-semibold">Answer Files (doc/pdf)</Label>
                      <Input type="file" accept=".pdf,.doc,.docx,.txt" multiple onChange={handleAnswerFileUpload} className="mt-2 w-full min-w-0" />
                      <div className="text-xs text-gray-500 mt-1">You can upload multiple files (doc/pdf).</div>
                      {answerFiles.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {answerFiles.map((file, idx) => (
                            <span key={idx} className="inline-flex items-center bg-green-100 text-green-800 rounded px-2 py-1 text-xs shadow animate-pop-in max-w-full overflow-x-auto">
                              {file.name}
                              <button type="button" className="ml-1 text-green-800 hover:text-red-600 transition-colors" onClick={() => handleRemoveAnswerFile(idx)}>
                                <XIcon className="w-3 h-3" />
                              </button>
                              {file.type === 'application/pdf' && (
                                <button type="button" className="ml-1 text-green-800 hover:text-green-600 transition-colors" onClick={() => { setPreviewFile(file); setPreviewType('file'); }}>
                                  <Eye className="w-3 h-3" />
                                </button>
                              )}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-end items-stretch sm:items-center mt-6 sm:mt-8 w-full gap-2">
                  <Button 
                    type="submit" 
                    disabled={loading}
                    style={{ background: '#800000', color: 'white', borderRadius: 12, fontWeight: 600, boxShadow: '0 2px 8px #80000022' }} 
                    className="transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-4 w-4 animate-bounce" />
                        Create Assignment
                      </>
                    )}
                  </Button>
                </div>
              </>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Preview Popups */}
      {previewFile && previewType === 'image' && (
        <div className="mt-4 p-2 sm:p-4 rounded-lg border bg-[hsl(var(--theme-lightest))] flex flex-col items-center animate-fade-in-up w-full max-w-full overflow-x-auto">
          <button className="self-end mb-2 text-red-500" onClick={() => setPreviewFile(null)}><XIcon className="w-5 h-5" /></button>
          <img src={URL.createObjectURL(previewFile)} alt="Preview" className="max-w-full sm:max-w-md max-h-[60vh] rounded shadow" />
        </div>
      )}
      
      {previewFile && previewType === 'file' && (
        <div className="mt-4 p-2 sm:p-4 rounded-lg border bg-[hsl(var(--theme-lightest))] flex flex-col items-center animate-fade-in-up w-full max-w-full overflow-x-auto">
          <button className="self-end mb-2 text-red-500" onClick={() => setPreviewFile(null)}><XIcon className="w-5 h-5" /></button>
          <iframe src={URL.createObjectURL(previewFile)} title={previewFile.name} className="w-full sm:max-w-2xl h-[60vh] rounded shadow" />
        </div>
      )}

      {/* Animations */}
      <style>
        {`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(40px);}
          to { opacity: 1; transform: translateY(0);}
        }
        .animate-fade-in { animation: fade-in 0.8s cubic-bezier(.68,-0.55,.27,1.55) both; }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px);}
          to { opacity: 1; transform: translateY(0);}
        }
        .animate-fade-in-up { animation: fade-in-up 0.7s cubic-bezier(.68,-0.55,.27,1.55) both; }
        @keyframes pop-in {
          0% { transform: scale(0.7); opacity: 0; }
          80% { transform: scale(1.08);}
          100% { transform: scale(1); opacity: 1;}
        }
        .animate-pop-in { animation: pop-in 0.5s cubic-bezier(.68,-0.55,.27,1.55) both; }
        @keyframes text-pop {
          0% { letter-spacing: 0.2em; opacity: 0; }
          100% { letter-spacing: 0.02em; opacity: 1; }
        }
        .animate-text-pop { animation: text-pop 0.7s cubic-bezier(.68,-0.55,.27,1.55) both; }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 3s linear infinite; }
        `}
      </style>
    </div>
  );
};

export default CoordinatorUploadAssignment;
