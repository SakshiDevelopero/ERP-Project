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
  Calendar, Building, CreditCard, BookOpen, Briefcase, Award
} from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

// Define types for form data
interface StaffFormData {
  // Personal Details
  employeeId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  dateOfBirth: Date | null;
  birthPlace: string;
  bloodGroup: string;
  nationality: string;
  religion: string;
  category: string;
  maritalStatus: string;
  spouseName: string;
  aadharNumber: string;
  panNumber: string;
  passportNumber: string;

  // Contact Details
  email: string;
  personalEmail: string;
  phone: string;
  alternatePhone: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;

  // Address Information
  presentAddress: {
    line1: string;
    line2: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
  };
  permanentAddress: {
    line1: string;
    line2: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
  };

  // Employment Details
  department: string;
  designation: string;
  employeeType: string;
  joiningDate: Date | null;
  experience: string;
  specialization: string;
  facultyType: string;
  reportingManager: string;
  workLocation: string;

  // Education & Qualifications
  highestQualification: string;
  qualifications: string;
  certifications: string;
  skills: string;

  // Previous Employment
  previousEmployer: string;
  previousDesignation: string;
  previousExperience: string;
  reasonForLeaving: string;

  // Banking Information
  accountName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  bankBranch: string;

  // Additional Information
  isPhysicallyChallenged: boolean;
  physicalChallengeDetails: string;
  additionalInfo: string;

  // Documents
  photoUrl: string;
}

