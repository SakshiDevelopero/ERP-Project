import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/BasicUI";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarIcon, Download, FileText } from "lucide-react";
import { toast } from '@/components/ui/use-toast';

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
  status: 'pending' | 'forwarded' | 'rejected';
  requestedBy: string;
}

const STAFF_NAME = "Prof.Staff A"; // Replace with actual staff name from auth/session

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

const StaffVisitingLetter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Omit<LectureRequest, "id" | "status" | "requestedBy">>({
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
  });
  const [requests, setRequests] = useState<LectureRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<LectureRequest | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch requests for this staff
  const fetchRequests = () => {
    const storedRequests = localStorage.getItem('lectureRequests');
    if (storedRequests) {
      const allRequests = JSON.parse(storedRequests);
      setRequests(allRequests.filter((r: LectureRequest) => r.requestedBy === STAFF_NAME));
    } else {
      setRequests([]);
    }
  };

  useEffect(() => {
    fetchRequests();
    // Real-time update when localStorage changes (multi-tab)
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'lectureRequests') fetchRequests();
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const existingRequests = JSON.parse(localStorage.getItem('lectureRequests') || '[]');
      const newRequest: LectureRequest = {
        ...formData,
        id: Date.now().toString(),
        status: 'pending',
        requestedBy: STAFF_NAME,
      };
      const newRequests = [...existingRequests, newRequest];
      localStorage.setItem('lectureRequests', JSON.stringify(newRequests));
      setFormData({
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
      });
      fetchRequests();
      toast({
        title: "Success",
        description: "Lecture request submitted successfully",
        variant: "default",
      });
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

  const handleView = (request: LectureRequest) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Visiting Lecture Management</h1>
      <p className="text-muted-foreground">Request and manage visiting lectures for your department.</p>
      <Tabs defaultValue="request">
        <TabsList>
          <TabsTrigger value="request">Request Lecture</TabsTrigger>
          <TabsTrigger value="history">Request History</TabsTrigger>
        </TabsList>
        <TabsContent value="request">
          <Card>
            <CardHeader>
              <CardTitle>Request Visiting Lecture</CardTitle>
              <CardDescription>Submit a request for a visiting lecture</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="lectureTitle">Lecture Title</Label>
                    <Input id="lectureTitle" name="lectureTitle" value={formData.lectureTitle} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="speakerName">Speaker Name</Label>
                    <Input id="speakerName" name="speakerName" value={formData.speakerName} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="speakerDesignation">Speaker Designation</Label>
                    <Input id="speakerDesignation" name="speakerDesignation" value={formData.speakerDesignation} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="speakerOrganization">Speaker Organization</Label>
                    <Input id="speakerOrganization" name="speakerOrganization" value={formData.speakerOrganization} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" name="date" type="date" value={formData.date} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" name="time" type="time" value={formData.time} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (in hours)</Label>
                    <Input id="duration" name="duration" type="number" value={formData.duration} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="venue">Venue</Label>
                    <Input id="venue" name="venue" value={formData.venue} onChange={handleChange} required disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Select value={formData.department} onValueChange={value => setFormData(prev => ({ ...prev, department: value }))} disabled={isLoading}>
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
                      onValueChange={value => setFormData(prev => ({ ...prev, yearSemester: value }))}
                      disabled={isLoading}
                      required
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
                    <Input id="expectedAudience" name="expectedAudience" type="number" value={formData.expectedAudience} onChange={handleChange} required disabled={isLoading} />
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <Label htmlFor="description">Lecture Description</Label>
                  <Textarea id="description" name="description" value={formData.description} onChange={handleChange} required disabled={isLoading} />
                </div>
                <div className="flex justify-end space-x-2 mt-6">
                  <Button variant="outline" type="button" disabled={isLoading}>Cancel</Button>
                  <Button type="submit" disabled={isLoading}>{isLoading ? "Submitting..." : "Submit Request"}</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Request History</CardTitle>
              <CardDescription>View the status of your visiting lecture requests</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Requested By</TableHead>
                    <TableHead>Lecture Title</TableHead>
                    <TableHead>Speaker</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Venue</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Year & Semester</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center">No requests found</TableCell>
                    </TableRow>
                  ) : (
                    requests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>{request.requestedBy}</TableCell>
                        <TableCell className="font-medium">{request.lectureTitle}</TableCell>
                        <TableCell>
                          <div>
                            <div>{request.speakerName}</div>
                            <div className="text-sm text-gray-500">{request.speakerDesignation}</div>
                            <div className="text-sm text-gray-500">{request.speakerOrganization}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div>{request.date}</div>
                            <div className="text-sm text-gray-500">{request.time}</div>
                            <div className="text-sm text-gray-500">{request.duration} hours</div>
                          </div>
                        </TableCell>
                        <TableCell>{request.venue}</TableCell>
                        <TableCell>{request.department}</TableCell>
                        <TableCell>{request.yearSemester}</TableCell>
                        <TableCell>
                          <Badge className={
                            request.status === 'pending' ? "bg-yellow-100 text-yellow-800" :
                            request.status === 'forwarded' ? "bg-green-100 text-green-800" :
                            "bg-red-100 text-red-800"
                          }>
                            {request.status === 'pending'
                              ? "In Process"
                              : request.status === 'forwarded'
                                ? "Approved"
                                : "Rejected"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => handleView(request)}>
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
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
              <div><strong>Speaker:</strong> {selectedRequest.speakerName}</div>
              <div><strong>Speaker Designation:</strong> {selectedRequest.speakerDesignation}</div>
              <div><strong>Speaker Organization:</strong> {selectedRequest.speakerOrganization}</div>
              <div><strong>Date:</strong> {selectedRequest.date}</div>
              <div><strong>Time:</strong> {selectedRequest.time}</div>
              <div><strong>Duration:</strong> {selectedRequest.duration} hours</div>
              <div><strong>Venue:</strong> {selectedRequest.venue}</div>
              <div><strong>Department:</strong> {selectedRequest.department}</div>
              <div><strong>Year & Semester:</strong> {selectedRequest.yearSemester}</div>
              <div><strong>Expected Audience:</strong> {selectedRequest.expectedAudience}</div>
              <div><strong>Description:</strong> {selectedRequest.description}</div>
              <div>
                <strong>Status:</strong>{" "}
                <Badge className={
                  selectedRequest.status === 'pending' ? "bg-yellow-100 text-yellow-800" :
                  selectedRequest.status === 'forwarded' ? "bg-green-100 text-green-800" :
                  "bg-red-100 text-red-800"
                }>
                  {selectedRequest.status === 'pending'
                    ? "In Process"
                    : selectedRequest.status === 'forwarded'
                      ? "Approved"
                      : "Rejected"}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffVisitingLetter;
