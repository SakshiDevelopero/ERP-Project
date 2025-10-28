import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { Upload, UploadCloud, Loader2, Eye, X } from "lucide-react";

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
}

const StudentUploadAssignment = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedAssignment, setSelectedAssignment] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [previewType, setPreviewType] = useState<'image' | 'file' | null>(null);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('authToken');
      const response = await fetch('/api/assignments/student', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setAssignments(data.assignments);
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

  const pendingAssignments = assignments.filter(
    a => a.status === "active" && new Date(a.dueDate) > new Date()
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleRemoveFile = (idx: number) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveImage = (idx: number) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async () => {
    if (!selectedAssignment) {
      toast({
        title: "Error",
        description: "Please select an assignment", 
        variant: "destructive"
      });
      return;
    }

    if (files.length === 0 && images.length === 0) {
      toast({
        title: "Error",
        description: "Please upload at least one file or image",
        variant: "destructive"
      });
      return;
    }

    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('detail', description);
      
      // Add files
      files.forEach(file => {
        formData.append('files', file);
      });

      // Add images
      images.forEach(image => {
        formData.append('images', image);
      });

      const token = sessionStorage.getItem('authToken');
      const response = await fetch(`/api/submissions/${selectedAssignment}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Success",
          description: "Assignment submitted successfully",
        });
        
        // Reset form
        setSelectedAssignment("");
        setDescription("");
        setFiles([]);
        setImages([]);
        
        // Refresh assignments
        fetchAssignments();
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to submit assignment",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error submitting assignment:', error);
      toast({
        title: "Error",
        description: "Failed to submit assignment",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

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
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Upload Assignment</h1>
      <p className="text-muted-foreground">Submit your assignments for evaluation.</p>
      
      <Card className="shadow-lg transition-all hover:shadow-xl">
        <CardHeader className="bg-gradient-to-r from-[#800000]/90 to-[#800000]/70 text-white">
          <CardTitle>Assignment Submission</CardTitle>
          <CardDescription className="text-white/80">Upload your completed assignment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-6">
          <div className="space-y-2">
            <Label htmlFor="assignment">Select Assignment</Label>
            <Select 
              value={selectedAssignment} 
              onValueChange={setSelectedAssignment}
            >
              <SelectTrigger id="assignment">
                <SelectValue placeholder={loading ? "Loading assignments..." : "Select assignment"} />
              </SelectTrigger>
              <SelectContent>
                {pendingAssignments.map(assignment => (
                  <SelectItem key={assignment._id} value={assignment._id}>
                    <div className="flex flex-col">
                      <span className="font-medium">{assignment.title}</span>
                      <span className="text-xs text-gray-500">
                        {assignment.subject} - Due: {formatDate(assignment.dueDate)}
                      </span>
                      <span className="text-xs text-gray-400">
                        By: {assignment.staffName}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {pendingAssignments.length === 0 && !loading && (
              <p className="text-sm text-gray-500">No pending assignments available</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea 
              id="description" 
              placeholder="Any notes for your professor..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="files">Upload Files</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center gap-2 transition-colors hover:border-[#800000]/50 cursor-pointer"
                   onClick={() => document.getElementById('fileInput')?.click()}>
                <UploadCloud className="h-10 w-10 text-[#800000]/60" />
                <p className="text-sm text-center font-medium">
                  {files.length > 0 ? `${files.length} file(s) selected` : "Click to upload files"}
                </p>
                <p className="text-xs text-muted-foreground text-center">
                  Allowed: PDF, DOCX, ZIP (Max: 10MB each)
                </p>
                <Input 
                  id="fileInput" 
                  type="file" 
                  multiple
                  accept=".pdf,.doc,.docx,.zip,.txt"
                  className="hidden" 
                  onChange={handleFileUpload}
                />
              </div>
              {files.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {files.map((file, idx) => (
                    <span key={idx} className="inline-flex items-center bg-blue-100 text-blue-800 rounded px-2 py-1 text-xs">
                      {file.name}
                      <button 
                        type="button" 
                        className="ml-1 text-blue-800 hover:text-red-600 transition-colors" 
                        onClick={() => handleRemoveFile(idx)}
                      >
                        <X className="w-3 h-3" />
                      </button>
                      {file.type === 'application/pdf' && (
                        <button 
                          type="button" 
                          className="ml-1 text-blue-800 hover:text-blue-600 transition-colors" 
                          onClick={() => { setPreviewFile(file); setPreviewType('file'); }}
                        >
                          <Eye className="w-3 h-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="images">Upload Images</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center gap-2 transition-colors hover:border-[#800000]/50 cursor-pointer"
                   onClick={() => document.getElementById('imageInput')?.click()}>
                <UploadCloud className="h-10 w-10 text-[#800000]/60" />
                <p className="text-sm text-center font-medium">
                  {images.length > 0 ? `${images.length} image(s) selected` : "Click to upload images"}
                </p>
                <p className="text-xs text-muted-foreground text-center">
                  Allowed: JPG, PNG, GIF (Max: 10MB each)
                </p>
                <Input 
                  id="imageInput" 
                  type="file" 
                  multiple
                  accept="image/*"
                  className="hidden" 
                  onChange={handleImageUpload}
                />
              </div>
              {images.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {images.map((image, idx) => (
                    <span key={idx} className="inline-flex items-center bg-green-100 text-green-800 rounded px-2 py-1 text-xs">
                      {image.name}
                      <button 
                        type="button" 
                        className="ml-1 text-green-800 hover:text-red-600 transition-colors" 
                        onClick={() => handleRemoveImage(idx)}
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <button 
                        type="button" 
                        className="ml-1 text-green-800 hover:text-green-600 transition-colors" 
                        onClick={() => { setPreviewFile(image); setPreviewType('image'); }}
                      >
                        <Eye className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-gray-50 px-6 py-4 border-t">
          <Button 
            className="bg-[#800000] hover:bg-[#900000]" 
            onClick={handleSubmit}
            disabled={uploading || !selectedAssignment || (files.length === 0 && images.length === 0)}
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Submit Assignment
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Preview Popups */}
      {previewFile && previewType === 'image' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setPreviewFile(null)}>
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-4" onClick={e => e.stopPropagation()}>
            <button className="self-end mb-2 text-red-500" onClick={() => setPreviewFile(null)}>
              <X className="w-5 h-5" />
            </button>
            <img src={URL.createObjectURL(previewFile)} alt="Preview" className="w-full h-auto rounded" />
            <div className="mt-2 text-center text-sm">{previewFile.name}</div>
          </div>
        </div>
      )}
      
      {previewFile && previewType === 'file' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setPreviewFile(null)}>
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-4" onClick={e => e.stopPropagation()}>
            <button className="self-end mb-2 text-red-500" onClick={() => setPreviewFile(null)}>
              <X className="w-5 h-5" />
            </button>
            <iframe src={URL.createObjectURL(previewFile)} title={previewFile.name} className="w-full h-[70vh] rounded" />
            <div className="mt-2 text-center text-sm">{previewFile.name}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentUploadAssignment;