// Define constants for select options
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const religions = ["Hindu", "Muslim", "Christian", "Sikh", "Buddhist", "Jain", "Other"];
const nationalities = ["Indian", "Afghan", "Australian", "Bangladeshi", "British", "Canadian", "Chinese", "American", "Other"];
const categories = ["General", "OBC", "SC", "ST", "EWS", "Other"];
const maritalStatuses = ["Single", "Married", "Divorced", "Widowed"];
const departments = ["Computer Science", "Information Technology", "Electronics", "Civil Engineering", "Mechanical Engineering", "Admin", "Accounts", "Library"];
const designations = ["Professor", "Associate Professor", "Assistant Professor", "Lecturer", "Lab Assistant", "HOD", "Administrative Officer", "Librarian"];
const employeeTypes = ["Full-time", "Part-time", "Contractual", "Visiting"];
const facultyTypes = ["Teaching", "Non-teaching", "Administrative", "Support Staff"];
const qualifications = ["PhD", "M.Tech", "M.E.", "MBA", "MCA", "B.Tech", "B.E.", "BSc", "MSc", "Other"];
const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const AddStaff = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we're in edit mode based on location state
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<number | null>(null);

  // State for form data
  const [formData, setFormData] = useState<StaffFormData>({
    // Initialize with empty values
    employeeId: '',
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    dateOfBirth: null,
    birthPlace: '',
    bloodGroup: '',
    nationality: 'Indian',
    religion: '',
    category: '',
    maritalStatus: '',
    spouseName: '',
    aadharNumber: '',
    panNumber: '',
    passportNumber: '',

    email: '',
    personalEmail: '',
    phone: '',
    alternatePhone: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',

    presentAddress: {
      line1: '',
      line2: '',
      city: '',
      district: '',
      state: '',
      pincode: '',
    },
    permanentAddress: {
      line1: '',
      line2: '',
      city: '',
      district: '',
      state: '',
      pincode: '',
    },

    department: '',
    designation: '',
    employeeType: '',
    joiningDate: null,
    experience: '',
    specialization: '',
    facultyType: '',
    reportingManager: '',
    workLocation: '',

    highestQualification: '',
    qualifications: '',
    certifications: '',
    skills: '',

    previousEmployer: '',
    previousDesignation: '',
    previousExperience: '',
    reasonForLeaving: '',

    accountName: '',
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    bankBranch: '',

    isPhysicallyChallenged: false,
    physicalChallengeDetails: '',
    additionalInfo: '',

    photoUrl: '',
  });

  // Active tab state
  const [activeTab, setActiveTab] = useState('personal');

  // Profile completion percentage
  const [completion, setCompletion] = useState(0);

  // Photo upload state
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Same as present address checkbox
  const [sameAsPresent, setSameAsPresent] = useState(false);

  // Confirmation checkboxes
  const [confirmDetails, setConfirmDetails] = useState(false);
  const [confirmConsent, setConfirmConsent] = useState(false);
  const [showValidationError, setShowValidationError] = useState(false);

  // Form validation state
  const [isFormValid, setIsFormValid] = useState(false);

  // Required fields array
  const requiredFields = [
    'firstName', 'lastName', 'gender', 'dateOfBirth',
    'email', 'phone', 'department', 'designation'
  ];

  // Define tab order for navigation
  const tabOrder = [
    'personal',
    'contact',
    'address',
    'employment',
    'education',
    'experience',
    'documents',
    'banking'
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

  // Validate form
  const validateForm = () => {
    const missingFields = requiredFields.filter(field => !formData[field as keyof StaffFormData]);
    return missingFields.length === 0 && confirmDetails && confirmConsent;
  };

  // Handle input change
  const handleInputChange = (section: string, field: string, value: any) => {
    if (section === 'root') {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    } else if (section === 'presentAddress') {
      setFormData(prev => ({
        ...prev,
        presentAddress: {
          ...prev.presentAddress,
          [field]: value
        }
      }));
    } else if (section === 'permanentAddress') {
      setFormData(prev => ({
        ...prev,
        permanentAddress: {
          ...prev.permanentAddress,
          [field]: value
        }
      }));
    }

    // Update completion percentage
    calculateCompletion();

    // Validate form after each input change
    setTimeout(() => {
      setIsFormValid(validateForm());
    }, 0);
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

    // Validate form
    setTimeout(() => {
      setIsFormValid(validateForm());
    }, 0);
  };

  // Calculate form completion
  const calculateCompletion = () => {
    // This is a simplified calculation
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

  // Form submission handler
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
      // Validate required fields
      const missingFields = requiredFields.filter(field => !formData[field as keyof StaffFormData]);

      if (missingFields.length > 0) {
        toast.error(`Please fill all required fields: ${missingFields.join(', ')}`);
        setIsSubmitting(false);
        return;
      }

      // Create the staff object with all necessary fields
      const staffData = {
        id: isEditMode ? editingStaffId : Date.now(),
        employeeId: formData.employeeId || `EMP${Math.floor(Math.random() * 10000)}`,
        name: `${formData.firstName} ${formData.middleName ? formData.middleName + ' ' : ''}${formData.lastName}`,
        departmentName: formData.department,
        designation: formData.designation,
        email: formData.email,
        phone: formData.phone,
        joiningDate: formData.joiningDate ? formData.joiningDate.toISOString().split('T')[0] : '',
        status: "active",
        gender: formData.gender || "male",
        dateOfBirth: formData.dateOfBirth ? formData.dateOfBirth.toISOString() : null,
        // more comprehensive data
        personalDetails: {
          firstName: formData.firstName,
          middleName: formData.middleName,
          lastName: formData.lastName,
          bloodGroup: formData.bloodGroup,
          nationality: formData.nationality,
          religion: formData.religion,
          category: formData.category,
          maritalStatus: formData.maritalStatus,
          aadharNumber: formData.aadharNumber,
          panNumber: formData.panNumber
        },
        contactDetails: {
          personalEmail: formData.personalEmail,
          alternatePhone: formData.alternatePhone,
          emergencyContact: {
            name: formData.emergencyContactName,
            phone: formData.emergencyContactPhone,
            relation: formData.emergencyContactRelation
          }
        },
        addressDetails: {
          present: formData.presentAddress,
          permanent: formData.permanentAddress
        },
        employmentDetails: {
          employeeType: formData.employeeType,
          experience: formData.experience,
          specialization: formData.specialization,
          facultyType: formData.facultyType,
          workLocation: formData.workLocation
        },
        educationDetails: {
          highestQualification: formData.highestQualification,
          qualifications: formData.qualifications,
          certifications: formData.certifications,
          skills: formData.skills
        },
        bankingDetails: {
          accountName: formData.accountName,
          accountNumber: formData.accountNumber,
          bankName: formData.bankName,
          ifscCode: formData.ifscCode,
          bankBranch: formData.bankBranch
        },
        additionalInfo: {
          isPhysicallyChallenged: formData.isPhysicallyChallenged,
          physicalChallengeDetails: formData.physicalChallengeDetails,
          additionalInfo: formData.additionalInfo
        },
        photoUrl: formData.photoUrl
      };

      // Get existing staff from localStorage
      const existingStaff = JSON.parse(localStorage.getItem('staff') || '[]');

      if (isEditMode) {
        // If editing, update the existing staff
        const updatedStaff = existingStaff.map((staff: any) =>
          staff.id === editingStaffId ? staffData : staff
        );
        localStorage.setItem('staff', JSON.stringify(updatedStaff));
        toast.success("Staff updated successfully!");
      } else {
        // If creating, add new staff
        existingStaff.push(staffData);
        localStorage.setItem('staff', JSON.stringify(existingStaff));
        toast.success("Staff added successfully!");
      }

      // Add a flag to localStorage to indicate fresh data was added
      localStorage.setItem('staffDataUpdated', 'true');

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Navigate back to staff list with state to trigger refresh
      navigate("/admin/masters/staff", { 
        state: { refreshData: true } 
      });
    } catch (error) {
      toast.error(isEditMode ? "Failed to update staff." : "Failed to add staff.");
      console.error("Error with staff:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    // Check if we're in edit mode
    if (location.state && location.state.isEditMode && location.state.staffId) {
      setIsEditMode(true);
      setEditingStaffId(location.state.staffId);

      // Load staff data from localStorage
      const storedStaff = localStorage.getItem('staff');
      if (storedStaff) {
        try {
          const staffArray = JSON.parse(storedStaff);
          const staffToEdit = staffArray.find((staff: any) => staff.id === location.state.staffId);

          if (staffToEdit) {
            // Populate form with existing data
            setFormData({
              ...formData,
              employeeId: staffToEdit.employeeId || '',
              firstName: staffToEdit.personalDetails?.firstName || '',
              middleName: staffToEdit.personalDetails?.middleName || '',
              lastName: staffToEdit.personalDetails?.lastName || '',
              gender: staffToEdit.gender || '',
              dateOfBirth: staffToEdit.dateOfBirth ? new Date(staffToEdit.dateOfBirth) : null,
              joiningDate: staffToEdit.joiningDate ? new Date(staffToEdit.joiningDate) : null,
              email: staffToEdit.email || '',
              phone: staffToEdit.phone || '',
              department: staffToEdit.departmentName || '',
              designation: staffToEdit.designation || '',

              // Load other employment details
              employeeType: staffToEdit.employmentDetails?.employeeType || '',
              experience: staffToEdit.employmentDetails?.experience || '',
              specialization: staffToEdit.employmentDetails?.specialization || '',
              facultyType: staffToEdit.employmentDetails?.facultyType || '',
              workLocation: staffToEdit.employmentDetails?.workLocation || '',

              // Load personal details
              bloodGroup: staffToEdit.personalDetails?.bloodGroup || '',
              nationality: staffToEdit.personalDetails?.nationality || 'Indian',
              religion: staffToEdit.personalDetails?.religion || '',
              category: staffToEdit.personalDetails?.category || '',
              maritalStatus: staffToEdit.personalDetails?.maritalStatus || '',

              // Load contact details
              personalEmail: staffToEdit.contactDetails?.personalEmail || '',
              alternatePhone: staffToEdit.contactDetails?.alternatePhone || '',
              emergencyContactName: staffToEdit.contactDetails?.emergencyContact?.name || '',
              emergencyContactPhone: staffToEdit.contactDetails?.emergencyContact?.phone || '',
              emergencyContactRelation: staffToEdit.contactDetails?.emergencyContact?.relation || '',

              // Load address details
              presentAddress: staffToEdit.addressDetails?.present || formData.presentAddress,
              permanentAddress: staffToEdit.addressDetails?.permanent || formData.permanentAddress,

              // Load education details
              highestQualification: staffToEdit.educationDetails?.highestQualification || '',
              qualifications: staffToEdit.educationDetails?.qualifications || '',
              certifications: staffToEdit.educationDetails?.certifications || '',
              skills: staffToEdit.educationDetails?.skills || '',

              // Load previous employment details
              previousEmployer: staffToEdit.previousEmployer || '',
              previousDesignation: staffToEdit.previousDesignation || '',
              previousExperience: staffToEdit.previousExperience || '',
              reasonForLeaving: staffToEdit.reasonForLeaving || '',

              // Load banking details
              accountName: staffToEdit.bankingDetails?.accountName || '',
              accountNumber: staffToEdit.bankingDetails?.accountNumber || '',
              bankName: staffToEdit.bankingDetails?.bankName || '',
              ifscCode: staffToEdit.bankingDetails?.ifscCode || '',
              bankBranch: staffToEdit.bankingDetails?.bankBranch || '',

              // Load additional info
              isPhysicallyChallenged: staffToEdit.additionalInfo?.isPhysicallyChallenged || false,
              physicalChallengeDetails: staffToEdit.additionalInfo?.physicalChallengeDetails || '',
              additionalInfo: staffToEdit.additionalInfo?.additionalInfo || '',

              // Document details
              photoUrl: staffToEdit.photoUrl || '',
            });

            if (staffToEdit.photoUrl) {
              setPhotoPreview(staffToEdit.photoUrl);
            }

            // Check if addresses are the same
            if (JSON.stringify(staffToEdit.addressDetails?.present) === JSON.stringify(staffToEdit.addressDetails?.permanent)) {
              setSameAsPresent(true);
            }
          }
        } catch (error) {
          console.error('Error loading staff data for editing:', error);
        }
      }
    }
  }, [location]);

  useEffect(() => {
    setIsFormValid(validateForm());
  }, [formData, confirmDetails, confirmConsent]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{isEditMode ? 'Edit Employee' : 'Add New Employee'}</h1>
          <p className="text-muted-foreground">
            {isEditMode ? 'Update the employee\'s information' : 'Complete all details to add a new employee to the system'}
          </p>
        </div>

        {photoPreview ? (
          <div className="relative h-36 w-28 rounded-md overflow-hidden border-2 border-primary">
            <img src={photoPreview} alt="Employee" className="h-full w-full object-cover" />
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
          <label className="h-36 w-28 rounded-md border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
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

      <div className="flex items-center space-x-2">
        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-in-out"
            style={{ width: `${completion}%` }}
          />
        </div>
        <span className="text-sm font-medium">{completion}%</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <ScrollArea className="w-full">
              <TabsList className="w-full border-b px-0 mb-4 flex justify-between">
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
                <TabsTrigger value="employment" className="flex items-center gap-2 flex-1">
                  <Briefcase className="h-4 w-4" />
                  <span>Employment</span>
                </TabsTrigger>
                <TabsTrigger value="education" className="flex items-center gap-2 flex-1">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </TabsTrigger>
                <TabsTrigger value="experience" className="flex items-center gap-2 flex-1">
                  <Award className="h-4 w-4" />
                  <span>Experience</span>
                </TabsTrigger>
                <TabsTrigger value="documents" className="flex items-center gap-2 flex-1">
                  <FileText className="h-4 w-4" />
                  <span>Documents</span>
                </TabsTrigger>
                <TabsTrigger value="banking" className="flex items-center gap-2 flex-1">
                  <CreditCard className="h-4 w-4" />
                  <span>Banking</span>
                </TabsTrigger>
              </TabsList>
            </ScrollArea>

            {/* Personal Details */}
            <TabsContent value="personal">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    <CardTitle>Personal Information</CardTitle>
                  </div>
                  <CardDescription>Enter the employee's personal information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mb-4 flex items-start">
                    <AlertCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-800">Basic Information</p>
                      <p className="text-xs text-blue-700">Fields marked with an asterisk (*) are required</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="employeeId" className="flex items-center gap-1 font-medium">
                        Employee ID <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="employeeId"
                        placeholder="Employee ID"
                        value={formData.employeeId}
                        onChange={(e) => handleInputChange('root', 'employeeId', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="flex items-center gap-1 font-medium">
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
                      <Label htmlFor="middleName">Middle Name</Label>
                      <Input
                        id="middleName"
                        placeholder="Middle Name"
                        value={formData.middleName}
                        onChange={(e) => handleInputChange('root', 'middleName', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="flex items-center gap-1 font-medium">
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
                      <Label htmlFor="birthPlace">Birth Place</Label>
                      <Input
                        id="birthPlace"
                        placeholder="Place of Birth"
                        value={formData.birthPlace}
                        onChange={(e) => handleInputChange('root', 'birthPlace', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender" className="flex items-center gap-1 font-medium">
                      Gender <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => handleInputChange('root', 'gender', value)}
                    >
                      <SelectTrigger id="gender" className="focus-visible:ring-1">
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-6 mt-4">
                    <div className="space-y-2 flex-1">
                      <Label htmlFor="bloodGroup">Blood Group</Label>
                      <Select
                        value={formData.bloodGroup}
                        onValueChange={(value) => handleInputChange('root', 'bloodGroup', value)}
                      >
                        <SelectTrigger id="bloodGroup" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Blood Group" />
                        </SelectTrigger>
                        <SelectContent>
                          {bloodGroups.map((group) => (
                            <SelectItem key={group} value={group}>{group}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 flex-1">
                      <Label htmlFor="nationality">Nationality</Label>
                      <Select
                        value={formData.nationality}
                        onValueChange={(value) => handleInputChange('root', 'nationality', value)}
                      >
                        <SelectTrigger id="nationality" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Nationality" />
                        </SelectTrigger>
                        <SelectContent>
                          {nationalities.map((nationality) => (
                            <SelectItem key={nationality} value={nationality}>{nationality}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => handleInputChange('root', 'category', value)}
                      >
                        <SelectTrigger id="category" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="religion">Religion</Label>
                      <Select
                        value={formData.religion}
                        onValueChange={(value) => handleInputChange('root', 'religion', value)}
                      >
                        <SelectTrigger id="religion" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Religion" />
                        </SelectTrigger>
                        <SelectContent>
                          {religions.map((religion) => (
                            <SelectItem key={religion} value={religion}>{religion}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maritalStatus">Marital Status</Label>
                      <Select
                        value={formData.maritalStatus}
                        onValueChange={(value) => handleInputChange('root', 'maritalStatus', value)}
                      >
                        <SelectTrigger id="maritalStatus" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Marital Status" />
                        </SelectTrigger>
                        <SelectContent>
                          {maritalStatuses.map((status) => (
                            <SelectItem key={status} value={status}>{status}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {formData.maritalStatus === "Married" && (
                      <div className="space-y-2">
                        <Label htmlFor="spouseName">Spouse Name</Label>
                        <Input
                          id="spouseName"
                          placeholder="Spouse Name"
                          value={formData.spouseName}
                          onChange={(e) => handleInputChange('root', 'spouseName', e.target.value)}
                          className="focus-visible:ring-1"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6]"
                      onClick={() => navigate("/admin/masters/staff")}
                    >
                      Cancel
                    </Button>

                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center ml-auto"
                      onClick={goToNextTab}
                    >
                      Next: Contact
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6" />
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
                    <Phone className="h-5 w-5 text-primary" />
                    <CardTitle>Contact Information</CardTitle>
                  </div>
                  <CardDescription>Enter the employee's contact details</CardDescription>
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
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">This will be used for all official communications</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="personalEmail">Personal Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="personalEmail"
                          type="email"
                          placeholder="personal.email@example.com"
                          value={formData.personalEmail}
                          onChange={(e) => handleInputChange('root', 'personalEmail', e.target.value)}
                          className="pl-10 focus-visible:ring-1"
                        />
                      </div>
                    </div>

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
                          className="pl-10 focus-visible:ring-1"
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
                          className="pl-10 focus-visible:ring-1"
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
                        <Label htmlFor="emergencyContactName">Emergency Contact Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="emergencyContactName"
                            placeholder="Emergency Contact Name"
                            value={formData.emergencyContactName}
                            onChange={(e) => handleInputChange('root', 'emergencyContactName', e.target.value)}
                            className="pl-10 focus-visible:ring-1"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactPhone">Emergency Contact Phone</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="emergencyContactPhone"
                            placeholder="Emergency Contact Phone"
                            value={formData.emergencyContactPhone}
                            onChange={(e) => handleInputChange('root', 'emergencyContactPhone', e.target.value)}
                            className="pl-10 focus-visible:ring-1"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">Contact to be reached in case of emergency</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="emergencyContactRelation">Relation</Label>
                        <Input
                          id="emergencyContactRelation"
                          placeholder="Relationship with Emergency Contact"
                          value={formData.emergencyContactRelation}
                          onChange={(e) => handleInputChange('root', 'emergencyContactRelation', e.target.value)}
                          className="focus-visible:ring-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous: Personal
                    </Button>

                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center ml-auto"
                      onClick={goToNextTab}
                    >
                      Next: Address
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6" />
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
                    <MapPin className="h-5 w-5 text-primary" />
                    <CardTitle>Address Information</CardTitle>
                  </div>
                  <CardDescription>Enter the employee's address details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div>
                    <div className="bg-muted/50 p-3 rounded-t-md flex items-center gap-2 border-b">
                      <MapPin className="h-4 w-4 text-primary" />
                      <h3 className="font-medium">Present Address</h3>
                    </div>
                    <div className="p-4 border border-t-0 rounded-b-md">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="presentAddressLine1">Address Line 1</Label>
                          <Input
                            id="presentAddressLine1"
                            placeholder="House/Flat No., Building Name"
                            value={formData.presentAddress.line1}
                            onChange={(e) => handleInputChange('presentAddress', 'line1', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="presentAddressLine2">Address Line 2</Label>
                          <Input
                            id="presentAddressLine2"
                            placeholder="Street, Area"
                            value={formData.presentAddress.line2}
                            onChange={(e) => handleInputChange('presentAddress', 'line2', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="presentCity">City</Label>
                          <Input
                            id="presentCity"
                            placeholder="City"
                            value={formData.presentAddress.city}
                            onChange={(e) => handleInputChange('presentAddress', 'city', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="presentDistrict">District</Label>
                          <Input
                            id="presentDistrict"
                            placeholder="District"
                            value={formData.presentAddress.district}
                            onChange={(e) => handleInputChange('presentAddress', 'district', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="presentState">State</Label>
                          <Select
                            value={formData.presentAddress.state}
                            onValueChange={(value) => handleInputChange('presentAddress', 'state', value)}
                          >
                            <SelectTrigger id="presentState" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select State" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[200px]">
                              {states.map((state) => (
                                <SelectItem key={state} value={state}>{state}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="presentPincode">PIN Code</Label>
                          <Input
                            id="presentPincode"
                            placeholder="PIN Code"
                            value={formData.presentAddress.pincode}
                            onChange={(e) => handleInputChange('presentAddress', 'pincode', e.target.value)}
                            className="focus-visible:ring-1"
                          />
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
                        <MapPin className="h-4 w-4 text-primary" />
                        <h3 className="font-medium">Permanent Address</h3>
                      </div>
                      <div className="p-4 border border-t-0 rounded-b-md">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="permanentAddressLine1">Address Line 1</Label>
                            <Input
                              id="permanentAddressLine1"
                              placeholder="House/Flat No., Building Name"
                              value={formData.permanentAddress.line1}
                              onChange={(e) => handleInputChange('permanentAddress', 'line1', e.target.value)}
                              className="focus-visible:ring-1"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="permanentAddressLine2">Address Line 2</Label>
                            <Input
                              id="permanentAddressLine2"
                              placeholder="Street, Area"
                              value={formData.permanentAddress.line2}
                              onChange={(e) => handleInputChange('permanentAddress', 'line2', e.target.value)}
                              className="focus-visible:ring-1"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="permanentCity">City</Label>
                            <Input
                              id="permanentCity"
                              placeholder="City"
                              value={formData.permanentAddress.city}
                              onChange={(e) => handleInputChange('permanentAddress', 'city', e.target.value)}
                              className="focus-visible:ring-1"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="permanentDistrict">District</Label>
                            <Input
                              id="permanentDistrict"
                              placeholder="District"
                              value={formData.permanentAddress.district}
                              onChange={(e) => handleInputChange('permanentAddress', 'district', e.target.value)}
                              className="focus-visible:ring-1"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="permanentState">State</Label>
                            <Select
                              value={formData.permanentAddress.state}
                              onValueChange={(value) => handleInputChange('permanentAddress', 'state', value)}
                            >
                              <SelectTrigger id="permanentState" className="focus-visible:ring-1">
                                <SelectValue placeholder="Select State" />
                              </SelectTrigger>
                              <SelectContent className="max-h-[200px]">
                                {states.map((state) => (
                                  <SelectItem key={state} value={state}>{state}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="permanentPincode">PIN Code</Label>
                            <Input
                              id="permanentPincode"
                              placeholder="PIN Code"
                              value={formData.permanentAddress.pincode}
                              onChange={(e) => handleInputChange('permanentAddress', 'pincode', e.target.value)}
                              className="focus-visible:ring-1"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous: Contact
                    </Button>

                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center ml-auto"
                      onClick={goToNextTab}
                    >
                      Next: Employment
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Employment Details */}
            <TabsContent value="employment">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <CardTitle>Employment Details</CardTitle>
                  </div>
                  <CardDescription>Enter the employee's professional information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="department" className="flex items-center gap-1 font-medium">
                        Department <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.department}
                        onValueChange={(value) => handleInputChange('root', 'department', value)}
                      >
                        <SelectTrigger id="department" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((department) => (
                            <SelectItem key={department} value={department}>{department}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="designation" className="flex items-center gap-1 font-medium">
                        Designation <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.designation}
                        onValueChange={(value) => handleInputChange('root', 'designation', value)}
                      >
                        <SelectTrigger id="designation" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Designation" />
                        </SelectTrigger>
                        <SelectContent>
                          {designations.map((designation) => (
                            <SelectItem key={designation} value={designation}>{designation}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employeeType">Employee Type</Label>
                      <Select
                        value={formData.employeeType}
                        onValueChange={(value) => handleInputChange('root', 'employeeType', value)}
                      >
                        <SelectTrigger id="employeeType" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Employee Type" />
                        </SelectTrigger>
                        <SelectContent>
                          {employeeTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="joiningDate" className="flex items-center gap-1 font-medium">
                        Joining Date <span className="text-red-500">*</span>
                      </Label>
                      <DatePicker
                        selected={formData.joiningDate}
                        onSelect={(date) => handleInputChange('root', 'joiningDate', date)}
                        className="focus-visible:ring-1 w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="experience">Total Experience (Years)</Label>
                      <Input
                        id="experience"
                        placeholder="Total Experience"
                        value={formData.experience}
                        onChange={(e) => handleInputChange('root', 'experience', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="workLocation">Work Location</Label>
                      <Input
                        id="workLocation"
                        placeholder="Work Location"
                        value={formData.workLocation}
                        onChange={(e) => handleInputChange('root', 'workLocation', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-4">
                    <h3 className="text-base font-medium flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      Additional Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="facultyType">Staff Category</Label>
                        <Select
                          value={formData.facultyType}
                          onValueChange={(value) => handleInputChange('root', 'facultyType', value)}
                        >
                          <SelectTrigger id="facultyType" className="focus-visible:ring-1">
                            <SelectValue placeholder="Select Staff Category" />
                          </SelectTrigger>
                          <SelectContent>
                            {facultyTypes.map((type) => (
                              <SelectItem key={type} value={type}>{type}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="specialization">Area of Specialization</Label>
                        <Input
                          id="specialization"
                          placeholder="Area of Specialization"
                          value={formData.specialization}
                          onChange={(e) => handleInputChange('root', 'specialization', e.target.value)}
                          className="focus-visible:ring-1"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="reportingManager">Reporting To</Label>
                        <Input
                          id="reportingManager"
                          placeholder="Reporting Manager"
                          value={formData.reportingManager}
                          onChange={(e) => handleInputChange('root', 'reportingManager', e.target.value)}
                          className="focus-visible:ring-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous: Address
                    </Button>

                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center ml-auto"
                      onClick={goToNextTab}
                    >
                      Next: Education
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Education & Qualifications */}
            <TabsContent value="education">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    <CardTitle>Education & Qualifications</CardTitle>
                  </div>
                  <CardDescription>Enter the employee's educational background</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="highestQualification">Highest Qualification</Label>
                      <Select
                        value={formData.highestQualification}
                        onValueChange={(value) => handleInputChange('root', 'highestQualification', value)}
                      >
                        <SelectTrigger id="highestQualification" className="focus-visible:ring-1">
                          <SelectValue placeholder="Select Highest Qualification" />
                        </SelectTrigger>
                        <SelectContent>
                          {qualifications.map((qualification) => (
                            <SelectItem key={qualification} value={qualification}>{qualification}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qualifications">Educational Qualifications</Label>
                    <Textarea
                      id="qualifications"
                      placeholder="List all your academic qualifications with university names and year of completion"
                      value={formData.qualifications}
                      onChange={(e) => handleInputChange('root', 'qualifications', e.target.value)}
                      className="min-h-[100px] focus-visible:ring-1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="certifications">Certifications & Additional Qualifications</Label>
                    <Textarea
                      id="certifications"
                      placeholder="List relevant certifications and additional qualifications"
                      value={formData.certifications}
                      onChange={(e) => handleInputChange('root', 'certifications', e.target.value)}
                      className="min-h-[100px] focus-visible:ring-1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="skills">Skills & Expertise</Label>
                    <Textarea
                      id="skills"
                      placeholder="List your professional skills and areas of expertise"
                      value={formData.skills}
                      onChange={(e) => handleInputChange('root', 'skills', e.target.value)}
                      className="min-h-[100px] focus-visible:ring-1"
                    />
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous: Employment
                    </Button>

                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center ml-auto"
                      onClick={goToNextTab}
                    >
                      Next: Experience
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Experience */}
            <TabsContent value="experience">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <CardTitle>Previous Experience</CardTitle>
                  </div>
                  <CardDescription>Enter the employee's previous work experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="previousEmployer">Previous Employer</Label>
                      <Input
                        id="previousEmployer"
                        placeholder="Previous Employer/Organization"
                        value={formData.previousEmployer}
                        onChange={(e) => handleInputChange('root', 'previousEmployer', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="previousDesignation">Previous Designation</Label>
                      <Input
                        id="previousDesignation"
                        placeholder="Previous Designation/Role"
                        value={formData.previousDesignation}
                        onChange={(e) => handleInputChange('root', 'previousDesignation', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="previousExperience">Experience Duration</Label>
                      <Input
                        id="previousExperience"
                        placeholder="Duration of Experience"
                        value={formData.previousExperience}
                        onChange={(e) => handleInputChange('root', 'previousExperience', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reasonForLeaving">Reason for Leaving</Label>
                      <Textarea
                        id="reasonForLeaving"
                        placeholder="Reason for leaving the previous job"
                        value={formData.reasonForLeaving}
                        onChange={(e) => handleInputChange('root', 'reasonForLeaving', e.target.value)}
                        className="min-h-[100px] focus-visible:ring-1"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous: Education
                    </Button>

                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center ml-auto"
                      onClick={goToNextTab}
                    >
                      Next: Documents
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Documents */}
            <TabsContent value="documents">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <CardTitle>Documents</CardTitle>
                  </div>
                  <CardDescription>Upload necessary documents and provide ID information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="space-y-4">
                    <h3 className="text-base font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Identity Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="aadharNumber">Aadhar Number</Label>
                        <Input
                          id="aadharNumber"
                          placeholder="XXXX-XXXX-XXXX"
                          value={formData.aadharNumber}
                          onChange={(e) => {
                            const formatted = formatAadharNumber(e.target.value);
                            handleInputChange('root', 'aadharNumber', formatted);
                          }}
                          className="focus-visible:ring-1"
                        />
                        <p className="text-xs text-muted-foreground">Format: XXXX-XXXX-XXXX</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="panNumber">PAN Number</Label>
                        <Input
                          id="panNumber"
                          placeholder="ABCDE1234F"
                          value={formData.panNumber}
                          onChange={(e) => handleInputChange('root', 'panNumber', e.target.value.toUpperCase())}
                          className="focus-visible:ring-1"
                          maxLength={10}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="passportNumber">Passport Number (Optional)</Label>
                        <Input
                          id="passportNumber"
                          placeholder="Passport Number"
                          value={formData.passportNumber}
                          onChange={(e) => handleInputChange('root', 'passportNumber', e.target.value)}
                          className="focus-visible:ring-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous: Experience
                    </Button>

                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center ml-auto"
                      onClick={goToNextTab}
                    >
                      Next: Banking
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Banking */}
            <TabsContent value="banking">
              <Card>
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <CardTitle>Banking Information</CardTitle>
                  </div>
                  <CardDescription>Enter the employee's banking details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="accountName">Account Name</Label>
                      <Input
                        id="accountName"
                        placeholder="Account Name"
                        value={formData.accountName}
                        onChange={(e) => handleInputChange('root', 'accountName', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="accountNumber">Account Number</Label>
                      <Input
                        id="accountNumber"
                        placeholder="Account Number"
                        value={formData.accountNumber}
                        onChange={(e) => handleInputChange('root', 'accountNumber', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bankName">Bank Name</Label>
                      <Input
                        id="bankName"
                        placeholder="Bank Name"
                        value={formData.bankName}
                        onChange={(e) => handleInputChange('root', 'bankName', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ifscCode">IFSC Code</Label>
                      <Input
                        id="ifscCode"
                        placeholder="IFSC Code"
                        value={formData.ifscCode}
                        onChange={(e) => handleInputChange('root', 'ifscCode', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bankBranch">Bank Branch</Label>
                      <Input
                        id="bankBranch"
                        placeholder="Bank Branch"
                        value={formData.bankBranch}
                        onChange={(e) => handleInputChange('root', 'bankBranch', e.target.value)}
                        className="focus-visible:ring-1"
                      />
                    </div>
                  </div>

                  {/* Additional Information & Confirmation */}
                  <div className="space-y-6 mt-8">
                    <Separator />

                    <h3 className="text-base font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary" />
                      Additional Information
                    </h3>

                    <div className="space-y-4 bg-muted/20 p-4 rounded-md border">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="isPhysicallyChallenged"
                          checked={formData.isPhysicallyChallenged}
                          onCheckedChange={(checked) => handleInputChange('root', 'isPhysicallyChallenged', checked)}
                        />
                        <Label htmlFor="isPhysicallyChallenged" className="text-sm font-medium cursor-pointer">
                          Person with disability
                        </Label>
                      </div>

                      {formData.isPhysicallyChallenged && (
                        <div className="space-y-2">
                          <Label htmlFor="physicalChallengeDetails">Details of Disability</Label>
                          <Textarea
                            id="physicalChallengeDetails"
                            placeholder="Please provide details about the disability"
                            value={formData.physicalChallengeDetails}
                            onChange={(e) => handleInputChange('root', 'physicalChallengeDetails', e.target.value)}
                            className="min-h-[80px] focus-visible:ring-1"
                          />
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="additionalInfo">Any Other Information</Label>
                        <Textarea
                          id="additionalInfo"
                          placeholder="Any additional information the institution should be aware of"
                          value={formData.additionalInfo}
                          onChange={(e) => handleInputChange('root', 'additionalInfo', e.target.value)}
                          className="min-h-[80px] focus-visible:ring-1"
                        />
                      </div>
                    </div>

                    <Separator />

                    {/* Confirmation */}
                    <div className="space-y-4">
                      <h3 className="text-base font-medium flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        Declaration
                      </h3>

                      <div className={`space-y-4 p-4 rounded-md border ${showValidationError && (!confirmDetails || !confirmConsent) ? 'border-red-500 bg-red-50' : 'bg-muted/20'}`}>
                        <div className="flex items-start space-x-2">
                          <Checkbox
                            id="confirmDetails"
                            checked={confirmDetails}
                            onCheckedChange={(checked) => setConfirmDetails(!!checked)}
                            className={showValidationError && !confirmDetails ? 'border-red-500' : ''}
                          />
                          <div className="space-y-1">
                            <Label htmlFor="confirmDetails" className="text-sm font-medium cursor-pointer">
                              I confirm that all the information provided is accurate and complete
                            </Label>
                            <p className="text-xs text-muted-foreground">
                              Any false or misleading information may result in rejection of application or termination of employment
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-2">
                          <Checkbox
                            id="confirmConsent"
                            checked={confirmConsent}
                            onCheckedChange={(checked) => setConfirmConsent(!!checked)}
                            className={showValidationError && !confirmConsent ? 'border-red-500' : ''}
                          />
                          <div className="space-y-1">
                            <Label htmlFor="confirmConsent" className="text-sm font-medium cursor-pointer">
                              I consent to the collection, use and storage of my personal information
                            </Label>
                            <p className="text-xs text-muted-foreground">
                              The institution will collect and use your personal information for employment, payroll, and administrative purposes
                            </p>
                          </div>
                        </div>

                        {showValidationError && (!confirmDetails || !confirmConsent) && (
                          <p className="text-sm text-red-600 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            Please confirm both acknowledgements before submitting
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6] flex items-center"
                      onClick={goToPreviousTab}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous: Documents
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
            className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6]"
            onClick={() => navigate("/admin/masters/staff")}
          >
            Cancel
          </Button>

          <div className="space-x-2">
            <Button
              type="button"
              className="bg-[#f8e6e6] text-[#800000] border-[#800000] hover:bg-[#f3d6d6]"
              onClick={() => {
                if (confirm("Are you sure you want to reset all form fields?")) {
                  setFormData({
                    employeeId: '',
                    firstName: '',
                    middleName: '',
                    lastName: '',
                    gender: '',
                    dateOfBirth: null,
                    birthPlace: '',
                    bloodGroup: '',
                    nationality: 'Indian',
                    religion: '',
                    category: '',
                    maritalStatus: '',
                    spouseName: '',
                    aadharNumber: '',
                    panNumber: '',
                    passportNumber: '',

                    email: '',
                    personalEmail: '',
                    phone: '',
                    alternatePhone: '',
                    emergencyContactName: '',
                    emergencyContactPhone: '',
                    emergencyContactRelation: '',

                    presentAddress: {
                      line1: '',
                      line2: '',
                      city: '',
                      district: '',
                      state: '',
                      pincode: '',
                    },
                    permanentAddress: {
                      line1: '',
                      line2: '',
                      city: '',
                      district: '',
                      state: '',
                      pincode: '',
                    },

                    department: '',
                    designation: '',
                    employeeType: '',
                    joiningDate: null,
                    experience: '',
                    specialization: '',
                    facultyType: '',
                    reportingManager: '',
                    workLocation: '',

                    highestQualification: '',
                    qualifications: '',
                    certifications: '',
                    skills: '',

                    previousEmployer: '',
                    previousDesignation: '',
                    previousExperience: '',
                    reasonForLeaving: '',

                    accountName: '',
                    accountNumber: '',
                    bankName: '',
                    ifscCode: '',
                    bankBranch: '',

                    isPhysicallyChallenged: false,
                    physicalChallengeDetails: '',
                    additionalInfo: '',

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
              disabled={isSubmitting || !isFormValid}
              className={`min-w-[120px] ${(!confirmDetails || !confirmConsent) && showValidationError ? 'bg-red-600 hover:bg-red-700' : ''}`}
              onClick={() => {
                if (!confirmDetails || !confirmConsent) {
                  setShowValidationError(true);
                  setActiveTab('banking');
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
                  {isEditMode ? 'Update Employee' : 'Add Employee'}
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  ); 
};

export default AddStaff;