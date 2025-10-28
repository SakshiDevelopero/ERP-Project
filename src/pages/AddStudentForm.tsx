import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/BasicUI";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Input } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { DatePicker } from "@/components/ui/picker";
import { toast } from "sonner";
import { 
  User, Save, Upload, CheckCircle, AlertCircle,
  GraduationCap, FileText, Phone, Mail, MapPin,
  Calendar, Building, CreditCard, BookOpen 
} from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TableCell } from "@/components/ui/table";
import { initialStates } from "../admin/Masters/Personaldetail/state";
import { initialCities } from "../admin/Masters/Personaldetail/city";
import { initialGenders } from "../admin/Masters/Personaldetail/gender";
import { initialMotherTongues } from "../admin/Masters/Personaldetail/mothertongue";
import { initialReligions } from "../admin/Masters/Personaldetail/religion";
import { initialCategories } from "../admin/Masters/Personaldetail/category";
import { initialTalukas } from "../admin/Masters/Personaldetail/taluka";
import { initialDistricts } from "../admin/Masters/Personaldetail/district";

// Define types for form data
interface StudentFormData {
  // Allotment Details  
  capRound: string; // Add this if it's missing in your interface
  admissionType: string;
  applicationId: string;
  stateMeritNo: string;
  generalMeritNo: string;

  // Personal Details
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  fathersName: string;
  mothersName: string;
  dateOfBirth: Date | null;
  birthPlace: string;
  bloodGroup: string;
  fatherOccupation: string;
  childNo: string;
  yourNo?: string;
  annualIncome: string;
  motherTongue: string;
  religion: string;
  category: string;
  nationality: string;
  domicile: string;
  caste: string;

  // Contact Details
  email: string;
  personalEmail: string;
  phone: string;
  alternatePhone: string;
  parentPhone: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
  emergencyContactName2: string;
  emergencyContactPhone2: string;
  emergencyContactRelation2: string;

  // Address Information
  presentAddress: {
    line1: string;
    line2: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    taluka: string;
  };
  permanentAddress: {
    line1: string;
    line2: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    taluka: string;
  };

  // Academic Details
  branch: string;
  semester: string;
  division: string;
  rollNumber: string;
  batch: string;
  admissionDate: Date | null;
  yearOfPassing: string;
  previousInstituteName: string;
  previousQualification: string;
  previousScore: string;
  
  // Document Details
  aadharNumber: string;
  panNumber: string;
  passportNumber: string;

  // Account Details
  accountName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  bankBranch: string; // Renamed from 'branch' to 'bankBranch'

  // Other Details
  hostelRequired: boolean;
  transportRequired: boolean;
  scholarshipRequired: boolean;
  scholarshipType: string;
  isHandicapped: boolean;
  handicappedCategory: string;

  // Photo
  photoUrl: string;
}

// Define constants for select options
const semesters = ["1", "2", "3", "4", "5", "6", "7", "8"];
const divisions = ["A", "B", "C", "D", "E"];
const batches = ["2020-2024", "2021-2025", "2022-2026", "2023-2027"];
const capRounds = ["1", "2", "3", "Spot Round", "Institute Level"];
const admissionTypes = ["CAP", "Management Quota", "Institute Level", "J&K Quota", "NRI", "Foreign National"];

const districts = {
  "Maharashtra": ["Mumbai City", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Solapur"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Bhavnagar"],
  "Karnataka": ["Bangalore Urban", "Mysore", "Belgaum", "Gulbarga", "Dakshina Kannada"],
  // Add more states and districts as needed
};

