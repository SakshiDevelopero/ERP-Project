import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/BasicUI";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from 'react-router-dom';
import { toast } from "@/components/ui/use-toast";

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

const HOD_NAME = 'Prof.Staff C'; // Replace with actual HOD name or get from auth context

export default function HODHodApproval() {
  const [requests, setRequests] = useState<LectureRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedRequest, setSelectedRequest] = useState<LectureRequest | null>(null);
  const [showModal, setShowModal] = useState(false);

  const fetchRequests = () => {
    const storedRequests = localStorage.getItem('lectureRequests');
    if (storedRequests) {
      setRequests(JSON.parse(storedRequests));
    } else {
      setRequests([]);
    }
    setIsLoading(false);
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

  const handleAction = (requestId: string, action: 'forward' | 'reject') => {
    try {
      const currentRequests = JSON.parse(localStorage.getItem('lectureRequests') || '[]');
      const updatedRequests = currentRequests.map((request: LectureRequest) =>
        request.id === requestId
          ? { ...request, status: action === 'forward' ? 'forwarded' : 'rejected' }
          : request
      );
      localStorage.setItem('lectureRequests', JSON.stringify(updatedRequests));
      setRequests(updatedRequests);
      toast({
        title: "Success",
        description: `Request ${action}ed successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleView = (request: LectureRequest) => {
    setSelectedRequest(request);
    setShowModal(true);
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      pending: "bg-yellow-100 text-yellow-800",
      forwarded: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
    };
    return (
      <Badge className={statusStyles[status as keyof typeof statusStyles]}>
        {status === 'pending'
          ? "In Process"
          : status === 'forwarded'
            ? "Forwarded"
            : "Rejected"}
      </Badge>
    );
  };

  const filteredRequests = selectedDepartment === 'all'
    ? requests
    : requests.filter(request => request.department === selectedDepartment);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Visiting Lecture Approval</h1>
        <p className="mt-2 text-gray-600">Review and manage visiting lecture requests from staff</p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Lecture Requests</CardTitle>
            <div className="w-[200px]">
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="computer-science">Computer Science</SelectItem>
                  <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                  <SelectItem value="electrical">Electrical Engineering</SelectItem>
                  <SelectItem value="civil">Civil Engineering</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-4">Loading requests...</div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-4">No requests found</div>
          ) : (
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
                {filteredRequests.map((request) => (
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
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleView(request)}
                        >
                          View
                        </Button>
                        {request.status === 'pending' && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleAction(request.id, 'reject')}
                              className="bg-red-50 text-red-600 hover:bg-red-100"
                            >
                              Reject
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleAction(request.id, 'forward')}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              Forward
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* View Modal */}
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
                {getStatusBadge(selectedRequest.status)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
