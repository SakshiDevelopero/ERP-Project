import React, { useEffect, useState } from "react";
import { Eye, Edit, X, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/BasicUI";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";

interface Subject {
  _id: string;
  code: string;
  fullName: string;
  shortName: string;
  semester: number;
  status: string;
}

interface Assignment {
  _id: string;
  title: string;
  subject: string;
  detail: string;
  dueDate: string;
  status: string;
  files: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
  images: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
  answerKey?: {
    title: string;
    jobdesc: string;
    detail: string;
    conclusion: string;
  };
  answerFiles: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
  answerImages: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
  createdAt: string;
}

interface Submission {
  _id: string;
  assignmentId: string;
  studentId: {
    _id: string;
    name: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  studentGrNumber: string;
  studentEmail: string;
  title: string;
  detail: string;
  submittedAt: string;
  status: string;
  aiMark?: number;
  staffMark?: number;
  remark?: string;
  rating?: number;
  files: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
  images: Array<{
    filename: string;
    originalName: string;
    url: string;
  }>;
}

const  CoordinatorViewAssignment = () => {
  const [tab, setTab] = useState<'student' | 'staff'>('student');
  const [searchStudent, setSearchStudent] = useState("");
  const [searchStaff, setSearchStaff] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [staffStatusFilter, setStaffStatusFilter] = useState("All");
  const [studentSubmissions, setStudentSubmissions] = useState<Submission[]>([]);
  const [staffAssignments, setStaffAssignments] = useState<Assignment[]>([]);
  const [viewSubmission, setViewSubmission] = useState<Submission | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAssignment, setModalAssignment] = useState<Assignment | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [previewFile, setPreviewFile] = useState<any>(null);
  const [previewType, setPreviewType] = useState<'image' | 'file' | null>(null);
  const [staffMarkInput, setStaffMarkInput] = useState("");
  const [remarkInput, setRemarkInput] = useState("");
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedStudentSubject, setSelectedStudentSubject] = useState('');
  const [selectedStaffSubject, setSelectedStaffSubject] = useState('');
  const [loading, setLoading] = useState(false);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    fetchSubjects();
    if (tab === 'staff') {
      fetchStaffAssignments();
    } else {
      fetchStudentSubmissions();
    }
  }, [tab]);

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

  const fetchStaffAssignments = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('authToken');
      const response = await fetch('/api/assignments/staff', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        console.log('Staff assignments received:', data.assignments);
        setStaffAssignments(data.assignments);
      }
    } catch (error) {
      console.error('Error fetching assignments:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch assignments',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchStudentSubmissions = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('authToken');
      const response = await fetch('/api/submissions/staff/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        console.log('Student submissions received:', data.submissions);
        setStudentSubmissions(data.submissions);
      }
    } catch (error) {
      console.error('Error fetching submissions:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch submissions',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  // Filtering logic
  const filteredStudentSubmissions = studentSubmissions.filter((s) => {
    const matchesTitle = s.title?.toLowerCase().includes(searchStudent.toLowerCase());
    const matchesStatus = statusFilter === 'All' || 
      (statusFilter === 'complete' && (s.status === 'complete' || s.status === 'completed' || s.status === 'graded')) ||
      (statusFilter === 'pending' && s.status === 'pending') ||
      (statusFilter === 'late' && s.status === 'late');
    const matchesSubject = !selectedStudentSubject || s.title?.includes(selectedStudentSubject);
    return matchesTitle && matchesStatus && matchesSubject;
  });

  const filteredStaffAssignments = staffAssignments.filter((a) => {
    const matchesTitle = a.title?.toLowerCase().includes(searchStaff.toLowerCase());
    const matchesStatus = staffStatusFilter === 'All' || 
      (staffStatusFilter === 'complete' && (a.status === 'complete' || a.status === 'completed' || a.status === 'active')) ||
      (staffStatusFilter === 'pending' && a.status === 'pending') ||
      (staffStatusFilter === 'late' && a.status === 'late');
    const matchesSubject = !selectedStaffSubject || a.subject === selectedStaffSubject;
    return matchesTitle && matchesStatus && matchesSubject;
  });

  // Modal logic
  const openModal = (assignment: Assignment, edit = false) => {
    setModalAssignment(assignment);
    setEditMode(edit);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalAssignment(null);
    setEditMode(false);
  };

  // Submission view logic
  const handleViewSubmission = (submission: Submission) => {
    setViewSubmission(submission);
    setStaffMarkInput(submission.staffMark?.toString() || '');
    setRemarkInput(submission.remark || '');
  };

  const handleSendMark = async () => {
    if (!viewSubmission) return;

    try {
      const token = sessionStorage.getItem('authToken');
      const response = await fetch(`/api/submissions/${viewSubmission._id}/grade`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          staffMark: Number(staffMarkInput),
          remark: remarkInput
        })
      });

      const data = await response.json();
      if (data.success) {
        toast({ 
          title: "Success", 
          description: "Marks sent successfully!", 
          variant: "default" 
        });
        setViewSubmission(null);
        setStaffMarkInput('');
        setRemarkInput('');
        fetchStudentSubmissions(); // Refresh the list
      } else {
        toast({
          title: 'Error',
          description: data.message || 'Failed to send marks',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Error sending marks:', error);
      toast({
        title: 'Error',
        description: 'Failed to send marks',
        variant: 'destructive'
      });
    }
  };

  // Save edit for staff assignment
  const saveEdit = async () => {
    if (!modalAssignment) return;

    try {
      const token = sessionStorage.getItem('authToken');
      const response = await fetch(`/api/assignments/${modalAssignment._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(modalAssignment)
      });

      const data = await response.json();
      if (data.success) {
        toast({ 
          title: "Success", 
          description: "Assignment updated successfully.", 
          variant: "default" 
        });
        closeModal();
        fetchStaffAssignments(); // Refresh the list
      } else {
        toast({
          title: 'Error',
          description: data.message || 'Failed to update assignment',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Error updating assignment:', error);
      toast({
        title: 'Error',
        description: 'Failed to update assignment',
        variant: 'destructive'
      });
    }
  };

  // Color theme
  const themeColor = "#800000";

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6" style={{ color: themeColor }}>Assignment Management</h1>
      
      {/* Full-width toggle with search, year, semester, filter */}
      <div className="w-full flex flex-col gap-2 mb-6">
        <div className="flex w-full items-center justify-between gap-2 bg-[#f8eaea] rounded-lg p-1">
          <Button
            style={{ flex: 1, background: tab === 'student' ? themeColor : 'transparent', color: tab === 'student' ? '#fff' : themeColor, borderColor: 'transparent', borderRadius: '6px 0 0 6px', boxShadow: 'none' }}
            variant="ghost"
            onClick={() => setTab('student')}
            className={`font-semibold text-lg transition-all ${tab === 'student' ? '' : 'hover:bg-[#f3dede]'}`}
          >
            Student Submissions
          </Button>
          <Button
            style={{ flex: 1, background: tab === 'staff' ? themeColor : 'transparent', color: tab === 'staff' ? '#fff' : themeColor, borderColor: 'transparent', borderRadius: '0 6px 6px 0', boxShadow: 'none' }}
            variant="ghost"
            onClick={() => setTab('staff')}
            className={`font-semibold text-lg transition-all ${tab === 'staff' ? '' : 'hover:bg-[#f3dede]'}`}
          >
            Staff Assignments
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full mt-2">
          <input
            className="border rounded px-2 py-1 flex-1 min-w-[180px]"
            value={tab === 'student' ? searchStudent : searchStaff}
            onChange={e => tab === 'student' ? setSearchStudent(e.target.value) : setSearchStaff(e.target.value)}
            placeholder={tab === 'student' ? 'Search student submissions...' : 'Search staff assignments...'}
          />

          <select
            className="border rounded px-2 py-1 min-w-[120px]"
            value={tab === 'student' ? selectedStudentSubject : selectedStaffSubject}
            onChange={e => tab === 'student' ? setSelectedStudentSubject(e.target.value) : setSelectedStaffSubject(e.target.value)}
          >
            <option value="">All Subjects</option>
            {subjects
              .filter(subject => subject.status === 'active')
              .map((subject) => (
                <option key={subject._id} value={subject.fullName}>
                  {subject.code} - {subject.fullName}
                </option>
              ))}
          </select>

          <select
            className="border rounded px-2 py-1 min-w-[120px]"
            value={tab === 'student' ? statusFilter : staffStatusFilter}
            onChange={e => tab === 'student' ? setStatusFilter(e.target.value) : setStaffStatusFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="pending">Pending</option>
            <option value="complete">Complete</option>
            <option value="late">Late</option>
          </select>
        </div>
      </div>

      <Card>
        <CardContent>
          <div className="flex items-center mb-2">
            <h2 className="text-xl font-bold" style={{ color: themeColor }}>
              {tab === 'student' ? 'Student Submissions' : 'Staff Assignments'}
            </h2>
            {loading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
          </div>

          {/* Table below heading */}
          {tab === 'student' ? (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border rounded">
                <thead>
                  <tr>
                    <th className="px-4 py-2 border text-center">Student Name</th>
                    <th className="px-4 py-2 border text-center">Title</th>
                    <th className="px-4 py-2 border text-center">AI Marks</th>
                    <th className="px-4 py-2 border text-center">Staff Mark</th>
                    <th className="px-4 py-2 border text-center">Status</th>
                    <th className="px-4 py-2 border text-center">Action</th>
                    <th className="px-4 py-2 border text-center">Remark</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudentSubmissions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-gray-500 py-8">
                        {loading ? 'Loading...' : 'No student submissions found'}
                      </td>
                    </tr>
                  ) : (
                    filteredStudentSubmissions.map((s) => (
                      <tr key={s._id}>
                        <td className="px-4 py-2 border text-center">
                          {s.studentId?.firstName} {s.studentId?.lastName}
                        </td>
                        <td className="px-4 py-2 border text-center">{s.title}</td>
                        <td className="px-4 py-2 border text-center">
                          {s.aiMark !== undefined ? s.aiMark : '-'}
                        </td>
                        <td className="px-4 py-2 border text-center">
                          {s.staffMark !== undefined ? s.staffMark : '-'}
                        </td>
                        <td className="px-4 py-2 border text-center">
                          {s.status === 'complete' || s.status === 'completed' ? (
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Complete
                            </span>
                          ) : s.status === 'pending' ? (
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Pending
                            </span>
                          ) : s.status === 'late' ? (
                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Late
                            </span>
                          ) : (
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2 border text-center">
                          <button 
                            style={{ color: themeColor }} 
                            onClick={() => handleViewSubmission(s)}
                          >
                            <Eye className="w-4 h-4" /> View
                          </button>
                        </td>
                        <td className="px-4 py-2 border text-center">{s.remark || '-'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border rounded">
                <thead>
                  <tr>
                    <th className="px-4 py-2 border text-center">Title</th>
                    <th className="px-4 py-2 border text-center">Subject</th>
                    <th className="px-4 py-2 border text-center">Created Date</th>
                    <th className="px-4 py-2 border text-center">Due Date</th>
                    <th className="px-4 py-2 border text-center">Status</th>
                    <th className="px-4 py-2 border text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStaffAssignments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-gray-500 py-8">
                        {loading ? 'Loading...' : 'No staff assignments found'}
                      </td>
                    </tr>
                  ) : (
                    filteredStaffAssignments.map((a) => (
                      <tr key={a._id}>
                        <td className="px-4 py-2 border text-center">{a.title}</td>
                        <td className="px-4 py-2 border text-center">{a.subject}</td>
                        <td className="px-4 py-2 border text-center">
                          {formatDate(a.createdAt)}
                        </td>
                        <td className="px-4 py-2 border text-center">
                          {formatDate(a.dueDate)}
                        </td>
                        <td className="px-4 py-2 border text-center">
                          {a.status === 'complete' || a.status === 'completed' || a.status === 'active' ? (
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Complete
                            </span>
                          ) : a.status === 'pending' ? (
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Pending
                            </span>
                          ) : a.status === 'late' ? (
                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Late
                            </span>
                          ) : (
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2 border text-center">
                          <button 
                            style={{ color: themeColor }} 
                            onClick={() => openModal(a, false)}
                          >
                            <Eye className="w-4 h-4" /> View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submission View Modal */}
      {viewSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Submission Details</h3>
              <button onClick={() => setViewSubmission(null)} className="text-gray-500 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label>Student</Label>
                <p className="text-sm">{viewSubmission.studentId?.firstName} {viewSubmission.studentId?.lastName}</p>
              </div>
              
              <div>
                <Label>Title</Label>
                <p className="text-sm">{viewSubmission.title}</p>
              </div>
              
              <div>
                <Label>Detail</Label>
                <p className="text-sm">{viewSubmission.detail}</p>
              </div>
              
              <div>
                <Label>Submitted At</Label>
                <p className="text-sm">{formatDate(viewSubmission.submittedAt)}</p>
              </div>
              
              <div>
                <Label>Staff Mark</Label>
                <Input
                  type="number"
                  min="0"
                  max="10"
                  value={staffMarkInput}
                  onChange={(e) => setStaffMarkInput(e.target.value)}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label>Remark</Label>
                <Textarea
                  value={remarkInput}
                  onChange={(e) => setRemarkInput(e.target.value)}
                  className="mt-1"
                  rows={3}
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setViewSubmission(null)}>
                  Cancel
                </Button>
                <Button onClick={handleSendMark} style={{ background: themeColor }}>
                  Send Mark
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assignment View Modal */}
      {modalOpen && modalAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Assignment Details</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label>Title</Label>
                <p className="text-sm">{modalAssignment.title}</p>
              </div>
              
              <div>
                <Label>Subject</Label>
                <p className="text-sm">{modalAssignment.subject}</p>
              </div>
              
              <div>
                <Label>Detail</Label>
                <p className="text-sm">{modalAssignment.detail}</p>
              </div>
              
              <div>
                <Label>Due Date</Label>
                <p className="text-sm">{formatDate(modalAssignment.dueDate)}</p>
              </div>
              
              {modalAssignment.files && modalAssignment.files.length > 0 && (
                <div>
                  <Label>Files</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {modalAssignment.files.map((file, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                        {file.originalName}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {modalAssignment.images && modalAssignment.images.length > 0 && (
                <div>
                  <Label>Images</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {modalAssignment.images.map((image, idx) => (
                      <span key={idx} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                        {image.originalName}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox/Popup for image/file preview */}
      {previewFile && previewType === 'image' && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50" onClick={() => setPreviewFile(null)}>
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-4" onClick={e => e.stopPropagation()}>
            <button className="self-end mb-2 text-red-500" onClick={() => setPreviewFile(null)}><X className="w-5 h-5" /></button>
            <img src={previewFile.url} alt={previewFile.originalName} className="w-full h-auto rounded" />
            <div className="mt-2 text-center text-sm">{previewFile.originalName}</div>
          </div>
        </div>
      )}
      
      {previewFile && previewType === 'file' && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50" onClick={() => setPreviewFile(null)}>
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-4" onClick={e => e.stopPropagation()}>
            <button className="self-end mb-2 text-red-500" onClick={() => setPreviewFile(null)}><X className="w-5 h-5" /></button>
            <iframe src={previewFile.url} title={previewFile.originalName} className="w-full h-[70vh] rounded" />
            <div className="mt-2 text-center text-sm">{previewFile.originalName}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoordinatorViewAssignment;