const AddStudent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're in edit mode based on location state
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState<number | null>(null);
  
  // State for form data
  const [formData, setFormData] = useState<StudentFormData>({
    // Initialize with empty values
    capRound: '',
    admissionType: '',
    applicationId: '',
    stateMeritNo: '',
    generalMeritNo: '',

    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    fathersName: '',
    mothersName: '',
    dateOfBirth: null,
    birthPlace: '',
    bloodGroup: '',
    fatherOccupation: '',
    childNo: '',
    yourNo: '',
    annualIncome: '',
    motherTongue: '',
    religion: '',
    category: '',
    nationality: 'Indian',
    domicile: '',
    caste: '',

    email: '',
    personalEmail: '',
    phone: '',
    alternatePhone: '',
    parentPhone: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    emergencyContactName2: '',
    emergencyContactPhone2: '',
    emergencyContactRelation2: '',

    presentAddress: {
      line1: '',
      line2: '',
      city: '',
      district: '',
      state: '',
      pincode: '',
      taluka: '',
    },
    permanentAddress: {
      line1: '',
      line2: '',
      city: '',
      district: '',
      state: '',
      pincode: '',
      taluka: '',
    },

    branch: '',
    semester: '',
    division: '',
    rollNumber: '',
    batch: '',
    admissionDate: null,
    yearOfPassing: '',
    previousInstituteName: '',
    previousQualification: '',
    previousScore: '',
    
    aadharNumber: '',
    panNumber: '',
    passportNumber: '',

    accountName: '',
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    bankBranch: '', // Renamed from 'branch' to 'bankBranch'

    hostelRequired: false,
    transportRequired: false,
    scholarshipRequired: false,
    scholarshipType: '',
    isHandicapped: false,
    handicappedCategory: '',

    photoUrl: '',
  });

  // Active tab state
  const [activeTab, setActiveTab] = useState('allotment');
  
  // Profile completion percentage
  const [completion, setCompletion] = useState(0);
  
  // Photo upload state
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  
  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Same as present address checkbox
  const [sameAsPresent, setSameAsPresent] = useState(false);

  // Add these state variables below the other state declarations
  const [confirmDetails, setConfirmDetails] = useState(false);
  const [confirmConsent, setConfirmConsent] = useState(false);
  const [showValidationError, setShowValidationError] = useState(false);

  // Define tab order for navigation
  const tabOrder = [
    'allotment',
    'personal',
    'contact',
    'address',
    'academic',
    'documents',
    'banking',
    'other'
  ];

  // Navigation functions
  const goToNextTab = () => {
    const currentIndex = tabOrder.indexOf(activeTab);
    if (currentIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentIndex + 1]);
    }
  };

  const goToPreviousTab = () => {
    const currentIndex = tabOrder.indexOf(activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabOrder[currentIndex - 1]);
    }
  };

  // Effect to check for edit mode and load student data
  useEffect(() => {
    // Check if we have student data in location state (from navigation)
    const editData = location.state?.studentData;
    
    // If not in navigation, check localStorage
    const storedEditData = localStorage.getItem('editingStudent');
    const parsedStoredData = storedEditData ? JSON.parse(storedEditData) : null;
    
    const studentToEdit = editData || parsedStoredData;
    
    if (studentToEdit) {
      console.log("Loading student for edit:", studentToEdit);
      setIsEditMode(true);
      setEditingStudentId(studentToEdit.id);
      
      // For date of birth, create a date object if available
      let dateOfBirth = null;
      if (studentToEdit.dateOfBirth) {
        try {
          dateOfBirth = new Date(studentToEdit.dateOfBirth);
          // Check if date is valid
          if (isNaN(dateOfBirth.getTime())) {
            dateOfBirth = null;
          }
        } catch (e) {
          console.error("Error parsing date:", e);
          dateOfBirth = null;
        }
      }
      
      // Populate form with student data
      setFormData(prev => ({
        ...prev,
        firstName: studentToEdit.name?.split(' ')[0] || '',
        middleName: studentToEdit.name?.split(' ').length > 2 ? 
          studentToEdit.name?.split(' ')[1] : '',
        lastName: studentToEdit.name?.split(' ').slice(-1)[0] || '',
        gender: studentToEdit.gender || "male",
        dateOfBirth: dateOfBirth,
        branch: studentToEdit.branchName || '',
        semester: studentToEdit.semester?.toString() || '',
        email: studentToEdit.email || '',
        phone: studentToEdit.phone || '',
        // Make sure status is preserved if available
        status: studentToEdit.status || 'active',
      }));
      
      // Update page title and completion percentage
      document.title = "Edit Student";
      calculateCompletion();
    }
    
    // Clean up localStorage after we've loaded the data
    return () => {
      localStorage.removeItem('editingStudent');
    };
  }, [location]);

  // Format Aadhar number on input
  const formatAadharNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 12);
    let formatted = '';
    for (let i = 0; i < digits.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += '-';
      }
      formatted += digits[i];
    }
    return formatted;
  };

  // Handle input change
  const handleInputChange = (section: string, field: string, value: any) => {
    if (section === 'root') {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    }
    
    // Update completion percentage
    calculateCompletion();
  };

  // Handle address checkbox
  const handleSameAsPresent = (checked: boolean) => {
    setSameAsPresent(checked);
    if (checked) {
      setFormData(prev => ({
        ...prev,
        permanentAddress: { ...prev.presentAddress }
      }));
    }
  };

  // Calculate form completion
  const calculateCompletion = () => {
    // This is a simplified calculation - you would want to improve this
    const totalFields = Object.keys(formData).length;
    const filledFields = Object.entries(formData).filter(([_, value]) => {
      if (typeof value === 'object' && value !== null) {
        return Object.values(value).some(v => v !== '');
      }
      return value !== '' && value !== null;
    }).length;
    
    const percentage = Math.floor((filledFields / totalFields) * 100);
    setCompletion(percentage);
  };

  // Handle photo upload
  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size and type
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Photo must be less than 2MB");
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload a valid image file");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoPreview(reader.result as string);
        setFormData(prev => ({
          ...prev,
          photoUrl: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Form submission handler - updated to handle both create and update
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if both confirmations are checked
    if (!confirmDetails || !confirmConsent) {
      setShowValidationError(true);
      // Scroll to the bottom where checkboxes are located
      window.scrollTo(0, document.body.scrollHeight);
      toast.error("Please confirm both acknowledgements before submitting");
      return;
    }
    
    setIsSubmitting(true);
    setShowValidationError(false);
    
    try {
      // Validation logic remains the same
      const requiredFields = [
        'firstName', 'lastName', 'gender', 'dateOfBirth',
        'email', 'phone', 'branch', 'semester'
      ];
      
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        toast.error(`Please fill all required fields: ${missingFields.join(', ')}`);
        setIsSubmitting(false);
        return;
      }
      
      // Create the student object with all necessary fields
      const studentData = {
        id: isEditMode ? editingStudentId : Date.now(),
        rollNo: formData.rollNumber || `S${Math.floor(Math.random() * 10000)}`,
        name: `${formData.firstName} ${formData.middleName ? formData.middleName + ' ' : ''}${formData.lastName}`,
        branchName: formData.branch,
        semester: parseInt(formData.semester) || 1,
        email: formData.email,
        phone: formData.phone,
        status: "active",
        gender: formData.gender || "male",
        dateOfBirth: formData.dateOfBirth ? formData.dateOfBirth.toISOString() : null,
      };
      
      // Get existing students from localStorage
      const existingStudents = JSON.parse(localStorage.getItem('students') || '[]');
      
      if (isEditMode) {
        // If editing, update the existing student
        const updatedStudents = existingStudents.map((student: any) => 
          student.id === editingStudentId ? studentData : student
        );
        localStorage.setItem('students', JSON.stringify(updatedStudents));
        toast.success("Student updated successfully!");
      } else {
        // If creating, add new student
        existingStudents.push(studentData);
        localStorage.setItem('students', JSON.stringify(existingStudents));
        toast.success("Student added successfully!");
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate back to student list
      navigate("/admin/masters/student");
    } catch (error) {
      toast.error(isEditMode ? "Failed to update student." : "Failed to add student.");
      console.error("Error with student:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between w-full">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-[#800000]">{isEditMode ? 'Edit Student' : 'Add New Student'}</h1>
          <p className="text-muted-foreground text-base mt-1">{isEditMode ? "Update the student's information" : 'Complete all details to add a new student to the system'}</p>
          {/* Progress bar below heading */}
          <div className="flex items-center gap-2 mt-2 mb-2">
            <div className="h-3 w-40 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#800000] transition-all duration-500" style={{ width: `${completion}%` }} />
            </div>
            <span className="text-sm font-medium text-[#800000]">{completion}%</span>
          </div>
        </div>
        <div className="md:ml-8 flex-shrink-0 flex flex-col items-center justify-start md:justify-end mt-0">
          {photoPreview ? (
            <div className="relative w-[132px] h-[170px] rounded-md overflow-hidden border-2 border-primary aspect-[132/170]">
              <img src={photoPreview} alt="Student" className="h-full w-full object-cover" />
              <label htmlFor="photo-upload" className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                <Upload className="h-8 w-8 text-white" />
                <input 
                  id="photo-upload" 
                  type="file" 
                  className="sr-only" 
                  onChange={handlePhotoUpload}
                  accept="image/*"
                />
              </label>
            </div>
          ) : (
            <label className="w-[132px] h-[170px] rounded-md border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-primary transition-colors aspect-[132/170]">
              <div className="flex flex-col items-center justify-center">
                <User className="h-8 w-8 text-gray-400" />
                <span className="text-xs text-gray-500 mt-1">Upload Photo</span>
                <span className="text-xs text-gray-500">Passport Size</span>
              </div>
              <input 
                type="file" 
                className="sr-only" 
                onChange={handlePhotoUpload}
                accept="image/*"
              />
            </label>
          )}
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <ScrollArea className="w-full">
              <TabsList className="w-full border-b px-0 mb-4 flex justify-between">
                <TabsTrigger value="allotment" className="flex items-center gap-2 flex-1">
                  <FileText className="h-4 w-4" />
                  <span>Admission</span>
                </TabsTrigger>
                <TabsTrigger value="personal" className="flex items-center gap-2 flex-1">
                  <User className="h-4 w-4" />
                  <span>Personal</span>
                </TabsTrigger>
                <TabsTrigger value="contact" className="flex items-center gap-2 flex-1">
                  <Phone className="h-4 w-4" />
                  <span>Contact</span>
                </TabsTrigger>
                <TabsTrigger value="address" className="flex items-center gap-2 flex-1">
                  <MapPin className="h-4 w-4" />
                  <span>Address</span>
                </TabsTrigger>
                <TabsTrigger value="academic" className="flex items-center gap-2 flex-1">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic</span>
                </TabsTrigger>
                <TabsTrigger value="documents" className="flex items-center gap-2 flex-1">
                  <FileText className="h-4 w-4" />
                  <span>Documents</span>
                </TabsTrigger>
                <TabsTrigger value="banking" className="flex items-center gap-2 flex-1">
                  <CreditCard className="h-4 w-4" />
                  <span>Banking</span>
                </TabsTrigger>
                <TabsTrigger value="other" className="flex items-center gap-2 flex-1">
                  <BookOpen className="h-4 w-4" />
                  <span>Other</span>
                </TabsTrigger>
              </TabsList>
            </ScrollArea>

            {/* Admission/Allotment Details */}
            <TabsContent value="allotment">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Admission Details</CardTitle>
                  </div>
                  <CardDescription>Enter the student's admission information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="capRound">CAP Round <span className="text-red-500">*</span></Label>
                      <Select 
                        value={formData.capRound} 
                        onValueChange={(value) => handleInputChange('root', 'capRound', value)}
                      >
                        <SelectTrigger id="capRound" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select CAP Round" />
                        </SelectTrigger>
                        <SelectContent>
                          {capRounds.map((round) => (
                            <SelectItem key={round} value={round}>{round}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="admissionType">Admission Type <span className="text-red-500">*</span></Label>
                      <Select 
                        value={formData.admissionType} 
                        onValueChange={(value) => handleInputChange('root', 'admissionType', value)}
                      >
                        <SelectTrigger id="admissionType" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Admission Type" />
                        </SelectTrigger>
                        <SelectContent>
                          {admissionTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="applicationId">Application ID <span className="text-red-500">*</span></Label>
                      <Input
                        id="applicationId"
                        placeholder="Enter Application ID"
                        value={formData.applicationId}
                        onChange={(e) => handleInputChange('root', 'applicationId', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="stateMeritNo">State Merit Number <span className="text-red-500">*</span></Label>
                      <Input
                        id="stateMeritNo"
                        placeholder="Enter State Merit Number"
                        value={formData.stateMeritNo}
                        onChange={(e) => handleInputChange('root', 'stateMeritNo', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="generalMeritNo">General Merit Number <span className="text-red-500">*</span></Label>
                      <Input
                        id="generalMeritNo"
                        placeholder="Enter General Merit Number"
                        value={formData.generalMeritNo}
                        onChange={(e) => handleInputChange('root', 'generalMeritNo', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="admissionDate">Admission Date <span className="text-red-500">*</span></Label>
                      <DatePicker
                        selected={formData.admissionDate}
                        onSelect={(date) => handleInputChange('root', 'admissionDate', date)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous: {tabOrder.indexOf(activeTab) > 0 ? 
                        tabOrder[tabOrder.indexOf(activeTab) - 1].charAt(0).toUpperCase() + 
                        tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1) : ''}
                    </Button>
                    
                    {activeTab !== tabOrder[tabOrder.length - 1] && (
                      <Button
                        type="button"
                        onClick={goToNextTab}
                        className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center ml-auto"
                      >
                        Next: {tabOrder.indexOf(activeTab) < tabOrder.length - 1 ? 
                          tabOrder[tabOrder.indexOf(activeTab) + 1].charAt(0).toUpperCase() + 
                          tabOrder[tabOrder.indexOf(activeTab) + 1].slice(1) : ''}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                          <path d="m9 18 6-6-6-6"/>
                        </svg>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Personal Details */}
            <TabsContent value="personal">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Personal Details</CardTitle>
                  </div>
                  <CardDescription>Enter the student's personal information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-4 flex items-start">
                    <AlertCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-800">Basic Information</p>
                      <p className="text-xs text-red-700">Fields marked with an asterisk (*) are required</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" >
                        First Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('root', 'firstName', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="middleName">Middle Name <span className="text-red-500">*</span></Label>
                      <Input
                        id="middleName"
                        placeholder="Middle Name"
                        value={formData.middleName}
                        onChange={(e) => handleInputChange('root', 'middleName', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="lastName" >
                        Last Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('root', 'lastName', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 ">
                    <Label htmlFor="gender" >
                      Gender <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => handleInputChange('root', 'gender', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        {initialGenders.filter(g => g.status === 'active').map(gender => (
                          <SelectItem key={gender.printName} value={gender.printName}>{gender.printName}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                      <Label htmlFor="bloodGroup">Blood Group</Label>
                      <Select 
                        value={formData.bloodGroup} 
                        onValueChange={(value) => handleInputChange('root', 'bloodGroup', value)}
                      >
                        <SelectTrigger id="bloodGroup" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Blood Group" />
                        </SelectTrigger>
                        <SelectContent>
                          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
                            <SelectItem key={group} value={group}>{group}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth" className="flex items-center gap-1 font-medium">
                        Date of Birth <span className="text-red-500">*</span>
                      </Label>
                      <DatePicker
                        selected={formData.dateOfBirth}
                        onSelect={(date) => handleInputChange('root', 'dateOfBirth', date)}
                        className="focus-visible:ring-1 w-full"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="birthPlace">Birth Place <span className="text-red-500">*</span></Label>
                      <Input
                        id="birthPlace"
                        placeholder="Place of Birth"
                        value={formData.birthPlace}
                        onChange={(e) => handleInputChange('root', 'birthPlace', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="nationality">Nationality <span className="text-red-500">*</span></Label>
                      <Select
                        value={formData.nationality}
                        onValueChange={(value) => handleInputChange('root', 'nationality', value)}
                      >
                        <SelectTrigger id="nationality" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Nationality" />
                        </SelectTrigger>
                        <SelectContent>
                          {["Indian", "Afghan", "Australian", "Bangladeshi", "British", "Canadian", "Chinese", "American", "Other"].map(n => (
                            <SelectItem key={n} value={n}>{n}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="religion">Religion <span className="text-red-500">*</span></Label>
                      <Select
                        value={formData.religion}
                        onValueChange={(value) => handleInputChange('root', 'religion', value)}
                      >
                        <SelectTrigger id="religion" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Religion" />
                        </SelectTrigger>
                        <SelectContent>
                          {initialReligions.filter(r => r.status === "active").map(r => (
                            <SelectItem key={r.printName} value={r.printName}>{r.printName}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category <span className="text-red-500">*</span></Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => handleInputChange('root', 'category', value)}
                      >
                        <SelectTrigger id="category" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          {initialCategories.filter(c => c.status === "active").map(c => (
                            <SelectItem key={c.printName} value={c.printName}>{c.printName}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="caste">Caste <span className="text-red-500">*</span></Label>
                      <Input
                        id="caste"
                        placeholder="Enter Caste"
                        value={formData.caste}
                        onChange={(e) => handleInputChange('root', 'caste', e.target.value)}
                        className="focus-visible:ring-1 w-full"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="motherTongue" className="font-medium">Mother Tongue <span className="text-red-500">*</span></Label>
                      <Select
                        value={formData.motherTongue}
                        onValueChange={(value) => handleInputChange('root', 'motherTongue', value)}
                      >
                        <SelectTrigger id="motherTongue" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Mother Tongue" />
                        </SelectTrigger>
                        <SelectContent>
                          {initialMotherTongues.filter(mt => mt.status === "active").map(mt => (
                            <SelectItem key={mt.printName} value={mt.printName}>{mt.printName}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator className="my-6" />
                  
                  <div className="space-y-4">
                    <h3 className="text-base font-medium flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Family Information
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="fathersName">Father's Name</Label>
                        <Input
                          id="fathersName"
                          placeholder="Father's Name"
                          value={formData.fathersName}
                          onChange={(e) => handleInputChange('root', 'fathersName', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="mothersName">Mother's Name</Label>
                        <Input
                          id="mothersName"
                          placeholder="Mother's Name"
                          value={formData.mothersName}
                          onChange={(e) => handleInputChange('root', 'mothersName', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="fatherOccupation">Father's Occupation</Label>
                        <Input
                          id="fatherOccupation"
                          placeholder="Father's Occupation"
                          value={formData.fatherOccupation}
                          onChange={(e) => handleInputChange('root', 'fatherOccupation', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="annualIncome">Annual Family Income</Label>
                        <Input
                          id="annualIncome"
                          placeholder="Annual Income"
                          value={formData.annualIncome}
                          onChange={(e) => handleInputChange('root', 'annualIncome', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="childNo">No of Child</Label>
                        <Select
                          value={formData.childNo}
                          onValueChange={(value) => handleInputChange('root', 'childNo', value)}
                        >
                          <SelectTrigger id="childNo" className="focus-visible:ring-1 w-full">
                            <SelectValue placeholder="Select No of Child" />
                          </SelectTrigger>
                          <SelectContent>
                            {["1", "2", "3", "4", "5", "6", "Other"].map((num) => (
                              <SelectItem key={num} value={num}>{num}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="yourNo">Your No.</Label>
                        <Input
                          id="yourNo"
                          placeholder="e.g. 1 for eldest, 2 for second, etc."
                          value={formData.yourNo || ''}
                          onChange={(e) => handleInputChange('root', 'yourNo', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="domicile">Domicile <span className="text-red-500">*</span></Label>
                        <Input
                          id="domicile"
                          placeholder="Domicile State/Certificate No."
                          value={formData.domicile}
                          onChange={(e) => handleInputChange('root', 'domicile', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={goToNextTab}
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center ml-auto"
                    >
                      Next: Contact
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contact Details */}
            <TabsContent value="contact">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Contact Information</CardTitle>
                  </div>
                  <CardDescription>Enter the student's contact details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-muted/30 rounded-md">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-1 font-medium">
                        Official Email <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="official.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('root', 'email', e.target.value)}
                          className="pl-10 focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="personalEmail">Alternate Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="personalEmail"
                          type="email"
                          placeholder="alternate.email@example.com"
                          value={formData.personalEmail}
                          onChange={(e) => handleInputChange('root', 'personalEmail', e.target.value)}
                          className="pl-10 focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-muted/30 rounded-md mt-0">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-1 font-medium">
                        Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('root', 'phone', e.target.value)}
                          className="pl-10 focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="alternatePhone">Alternate Phone</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="alternatePhone"
                          placeholder="Alternate Phone Number"
                          value={formData.alternatePhone}
                          onChange={(e) => handleInputChange('root', 'alternatePhone', e.target.value)}
                          className="pl-10 focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="space-y-4">
                    <h3 className="text-base font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Emergency Contact Information
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactName">Emergency Contact Name <span className='text-red-500'>*</span></Label>
                        <div className="relative">
                          <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="emergencyContactName"
                            placeholder="Emergency Contact Name"
                            value={formData.emergencyContactName}
                            onChange={(e) => handleInputChange('root', 'emergencyContactName', e.target.value)}
                            className="pl-10 focus-visible:ring-1 w-full"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactPhone">Emergency Contact Phone <span className='text-red-500'>*</span></Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="emergencyContactPhone"
                            placeholder="Emergency Contact Phone"
                            value={formData.emergencyContactPhone}
                            onChange={(e) => handleInputChange('root', 'emergencyContactPhone', e.target.value)}
                            className="pl-10 focus-visible:ring-1 w-full"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactRelation">Relation <span className='text-red-500'>*</span></Label>
                        <Input
                          id="emergencyContactRelation"
                          placeholder="Relation"
                          value={formData.emergencyContactRelation}
                          onChange={(e) => handleInputChange('root', 'emergencyContactRelation', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactName2">Second Emergency Contact Name <span className='text-red-500'>*</span></Label>
                        <div className="relative">
                          <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="emergencyContactName2"
                            placeholder="Second Emergency Contact Name"
                            value={formData.emergencyContactName2}
                            onChange={(e) => handleInputChange('root', 'emergencyContactName2', e.target.value)}
                            className="pl-10 focus-visible:ring-1 w-full"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactPhone2">Second Emergency Contact Phone <span className='text-red-500'>*</span></Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="emergencyContactPhone2"
                            placeholder="Second Emergency Contact Phone"
                            value={formData.emergencyContactPhone2}
                            onChange={(e) => handleInputChange('root', 'emergencyContactPhone2', e.target.value)}
                            className="pl-10 focus-visible:ring-1 w-full"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactRelation2">Relation <span className='text-red-500'>*</span></Label>
                        <Input
                          id="emergencyContactRelation2"
                          placeholder="Relation"
                          value={formData.emergencyContactRelation2}
                          onChange={(e) => handleInputChange('root', 'emergencyContactRelation2', e.target.value)}
                          className="focus-visible:ring-1 w-full"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous: Personal
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={goToNextTab}
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center ml-auto"
                    >
                      Next: Address
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Address Details */}
            <TabsContent value="address">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Address Information</CardTitle>
                  </div>
                  <CardDescription>Enter the student's address details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div>
                    <div className="bg-muted/50 p-3 rounded-t-md flex items-center gap-2 border-b">
                      <MapPin className="h-4 w-4 text-[#800000]" />
                      <h3 className="font-medium">Present Address</h3>
                    </div>
                    <div className="p-4 border border-t-0 rounded-b-md">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="presentAddressLine1">Address Line 1 <span className='text-red-500'>*</span></Label>
                          <Input
                            id="presentAddressLine1"
                            placeholder="House/Flat No., Building Name"
                            value={formData.presentAddress.line1}
                            onChange={(e) => handleInputChange('presentAddress', 'line1', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="presentAddressLine2">Address Line 2 <span className='text-red-500'>*</span></Label>
                          <Input
                            id="presentAddressLine2"
                            placeholder="Street, Area"
                            value={formData.presentAddress.line2}
                            onChange={(e) => handleInputChange('presentAddress', 'line2', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="presentState">State <span className='text-red-500'>*</span></Label>
                          <Select 
                            value={formData.presentAddress.state} 
                            onValueChange={(value) => handleInputChange('presentAddress', 'state', value)}
                          >
                            <SelectTrigger id="presentState" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select State" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[200px]">
                              {initialStates.filter(s => s.status === "active").map((state) => (
                                <SelectItem key={state.printName} value={state.printName}>{state.printName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="presentDistrict" className="font-medium">District <span className='text-red-500'>*</span></Label>
                          <Select
                            value={formData.presentAddress.district}
                            onValueChange={(value) => handleInputChange('presentAddress', 'district', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select District" />
                            </SelectTrigger>
                            <SelectContent>
                              {initialDistricts.filter(d => d.status === "active" && d.state === formData.presentAddress.state).map((district) => (
                                <SelectItem key={district.printName} value={district.printName}>{district.printName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                          <div className="space-y-2">
                            <Label htmlFor="presentCity" className="font-medium">City <span className='text-red-500'>*</span></Label>
                            <Select
                              value={formData.presentAddress.city}
                              onValueChange={(value) => handleInputChange('presentAddress', 'city', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select City" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialCities.filter(city => city.status === "active" && city.state === formData.presentAddress.state).map((city) => (
                                  <SelectItem key={city.printName} value={city.printName}>{city.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="presentTaluka" className="font-medium">Taluka <span className='text-red-500'>*</span></Label>
                            <Select
                              value={formData.presentAddress.taluka}
                              onValueChange={(value) => handleInputChange('presentAddress', 'taluka', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select Taluka" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialTalukas.filter(taluka => taluka.status === "active" && taluka.state === formData.presentAddress.state).map((taluka) => (
                                  <SelectItem key={taluka.printName} value={taluka.printName}>{taluka.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="presentPincode">PIN Code <span className='text-red-500'>*</span></Label>
                            <Input
                              id="presentPincode"
                              placeholder="PIN Code"
                              value={formData.presentAddress.pincode}
                              onChange={(e) => handleInputChange('presentAddress', 'pincode', e.target.value)}
                              className="focus-visible:ring-1 w-full"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 bg-muted/20 p-3 rounded-md border border-dashed">
                    <Checkbox 
                      id="sameAsPresent" 
                      checked={sameAsPresent}
                      onCheckedChange={handleSameAsPresent}
                    />
                    <Label htmlFor="sameAsPresent" className="text-sm font-medium cursor-pointer">Permanent address is same as present address</Label>
                  </div>
                  
                  {!sameAsPresent && (
                    <div>
                      <div className="bg-muted/50 p-3 rounded-t-md flex items-center gap-2 border-b">
                        <MapPin className="h-4 w-4 text-[#800000]" />
                        <h3 className="font-medium">Permanent Address</h3>
                      </div>
                      <div className="p-4 border border-t-0 rounded-b-md">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="permanentAddressLine1">Address Line 1 <span className='text-red-500'>*</span></Label>
                            <Input
                              id="permanentAddressLine1"
                              placeholder="House/Flat No., Building Name"
                              value={formData.permanentAddress.line1}
                              onChange={(e) => handleInputChange('permanentAddress', 'line1', e.target.value)}
                              className="focus-visible:ring-1"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="permanentAddressLine2">Address Line 2 <span className='text-red-500'>*</span></Label>
                            <Input
                              id="permanentAddressLine2"
                              placeholder="Street, Area"
                              value={formData.permanentAddress.line2}
                              onChange={(e) => handleInputChange('permanentAddress', 'line2', e.target.value)}
                              className="focus-visible:ring-1"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="permanentState">State <span className='text-red-500'>*</span></Label>
                            <Select 
                              value={formData.permanentAddress.state} 
                              onValueChange={(value) => handleInputChange('permanentAddress', 'state', value)}
                            >
                              <SelectTrigger id="permanentState" className="focus-visible:ring-1">
                                <SelectValue placeholder="Select State" />
                              </SelectTrigger>
                              <SelectContent className="max-h-[200px]">
                                {initialStates.filter(s => s.status === "active").map((state) => (
                                  <SelectItem key={state.printName} value={state.printName}>{state.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="permanentDistrict" className="font-medium">District <span className='text-red-500'>*</span></Label>
                            <Select
                              value={formData.permanentAddress.district}
                              onValueChange={(value) => handleInputChange('permanentAddress', 'district', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select District" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialDistricts.filter(d => d.status === "active" && d.state === formData.permanentAddress.state).map((district) => (
                                  <SelectItem key={district.printName} value={district.printName}>{district.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                            <div className="space-y-2">
                              <Label htmlFor="permanentCity" className="font-medium">City <span className='text-red-500'>*</span></Label>
                              <Select
                                value={formData.permanentAddress.city}
                                onValueChange={(value) => handleInputChange('permanentAddress', 'city', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select City" />
                                </SelectTrigger>
                                <SelectContent>
                                  {initialCities.filter(city => city.status === "active" && city.state === formData.permanentAddress.state).map((city) => (
                                    <SelectItem key={city.printName} value={city.printName}>{city.printName}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="permanentTaluka" className="font-medium">Taluka <span className='text-red-500'>*</span></Label>
                              <Select
                                value={formData.permanentAddress.taluka}
                                onValueChange={(value) => handleInputChange('permanentAddress', 'taluka', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select Taluka" />
                                </SelectTrigger>
                                <SelectContent>
                                  {initialTalukas.filter(taluka => taluka.status === "active" && taluka.state === formData.permanentAddress.state).map((taluka) => (
                                    <SelectItem key={taluka.printName} value={taluka.printName}>{taluka.printName}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="permanentPincode">PIN Code <span className='text-red-500'>*</span></Label>
                              <Input
                                id="permanentPincode"
                                placeholder="PIN Code"
                                value={formData.permanentAddress.pincode}
                                onChange={(e) => handleInputChange('permanentAddress', 'pincode', e.target.value)}
                                className="focus-visible:ring-1 w-full"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous: Contact
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={goToNextTab}
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center ml-auto"
                    >
                      Next: Academic
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Academic Details */}
            <TabsContent value="academic">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Academic Information</CardTitle>
                  </div>
                  <CardDescription>Enter the student's academic details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  {/* Remove the colored progress bar and section headings */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="branch" className="flex items-center gap-1 font-medium">
                        Branch <span className="text-red-500">*</span>
                      </Label>
                      <Select 
                        value={formData.branch} 
                        onValueChange={(value) => handleInputChange('root', 'branch', value)}
                      >
                        <SelectTrigger id="branch" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Branch" />
                        </SelectTrigger>
                        <SelectContent>
                          {["Computer Science", "Information Technology", "Electronics", "Civil Engineering", "Mechanical Engineering"].map((branch) => (
                            <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="semester" className="flex items-center gap-1 font-medium">
                        Semester <span className="text-red-500">*</span>
                      </Label>
                      <Select 
                        value={formData.semester} 
                        onValueChange={(value) => handleInputChange('root', 'semester', value)}
                      >
                        <SelectTrigger id="semester" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Semester" />
                        </SelectTrigger>
                        <SelectContent>
                          {semesters.map((semester) => (
                            <SelectItem key={semester} value={semester}>{semester}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="division">Division</Label>
                      <Select 
                        value={formData.division} 
                        onValueChange={(value) => handleInputChange('root', 'division', value)}
                      >
                        <SelectTrigger id="division" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Division" />
                        </SelectTrigger>
                        <SelectContent>
                          {divisions.map((division) => (
                            <SelectItem key={division} value={division}>{division}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="rollNumber">Roll Number</Label>
                      <Input
                        id="rollNumber"
                        placeholder="Roll Number"
                        value={formData.rollNumber}
                        onChange={(e) => handleInputChange('root', 'rollNumber', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="batch">Batch</Label>
                      <Select 
                        value={formData.batch} 
                        onValueChange={(value) => handleInputChange('root', 'batch', value)}
                      >
                        <SelectTrigger id="batch" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Batch" />
                        </SelectTrigger>
                        <SelectContent>
                          {batches.map((batch) => (
                            <SelectItem key={batch} value={batch}>{batch}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="yearOfPassing">Expected Year of Passing</Label>
                      <Input
                        id="yearOfPassing"
                        placeholder="Year of Passing"
                        value={formData.yearOfPassing}
                        onChange={(e) => handleInputChange('root', 'yearOfPassing', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>
                  <Separator className="my-8" />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="previousInstituteName">Previous Institution</Label>
                      <Input
                        id="previousInstituteName"
                        placeholder="Previous Institution Name"
                        value={formData.previousInstituteName}
                        onChange={(e) => handleInputChange('root', 'previousInstituteName', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="previousQualification">Previous Qualification</Label>
                      <Input
                        id="previousQualification"
                        placeholder="e.g., HSC, Diploma"
                        value={formData.previousQualification}
                        onChange={(e) => handleInputChange('root', 'previousQualification', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="previousScore">Previous Score (%/CGPA)</Label>
                      <Input
                        id="previousScore"
                        placeholder="Previous Score"
                        value={formData.previousScore}
                        onChange={(e) => handleInputChange('root', 'previousScore', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between mt-8">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous: Address
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={goToNextTab}
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center ml-auto"
                    >
                      Next: Documents
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Document Details */}
            <TabsContent value="documents">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Identity Documents</CardTitle>
                  </div>
                  <CardDescription>Enter the student's identification details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-md p-3 mb-4 flex items-start">
                    <AlertCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-800">Important</p>
                      <p className="text-xs text-amber-700">Please ensure all document information is accurate and matches official records</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="aadharNumber">Aadhar Number</Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="aadharNumber"
                          placeholder="XXXX-XXXX-XXXX"
                          value={formData.aadharNumber}
                          onChange={(e) => {
                            const formatted = formatAadharNumber(e.target.value);
                            handleInputChange('root', 'aadharNumber', formatted);
                          }}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">Format: XXXX-XXXX-XXXX</p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="panNumber">PAN Number</Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="panNumber"
                          placeholder="AAAAA0000A"
                          value={formData.panNumber}
                          onChange={(e) => handleInputChange('root', 'panNumber', e.target.value.toUpperCase())}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="passportNumber">Passport Number (if any)</Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="passportNumber"
                          placeholder="Passport Number"
                          value={formData.passportNumber}
                          onChange={(e) => handleInputChange('root', 'passportNumber', e.target.value.toUpperCase())}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="my-6" />
                  
                  <div className="mt-6">
                    <h3 className="text-base font-medium flex items-center gap-2 mb-4">
                      <Upload className="h-4 w-4" />
                      Document Uploads
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">Upload scanned copies of all required documents</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="border rounded-lg p-4 hover:border-primary/60 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Label htmlFor="aadharDoc" className="font-medium">Aadhar Card</Label>
                          <Button type="button" variant="outline" size="sm" className="h-8 px-3 text-xs">
                            <Upload className="h-3.5 w-3.5 mr-1" /> Upload
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">Upload scanned copy of Aadhar Card (PDF or JPG, max 2MB)</p>
                        <div className="mt-2 h-1 w-full bg-muted overflow-hidden rounded-full">
                          <div className="h-full bg-primary w-0"></div>
                        </div>
                      </div>
                      
                      <div className="border rounded-lg p-4 hover:border-primary/60 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Label htmlFor="panDoc" className="font-medium">PAN Card</Label>
                          <Button type="button" variant="outline" size="sm" className="h-8 px-3 text-xs">
                            <Upload className="h-3.5 w-3.5 mr-1" /> Upload
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">Upload scanned copy of PAN Card (PDF or JPG, max 2MB)</p>
                        <div className="mt-2 h-1 w-full bg-muted overflow-hidden rounded-full">
                          <div className="h-full bg-primary w-0"></div>
                        </div>
                      </div>
                      
                      <div className="border rounded-lg p-4 hover:border-primary/60 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Label htmlFor="marksheetDoc" className="font-medium">Previous Marksheet</Label>
                          <Button type="button" variant="outline" size="sm" className="h-8 px-3 text-xs">
                            <Upload className="h-3.5 w-3.5 mr-1" /> Upload
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">Upload scanned copy of HSC/Diploma Marksheet (PDF, max 2MB)</p>
                        <div className="mt-2 h-1 w-full bg-muted overflow-hidden rounded-full">
                          <div className="h-full bg-primary w-0"></div>
                        </div>
                      </div>
                      
                      <div className="border rounded-lg p-4 hover:border-primary/60 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Label htmlFor="domicileDoc" className="font-medium">Domicile Certificate</Label>
                          <Button type="button" variant="outline" size="sm" className="h-8 px-3 text-xs">
                            <Upload className="h-3.5 w-3.5 mr-1" /> Upload
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">Upload scanned copy of Domicile Certificate (PDF, max 2MB)</p>
                        <div className="mt-2 h-1 w-full bg-muted overflow-hidden rounded-full">
                          <div className="h-full bg-primary w-0"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between mt-8">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous: Academic
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={goToNextTab}
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center ml-auto"
                    >
                      Next: Banking
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Banking Details */}
            <TabsContent value="banking">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Banking Information</CardTitle>
                  </div>
                  <CardDescription>Enter the student's bank account details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mb-4 flex items-start">
                    <AlertCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-800">Important Note</p>
                      <p className="text-xs text-blue-700">Bank account details are required for scholarships, refunds and other financial transactions</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="accountName">Account Holder Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="accountName"
                          placeholder="Account Holder Name"
                          value={formData.accountName}
                          onChange={(e) => handleInputChange('root', 'accountName', e.target.value)}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">Exactly as it appears in bank records</p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="accountNumber">Account Number</Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="accountNumber"
                          placeholder="Account Number"
                          value={formData.accountNumber}
                          onChange={(e) => handleInputChange('root', 'accountNumber', e.target.value)}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="bankName">Bank Name</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="bankName"
                          placeholder="Bank Name"
                          value={formData.bankName}
                          onChange={(e) => handleInputChange('root', 'bankName', e.target.value)}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="ifscCode">IFSC Code</Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="ifscCode"
                          placeholder="IFSC Code"
                          value={formData.ifscCode}
                          onChange={(e) => handleInputChange('root', 'ifscCode', e.target.value.toUpperCase())}
                          className="pl-10 focus-visible:ring-1"
                      />
                      </div>
                      <p className="text-xs text-muted-foreground">11-character code that identifies the bank branch</p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="bankBranch">Branch</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="bankBranch"
                          placeholder="Branch Name"
                          value={formData.bankBranch}
                          onChange={(e) => handleInputChange('root', 'bankBranch', e.target.value)}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted/20 rounded-md p-4 mt-4 border border-dashed">
                    <div className="flex items-center gap-2 mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                        <path d="m9 12 2 2 4-4"/>
                      </svg>
                      <p className="text-sm font-medium">Verification</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Please double-check all banking details for accuracy. Errors may lead to failed transactions.
                    </p>
                  </div>
                  
                  <div className="flex justify-between mt-8">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}>
                    
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous: Documents
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={goToNextTab}
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center ml-auto"
                    >
                      Next: Other
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other Details */}
            <TabsContent value="other">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#800000]" />
                    <CardTitle className="text-[#800000] flex items-center gap-2 text-xl font-bold">Additional Information</CardTitle>
                  </div>
                  <CardDescription>Enter other relevant details about the student</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="bg-muted/30 p-4 rounded-md mb-4">
                    <h3 className="text-base font-medium flex items-center gap-2 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 11 3 3L22 4"/>
                        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                      </svg>
                      Services Required
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-center justify-between p-3 border rounded-md">
                        <div>
                          <Label htmlFor="hostelRequired" className="font-medium">Hostel Required</Label>
                          <p className="text-xs text-muted-foreground mt-1">Student needs hostel accommodation</p>
                        </div>
                        <Switch
                          id="hostelRequired"
                          checked={formData.hostelRequired}
                          onCheckedChange={(checked) => handleInputChange('root', 'hostelRequired', checked)}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between p-3 border rounded-md">
                        <div>
                          <Label htmlFor="transportRequired" className="font-medium">Transport Required</Label>
                          <p className="text-xs text-muted-foreground mt-1">Student needs transportation services</p>
                        </div>
                        <Switch
                          id="transportRequired"
                          checked={formData.transportRequired}
                          onCheckedChange={(checked) => handleInputChange('root', 'transportRequired', checked)}
                        />
                      </div>
                      
                      <div className={`flex items-center justify-between p-3 border rounded-md ${formData.scholarshipRequired ? "border-primary/50 bg-primary/5" : ""}`}>
                        <div>
                          <Label htmlFor="scholarshipRequired" className="font-medium">Scholarship Required</Label>
                          <p className="text-xs text-muted-foreground mt-1">Student is applying for scholarship</p>
                        </div>
                        <Switch
                          id="scholarshipRequired"
                          checked={formData.scholarshipRequired}
                          onCheckedChange={(checked) => handleInputChange('root', 'scholarshipRequired', checked)}
                        />
                      </div>
                      
                      {formData.scholarshipRequired && (
                        <div className="space-y-2 p-3 border border-primary/50 rounded-md bg-primary/5">
                          <Label htmlFor="scholarshipType" className="font-medium">Scholarship Type</Label>
                          <Input
                            id="scholarshipType"
                            placeholder="Specify scholarship type"
                            value={formData.scholarshipType}
                            onChange={(e) => handleInputChange('root', 'scholarshipType', e.target.value)}
                            className="mt-1"
                          />
                          <p className="text-xs text-muted-foreground mt-1">e.g. Merit-based, Need-based, etc.</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="bg-muted/30 p-4 rounded-md">
                    <h3 className="text-base font-medium flex items-center gap-2 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9"/>
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                      </svg>
                      Special Considerations
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className={`flex items-center justify-between p-3 border rounded-md ${formData.isHandicapped ? "border-primary/50 bg-primary/5" : ""}`}>
                        <div>
                          <Label htmlFor="isHandicapped" className="font-medium">Person with Disability</Label>
                          <p className="text-xs text-muted-foreground mt-1">Student has disability requiring special consideration</p>
                        </div>
                        <Switch
                          id="isHandicapped"
                          checked={formData.isHandicapped}
                          onCheckedChange={(checked) => handleInputChange('root', 'isHandicapped', checked)}
                        />
                      </div>
                      
                      {formData.isHandicapped && (
                        <div className="space-y-2 p-3 border border-primary/50 rounded-md bg-primary/5">
                          <Label htmlFor="handicappedCategory" className="font-medium">Disability Category</Label>
                          <Input
                            id="handicappedCategory"
                            placeholder="Specify disability category"
                            value={formData.handicappedCategory}
                            onChange={(e) => handleInputChange('root', 'handicappedCategory', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <Separator className="my-6" />
                  
                  <div className={`bg-amber-50 border ${showValidationError && (!confirmDetails || !confirmConsent) ? 'border-red-400' : 'border-amber-200'} p-4 rounded-md space-y-4`}>
                    {showValidationError && (!confirmDetails || !confirmConsent) && (
                      <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-md text-sm mb-3">
                        Both acknowledgements are required to proceed
                      </div>
                    )}
                    
                    <div className="flex items-start gap-3">
                      <Checkbox 
                        id="confirmDetails" 
                        className={`mt-1 ${showValidationError && !confirmDetails ? 'border-red-500' : ''}`}
                        checked={confirmDetails}
                        onCheckedChange={(checked) => setConfirmDetails(checked === true)}
                      />
                      <div>
                        <Label htmlFor="confirmDetails" className={`text-sm font-medium ${showValidationError && !confirmDetails ? 'text-red-800' : 'text-amber-800'}`}>
                          I confirm that all the information provided is accurate
                        </Label>
                        <p className="text-xs text-amber-700 mt-1">
                          By checking this box, I acknowledge that the information provided is correct to the best of my knowledge.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Checkbox 
                        id="confirmConsent" 
                        className={`mt-1 ${showValidationError && !confirmConsent ? 'border-red-500' : ''}`}
                        checked={confirmConsent}
                        onCheckedChange={(checked) => setConfirmConsent(checked === true)}
                      />
                      <div>
                        <Label htmlFor="confirmConsent" className={`text-sm font-medium ${showValidationError && !confirmConsent ? 'text-red-800' : 'text-amber-800'}`}>
                          I consent to the processing of my personal data
                        </Label>
                        <p className="text-xs text-amber-700 mt-1">
                          I authorize the institution to collect, process and store my data for educational and administrative purposes.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] flex items-center"
                      onClick={goToPreviousTab}
                      
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      Previous: Banking
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        <div className="flex justify-between mt-8">
          <Button
            type="button"
            className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232]"
            onClick={() => navigate("/admin/masters/student")}
          >
            Cancel
          </Button>
          
          <div className="space-x-2">
            <Button
              type="button"
              className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232]"
              onClick={() => {
                // Reset form
                if (confirm("Are you sure you want to reset all form fields?")) {
                  setFormData({
                    // Reset to initial values
                    capRound: '',
                    admissionType: '',
                    applicationId: '',
                    stateMeritNo: '',
                    generalMeritNo: '',

                    firstName: '',
                    middleName: '',
                    lastName: '',
                    gender: '',
                    fathersName: '',
                    mothersName: '',
                    dateOfBirth: null,
                    birthPlace: '',
                    bloodGroup: '',
                    fatherOccupation: '',
                    childNo: '',
                    yourNo: '',
                    annualIncome: '',
                    motherTongue: '',
                    religion: '',
                    category: '',
                    nationality: 'Indian',
                    domicile: '',
                    caste: '',

                    email: '',
                    personalEmail: '',
                    phone: '',
                    alternatePhone: '',
                    parentPhone: '',
                    emergencyContactName: '',
                    emergencyContactPhone: '',
                    emergencyContactRelation: '',
                    emergencyContactName2: '',
                    emergencyContactPhone2: '',
                    emergencyContactRelation2: '',

                    presentAddress: {
                      line1: '',
                      line2: '',
                      city: '',
                      district: '',
                      state: '',
                      pincode: '',
                      taluka: '',
                    },
                    permanentAddress: {
                      line1: '',
                      line2: '',
                      city: '',
                      district: '',
                      state: '',
                      pincode: '',
                      taluka: '',
                    },

                    branch: '',
                    semester: '',
                    division: '',
                    rollNumber: '',
                    batch: '',
                    admissionDate: null,
                    yearOfPassing: '',
                    previousInstituteName: '',
                    previousQualification: '',
                    previousScore: '',
                    
                    aadharNumber: '',
                    panNumber: '',
                    passportNumber: '',

                    accountName: '',
                    accountNumber: '',
                    bankName: '',
                    ifscCode: '',
                    bankBranch: '',

                    hostelRequired: false,
                    transportRequired: false,
                    scholarshipRequired: false,
                    scholarshipType: '',
                    isHandicapped: false,
                    handicappedCategory: '',

                    photoUrl: '',
                  });
                  setPhotoPreview(null);
                  setSameAsPresent(false);
                  setCompletion(0);
                  setConfirmDetails(false);
                  setConfirmConsent(false);
                  setShowValidationError(false);
                }
              }}
            >
              Reset
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className={`bg-[#800000] text-white border-[#800000] hover:bg-[#a83232] min-w-[120px] ${(!confirmDetails || !confirmConsent) && showValidationError ? 'bg-red-600 hover:bg-red-700' : ''}`}
              onClick={() => {
                if (!confirmDetails || !confirmConsent) {
                  setShowValidationError(true);
                  // Scroll to the Other tab where checkboxes are
                  setActiveTab('other');
                  setTimeout(() => {
                    window.scrollTo(0, document.body.scrollHeight);
                  }, 100);
                }
              }}
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin mr-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                  </span>
                  {isEditMode ? 'Updating...' : 'Processing...'}
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  {isEditMode ? 'Update Student' : 'Add Student'}
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  ); 
};

export default AddStudent;