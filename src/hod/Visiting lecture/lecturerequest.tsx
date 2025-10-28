import { useState } from 'react';
import { Button } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { TableCell } from "@/components/ui/table";
import { toast } from "@/components/ui/use-toast";

const yearSemesterOptions = [
  "Year 1 Semester 1",
  "Year 1 Semester 2",
  "Year 2 Semester 3",
  "Year 2 Semester 4",
  "Year 3 Semester 5",
  "Year 3 Semester 6",
  "Year 4 Semester 7",
  "Year 4 Semester 8",
];

export default function HODVisitingLectureRequest() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const HOD_NAME = user?.name || 'Prof.Staff C';
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: Date.now().toString(),
    lectureTitle: '',
    speakerName: '',
    speakerDesignation: '',
    speakerOrganization: '',
    date: '',
    time: '',
    duration: '',
    venue: '',
    department: '',
    yearSemester: '',
    description: '',
    expectedAudience: '',
    status: 'pending',
    requestedBy: HOD_NAME
  });
  
  interface LectureRequest {
    id: string;
    lectureTitle: string;
    speakerName: string;
    speakerDesignation: string;
    speakerOrganization: string;
    date: string;
    time: string;
    duration: string;
    venue: string;
    department: string;
    yearSemester: string;
    description: string;
    expectedAudience: string;
    status: string;
    requestedBy: string;
  }

  const [selectedRequest, setSelectedRequest] = useState<LectureRequest | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const existingRequests = JSON.parse(localStorage.getItem('lectureRequests') || '[]');
      const newRequests = [...existingRequests, formData];
      localStorage.setItem('lectureRequests', JSON.stringify(newRequests));
      toast({
        title: "Success",
        description: "Lecture request submitted successfully",
        variant: "default",
      });
      setFormData({
        id: Date.now().toString(),
        lectureTitle: '',
        speakerName: '',
        speakerDesignation: '',
        speakerOrganization: '',
        date: '',
        time: '',
        duration: '',
        venue: '',
        department: '',
        yearSemester: '',
        description: '',
        expectedAudience: '',
        status: 'pending',
        requestedBy: HOD_NAME
      });
      navigate('/hod/visiting-lecture/approval');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleView = (request: {
    id: string;
    lectureTitle: string;
    speakerName: string;
    speakerDesignation: string;
    speakerOrganization: string;
    date: string;
    time: string;
    duration: string;
    venue: string;
    department: string;
    yearSemester: string;
    description: string;
    expectedAudience: string;
    status: string;
    requestedBy: string;
  }) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">HOD Visiting Lecture Request</h1>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Request Form</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="lectureTitle">Lecture Title</Label>
                <Input
                  id="lectureTitle"
                  name="lectureTitle"
                  value={formData.lectureTitle}
                  onChange={handleChange}
                  placeholder="Enter lecture title"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="speakerName">Speaker Name</Label>
                <Input
                  id="speakerName"
                  name="speakerName"
                  value={formData.speakerName}
                  onChange={handleChange}
                  placeholder="Enter speaker name"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="speakerDesignation">Speaker Designation</Label>
                <Input
                  id="speakerDesignation"
                  name="speakerDesignation"
                  value={formData.speakerDesignation}
                  onChange={handleChange}
                  placeholder="Enter speaker designation"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="speakerOrganization">Speaker Organization</Label>
                <Input
                  id="speakerOrganization"
                  name="speakerOrganization"
                  value={formData.speakerOrganization}
                  onChange={handleChange}
                  placeholder="Enter organization name"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  name="time"
                  type="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (in hours)</Label>
                <Input
                  id="duration"
                  name="duration"
                  type="number"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="Enter duration"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="venue">Venue</Label>
                <Input
                  id="venue"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Enter venue"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select
                  value={formData.department}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, department: value }))}
                  disabled={isLoading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="computer-science">Computer Science</SelectItem>
                    <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                    <SelectItem value="electrical">Electrical Engineering</SelectItem>
                    <SelectItem value="civil">Civil Engineering</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearSemester">Year & Semester</Label>
                <Select
                  value={formData.yearSemester}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, yearSemester: value }))}
                  required
                  disabled={isLoading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Year & Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    {yearSemesterOptions.map(option => (
                      <SelectItem key={option} value={option}>{option}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="expectedAudience">Expected Audience Size</Label>
                <Input
                  id="expectedAudience"
                  name="expectedAudience"
                  type="number"
                  value={formData.expectedAudience}
                  onChange={handleChange}
                  placeholder="Enter expected audience size"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Lecture Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter detailed description of the lecture"
                className="min-h-[100px]"
                required
                disabled={isLoading}
              />
            </div>
            <div className="flex justify-end space-x-4">
              <Button 
                variant="outline" 
                type="button"
                onClick={() => navigate(-1)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Submitting..." : "Submit Request"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      {showModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-4">Request Details</h2>
            <div className="space-y-2">
              <div><strong>Requested By:</strong> {selectedRequest.requestedBy}</div>
              <div><strong>Lecture Title:</strong> {selectedRequest.lectureTitle}</div>
              <div><strong>Year & Semester:</strong> {selectedRequest.yearSemester}</div>
              {/* ...all your request details here... */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
