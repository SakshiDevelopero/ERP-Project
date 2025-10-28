import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileText, Upload } from "lucide-react";
import { useState, useEffect } from "react";

const Coodinatormaterial= () => {
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    course: "",
    yearSemester: "",
    session: "",
    description: "",
    file: null,
    visibility: "all",
    publishDate: ""
  });

  const [materials, setMaterials] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisibility, setSelectedVisibility] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isViewing, setIsViewing] = useState(false);
  const [activeTab, setActiveTab] = useState("upload");
  const itemsPerPage = 5;

  // Load materials when component mounts
  useEffect(() => {
    loadMaterials();
  }, []);

  const loadMaterials = async () => {
    try {
      const savedMaterials = JSON.parse(localStorage.getItem('materials') || '[]');
      setMaterials(savedMaterials);
    } catch (error) {
      console.error('Error loading materials:', error);
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      file: e.target.files[0]
    }));
  };

  const handleVisibilityChange = (e) => {
    setFormData(prev => ({
      ...prev,
      visibility: e.target.id.replace('visible-', '')
    }));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    try {
      const newMaterial = {
        id: Date.now(),
        ...formData,
        uploadDate: new Date().toISOString(),
        uploads: 0
      };

      // Update materials list
      const updatedMaterials = [...materials, newMaterial];
      setMaterials(updatedMaterials);
      
      // Save to localStorage
      localStorage.setItem('materials', JSON.stringify(updatedMaterials));

      // Reset form
      setFormData({
        title: "",
        type: "",
        course: "",
        yearSemester: "",
        session: "",
        description: "",
        file: null,
        visibility: "all",
        publishDate: ""
      });

      // Switch to manage tab and show success message
      setActiveTab("manage");
      alert('Material uploaded successfully!');
      
      // Reload materials to ensure the list is up to date
      loadMaterials();
    } catch (error) {
      console.error('Error uploading material:', error);
      alert('Failed to upload material. Please try again.');
    }
  };

  // Filter materials based on search and filters
  const filteredMaterials = materials.filter(material => {
    const matchesSearch = searchQuery === "" || 
      material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      material.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVisibility = selectedVisibility === 'all' || material.visibility === selectedVisibility;
    return matchesSearch && matchesVisibility;
  });

  // Pagination
  const totalPages = Math.ceil(filteredMaterials.length / itemsPerPage);
  const paginatedMaterials = filteredMaterials.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedVisibility]);

  const handleEdit = (material) => {
    setIsEditing(true);
    setSelectedMaterial(material);
    setFormData({
      title: material.title,
      type: material.type,
      course: material.course,
      yearSemester: material.yearSemester,
      session: material.session,
      description: material.description,
      file: material.file,
      visibility: material.visibility,
      publishDate: material.publishDate
    });
    setActiveTab("upload"); // Switch to upload tab when editing
  };

  const handleView = (material) => {
    setIsViewing(true);
    setSelectedMaterial(material);
  };

  const handleUpdateMaterial = async (e) => {
    e.preventDefault();
    try {
      const updatedMaterials = materials.map(material => 
        material.id === selectedMaterial.id ? { ...formData, id: material.id, uploadDate: material.uploadDate } : material
      );
      setMaterials(updatedMaterials);
      localStorage.setItem('materials', JSON.stringify(updatedMaterials));
      setIsEditing(false);
      setSelectedMaterial(null);
      setFormData({
        title: "",
        type: "",
        course: "",
        yearSemester: "",
        session: "",
        description: "",
        file: null,
        visibility: "all",
        publishDate: ""
      });
      setActiveTab("manage"); // Switch back to manage tab after update
      alert('Material updated successfully!');
    } catch (error) {
      console.error('Error updating material:', error);
      alert('Failed to update material. Please try again.');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setSelectedMaterial(null);
    setFormData({
      title: "",
      type: "",
      course: "",
      yearSemester: "",
      session: "",
      description: "",
      file: null,
      visibility: "all",
      publishDate: ""
    });
    setActiveTab("manage");
  };

  const handleCloseView = () => {
    setIsViewing(false);
    setSelectedMaterial(null);
  };

  return (
    <div className="space-y-6">
      <h1
        className="text-3xl font-extrabold tracking-tight"
        style={{ color: "#800000" }}
      >
        Upload E-Learning Material
      </h1>
      <p className="text-muted-foreground">
        Upload and manage e-learning materials for students.
      </p>

      <Tabs
        defaultValue="upload"
        value={activeTab}
        onValueChange={setActiveTab}
        className="rounded-lg shadow-lg"
      >
        <TabsList
          className="mb-4"
          style={{
            background: "#fff",
            borderRadius: "8px",
            boxShadow: "0 2px 8px #80000022",
          }}
        >
          <TabsTrigger
            value="upload"
            style={{
              color: activeTab === "upload" ? "#fff" : "#800000",
              background: activeTab === "upload" ? "#800000" : "#fff",
              border: "1px solid #800000",
              borderRadius: "6px",
              marginRight: "8px",
            }}
          >
            {isEditing ? "Edit Material" : "Upload Material"}
          </TabsTrigger>
          <TabsTrigger
            value="manage"
            style={{
              color: activeTab === "manage" ? "#fff" : "#800000",
              background: activeTab === "manage" ? "#800000" : "#fff",
              border: "1px solid #800000",
              borderRadius: "6px",
            }}
          >
            Manage Uploads
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload">
          <Card
            className="shadow-lg"
            style={{
              borderRadius: "12px",
              background: "#fff",
              boxShadow: "0 4px 24px #80000033" // maroon shadow, white bg
            }}
          >
            <CardHeader>
              <CardTitle style={{ color: "#800000" }}>
                {isEditing ? "Edit Material" : "Upload E-Learning Material"}
              </CardTitle>
              <CardDescription>
                {isEditing
                  ? "Edit the selected learning material"
                  : "Provide learning materials for your courses"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6" style={{ background: "#fff", borderRadius: "12px" }}>
              <form onSubmit={isEditing ? handleUpdateMaterial : handleUpload}>
                {/* Row 1: Title & Type */}
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="title" style={{ color: "#800000" }}>
                      Material Title
                    </Label>
                    <Input
                      id="title"
                      placeholder="Enter title of the learning material"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      style={{
                        borderColor: "#fff7fa",
                        background: "#fff0f4",
                        boxShadow: "0 1px 4px #80000022",
                        color: "#800000",
                        outline: "none",
                      }}
                      onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                      onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="type" style={{ color: "#800000" }}>
                      Material Type
                    </Label>
                    <Input
                      id="type"
                      placeholder="Enter material type"
                      value={formData.type}
                      onChange={handleInputChange}
                      required
                      style={{
                        borderColor: "#fff7fa",
                        background: "#fff0f4",
                        boxShadow: "0 1px 4px #80000022",
                        color: "#800000",
                        outline: "none",
                      }}
                      onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                      onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                    />
                  </div>
                </div>

                {/* Row 2: Course, Year & Semester, Session */}
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="course" style={{ color: "#800000" }}>
                      Course
                    </Label>
                    <Select
                      value={formData.course}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, course: value }))
                      }
                    >
                      <SelectTrigger
                        id="course"
                        style={{
                          borderColor: "#fff7fa",
                          background: "#fff0f4",
                          color: "#800000",
                          boxShadow: "0 1px 4px #80000022",
                          outline: "none",
                        }}
                        onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                        onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                      >
                        <SelectValue placeholder="Select course" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dbms">Database Management Systems</SelectItem>
                        <SelectItem value="webdev">Web Development</SelectItem>
                        <SelectItem value="dsa">Data Structures and Algorithms</SelectItem>
                        <SelectItem value="os">Operating Systems</SelectItem>
                        <SelectItem value="cn">Computer Networks</SelectItem>
                        <SelectItem value="se">Software Engineering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="yearSemester" style={{ color: "#800000" }}>
                      Year & Semester
                    </Label>
                    <Select
                      value={formData.yearSemester}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, yearSemester: value }))
                      }
                    >
                      <SelectTrigger
                        id="yearSemester"
                        style={{
                          borderColor: "#fff7fa",
                          background: "#fff0f4",
                          color: "#800000",
                          boxShadow: "0 1px 4px #80000022",
                          outline: "none",
                        }}
                        onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                        onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                      >
                        <SelectValue placeholder="Select year and semester" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="year1sem1">Year 1 Semester 1</SelectItem>
                        <SelectItem value="year1sem2">Year 1 Semester 2</SelectItem>
                        <SelectItem value="year2sem3">Year 2 Semester 3</SelectItem>
                        <SelectItem value="year2sem4">Year 2 Semester 4</SelectItem>
                        <SelectItem value="year3sem5">Year 3 Semester 5</SelectItem>
                        <SelectItem value="year3sem6">Year 3 Semester 6</SelectItem>
                        <SelectItem value="year4sem7">Year 4 Semester 7</SelectItem>
                        <SelectItem value="year4sem8">Year 4 Semester 8</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="session" style={{ color: "#800000" }}>
                      Session
                    </Label>
                    <Select
                      value={formData.session || ""}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, session: value }))
                      }
                    >
                      <SelectTrigger
                        id="session"
                        style={{
                          borderColor: "#fff7fa",
                          background: "#fff0f4",
                          color: "#800000",
                          boxShadow: "0 1px 4px #80000022",
                          outline: "none",
                        }}
                        onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                        onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                      >
                        <SelectValue placeholder="Select session" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="25-26">25-26</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Row 3: Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" style={{ color: "#800000" }}>
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Provide a description of the material..."
                    rows={3}
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    style={{
                      borderColor: "#fff7fa",
                      background: "#fff0f4",
                      color: "#800000",
                      boxShadow: "0 1px 4px #80000022",
                      outline: "none",
                    }}
                    onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                    onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                  />
                </div>

                {/* Row 4: File Upload */}
                <div className="space-y-2">
                  <Label htmlFor="file" style={{ color: "#800000" }}>
                    Upload File
                  </Label>
                  <Input
                    id="file"
                    type="file"
                    onChange={handleFileChange}
                    required
                    style={{
                      borderColor: "#fff7fa",
                      background: "#fff0f4",
                      color: "#800000",
                      boxShadow: "0 1px 4px #80000022",
                      outline: "none",
                    }}
                    onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                    onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                  />
                  <p className="text-xs" style={{ color: "#800000" }}>
                    Accepted formats: PDF, PPTX, DOCX, ZIP, MP4 (max 50MB)
                  </p>
                </div>

                {/* Row 5: Visibility */}
                <div
                  className="p-4 rounded-lg space-y-2"
                  style={{
                    background: "#fff6fa",
                    border: "1px solid #ffe0eb",
                  }}
                >
                  <h3 className="text-sm font-bold" style={{ color: "#800000" }}>
                    Visibility Settings
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="visible-all"
                        name="visibility"
                        checked={formData.visibility === "all"}
                        onChange={handleVisibilityChange}
                        style={{ accentColor: "#800000" }}
                      />
                      <Label
                        htmlFor="visible-all"
                        className="text-sm font-normal"
                        style={{ color: "#800000" }}
                      >
                        Visible to All Students
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="visible-scheduled"
                        name="visibility"
                        checked={formData.visibility === "scheduled"}
                        onChange={handleVisibilityChange}
                        style={{ accentColor: "#800000" }}
                      />
                      <Label
                        htmlFor="visible-scheduled"
                        className="text-sm font-normal"
                        style={{ color: "#800000" }}
                      >
                        Schedule Visibility
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="visible-public"
                        name="visibility"
                        checked={formData.visibility === "public"}
                        onChange={handleVisibilityChange}
                        style={{ accentColor: "#800000" }}
                      />
                      <Label
                        htmlFor="visible-public"
                        className="text-sm font-normal"
                        style={{ color: "#800000" }}
                      >
                        Private (Only Visible to Me)
                      </Label>
                    </div>
                  </div>
                  <div className="mt-2">
                    <Input
                      type="datetime-local"
                      placeholder="Select publish date and time"
                      value={formData.publishDate}
                      onChange={handleInputChange}
                      id="publishDate"
                      disabled={formData.visibility !== "scheduled"}
                      style={{
                        borderColor: "#fff7fa",
                        background: "#fff0f4",
                        color: "#800000",
                        boxShadow: "0 1px 4px #80000022",
                        outline: "none",
                      }}
                      onFocus={e => (e.target.style.boxShadow = "0 0 0 2px #80000044")}
                      onBlur={e => (e.target.style.boxShadow = "0 1px 4px #80000022")}
                    />
                  </div>
                </div>

                {/* Row 6: Actions */}
                <div className="flex justify-end space-x-2 mt-4">
                  {isEditing && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancelEdit}
                      style={{
                        borderColor: "#800000",
                        color: "#800000",
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                  <Button
                    type="submit"
                    style={{
                      background: "#800000",
                      color: "#fff",
                      fontWeight: "bold",
                      borderRadius: "6px",
                    }}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    {isEditing ? "Update Material" : "Upload Material"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manage">
          <Card
            className="shadow-lg"
            style={{
              borderRadius: "12px",
              background: "#fff",
              boxShadow: "0 4px 24px #80000033" // maroon shadow, white bg
            }}
          >
            <CardHeader>
              <CardTitle style={{ color: "#800000" }}>
                Manage E-Learning Materials
              </CardTitle>
              <CardDescription>
                View and manage your uploaded materials
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4" style={{ background: "#fff", borderRadius: "12px" }}>
              <div className="flex items-center space-x-2">
                <div className="grid flex-1">
                  <Label htmlFor="materialSearch" className="sr-only">
                    Search materials
                  </Label>
                  <Input
                    id="materialSearch"
                    placeholder="Search by title or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      borderColor: "#800000",
                      background: "#fff8f8",
                      color: "#800000",
                    }}
                  />
                </div>
                {/* Remove course dropdown here if not needed */}
                <Select
                  value={selectedVisibility}
                  onValueChange={setSelectedVisibility}
                >
                  <SelectTrigger
                    className="w-[180px]"
                    style={{
                      borderColor: "#800000",
                      background: "#fff8f8",
                      color: "#800000",
                    }}
                  >
                    <SelectValue placeholder="All Visibility" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="public">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead style={{ color: "#800000" }}>Name</TableHead>
                    <TableHead style={{ color: "#800000" }}>Course</TableHead>
                    <TableHead style={{ color: "#800000" }}>Description</TableHead>
                    <TableHead style={{ color: "#800000" }}>Visibility</TableHead>
                    <TableHead style={{ color: "#800000" }}>Date</TableHead>
                    <TableHead className="text-right" style={{ color: "#800000" }}>
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedMaterials.map((material) => (
                    <TableRow key={material.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                          {material.title}
                        </div>
                      </TableCell>
                      <TableCell>{material.course}</TableCell>
                      <TableCell>{material.description}</TableCell>
                      <TableCell>
                        {material.visibility === 'all' && (
                          <Badge style={{ backgroundColor: '#0074D9', color: '#fff' }}>
                            Public
                          </Badge>
                        )}
                        {material.visibility === 'scheduled' && (
                          <Badge style={{ backgroundColor: '#2ECC40', color: '#fff' }}>
                            Scheduled
                          </Badge>
                        )}
                        {material.visibility === 'public' && (
                          <Badge style={{ backgroundColor: '#FF4136', color: '#fff' }}>
                            Private
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{new Date(material.uploadDate).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            style={{ borderColor: "#800000", color: "#800000" }}
                            onClick={() => handleEdit(material)}
                          >
                            Edit
                          </Button>
                          <Button 
                            variant="default" 
                            size="sm" 
                            style={{ backgroundColor: "#800000" }}
                            onClick={() => handleView(material)}
                          >
                            View
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex justify-between items-center">
                <div className="text-sm" style={{ color: "#800000" }}>
                  Showing {(paginatedMaterials.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1)}
                  -
                  {(currentPage - 1) * itemsPerPage + paginatedMaterials.length}
                  {" "}of {filteredMaterials.length} materials
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    style={{
                      borderColor: "#800000",
                      color: "#800000",
                    }}
                  >
                    Previous
                  </Button>
                  <span className="text-sm" style={{ color: "#800000" }}>
                    {filteredMaterials.length === 0
                      ? "0/0"
                      : `${currentPage}/${totalPages === 0 ? 1 : totalPages}`}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages || totalPages === 0}
                    style={{
                      borderColor: "#800000",
                      color: "#800000",
                    }}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {isViewing && selectedMaterial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div
            className="bg-white rounded-lg p-6 max-w-2xl w-full shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#800000" }}>
              {selectedMaterial.title}
            </h2>
            <div className="space-y-4">
              <p>
                <strong style={{ color: "#800000" }}>Type:</strong> {selectedMaterial.type}
              </p>
              <p>
                <strong style={{ color: "#800000" }}>Course:</strong> {selectedMaterial.course}
              </p>
              <p>
                <strong style={{ color: "#800000" }}>Description:</strong> {selectedMaterial.description}
              </p>
              <p>
                <strong style={{ color: "#800000" }}>Upload Date:</strong>{" "}
                {new Date(selectedMaterial.uploadDate).toLocaleDateString()}
              </p>
              <p>
                <strong style={{ color: "#800000" }}>Visibility:</strong> {selectedMaterial.visibility}
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                onClick={handleCloseView}
                style={{
                  background: "#800000",
                  color: "#fff",
                  fontWeight: "bold",
                  borderRadius: "6px",
                }}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Coodinatormaterial;
