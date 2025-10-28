import React, { useState, useEffect } from "react";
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
  Calendar, Building, CreditCard, BookOpen, Briefcase, Award,
  Star, Eye, Download, User2, Globe, Heart, X, Plus, Edit, Car, Users
} from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Modal } from "@/components/ui/modal";
import { initialStates } from "@/admin/Masters/Personaldetail/state";
import { initialCities } from "@/admin/Masters/Personaldetail/city";
import { initialTalukas } from "@/admin/Masters/Personaldetail/taluka";
import { initialDistricts } from "@/admin/Masters/Personaldetail/district";
import initialBloodGroups from "@/admin/Masters/Personaldetail/bloodgroup";
import { initialGenders } from "@/admin/Masters/Personaldetail/gender";
import { initialReligions } from "@/admin/Masters/Personaldetail/religion";
import { initialNationalities } from "@/admin/Masters/Personaldetail/nationality";
import { initialCategories } from "@/admin/Masters/Personaldetail/category";
import initialMaritalStatuses from "@/admin/Masters/Personaldetail/maritalstatus";
import { initialMotherTongues } from "@/admin/Masters/Personaldetail/mothertongue";
import { initialCapRounds } from "@/admin/Masters/Admission/capround";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { institutesMaster } from "@/admin/Masters/Institute";
import { departmentsMaster } from "@/admin/Masters/Department";
import { branchMaster } from "@/admin/Masters/Branches";
import { useToast } from '@/hooks/use-toast';


const requiredFields = [
  'firstName', 'middleName', 'lastName', 'gender', 'dob', 'birthPlace',
  'bloodGroup', 'maritalStatus', 'motherTongue', 'religion', 'category', 'nationality', 'domicile', 'caste',
  'email', 'phone', // Official email and phone
  'emergencyName', 'emergencyPhone', 'emergencyRelation', // Emergency 1 required
  'emergencyName2', 'emergencyPhone2', 'emergencyRelation2', // Emergency 2 required
  'presentAddress.line1', 'presentAddress.line2', 'presentAddress.state', 'presentAddress.district',
  'presentAddress.city', 'presentAddress.taluka', 'presentAddress.pincode', 'presentAddress.country',
  'permanentAddress.line1', 'permanentAddress.line2', 'permanentAddress.state', 'permanentAddress.district',
  'permanentAddress.city', 'permanentAddress.taluka', 'permanentAddress.pincode', 'permanentAddress.country',
  'aadhar', 'panNumber', // Added Aadhar and PAN as required
];

function RequiredLabel({ htmlFor, field, children, className = "" }) {
  const isRequired = requiredFields.includes(field);
  return (
    <Label htmlFor={htmlFor} className={(className ? className + " " : "") + "flex items-center gap-1 font-medium"}>
      {children} {isRequired && <span className="text-red-500">*</span>}
    </Label>
  );
}

const AdminProfile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [profileCompletion, setProfileCompletion] = useState(85);
  const [sameAsPresent, setSameAsPresent] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  const [addressData, setAddressData] = useState({
    present: {
      line1: "",
      line2: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
      district: "",
      taluka: ""
    },
    permanent: {
      line1: "",
      line2: "",
      city: "",
      state: "",
      pincode: "",
      country: "",
      district: "",
      taluka: ""
    }
  });

  const [formData, setFormData] = useState({
    personal: {
      fullName: "",
      firstName: "",
      middleName: "",
      lastName: "",
      dob: "",
      gender: "",
      nationality: "",
      aadhar: "",
      maritalStatus: "",
      bloodGroup: "",
      religion: "",
      category: "",
      physicallyChallenged: "",
      languages: "",
      panNumber: "",
      passport: "",
      drivingLicense: "",
      voterID: "",
      birthPlace: "",
      caste: "",
      motherTongue: "",
      fatherName: "",
      motherName: "",
      fatherOccupation: "",
      annualFamilyIncome: "",
      noOfChild: "",
      yourNo: "",
      domicile: "",
      spouseName: "",
      spouseRelation: "",
      vehicleOwnerName: "",
      vehicleType: "",
      vehicleBrandModel: "",
      vehicleRegistrationNumber: "",
      vehicleColor: "",
      vehicleParkingLocation: "",
      guardianName: "",
      guardianRelation: "",
      isPhysicallyChallenged: false,
      physicalChallengeDetails: "",
      additionalInfo: "",
      isHandicapped: false,
      handicappedCategory: "",
      disabilityDescription: "",
      wheelchairAccess: false,
      signLanguage: false,
      brailleMaterial: false,
      otherAssistance: false,
      otherAssistanceDetails: "",
    },
    academic: {
      designation: "",
      department: "",
      employmentType: "",
      experience: "",
      qualification: "",
      qualificationYear: "",
      university: "",
      specialization: "",
      researchInterests: ""
    },
    contact: {
      email: "",
      personalEmail: "",
      phone: "",
      alternatePhone: "",
      emergencyName: "",
      emergencyRelation: "",
      emergencyPhone: "",
      emergencyEmail: "",
      emergencyName2: "",
      emergencyPhone2: "",
      emergencyRelation2: ""
    },
    banking: {
      accountName: "",
      accountNumber: "",
      bankName: "",
      ifscCode: "",
      bankBranch: "",
      passbookFile: null,
    },
    experience: {
      previousEmployer: "",
      previousDesignation: "",
      previousExperience: "",
      reasonForLeaving: ""
    },
    education: {
      highestQualification: "",
      qualifications: "",
      certifications: "",
      skills: "",
      university: "",
      qualificationYear: "",
      specialization: "",
      percentage: "",
      certificate: null
    },
    employment: {
        designation: "",
        joiningDate: "",
        workLocation: "",
        facultyType: "",
        reportingManager: "",
        institute: "",
        branch: "",
        department: "",
        employeeType: "",
        experience: "",
        specialization: "",
        roleType: ""
      }
  });

  const [displayData, setDisplayData] = useState({
    personal: {
      fullName: "",
      dob: "",
      gender: "",
      nationality: "",
      aadhar: "",
      maritalStatus: "",
      bloodGroup: "",
      religion: "",
      category: "",
      physicallyChallenged: "",
      languages: "",
      panNumber: "",
      passport: "",
      drivingLicense: "",
      voterID: "",
      firstName: "",
      middleName: "",
      lastName: "",
      birthPlace: "",
      caste: "",
      motherTongue: "",
      fatherName: "",
      motherName: "",
      fatherOccupation: "",
      annualFamilyIncome: "",
      noOfChild: "",
      yourNo: "",
      domicile: "",
      spouseName: "",
      spouseRelation: "",
    },
    academic: {
      designation: "",
      department: "",
      employmentType: "",
      experience: "",
      qualification: "",
      qualificationYear: "",
      university: "",
      specialization: "",
      researchInterests: ""
    },
    contact: {
      email: "",
      personalEmail: "",
      phone: "",
      alternatePhone: "",
      emergencyName: "",
      emergencyRelation: "",
      emergencyPhone: "",
      emergencyEmail: ""
    }
  });

  const [profileImage, setProfileImage] = useState<string>("/placeholder-avatar.jpg");
  const [isUploading, setIsUploading] = useState(false);

  // Add tabOrder and activeTab state at the top of the component (if not present)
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
  const [activeTab, setActiveTab] = useState('personal');

  // At the top of the StaffProfile component, add state for log box visibility and mock log data
  const [showLogs, setShowLogs] = useState(false);
  const logs = [
    { date: '2024-06-01', in: '09:30 AM', out: '05:45 PM' },
    { date: '2024-05-31', in: '09:32 AM', out: '05:40 PM' },
    { date: '2024-05-30', in: '09:28 AM', out: '05:50 PM' },
  ];

  // Experience State (copied/adapted from AddStaff.tsx)
  const [experienceList, setExperienceList] = useState([]);
  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [editingExperienceIndex, setEditingExperienceIndex] = useState(null);
  const [newExperience, setNewExperience] = useState({
    postHeld: '',
    instituteFirm: '',
    fromDate: null,
    toDate: null,
    totalExperienceYears: '',
    experienceType: '',
    areaSpecialization: '',
    workDescription: ''
  });

  // Document State (copied/adapted from AddStaff.tsx)
  const defaultDocuments = [
    { name: 'Aadhar Card', key: 'aadharCard', required: true },
    { name: 'Pan Card', key: 'panCard', required: false },
    { name: 'Driving License', key: 'drivingLicense', required: false },
    { name: 'Voter ID', key: 'voterId', required: false },
    // Added Bank Passbook
  ];
  const [documents, setDocuments] = useState(() =>
    defaultDocuments.map(doc => ({ ...doc, file: null, uploadedAt: null, url: '' }))
  );
  const [showAddDocModal, setShowAddDocModal] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocRequired, setNewDocRequired] = useState(false); // State for new document required status
  const [viewDoc, setViewDoc] = useState({ open: false, doc: null });

  // Add this near the top with other useState hooks
  const [uploadedDocuments, setUploadedDocuments] = useState([]);

  // Experience Handlers
  const handleAddExperience = () => {
    setShowExperienceForm(true);
    setEditingExperienceIndex(null);
    setNewExperience({
      postHeld: '',
      instituteFirm: '',
      fromDate: null,
      toDate: null,
      totalExperienceYears: '',
      experienceType: '',
      areaSpecialization: '',
      workDescription: ''
    });
  };
  const handleEditExperience = (index) => {
    setEditingExperienceIndex(index);
    setShowExperienceForm(true);
    setNewExperience(experienceList[index]);
  };
  const handleDeleteExperience = (index) => {
    setExperienceList(prev => prev.filter((_, i) => i !== index));
  };
  const handleSaveExperience = () => {
    if (!newExperience.postHeld || !newExperience.instituteFirm || !newExperience.fromDate || !newExperience.toDate ||
      !newExperience.totalExperienceYears || !newExperience.experienceType || !newExperience.areaSpecialization || !newExperience.workDescription) {
      toast({
        title: 'Please fill all required fields',
        variant: 'destructive',
      });
      return;
    }
    if (editingExperienceIndex !== null) {
      setExperienceList(prev => prev.map((exp, i) => i === editingExperienceIndex ? newExperience : exp));
      toast({
        title: 'Experience updated successfully!'
      });
    } else {
      setExperienceList(prev => [...prev, newExperience]);
      toast({
        title: 'Experience added successfully!'
      });
    }
    setShowExperienceForm(false);
    setEditingExperienceIndex(null);
    setNewExperience({
      postHeld: '',
      instituteFirm: '',
      fromDate: null,
      toDate: null,
      totalExperienceYears: '',
      experienceType: '',
      areaSpecialization: '',
      workDescription: ''
    });
  };

  // Document Handlers
  const handleDeleteDocument = (index) => {
    setDocuments(prev => prev.map((doc, i) =>
      i === index ? { ...doc, file: null, uploadedAt: null, url: '' } : doc
    ));
  };
  const handleDocumentUpload = (index, file) => {
    const url = URL.createObjectURL(file);
    setDocuments(prev => prev.map((doc, i) =>
      i === index
        ? { ...doc, file, uploadedAt: new Date(), url, status: 'selected' }
        : doc
    ));
  };
  const handleAddDocumentType = () => {
    if (!newDocName.trim()) return;
    setDocuments(prev => [
      ...prev,
      { name: newDocName, key: newDocName.toLowerCase().replace(/\s+/g, ''), file: null, uploadedAt: null, url: '', required: newDocRequired }
    ]);
    setNewDocName('');
    setShowAddDocModal(false);
  };
  const handleViewDoc = (doc) => {
    setViewDoc({ open: true, doc });
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const token = sessionStorage.getItem('authToken');
      
      if (!token) {
        toast({
          title: "Authentication Error",
          description: "Please login again to save your profile.",
          variant: "destructive",
        });
        return;
      }

      // File size check for certificate
      if (formData.education.certificate && formData.education.certificate instanceof File) {
        if (formData.education.certificate.size > 5 * 1024 * 1024) {
          toast({
            title: "File Too Large",
            description: "Certificate file size should be less than 5MB.",
            variant: "destructive",
          });
          setIsSaving(false);
          return;
        }
      }
      // File size check for document files
      for (const doc of documents) {
        if (doc.file && doc.file instanceof File && doc.file.size > 5 * 1024 * 1024) {
          toast({
            title: `File Too Large: ${doc.name}`,
            description: "Document file size should be less than 5MB.",
            variant: "destructive",
          });
          setIsSaving(false);
          return;
        }
      }

      // Create FormData for file upload
      const formDataObj = new FormData();
      
      // Add all text fields to FormData
      const profileData = {
        // Personal details
        firstName: formData.personal.firstName,
        middleName: formData.personal.middleName,
        lastName: formData.personal.lastName,
        dateOfBirth: formData.personal.dob ? new Date(formData.personal.dob) : null,
        birthPlace: formData.personal.birthPlace,
        gender: formData.personal.gender,
        nationality: formData.personal.nationality,
        aadharNumber: formData.personal.aadhar,
        maritalStatus: formData.personal.maritalStatus,
        bloodGroup: formData.personal.bloodGroup,
        religion: formData.personal.religion,
        category: formData.personal.category,
        caste: formData.personal.caste,
        motherTongue: formData.personal.motherTongue,
        languages: formData.personal.languages,
        panNumber: formData.personal.panNumber,
        passportNumber: formData.personal.passport,
        drivingLicense: formData.personal.drivingLicense,
        voterID: formData.personal.voterID,
        
        // Family details
        fatherName: formData.personal.fatherName,
        motherName: formData.personal.motherName,
        fatherOccupation: formData.personal.fatherOccupation,
        annualFamilyIncome: formData.personal.annualFamilyIncome,
        noOfChild: formData.personal.noOfChild,
        yourNo: formData.personal.yourNo,
        domicile: formData.personal.domicile,
        spouseName: formData.personal.spouseName,
        spouseRelation: formData.personal.spouseRelation,
        guardianName: formData.personal.guardianName,
        guardianRelation: formData.personal.guardianRelation,
        
        // Physical Disability details
        isHandicapped: formData.personal.isHandicapped || false,
        handicappedCategory: formData.personal.handicappedCategory || '',
        disabilityDescription: formData.personal.disabilityDescription || '',
        wheelchairAccess: formData.personal.wheelchairAccess || false,
        signLanguage: formData.personal.signLanguage || false,
        brailleMaterial: formData.personal.brailleMaterial || false,
        otherAssistance: formData.personal.otherAssistance || false,
        otherAssistanceDetails: formData.personal.otherAssistanceDetails || '',
        
        // Contact details
        email: formData.contact.email,
        phone: formData.contact.phone,
        personalEmail: formData.contact.personalEmail,
        alternatePhone: formData.contact.alternatePhone,
        emergencyContactName: formData.contact.emergencyName,
        emergencyContactRelation: formData.contact.emergencyRelation,
        emergencyContactPhone: formData.contact.emergencyPhone,
        emergencyContactEmail: formData.contact.emergencyEmail,
        emergencyName2: formData.contact.emergencyName2,
        emergencyPhone2: formData.contact.emergencyPhone2,
        emergencyRelation2: formData.contact.emergencyRelation2,
        
        // Address details
        presentAddress: addressData.present,
        permanentAddress: addressData.permanent,
        
        // Employment details
        designation: formData.employment.designation,
        department: formData.employment.department,
        institute: formData.employment.institute,
        branch: formData.employment.branch,
        employeeType: formData.employment.employeeType,
        experience: formData.employment.experience,
        joiningDate: formData.employment.joiningDate ? new Date(formData.employment.joiningDate) : null,
        workLocation: formData.employment.workLocation || 'Main Campus',
        facultyType: formData.employment.facultyType || 'Administrative',
        reportingManager: formData.employment.reportingManager,
        roleType: formData.employment.roleType,
        specialization: formData.employment.specialization,
        
        // Education details (excluding certificate file)
        highestQualification: formData.education.highestQualification,
        qualificationYear: formData.education.qualificationYear,
        university: formData.education.university,
        qualifications: formData.education.qualifications,
        certifications: formData.education.certifications,
        skills: formData.education.skills,
        percentage: formData.education.percentage || '',
        researchInterests: '',
        
        // Banking details
        banking: {
          accountName: formData.banking.accountName || '',
          accountNumber: formData.banking.accountNumber || '',
          bankName: formData.banking.bankName || '',
          ifscCode: formData.banking.ifscCode || '',
          bankBranch: formData.banking.bankBranch || '',
          passbookFile: formData.banking.passbookFile || null,
        },
        
        // Experience details
        experienceList: experienceList || [],
        
        // Documents
        documents: documents.filter(doc => doc.file).map(doc => ({
          name: doc.name,
          key: doc.key,
          filename: doc.file?.name || '',
          required: doc.required,
          uploadedAt: new Date(),
          url: doc.url || ''
        }))
      };

      // Add all text data to FormData
      Object.keys(profileData).forEach(key => {
        if (key === 'presentAddress' || key === 'permanentAddress' || key === 'banking') {
          // Handle nested objects
          formDataObj.append(key, JSON.stringify(profileData[key]));
        } else if (key === 'experienceList' || key === 'documents') {
          // Handle arrays
          formDataObj.append(key, JSON.stringify(profileData[key]));
        } else if (profileData[key] !== null && profileData[key] !== undefined) {
          formDataObj.append(key, profileData[key].toString());
        }
      });

      // Add certificate file if selected
      if (formData.education.certificate && formData.education.certificate instanceof File) {
        formDataObj.append('certificate', formData.education.certificate);
        // Defensive: don't access .name if not a File
        if (formData.education.certificate.name) {
          console.log('Certificate file added to FormData:', formData.education.certificate.name);
        }
      }
      // Add document files if selected
      documents.forEach(doc => {
        if (doc.file && doc.file instanceof File) {
          const key = doc.key || doc.name.toLowerCase().replace(/\s+/g, '');
          formDataObj.append(`document_${key}`, doc.file);
        }
      });
      // Add passbook file if selected
      if (formData.banking.passbookFile && formData.banking.passbookFile instanceof File) {
        formDataObj.append('passbook', formData.banking.passbookFile);
      }

      console.log('Sending profile data with file upload');

      let response;
      try {
        response = await fetch('http://localhost:5000/api/admin/profile', {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          body: formDataObj,
        });
      } catch (networkError) {
        toast({
          title: "Network Error",
          description: networkError.message || "Failed to connect to server.",
          variant: "destructive",
        });
        setIsSaving(false);
        return;
      }

      let data;
      try {
        data = await response.json();
      } catch (e) {
        toast({
          title: "Server Error",
          description: "Unexpected server response. Please try again later.",
          variant: "destructive",
        });
        setIsSaving(false);
        return;
      }

      if (data.success) {
        toast({
          title: "Profile Updated Successfully",
          description: "All your profile information has been saved successfully.",
        });
        await fetchAdminProfile();
      } else {
        toast({
          title: "Save Failed",
          description: data.message || "Failed to save profile. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      toast({
        title: "Save Failed",
        description: error.message || "Failed to save profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Replace the old handleSameAsPresent with the new handleSameAsPresentCheckbox
  const handleSameAsPresentCheckbox = (checked: boolean | "indeterminate") => {
    const isChecked = checked === true;
    setSameAsPresent(isChecked);
    if (isChecked) {
      setAddressData(prev => ({
        ...prev,
        permanent: { ...prev.present }
      }));
    } else {
      setAddressData(prev => ({
        ...prev,
        permanent: {
          line1: '',
          line2: '',
          city: '',
          state: '',
          pincode: '',
          country: '',
          district: '',
          taluka: ''
        }
      }));
    }
  };

  // Function to format Aadhar number with hyphens after every 4 digits
  const handleAadharChange = (e) => {
    let value = e.target.value;

    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');

    // Limit to 12 digits max
    const limitedDigits = digits.slice(0, 12);

    // Format with hyphens
    let formattedValue = '';
    for (let i = 0; i < limitedDigits.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formattedValue += '-';
      }
      formattedValue += limitedDigits[i];
    }

    // Update the state with formatted value
    handleInputChange('personal', 'aadhar', formattedValue);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Check file size (limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    setIsUploading(true);
    try {
      // Create a temporary URL for preview
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);

      // Here you would typically upload to your server
      // Simulating upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // TODO: Replace this with your actual API call
      // const formData = new FormData();
      // formData.append('image', file);
      // const response = await fetch('/api/upload-profile-image', {
      //   method: 'POST',
      //   body: formData
      // });
 
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  useEffect(() => {
    // Update document title
    document.title = `MET Bhujbal Knowledge City, Nashik`;

  }, [displayData.personal.fullName]);

  // Function to fetch current admin profile
  const fetchAdminProfile = async () => {
    try {
      setIsLoading(true);
      const token = sessionStorage.getItem('authToken');
      
      if (!token) {
        toast({
          title: "Authentication Error",
          description: "Please login again to access your profile.",
          variant: "destructive",
        });
        return;
      }

      const response = await fetch('http://localhost:5000/api/admin/profile', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      console.log('Raw admin data received:', data);

      if (data.success && data.admin) {
        const admin = data.admin;
        
        // Enhanced form data mapping
        setFormData(prev => ({
          personal: {
            ...prev.personal,
            fullName: admin.fullName || `${admin.firstName || ''} ${admin.middleName || ''} ${admin.lastName || ''}`.trim(),
            firstName: admin.firstName || '',
            middleName: admin.middleName || '',
            lastName: admin.lastName || '',
            dob: admin.dateOfBirth ? new Date(admin.dateOfBirth).toISOString().split('T')[0] : (admin.dob ? new Date(admin.dob).toISOString().split('T')[0] : ''),
            birthPlace: admin.birthPlace || '',
            gender: admin.gender || '',
            nationality: admin.nationality || '',
            aadhar: admin.aadharNumber || admin.aadhar || '',
            maritalStatus: admin.maritalStatus || '',
            bloodGroup: admin.bloodGroup || '',
            religion: admin.religion || '',
            category: admin.category || '',
            physicallyChallenged: admin.physicallyChallenged || '',
            languages: admin.languages || '',
            panNumber: admin.panNumber || '',
            passport: admin.passportNumber || admin.passport || '',
            drivingLicense: admin.drivingLicense || '',
            voterID: admin.voterID || '',
            caste: admin.caste || '',
            motherTongue: admin.motherTongue || '',
            fatherName: admin.fatherName || '',
            motherName: admin.motherName || '',
            fatherOccupation: admin.fatherOccupation || '',
            annualFamilyIncome: admin.annualFamilyIncome || '',
            noOfChild: admin.noOfChild || '',
            yourNo: admin.yourNo || '',
            domicile: admin.domicile || '',
            spouseName: admin.spouseName || '',
            spouseRelation: admin.spouseRelation || '',
            vehicleOwnerName: admin.vehicleOwnerName || '',
            vehicleType: admin.vehicleType || '',
            vehicleBrandModel: admin.vehicleBrandModel || '',
            vehicleRegistrationNumber: admin.vehicleRegistrationNumber || '',
            vehicleColor: admin.vehicleColor || '',
            vehicleParkingLocation: admin.vehicleParkingLocation || '',
            guardianName: admin.guardianName || '',
            guardianRelation: admin.guardianRelation || '',
            isPhysicallyChallenged: admin.isPhysicallyChallenged || false,
            physicalChallengeDetails: admin.physicalChallengeDetails || '',
            additionalInfo: admin.additionalInfo || '',
            isHandicapped: admin.isHandicapped || false,
            handicappedCategory: admin.handicappedCategory || '',
            disabilityDescription: admin.disabilityDescription || '',
            wheelchairAccess: admin.wheelchairAccess || false,
            signLanguage: admin.signLanguage || false,
            brailleMaterial: admin.brailleMaterial || false,
            otherAssistance: admin.otherAssistance || false,
            otherAssistanceDetails: admin.otherAssistanceDetails || '',
          },
          contact: {
            ...prev.contact,
            email: admin.email || '',
            phone: admin.phone || '',
            personalEmail: admin.personalEmail || '',
            alternatePhone: admin.alternatePhone || '',
            emergencyName: admin.emergencyContactName || '',
            emergencyPhone: admin.emergencyContactPhone || '',
            emergencyRelation: admin.emergencyContactRelation || '',
            emergencyEmail: admin.emergencyContactEmail || '',
            emergencyName2: admin.emergencyName2 || '',
            emergencyPhone2: admin.emergencyPhone2 || '',
            emergencyRelation2: admin.emergencyRelation2 || '',
          },
          banking: {
            accountName: admin.banking?.accountName || '',
            accountNumber: admin.banking?.accountNumber || '',
            bankName: admin.banking?.bankName || '',
            ifscCode: admin.banking?.ifscCode || '',
            bankBranch: admin.banking?.bankBranch || '',
            passbookFile: admin.banking?.passbookFile || null,
          },
          education: {
            ...prev.education,
            highestQualification: admin.highestQualification || '',
            qualifications: admin.qualifications || '',
            certifications: admin.certifications || '',
            skills: admin.skills || '',
            university: admin.university || '',
            qualificationYear: admin.qualificationYear || '',
            specialization: admin.specialization || '',
            percentage: admin.percentage || '',
            certificate: admin.certificate || null,
          },
          employment: {
            ...prev.employment,
            designation: admin.designation || '',
            joiningDate: admin.joiningDate ? new Date(admin.joiningDate).toISOString().split('T')[0] : '',
            workLocation: admin.workLocation || '',
            facultyType: admin.facultyType || '',
            reportingManager: admin.reportingManager || '',
            institute: admin.institute || '',
            branch: admin.branch || '',
            department: admin.department || '',
            employeeType: admin.employeeType || '',
            experience: admin.experience || '',
            specialization: admin.specialization || '',
            roleType: admin.roleType || '',
          },
          academic: prev.academic, // Keep existing academic data
          experience: prev.experience, // Keep existing experience data
        }));

        // Update address data
        setAddressData({
          present: {
            line1: admin.presentAddress?.line1 || '',
            line2: admin.presentAddress?.line2 || '',
            city: admin.presentAddress?.city || '',
            state: admin.presentAddress?.state || '',
            district: admin.presentAddress?.district || '',
            taluka: admin.presentAddress?.taluka || '',
            pincode: admin.presentAddress?.pincode || '',
            country: admin.presentAddress?.country || 'India',
          },
          permanent: {
            line1: admin.permanentAddress?.line1 || '',
            line2: admin.permanentAddress?.line2 || '',
            city: admin.permanentAddress?.city || '',
            state: admin.permanentAddress?.state || '',
            district: admin.permanentAddress?.district || '',
            taluka: admin.permanentAddress?.taluka || '',
            pincode: admin.permanentAddress?.pincode || '',
            country: admin.permanentAddress?.country || 'India',
          }
        });

        // Update experience list if available
        if (admin.experienceList && admin.experienceList.length > 0) {
          setExperienceList(admin.experienceList);
        }

        // Update documents state
        if (admin.documents && admin.documents.length > 0) {
          setUploadedDocuments(admin.documents); // Save all uploaded docs
          setDocuments(defaultDocuments.map(doc => {
            const uploaded = admin.documents.find(
              d => d.name === doc.name || d.key === doc.key
            );
            if (uploaded) {
              const fileObj = uploaded.file || uploaded;
              return {
                ...doc,
                file: fileObj,
                filename: fileObj.originalName || fileObj.filename || fileObj.name || '',
                size: fileObj.size || uploaded.size || 0,
                url: uploaded.url || `/api/file/documents/${fileObj.filename || fileObj.name}`,
                uploadedAt: fileObj.uploadedAt || uploaded.uploadedAt || null,
                status: 'uploaded',
              };
            }
            return { ...doc, file: null, filename: '', size: 0, url: '', uploadedAt: null, status: 'pending' };
          }));
        } else {
          setUploadedDocuments([]);
          setDocuments(defaultDocuments.map(doc => ({ ...doc, file: null, uploadedAt: null, url: '', filename: '', size: 0, status: 'pending' })));
        }

        console.log('Admin profile loaded successfully');
      } else {
        throw new Error(data.message || 'Failed to fetch profile');
      }
    } catch (error) {
      console.error('Error fetching admin profile:', error);
      toast({
        title: "Error Loading Profile",
        description: "Failed to load your profile data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchAdminProfile();
    }
  }, [user]);

  // Helper function for safe date display
  function safeDateString(dateVal: any): string {
    if (!dateVal) return '-';
    let dateObj = dateVal;
    if (typeof dateObj === 'string' || typeof dateObj === 'number') {
      dateObj = new Date(dateObj);
    }
    if (dateObj instanceof Date && !isNaN(dateObj.getTime())) {
      return dateObj.toLocaleDateString();
    }
    return '-';
  }

  // Document viewer modal at the root
  const renderDocumentViewer = () => {
    if (!viewDoc.open || !viewDoc.doc) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="bg-white rounded-lg shadow-xl w-4/5 h-4/5 max-w-6xl flex flex-col">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-semibold">{viewDoc.doc.name || 'Document Viewer'}</h3>
            <button
              onClick={() => setViewDoc({ open: false, doc: null })}
              className="p-1 rounded-full hover:bg-gray-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden p-1 bg-gray-100">
            {viewDoc.doc.url ? (
              <iframe
                src={viewDoc.doc.url.startsWith('http') ? viewDoc.doc.url : `http://localhost:5000${viewDoc.doc.url}`}
                className="w-full h-full border-0"
                title="Document Viewer"
              />
            ) : viewDoc.doc.file instanceof File ? (
              <iframe
                src={URL.createObjectURL(viewDoc.doc.file)}
                className="w-full h-full border-0"
                title="Document Viewer"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <p>Unable to display document</p>
              </div>
            )}
          </div>
          <div className="p-4 border-t flex justify-end">
            <Button
              onClick={() => setViewDoc({ open: false, doc: null })}
              variant="outline"
              className="mr-2"
            >
              Close
            </Button>
            {(viewDoc.doc.url || viewDoc.doc.file) && (
              <Button
                onClick={() => {
                  if (viewDoc.doc.url) {
                    window.open(
                      viewDoc.doc.url.startsWith('http') 
                        ? viewDoc.doc.url 
                        : `http://localhost:5000${viewDoc.doc.url}`, 
                      '_blank'
                    );
                  } else if (viewDoc.doc.file instanceof File) {
                    const url = URL.createObjectURL(viewDoc.doc.file);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = viewDoc.doc.file.name;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(url);
                  }
                }}
              >
                Download
              </Button>
            )}
          </div>
        </div>You will see the Bank Passbook label with a green right tick, matching your Certificate File style.
      </div>
    );
  };

  // Handler for Bank Passbook view
  const handleViewBankPassbook = () => {
    if (formData.banking?.passbookFile) {
      let fileUrl, fileName;
      if (formData.banking.passbookFile instanceof File) {
        fileUrl = URL.createObjectURL(formData.banking.passbookFile);
        fileName = formData.banking.passbookFile.name;
      } else if (typeof formData.banking.passbookFile === 'object') {
        fileUrl = formData.banking.passbookFile.url || `/api/admin/passbook/${formData.banking.passbookFile.filename}`;
        fileName = formData.banking.passbookFile.originalName || formData.banking.passbookFile.filename || 'Bank_Passbook';
      } else if (typeof formData.banking.passbookFile === 'string' && formData.banking.passbookFile.includes('/')) {
        fileUrl = formData.banking.passbookFile;
        fileName = 'Bank_Passbook';
      }
      setViewDoc({
        open: true,
        doc: {
          name: "Bank Passbook",
          file: formData.banking.passbookFile instanceof File ? formData.banking.passbookFile : null,
          url: fileUrl,
          fileName: fileName
        }
      });
    }
  };

  // Add local state for banking section modal
  const [viewBankPassbook, setViewBankPassbook] = useState({ open: false, doc: null });

  return (
    <div className="space-y-8">
      {/* Place the document viewer at the top level of your component */}
      {renderDocumentViewer()}
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#800000] to-[#cb2020] text-white p-6 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          {/* Middle: Name, role, info */}
          <div className="flex-1 flex flex-col gap-2 order-1 md:order-none">
            <div className="text-2xl font-extrabold text-white leading-tight">BHUJBAL KNOWLEDGE CITY</div>
            <div className="text-base text-white/90 font-semibold mb-1">
              MET's {formData.employment.institute || ''}
              <span className="mx-2">|</span>
              Department of {formData.employment.department || ''}
              <span className="mx-2">|</span>
              Branch of {formData.employment.branch || ''}
              
            </div>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="text-2xl font-bold text-white">{[formData.personal.firstName, formData.personal.middleName, formData.personal.lastName].filter(Boolean).join(' ').trim()}</h2>
              <Badge variant="outline" className="border-amber-500 text-amber-500 flex items-center gap-1 bg-white/10">
                <Star className="h-4 w-4 fill-amber-500" />
                  ADMIN
                </Badge>
              </div>
            <div className="flex items-center gap-2 text-sm text-white/90 mt-1">
              <Mail className="h-4 w-4 text-white" />
              <span className="font-semibold">Email:</span>
              <span>{formData.contact.email || ''}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Phone className="h-4 w-4 text-white" />
              <span className="font-semibold">Phone:</span>
              <span>{formData.contact.phone || '+91 '}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <User2 className="h-4 w-4 text-white" /> {/* Using User2 icon for ID */}
              <span className="font-semibold">ID:</span>
              <span>{user?.id || 'N/A'}</span> {/* Display user login ID */}
            </div>
          </div>
          {/* Right: Avatar */}
          <div className="flex flex-col items-center gap-2 min-w-[140px] order-2 md:order-none">
            <div className="relative flex flex-col items-center gap-2">
              <Avatar className="h-36 w-32 border-4 border-white/20 rounded-md overflow-hidden">
                <AvatarImage src={profileImage} alt="Staff" className="object-cover h-full w-full rounded-md" />
                <AvatarFallback className="bg-white text-[#DC2626] text-xl rounded-md">STAFF</AvatarFallback>
              </Avatar>
              {/* Active Badge */}
              <Badge className="border-green-600 text-green-800 flex items-center justify-center gap-1 bg-green-200 font-bold px-4 py-0.5 rounded-full shadow-green-400 shadow-lg transition-all duration-200 hover:bg-green-300 hover:ring-2 hover:ring-green-500 hover:shadow-green-500/50 cursor-pointer w-[120px]">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                <span className="whitespace-nowrap">Profile Active</span>
              </Badge>
              {/* Joining Date */}
              <div className="flex items-center gap-2 text-sm text-white/90 mt-2">
                <Calendar className="h-4 w-4 text-white" />
                <span className="font-semibold">Joining Date:</span>
                <span>{formData.employment.joiningDate || 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: '#800000' }}>Profile Management</h2>
            <p className="text-muted-foreground">View and update your personal information.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsViewMode(true)}
              className="gap-1 bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020]"
            >
              <Eye className="h-4 w-4" />
              <span>View Form</span>
            </Button>
            <Button
              onClick={() => setIsViewMode(false)}
              className="gap-1 bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020]"
            >
                  <Save className="h-4 w-4" />
              <span>Edit</span>
            </Button>
            {/* Download button */}
            <Button
              onClick={() => {
                // Download profile logic here
                window.print(); // Placeholder for download
              }}
              className="gap-1 bg-red-700 text-white border-none shadow-md hover:bg-red-800"
            >
              <Download className="h-4 w-4" />
              <span>Download Profile</span>
            </Button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isViewMode ? (
            <motion.div
              key="view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-8 space-y-8 bg-white rounded-2xl shadow-2xl max-w-6xl mx-auto my-8 print:shadow-none print:rounded-none print:max-w-full print:p-4"
            >
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="flex justify-center items-center gap-4">
                  <div className="w-28 h-28 flex-shrink-0 flex items-center justify-center">
                    <img
                      src="/metlogo.jpg"
                      alt="MET Logo"
                      className="h-20 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center">
                    <h1 className="text-3xl font-bold" style={{ color: '#800000' }}>BHUJBAL KNOWLEDGE CITY</h1>
                    <h2 className="text-xl text-gray-600">MET's {formData.employment.institute || ''}</h2>
                  </div>
                </div>
                <p className="text-gray-600 text-center ml-8">Bhujbal Knowledge City, Adgaon, Nashik, 422 003</p>
              </div>

              {/* Staff Info Header Box - improved layout */}
              <div className="bg-white p-6 rounded-lg border border-gray-300 mb-6 flex flex-col md:flex-row items-center gap-8">
                {/* Avatar */}
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="border-2 border-gray-300 bg-gray-50 rounded-xl p-2 shadow-sm flex items-center justify-center">
                    <Avatar className="h-36 w-28 border-4 border-white/20 rounded-md overflow-hidden">
                      <AvatarImage src={profileImage} alt="Staff" className="object-cover h-full w-full rounded-md" />
                      <AvatarFallback className="bg-white text-[#DC2626] text-xl rounded-md">STAFF</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                {/* Info */}
                <div className="flex-1 w-full">
                  <div className="flex flex-col gap-2">
                    {/* Name and Badge */}
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-900">{[formData.personal.firstName, formData.personal.middleName, formData.personal.lastName].filter(Boolean).join(' ').trim()}</span>
                      <Badge variant="outline" className="border-amber-500 text-amber-500 flex items-center gap-1 bg-white/10 px-3 py-1 font-bold"> <Star className="h-4 w-4 fill-amber-500" /> ADMIN</Badge>
                    </div>
                    {/* Institute, Department, Branch */}
                    <div className="flex flex-wrap gap-6 mt-2">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Building className="h-4 w-4 text-[#800000]" />
                        <span>MET's {formData.employment.institute || ''}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <BookOpen className="h-4 w-4 text-[#800000]" />
                        <span>Department of {formData.employment.department || ''}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <BookOpen className="h-4 w-4 text-[#800000]" />
                        <span>Branch of {formData.employment.branch || ''}</span>
                      </div>
                    </div>
                    {/* Email and Phone */}
                    <div className="flex flex-wrap gap-6 mt-2">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Mail className="h-4 w-4 text-[#800000]" />
                        <span className="font-semibold">Email:</span>
                        <span>{formData.contact.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Phone className="h-4 w-4 text-[#800000]" />
                        <span className="font-semibold">Phone:</span>
                        <span>{formData.contact.phone}</span>
                      </div>
                    </div>
                    {/* ID */}
                    <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
                      <User2 className="h-4 w-4 text-[#800000]" /> {/* Using User2 icon for ID */}
                      <span className="font-semibold">ID:</span>
                      <span>{user?.id || 'N/A'}</span> {/* Display user login ID */}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Details (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8" id="PersonalDetailsView">
                <h3 className="text-lg font-semibold text-gray-800 mb-4" id="PersonalDetailsHeading">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700">
                  <div id="FirstNameView"><span className="font-semibold">First Name:</span> {formData.personal.firstName}</div>
                  <div id="MiddleNameView"><span className="font-semibold">Middle Name:</span> {formData.personal.middleName}</div>
                  <div id="LastNameView"><span className="font-semibold">Last Name:</span> {formData.personal.lastName}</div>
                  <div><span className="font-semibold">Date of Birth:</span> {formData.personal.dob}</div>
                  <div><span className="font-semibold">Birth Place:</span> {formData.personal.birthPlace}</div>
                  <div><span className="font-semibold">Gender:</span> {formData.personal.gender}</div>
                  <div><span className="font-semibold">Blood Group:</span> {formData.personal.bloodGroup}</div>
                  <div><span className="font-semibold">Marital Status:</span> {formData.personal.maritalStatus}</div>
                  <div><span className="font-semibold">Mother Tongue:</span> {formData.personal.motherTongue}</div>
                  <div><span className="font-semibold">Nationality:</span> {formData.personal.nationality}</div>
                  <div><span className="font-semibold">Religion:</span> {formData.personal.religion}</div>
                  <div><span className="font-semibold">Category:</span> {formData.personal.category}</div>
                  <div><span className="font-semibold">Caste:</span> {formData.personal.caste}</div>
                  <div><span className="font-semibold">Domicile:</span> {formData.personal.domicile}</div>
                  <div><span className="font-semibold">Aadhar Number:</span> {formData.personal.aadhar}</div>
                  <div><span className="font-semibold">PAN Number:</span> {formData.personal.panNumber}</div>
                </div>
                <Separator className="my-4" />
                <div className="mb-2">
                  <h3 className="text-lg font-semibold">Family Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700">
                  <div><span className="font-semibold">Father's Name:</span> {formData.personal.fatherName}</div>
                  <div><span className="font-semibold">Mother's Name:</span> {formData.personal.motherName}</div>
                  <div><span className="font-semibold">Father's Occupation:</span> {formData.personal.fatherOccupation}</div>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                  <div><span className="font-semibold">No. of Children:</span> {formData.personal.noOfChild}</div>
                  <div><span className="font-semibold">Your No.:</span> {formData.personal.yourNo}</div>
                  <div><span className="font-semibold">Annual Family Income:</span> {formData.personal.annualFamilyIncome}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  <div><span className="font-semibold">Spouse Name:</span> {formData.personal.spouseName}</div>
                  <div><span className="font-semibold">Spouse Relation:</span> {formData.personal.spouseRelation}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                  <div><span className="font-semibold">Guardian Name:</span> {formData.personal.guardianName}</div>
                  <div><span className="font-semibold">Guardian Relation:</span> {formData.personal.guardianRelation}</div>
                </div>
                {/* Vehicle Information Section (view mode) */}
                <Separator className="my-4" />
                <div className="mb-2">
                  <h3 className="text-lg font-semibold">Vehicle Information</h3>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-3 gap-6">
                  <div><span className="font-semibold">Owner Name:</span> {formData.personal.vehicleOwnerName}</div>
                  <div><span className="font-semibold">Vehicle Type:</span> {formData.personal.vehicleType}</div>
                  <div><span className="font-semibold">Vehicle Brand/Model:</span> {formData.personal.vehicleBrandModel}</div>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                  <div><span className="font-semibold">Registration Number:</span> {formData.personal.vehicleRegistrationNumber}</div>
                  <div><span className="font-semibold">Vehicle Color:</span> {formData.personal.vehicleColor}</div>
                  <div><span className="font-semibold">Parking Location:</span> {formData.personal.vehicleParkingLocation}</div>
                </div>
              </div>

              {/* Contact Details (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700">
                  <div><span className="font-semibold">Official Email:</span> {formData.contact.email}</div>
                  <div><span className="font-semibold">Official Phone:</span> {formData.contact.phone}</div>
                  <div><span className="font-semibold">Alternate Email:</span> {formData.contact.personalEmail}</div>
                  <div><span className="font-semibold">Alternate Phone:</span> {formData.contact.alternatePhone}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 mt-6">Emergency Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700">
                  <div><span className="font-semibold">Emergency Contact Name:</span> {formData.contact.emergencyName}</div>
                  <div><span className="font-semibold">Emergency Contact Phone:</span> {formData.contact.emergencyPhone}</div>
                  <div><span className="font-semibold">Emergency Contact Relation:</span> {formData.contact.emergencyRelation}</div>
                  <div><span className="font-semibold">Second Emergency Contact Name:</span> {formData.contact.emergencyName2}</div>
                  <div><span className="font-semibold">Second Emergency Contact Phone:</span> {formData.contact.emergencyPhone2}</div>
                  <div><span className="font-semibold">Second Emergency Contact Relation:</span> {formData.contact.emergencyRelation2}</div>
                </div>
              </div>

              {/* Address Details (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8" id="AddressDetailsView">
                <h3 className="text-lg font-semibold text-gray-800 mb-4" id="AddressDetailsHeading">Address Details</h3>
                <h4 className="font-semibold text-gray-700 mb-2" id="PresentAddressHeading">Present Address</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700 mb-4">
                  <div id="PresentAddressLine1View"><span className="font-semibold">Address Line 1:</span> {addressData.present.line1}</div>
                  <div id="PresentAddressLine2View"><span className="font-semibold">Address Line 2:</span> {addressData.present.line2}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-4">
                  <div><span className="font-semibold">Country:</span> {addressData.present.country}</div>
                  <div><span className="font-semibold">State:</span> {addressData.present.state}</div>
                  <div><span className="font-semibold">District:</span> {addressData.present.district}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-4">
                  <div><span className="font-semibold">City:</span> {addressData.present.city}</div>
                  <div><span className="font-semibold">Taluka:</span> {addressData.present.taluka}</div>
                  <div><span className="font-semibold">PIN Code:</span> {addressData.present.pincode}</div>
                </div>
                {!sameAsPresent && (
                  <>
                    <h4 className="font-semibold text-gray-700 mb-2 mt-4">Permanent Address</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700 mb-4">
                      <div><span className="font-semibold">Address Line 1:</span> {addressData.permanent.line1}</div>
                      <div><span className="font-semibold">Address Line 2:</span> {addressData.permanent.line2}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-4">
                      <div><span className="font-semibold">Country:</span> {addressData.permanent.country}</div>
                      <div><span className="font-semibold">State:</span> {addressData.permanent.state}</div>
                      <div><span className="font-semibold">District:</span> {addressData.permanent.district}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700">
                      <div><span className="font-semibold">City:</span> {addressData.permanent.city}</div>
                      <div><span className="font-semibold">Taluka:</span> {addressData.permanent.taluka}</div>
                      <div><span className="font-semibold">PIN Code:</span> {addressData.permanent.pincode}</div>
                    </div>
                  </>
                )}
              </div>

              {/* Employment Details (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Employment Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">Institute:</span> {formData.employment.institute}</div>
                  <div><span className="font-semibold">Department:</span> {formData.employment.department}</div>
                  <div><span className="font-semibold">Branch:</span> {formData.employment.branch}</div>
                  <div><span className="font-semibold">Employee Type:</span> {formData.employment.employeeType}</div>
                  <div><span className="font-semibold">Joining Date:</span> {formData.employment.joiningDate}</div>
                  <div><span className="font-semibold">Total Year of Experience:</span> {formData.employment.experience}</div>
                  <div><span className="font-semibold">Reporting To:</span> {formData.employment.reportingManager}</div>
                  <div><span className="font-semibold">Role Type:</span> {formData.employment.roleType}</div>
                  <div><span className="font-semibold">Area of Specialization:</span> {formData.employment.specialization}</div>
                </div>
              </div>

              {/* Education & Qualifications (view mode, plain text) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Education & Qualifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">Highest Qualification:</span> {formData.education.highestQualification}</div>
                  <div><span className="font-semibold">University/Institute:</span> {formData.education.university}</div>
                  <div><span className="font-semibold">Qualification Year:</span> {formData.education.qualificationYear}</div>
                  <div><span className="font-semibold">Specialization:</span> {formData.education.specialization}</div>
                  <div><span className="font-semibold">Percentage:</span> {formData.education.percentage}</div>
                  <div>
                    {formData.education.certificate ? (
                      <span className="flex items-center gap-3 text-base text-gray-800">
                        <span className="font-semibold">Certificate File:</span>
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-normal text-gray-700 ml-1">{formData.education.certificate.name}</span>
                      </span>
                    ) : (
                      <span className="font-semibold">Certificate File:</span>
                    )}
                  </div>
                </div>
                <div className="mb-2 font-semibold">Educational Qualifications:</div>
                <div className="mb-4 text-gray-700 whitespace-pre-line">{formData.education.qualifications}</div>
                <div className="mb-2 font-semibold">Certifications & Additional Qualifications:</div>
                <div className="mb-4 text-gray-700 whitespace-pre-line">{formData.education.certifications}</div>
                <div className="mb-2 font-semibold">Skills & Expertise:</div>
                <div className="mb-4 text-gray-700 whitespace-pre-line">{formData.education.skills}</div>
              </div>

              {/* Previous Experience (view mode, all fields, horizontal row, separated) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Previous Experience</h3>
                <div className="space-y-6">
                  {experienceList && experienceList.length > 0 ? (
                    experienceList.map((exp, idx) => (
                      <div key={idx} className="border-b last:border-b-0 pb-4 last:pb-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-1 text-base text-gray-700">
                          <div><span className="font-semibold">Post Held:</span> {exp.postHeld}</div>
                          <div><span className="font-semibold">Institute/Firm:</span> {exp.instituteFirm}</div>
                          <div><span className="font-semibold">From Date:</span> {safeDateString(exp.fromDate)}</div>
                          <div><span className="font-semibold">To Date:</span> {safeDateString(exp.toDate)}</div>
                          <div><span className="font-semibold">Total Experience (Years):</span> {exp.totalExperienceYears}</div>
                          <div><span className="font-semibold">Employee Type:</span> {exp.experienceType}</div>
                          <div><span className="font-semibold">Area of Specialization:</span> {exp.areaSpecialization}</div>
                          <div className="md:col-span-2"><span className="font-semibold">Work Description:</span> {exp.workDescription}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-500">No previous experience listed.</div>
                  )}
                </div>
              </div>

              {/* Documents (view mode: 3 columns, only uploaded, green tick for uploaded) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Documents</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {documents.filter(doc => doc.file).map((doc, idx) => (
                    <div key={doc.key} className="flex items-center gap-3 text-base text-gray-800">
                      <span className="font-semibold">{doc.name}</span>
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      {/* Defensive uploadedAt display */}
                      {doc.uploadedAt && (
                        <span className="text-xs text-muted-foreground ml-2">
                          Uploaded on: {safeDateString(doc.uploadedAt)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Banking Information */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Banking Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">Account Name:</span> {formData.banking.accountName}</div>
                  <div><span className="font-semibold">Account Number:</span> {formData.banking.accountNumber}</div>
                  <div><span className="font-semibold">Bank Name:</span> {formData.banking.bankName}</div>
                  <div><span className="font-semibold">IFSC Code:</span> {formData.banking.ifscCode}</div>
                  <div><span className="font-semibold">Bank Branch:</span> {formData.banking.bankBranch}</div>
                  {/* Bank Passbook row in view mode: show green tick like Documents */}
                  {isViewMode && formData.banking?.passbookFile && (
                    <div className="flex items-center gap-2 col-span-2">
                      <span className="font-semibold">Bank Passbook:</span>
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                  )}
                  {/* In edit mode, keep the upload UI as before */}
                  {!isViewMode && (
                    <div className="flex items-center gap-2 mt-2 col-span-2">
                      <span className="font-semibold">Bank Passbook <span className="text-red-500">*</span>:</span>
                      {formData.banking?.passbookFile ? (
                        <>
                          <span className="text-blue-700 underline font-semibold">
                            {formData.banking.passbookFile instanceof File
                              ? formData.banking.passbookFile.name
                              : (formData.banking.passbookFile.originalName ||
                                 formData.banking.passbookFile.filename ||
                                 formData.banking.passbookFile.name ||
                                 'Bank_Passbook.pdf')
                            }
                          </span>
                          <span className="text-xs text-gray-500">
                            (
                            {formData.banking.passbookFile instanceof File
                              ? (formData.banking.passbookFile.size / 1024).toFixed(1)
                              : ((formData.banking.passbookFile.size || 0) / 1024).toFixed(1)
                            } KB)
                          </span>
                          <button
                            type="button"
                            className="ml-2 px-2 py-1 rounded bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                            onClick={handleViewBankPassbook}
                          >
                            View
                          </button>
                          <button
                            type="button"
                            className="ml-1 px-2 py-1 rounded bg-green-600 text-white text-xs font-semibold hover:bg-green-700"
                            onClick={() => {
                              if (formData.banking.passbookFile instanceof File) {
                                const downloadUrl = URL.createObjectURL(formData.banking.passbookFile);
                                const link = document.createElement('a');
                                link.href = downloadUrl;
                                link.download = formData.banking.passbookFile.name || 'Bank_Passbook';
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                                URL.revokeObjectURL(downloadUrl);
                              } else if (formData.banking.passbookFile && typeof formData.banking.passbookFile === 'object') {
                                const downloadUrl = formData.banking.passbookFile.url || `/api/admin/passbook/${formData.banking.passbookFile.filename}`;
                                if (downloadUrl) {
                                  window.open(downloadUrl, '_blank');
                                }
                              } else if (typeof formData.banking.passbookFile === 'string') {
                                window.open(formData.banking.passbookFile, '_blank');
                              }
                            }}
                          >
                            Download
                          </button>
                          <button
                            type="button"
                            className="ml-1 px-2 py-1 rounded bg-red-100 text-red-700 text-xs font-semibold border border-red-200 hover:bg-red-200"
                            onClick={() => handleInputChange("banking", "passbookFile", null)}
                          >
                            Remove
                          </button>
                        </>
                      ) : (
                        <span className="text-gray-400">No file chosen</span>
                      )}
                    </div>
                  )}
                </div>
                {/* Verification section aligned with the rest */}
                <div className="bg-muted/20 rounded-md p-4 mt-4 border border-dashed">
                  <div className="flex items-center gap-2 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <p className="text-sm font-medium">Verification</p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Please double-check all banking details for accuracy. Errors may lead to failed transactions.
                  </p>
                </div>
              </div>

              
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <ScrollArea className="w-full">
                  <TabsList className="w-full border-b px-0 mb-4 flex justify-between">
                    <TabsTrigger value="personal" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <User className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'personal' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'personal' ? 'active' : undefined}>Personal</span>
                    </TabsTrigger>
                    <TabsTrigger value="contact" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <Phone className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'contact' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'contact' ? 'active' : undefined}>Contact</span>
                    </TabsTrigger>
                    <TabsTrigger value="address" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <MapPin className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'address' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'address' ? 'active' : undefined}>Address</span>
                    </TabsTrigger>
                    <TabsTrigger value="employment" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <Briefcase className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'employment' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'employment' ? 'active' : undefined}>Employment</span>
                    </TabsTrigger>
                    <TabsTrigger value="education" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <GraduationCap className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'education' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'education' ? 'active' : undefined}>Education</span>
                    </TabsTrigger>
                    <TabsTrigger value="experience" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <Award className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'experience' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'experience' ? 'active' : undefined}>Experience</span>
                    </TabsTrigger>
                    <TabsTrigger value="documents" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <FileText className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'documents' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'documents' ? 'active' : undefined}>Documents</span>
                    </TabsTrigger>
                    <TabsTrigger value="banking" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{textShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                      <CreditCard className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'banking' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'banking' ? 'active' : undefined}>Banking</span>
                    </TabsTrigger>
                  </TabsList>
                </ScrollArea>

                <TabsContent value="personal" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <User2 className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Personal Information</CardTitle>
                      </div>
                      <CardDescription>Update your personal details</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {/* Main Personal Fields */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* First Name */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="firstName" field="firstName">First Name</RequiredLabel>
                          <Input
                            id="firstName"
                            placeholder="First Name"
                            value={formData.personal.firstName || ''}
                            onChange={(e) => handleInputChange('personal', 'firstName', e.target.value)}
                          />
                        </div>
                        {/* Middle Name */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="middleName" field="middleName">Middle Name</RequiredLabel>
                          <Input
                            id="middleName"
                            placeholder="Middle Name"
                            value={formData.personal.middleName || ''}
                            onChange={(e) => handleInputChange('personal', 'middleName', e.target.value)}
                          />
                        </div>
                        {/* Last Name */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="lastName" field="lastName">Last Name</RequiredLabel>
                          <Input
                            id="lastName"
                            placeholder="Last Name"
                            value={formData.personal.lastName || ''}
                            onChange={(e) => handleInputChange('personal', 'lastName', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Gender */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="gender" field="gender">Gender</RequiredLabel>
                          <Select
                            value={formData.personal.gender || ''}
                            onValueChange={(value) => handleInputChange('personal', 'gender', value)}
                          >
                            <SelectTrigger id="gender">
                              <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {/* Blood Group */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="bloodGroup" field="bloodGroup">Blood Group</RequiredLabel>
                          <Select
                            value={formData.personal.bloodGroup || ''}
                            onValueChange={(value) => handleInputChange('personal', 'bloodGroup', value)}
                          >
                            <SelectTrigger id="bloodGroup">
                              <SelectValue placeholder="Select Blood Group" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="A+">A+</SelectItem>
                              <SelectItem value="A-">A-</SelectItem>
                              <SelectItem value="B+">B+</SelectItem>
                              <SelectItem value="B-">B-</SelectItem>
                              <SelectItem value="AB+">AB+</SelectItem>
                              <SelectItem value="AB-">AB-</SelectItem>
                              <SelectItem value="O+">O+</SelectItem>
                              <SelectItem value="O-">O-</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Date of Birth */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="dob" field="dob">Date of Birth</RequiredLabel>
                          <Input
                            id="dob"
                            type="date"
                            value={formData.personal.dob || ''}
                            onChange={(e) => handleInputChange('personal', 'dob', e.target.value)}
                          />
                        </div>
                        {/* Birth Place */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="birthPlace" field="birthPlace">Birth Place</RequiredLabel>
                          <Input
                            id="birthPlace"
                            placeholder="Place of Birth"
                            value={formData.personal.birthPlace || ''}
                            onChange={(e) => handleInputChange('personal', 'birthPlace', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Nationality */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="nationality" field="nationality">Nationality</RequiredLabel>
                          <Select
                            value={formData.personal.nationality || ''}
                            onValueChange={(value) => handleInputChange('personal', 'nationality', value)}
                          >
                            <SelectTrigger id="nationality">
                              <SelectValue placeholder="Select Nationality" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Indian">Indian</SelectItem>
                              <SelectItem value="Afghan">Afghan</SelectItem>
                              <SelectItem value="Australian">Australian</SelectItem>
                              <SelectItem value="Bangladeshi">Bangladeshi</SelectItem>
                              <SelectItem value="British">British</SelectItem>
                              <SelectItem value="Canadian">Canadian</SelectItem>
                              <SelectItem value="Chinese">Chinese</SelectItem>
                              <SelectItem value="American">American</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {/* Religion */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="religion" field="religion">Religion</RequiredLabel>
                          <Select
                            value={formData.personal.religion || ''}
                            onValueChange={(value) => handleInputChange('personal', 'religion', value)}
                          >
                            <SelectTrigger id="religion">
                              <SelectValue placeholder="Select Religion" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Hindu">Hindu</SelectItem>
                              <SelectItem value="Muslim">Muslim</SelectItem>
                              <SelectItem value="Christian">Christian</SelectItem>
                              <SelectItem value="Sikh">Sikh</SelectItem>
                              <SelectItem value="Buddhist">Buddhist</SelectItem>
                              <SelectItem value="Jain">Jain</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
                        {/* Category */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="category" field="category">Category</RequiredLabel>
                          <Select
                            value={formData.personal.category || ''}
                            onValueChange={(value) => handleInputChange('personal', 'category', value)}
                          >
                            <SelectTrigger id="category">
                              <SelectValue placeholder="Select Category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="General">General</SelectItem>
                              <SelectItem value="OBC">OBC</SelectItem>
                              <SelectItem value="SC">SC</SelectItem>
                              <SelectItem value="ST">ST</SelectItem>
                              <SelectItem value="EWS">EWS</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {/* Caste */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="caste" field="caste">Caste</RequiredLabel>
                          <Input
                            id="caste"
                            placeholder="Enter Caste"
                            value={formData.personal.caste || ''}
                            onChange={(e) => handleInputChange('personal', 'caste', e.target.value)}
                          />
                        </div>
                      </div>
                      {/* Aadhar Card and PAN Card */}
                      <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-4">
                        {/* Aadhar Card */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="aadhar" field="aadhar">Aadhar Card</RequiredLabel>
                           <Input
                             id="aadhar"
                             placeholder="Enter Aadhar Number"
                             value={formData.personal.aadhar || ''}
                             onChange={handleAadharChange}
                           />
                         </div>
                        {/* PAN Card */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="panNumber" field="panNumber">PAN Card</RequiredLabel>
                           <Input
                             id="panNumber"
                             placeholder="Enter PAN Number"
                             value={formData.personal.panNumber || ''}
                             onChange={(e) => handleInputChange('personal', 'panNumber', e.target.value)}
                           />
                         </div>
                       </div>
                      {/* Marital Status, Mother Tongue, Domicile */}
                       <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                         {/* Marital Status */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="maritalStatus" field="maritalStatus">Marital Status</RequiredLabel>
                           <Select
                             value={formData.personal.maritalStatus || ''}
                             onValueChange={(value) => handleInputChange('personal', 'maritalStatus', value)}
                           >
                             <SelectTrigger id="maritalStatus">
                               <SelectValue placeholder="Select Marital Status" />
                             </SelectTrigger>
                             <SelectContent>
                               <SelectItem value="Single">Single</SelectItem>
                               <SelectItem value="Married">Married</SelectItem>
                               <SelectItem value="Divorced">Divorced</SelectItem>
                               <SelectItem value="Widowed">Widowed</SelectItem>
                             </SelectContent>
                           </Select>
                         </div>
                         {/* Mother Tongue */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="motherTongue" field="motherTongue">Mother Tongue</RequiredLabel>
                           <Select
                             value={formData.personal.motherTongue || ''}
                             onValueChange={(value) => handleInputChange('personal', 'motherTongue', value)}
                           >
                             <SelectTrigger id="motherTongue">
                               <SelectValue placeholder="Select Mother Tongue" />
                             </SelectTrigger>
                             <SelectContent>
                               <SelectItem value="Hindi">Hindi</SelectItem>
                               <SelectItem value="English">English</SelectItem>
                               <SelectItem value="Marathi">Marathi</SelectItem>
                               <SelectItem value="Other">Other</SelectItem>
                             </SelectContent>
                           </Select>
                         </div>
                         {/* Domicile */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="domicile" field="domicile">Domicile</RequiredLabel>
                           <Input
                             id="domicile"
                             placeholder="Domicile"
                             value={formData.personal.domicile || ''}
                             onChange={(e) => handleInputChange('personal', 'domicile', e.target.value)}
                           />
                         </div>
                       </div>
                       <Separator className="my-4" />
                       <div className="flex items-center gap-2 mb-2">
                         <Users className="h-5 w-5 text-[#800000]" />
                         <h3 className="text-lg font-semibold">Family Details</h3>
                       </div>
                       <div className="grid grid-cols-3 md:grid-cols-3 gap-6">
                         {/* Father Name */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="fatherName" field="fatherName">Father's Name</RequiredLabel>
                           <Input
                             id="fatherName"
                             placeholder="Father's Name"
                             value={formData.personal.fatherName || ''}
                             onChange={(e) => handleInputChange('personal', 'fatherName', e.target.value)}
                           />
                         </div>
                         {/* Mother Name */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="motherName" field="motherName">Mother's Name</RequiredLabel>
                           <Input
                             id="motherName"
                             placeholder="Mother's Name"
                             value={formData.personal.motherName || ''}
                             onChange={(e) => handleInputChange('personal', 'motherName', e.target.value)}
                           />
                         </div>
                         {/* Father Occupation */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="fatherOccupation" field="fatherOccupation">Father's Occupation</RequiredLabel>
                           <Input
                             id="fatherOccupation"
                             placeholder="Father's Occupation"
                             value={formData.personal.fatherOccupation || ''}
                             onChange={(e) => handleInputChange('personal', 'fatherOccupation', e.target.value)}
                           />
                         </div>
                       </div>
                       <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                         {/* No of Child */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="noOfChild" field="noOfChild">No. of Children</RequiredLabel>
                           <Input
                             id="noOfChild"
                             placeholder="No. of Children"
                             value={formData.personal.noOfChild || ''}
                             onChange={(e) => handleInputChange('personal', 'noOfChild', e.target.value)}
                           />
                         </div>
                         {/* Your No. */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="yourNo" field="yourNo">Your No.</RequiredLabel>
                           <Input
                             id="yourNo"
                             placeholder="Your No."
                             value={formData.personal.yourNo || ''}
                             onChange={(e) => handleInputChange('personal', 'yourNo', e.target.value)}
                           />
                         </div>
                         {/* Annual Family Income */}
                         <div className="space-y-2">
                           <RequiredLabel htmlFor="annualFamilyIncome" field="annualFamilyIncome">Annual Family Income</RequiredLabel>
                           <Input
                             id="annualFamilyIncome"
                             placeholder="Annual Income"
                             value={formData.personal.annualFamilyIncome || ''}
                             onChange={(e) => handleInputChange('personal', 'annualFamilyIncome', e.target.value)}
                           /> 
                         </div>
                       </div>
                       {/* Spouse Name and Relation (always show below annual income) */}
                       <div className="grid grid-cols-4 md:grid-cols-4 gap-6 mt-4">
                         <div className="space-y-2">
                           <Label htmlFor="spouseName">Spouse Name</Label>
                           <Input
                             id="spouseName"
                             placeholder="Spouse Name"
                             value={formData.personal.spouseName || ''}
                             onChange={(e) => handleInputChange('personal', 'spouseName', e.target.value)}
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="spouseRelation">Spouse Relation</Label>
                           <Input
                             id="spouseRelation"
                             placeholder="Spouse Relation"
                             value={formData.personal.spouseRelation || ''}
                             onChange={(e) => handleInputChange('personal', 'spouseRelation', e.target.value)}
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="guardianName">Guardian Name</Label>
                           <Input
                             id="guardianName"
                             placeholder="Guardian Name"
                             value={formData.personal.guardianName || ''}
                             onChange={(e) => handleInputChange('personal', 'guardianName', e.target.value)}
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="guardianRelation">Guardian Relation</Label>
                           <Input
                             id="guardianRelation"
                             placeholder="Guardian Relation"
                             value={formData.personal.guardianRelation || ''}
                             onChange={(e) => handleInputChange('personal', 'guardianRelation', e.target.value)}
                           />
                         </div>
                       </div>
                       <Separator className="my-4" />
                       <div className="flex items-center gap-2 mb-2">
                         <Car className="h-5 w-5 text-[#800000]" />
                         <h3 className="text-lg font-semibold">Vehicle Details</h3>
                       </div>
                       <div className="grid grid-cols-3 md:grid-cols-3 gap-6">
                         <div className="space-y-2">
                           <Label htmlFor="vehicleOwnerName">Owner Name</Label>
                           <Input
                             id="vehicleOwnerName"
                             placeholder="Owner Name"
                             value={formData.personal.vehicleOwnerName || ''}
                             onChange={e => handleInputChange('personal', 'vehicleOwnerName', e.target.value)}
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="vehicleType">Vehicle Type</Label>
                           <Input
                             id="vehicleType"
                             placeholder="2/4 wheeler"
                             value={formData.personal.vehicleType || ''}
                             onChange={e => handleInputChange('personal', 'vehicleType', e.target.value)}
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="vehicleBrandModel">Vehicle Brand/Model</Label>
                           <Input
                             id="vehicleBrandModel"
                             placeholder="Brand/Model"
                             value={formData.personal.vehicleBrandModel || ''}
                             onChange={e => handleInputChange('personal', 'vehicleBrandModel', e.target.value)}
                           />
                         </div>
                       </div>
                       <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                         <div className="space-y-2">
                           <Label htmlFor="vehicleRegistrationNumber">Vehicle Number Plate</Label>
                           <Input
                             id="vehicleRegistrationNumber"
                             placeholder="Vehicle Number Plate"
                             value={formData.personal.vehicleRegistrationNumber || ''}
                             onChange={e => handleInputChange('personal', 'vehicleRegistrationNumber', e.target.value)}
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="vehicleColor">Vehicle Color</Label>
                           <Input
                             id="vehicleColor"
                             placeholder="Color"
                             value={formData.personal.vehicleColor || ''}
                             onChange={e => handleInputChange('personal', 'vehicleColor', e.target.value)}
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="vehicleParkingLocation">Parking Location</Label>
                           <Input
                             id="vehicleParkingLocation"
                             placeholder="Parking Location"
                             value={formData.personal.vehicleParkingLocation || ''}
                             onChange={e => handleInputChange('personal', 'vehicleParkingLocation', e.target.value)}
                           />
                         </div>
                       </div>
                       {/* Physical Disability Information section from UpdateProfile.tsx */}
                       <Separator className="my-4" />
                       <div className="flex items-center gap-2 mb-2">
                         <Star className="h-5 w-5 text-[#800000]" />
                         <h3 className="text-lg font-semibold">Physical Disability Details</h3>
                       </div>
                       <div className="bg-muted/20 rounded-lg p-6 border border-dashed">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="space-y-4">
                             <div className="flex items-center space-x-2">
                               <Switch
                                 id="isHandicapped"
                                 checked={formData.personal.isHandicapped}
                                 onCheckedChange={checked => handleInputChange('personal', 'isHandicapped', checked)}
                                 className="data-[state=checked]:bg-[#800000]"
                               />
                               <Label htmlFor="isHandicapped" className="text-base font-medium">Do you have any physical disability?</Label>
                             </div>
                             {formData.personal.isHandicapped && (
                               <div className="space-y-4 pl-8 border-l-2 border-[#800000]/20">
                                 <div className="space-y-2">
                                   <Label className="text-sm font-medium">Disability Category</Label>
                                   <div className="grid grid-cols-2 gap-4 mt-2">
                                     <RadioGroup
                                       value={formData.personal.handicappedCategory}
                                       onValueChange={value => handleInputChange('personal', 'handicappedCategory', value)}
                                       className="grid grid-cols-2 gap-4"
                                     >
                                       <div className="flex items-center space-x-2">
                                         <RadioGroupItem value="visual" id="visual" />
                                         <Label htmlFor="visual" className="text-sm">Visual Impairment</Label>
                                       </div>
                                       <div className="flex items-center space-x-2">
                                         <RadioGroupItem value="hearing" id="hearing" />
                                         <Label htmlFor="hearing" className="text-sm">Hearing Impairment</Label>
                                       </div>
                                       <div className="flex items-center space-x-2">
                                         <RadioGroupItem value="mobility" id="mobility" />
                                         <Label htmlFor="mobility" className="text-sm">Mobility Impairment</Label>
                                       </div>
                                       <div className="flex items-center space-x-2">
                                         <RadioGroupItem value="speech" id="speech" />
                                         <Label htmlFor="speech" className="text-sm">Speech Impairment</Label>
                                       </div>
                                     </RadioGroup>
                                   </div>
                                 </div>
                                 <div className="space-y-2">
                                   <Label htmlFor="disabilityDescription" className="text-sm font-medium">Description</Label>
                                   <Textarea
                                     id="disabilityDescription"
                                     placeholder="Please provide details about your disability"
                                     className="min-h-[100px]"
                                     value={formData.personal.disabilityDescription || ''}
                                     onChange={e => handleInputChange('personal', 'disabilityDescription', e.target.value)}
                                   />
                                 </div>
                                 <div className="space-y-2">
                                   <Label htmlFor="assistanceRequired" className="text-sm font-medium">Assistance Required</Label>
                                   <div className="grid grid-cols-2 gap-4">
                                     <div className="flex items-center space-x-2">
                                       <Checkbox
                                         id="wheelchairAccess"
                                         checked={formData.personal.wheelchairAccess}
                                         onCheckedChange={checked => handleInputChange('personal', 'wheelchairAccess', checked)}
                                       />
                                       <Label htmlFor="wheelchairAccess" className="text-sm">Wheelchair Access</Label>
                                     </div>
                                     <div className="flex items-center space-x-2">
                                       <Checkbox
                                         id="signLanguage"
                                         checked={formData.personal.signLanguage}
                                         onCheckedChange={checked => handleInputChange('personal', 'signLanguage', checked)}
                                       />
                                       <Label htmlFor="signLanguage" className="text-sm">Sign Language Interpreter</Label>
                                     </div>
                                     <div className="flex items-center space-x-2">
                                       <Checkbox
                                         id="brailleMaterial"
                                         checked={formData.personal.brailleMaterial}
                                         onCheckedChange={checked => handleInputChange('personal', 'brailleMaterial', checked)}
                                       />
                                       <Label htmlFor="brailleMaterial" className="text-sm">Braille Material</Label>
                                     </div>
                                     <div className="flex items-center space-x-2">
                                       <Checkbox
                                         id="otherAssistance"
                                         checked={formData.personal.otherAssistance}
                                         onCheckedChange={checked => handleInputChange('personal', 'otherAssistance', checked)}
                                       />
                                       <Label htmlFor="otherAssistance" className="text-sm">Other Assistance</Label>
                                     </div>
                                   </div>
                                 </div>
                                 {formData.personal.otherAssistance && (
                                   <div className="space-y-2">
                                     <Label htmlFor="otherAssistanceDetails" className="text-sm font-medium">Other Assistance Details</Label>
                                     <Textarea
                                       id="otherAssistanceDetails"
                                       placeholder="Please specify other assistance required"
                                       className="min-h-[80px]"
                                       value={formData.personal.otherAssistanceDetails || ''}
                                       onChange={e => handleInputChange('personal', 'otherAssistanceDetails', e.target.value)}
                                     />
                                   </div>
                                 )}
                               </div>
                             )}
                           </div>
                           {formData.personal.isHandicapped && (
                             <div className="space-y-4">
                               <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                 <div className="flex items-start gap-3">
                                   <div className="mt-1">
                                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                                       <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                                       <path d="m9 12 2 2 4-4" />
                                     </svg>
                                   </div>
                                   <div>
                                     <h4 className="font-medium text-blue-900">Support Available</h4>
                                     <p className="text-sm text-blue-700 mt-1">
                                       Our institution provides comprehensive support for staff with disabilities. We ensure equal opportunities and accessibility for all.
                                     </p>
                                   </div>
                                 </div>
                               </div>
                               <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                 <div className="flex items-start gap-3">
                                   <div className="mt-1">
                                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
                                       <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                                       <path d="m9 12 2 2 4-4" />
                                     </svg>
                                   </div>
                                   <div>
                                     <h4 className="font-medium text-green-900">Confidentiality</h4>
                                     <p className="text-sm text-green-700 mt-1">
                                       All disability-related information is kept confidential and is used only to provide necessary support and accommodations.
                                     </p>
                                   </div>
                                 </div>
                               </div>
                               <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                 <div className="flex items-start gap-3">
                                   <div className="mt-1">
                                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-600">
                                       <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                                       <path d="m9 12 2 2 4-4" />
                                     </svg>
                                   </div>
                                   <div>
                                     <h4 className="font-medium text-red-900">Additional Support Services</h4>
                                     <ul className="text-sm text-red-700 mt-2 space-y-2">
                                       <li className="flex items-center gap-2">
                                         <span className="h-1.5 w-1.5 rounded-full bg-red-600"></span>
                                         Dedicated accessibility coordinator
                                       </li>
                                       <li className="flex items-center gap-2">
                                         <span className="h-1.5 w-1.5 rounded-full bg-red-600"></span>
                                         Modified examination arrangements
                                       </li>
                                       <li className="flex items-center gap-2">
                                         <span className="h-1.5 w-1.5 rounded-full bg-red-600"></span>
                                         Specialized equipment and software
                                       </li>
                                       <li className="flex items-center gap-2">
                                         <span className="h-1.5 w-1.5 rounded-full bg-red-600"></span>
                                         Peer support and mentoring programs
                                       </li>
                                     </ul>
                                   </div>
                                 </div>
                               </div>
                             </div>
                           )}
                         </div>
                       </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="academic" className="mt-6">
                  <Card className="border-0 shadow-md">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <BookOpen className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Academic & Professional Details</CardTitle>
                      </div>
                      <CardDescription>Update your qualifications and experience</CardDescription>
                    </CardHeader>

                    <CardContent className="p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="designation" className="flex items-center gap-1" field="designation">
                            <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                            Designation
                          </RequiredLabel>
                          <Input
                            id="designation"
                            value={formData.academic.designation}
                            onChange={(e) => handleInputChange('academic', 'designation', e.target.value)}
                            className="border-gray-300"
                          />
                        </div>

                        <div className="space-y-2">
                          <RequiredLabel htmlFor="department" className="flex items-center gap-1" field="department">
                            <Building className="h-3.5 w-3.5 text-muted-foreground" />
                            Department
                          </RequiredLabel>
                          <Select
                            value={formData.academic.department}
                            onValueChange={(value) => handleInputChange('academic', 'department', value)}
                          >
                            <SelectTrigger id="department" className="border-gray-300">
                              <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            <SelectContent>
                              
                              <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                              <SelectItem value="civil">Civil Engineering</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="font-medium mb-4 flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-primary" />
                          Employment Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <RequiredLabel htmlFor="joiningDate" className="flex items-center gap-1" field="joiningDate">
                              <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                              Date of Joining
                              <span className="text-xs text-muted-foreground ml-1">(Non-editable)</span>
                            </RequiredLabel>
                            <Input
                              id="joiningDate"
                              type="date"
                              defaultValue="2015-07-10"
                              disabled
                              className="bg-gray-100 border-gray-300 cursor-not-allowed"
                            />
                          </div>

                          <div className="space-y-2">
                            <RequiredLabel htmlFor="employmentType" field="employmentType">Employment Type</RequiredLabel>
                            <Select
                              value={formData.academic.employmentType}
                              onValueChange={(value) => handleInputChange('academic', 'employmentType', value)}
                            >
                              <SelectTrigger id="employmentType" className="border-gray-300">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="permanent">Permanent</SelectItem>
                                <SelectItem value="contract">Contract</SelectItem>
                                <SelectItem value="visiting">Visiting</SelectItem>
                                <SelectItem value="adjunct">Adjunct</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <RequiredLabel htmlFor="experience" field="experience">Total Experience (Years)</RequiredLabel>
                            <Input
                              id="experience"
                              type="number"
                              value={formData.academic.experience}
                              onChange={(e) => handleInputChange('academic', 'experience', e.target.value)}
                              className="border-gray-300"
                            />
                          </div>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="font-medium mb-4 flex items-center">
                          <Award className="h-4 w-4 mr-2 text-primary" />
                          Highest Qualification
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="qualification">Degree</Label>
                            <Input
                              id="qualification"
                              value={formData.academic.qualification}
                              onChange={(e) => handleInputChange('academic', 'qualification', e.target.value)}
                              className="border-gray-300"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="qualificationYear">Year</Label>
                            <Input
                              id="qualificationYear"
                              value={formData.academic.qualificationYear}
                              onChange={(e) => handleInputChange('academic', 'qualificationYear', e.target.value)}
                              className="border-gray-300"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="university">University</Label>
                            <Input
                              id="university"
                              value={formData.academic.university}
                              onChange={(e) => handleInputChange('academic', 'university', e.target.value)}
                              className="border-gray-300"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="specialization">Specialization</Label>
                            <Input
                              id="specialization"
                              value={formData.academic.specialization}
                              onChange={(e) => handleInputChange('academic', 'specialization', e.target.value)}
                              className="border-gray-300"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="researchInterests" className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-muted-foreground" />
                          Research Interests
                        </Label>
                        <Textarea
                          id="researchInterests"
                          rows={3}
                          value={formData.academic.researchInterests}
                          onChange={(e) => handleInputChange('academic', 'researchInterests', e.target.value)}
                          className="border-gray-300"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="contact" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <Phone className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Contact Information</CardTitle>
                      </div>
                      <CardDescription>Update your contact details</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {/* Official Email & Phone */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-muted/30 rounded-md">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="email" field="email">Official Email</RequiredLabel>
                          <div className="relative">
                            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="email"
                              type="email"
                              placeholder="official.email@example.com"
                              value={formData.contact.email}
                              onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
                              className="pl-10 focus-visible:ring-1 w-full"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="phone" field="phone">Official Phone</RequiredLabel>
                          <div className="relative">
                            <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="phone"
                              placeholder="Phone Number"
                              value={formData.contact.phone}
                              onChange={(e) => handleInputChange('contact', 'phone', e.target.value)}
                              className="pl-10 focus-visible:ring-1 w-full"
                            />
                          </div>
                        </div>
                      </div>
                      {/* Alternate Email & Phone */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-muted/30 rounded-md mt-0">
                        <div className="space-y-2">
                          <Label htmlFor="personalEmail">Alternate Email</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="personalEmail"
                              type="email"
                              placeholder="alternate.email@example.com"
                              value={formData.contact.personalEmail}
                              onChange={(e) => handleInputChange('contact', 'personalEmail', e.target.value)}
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
                              value={formData.contact.alternatePhone}
                              onChange={(e) => handleInputChange('contact', 'alternatePhone', e.target.value)}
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
                            <RequiredLabel htmlFor="emergencyName" field="emergencyName">Emergency Contact Name</RequiredLabel>
                            <div className="relative">
                              <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="emergencyName"
                                placeholder="Emergency Contact Name"
                                value={formData.contact.emergencyName}
                                onChange={(e) => handleInputChange('contact', 'emergencyName', e.target.value)}
                                className="pl-10 focus-visible:ring-1 w-full"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <RequiredLabel htmlFor="emergencyPhone" field="emergencyPhone">Emergency Contact Phone</RequiredLabel>
                            <div className="relative">
                              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="emergencyPhone"
                                placeholder="Emergency Contact Phone"
                                value={formData.contact.emergencyPhone}
                                onChange={(e) => handleInputChange('contact', 'emergencyPhone', e.target.value)}
                                className="pl-10 focus-visible:ring-1 w-full"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <RequiredLabel htmlFor="emergencyRelation" field="emergencyRelation">Relation</RequiredLabel>
                            <Input
                              id="emergencyRelation"
                              placeholder="Relation"
                              value={formData.contact.emergencyRelation}
                              onChange={(e) => handleInputChange('contact', 'emergencyRelation', e.target.value)}
                              className="focus-visible:ring-1 w-full"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
                          <div className="space-y-2">
                            <RequiredLabel htmlFor="emergencyName2" field="emergencyName2">Second Emergency Contact Name</RequiredLabel>
                            <div className="relative">
                              <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="emergencyName2"
                                placeholder="Second Emergency Contact Name"
                                value={formData.contact.emergencyName2 || ''}
                                onChange={(e) => handleInputChange('contact', 'emergencyName2', e.target.value)}
                                className="pl-10 focus-visible:ring-1 w-full"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <RequiredLabel htmlFor="emergencyPhone2" field="emergencyPhone2">Second Emergency Contact Phone</RequiredLabel>
                            <div className="relative">
                              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="emergencyPhone2"
                                placeholder="Second Emergency Contact Phone"
                                value={formData.contact.emergencyPhone2 || ''}
                                onChange={(e) => handleInputChange('contact', 'emergencyPhone2', e.target.value)}
                                className="pl-10 focus-visible:ring-1 w-full"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <RequiredLabel htmlFor="emergencyRelation2" field="emergencyRelation2">Relation</RequiredLabel>
                            <Input
                              id="emergencyRelation2"
                              placeholder="Relation"
                              value={formData.contact.emergencyRelation2 || ''}
                              onChange={(e) => handleInputChange('contact', 'emergencyRelation2', e.target.value)}
                              className="focus-visible:ring-1 w-full"
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="address" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <MapPin className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Address Information</CardTitle>
                      </div>
                      <CardDescription>Update your address details</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {/* Present Address */}
                      <div className="bg-muted/50 p-3 rounded-t-md flex items-center gap-2 border-b">
                        <MapPin className="h-4 w-4 text-[#800000]" />
                        <h3 className="font-medium">Present Address</h3>
                      </div>
                      <div className="p-4 border border-t-0 rounded-b-md">
                        <div className="grid grid-cols-2 gap-6 w-full">
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentAddressLine1" field="presentAddress.line1">Address Line 1</RequiredLabel>
                            <Input
                              id="PresentAddressLine1"
                              placeholder="House/Flat No., Building Name"
                              value={addressData.present.line1}
                              onChange={e => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, line1: e.target.value }
                              }))}
                              className="focus-visible:ring-1 w-full"
                            />
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentAddressLine2" field="presentAddress.line2">Address Line 2</RequiredLabel>
                            <Input
                              id="PresentAddressLine2"
                              placeholder="Street, Area"
                              value={addressData.present.line2}
                              onChange={e => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, line2: e.target.value }
                              }))}
                              className="focus-visible:ring-1 w-full"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-6 w-full mt-4">
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentCountry" field="presentAddress.country">Country</RequiredLabel>
                            <Select
                              value={addressData.present.country}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, country: value }
                              }))}
                            >
                              <SelectTrigger id="PresentCountry">
                                <SelectValue placeholder="Select Country" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialNationalities.filter(n => n.status === "active").map(country => (
                                  <SelectItem key={country.printName} value={country.printName}>{country.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentState" field="presentAddress.state">State</RequiredLabel>
                            <Select
                              value={addressData.present.state}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, state: value }
                              }))}
                            >
                              <SelectTrigger id="PresentState" className="focus-visible:ring-1 w-full">
                                <SelectValue placeholder="Select State" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialStates.filter(s => s.status === "active").map(state => (
                                  <SelectItem key={state.printName} value={state.printName}>{state.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentDistrict" field="presentAddress.district">District</RequiredLabel>
                            <Select
                              value={addressData.present.district}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, district: value }
                              }))}
                            >
                              <SelectTrigger id="PresentDistrict" className="focus-visible:ring-1 w-full">
                                <SelectValue placeholder="Select District" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialDistricts.filter(d => d.status === "active").map(district => (
                                  <SelectItem key={district.printName} value={district.printName}>{district.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-6 w-full mt-4">
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentCity" field="presentAddress.city">City</RequiredLabel>
                            <Select
                              value={addressData.present.city}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, city: value }
                              }))}
                            >
                              <SelectTrigger id="PresentCity" className="w-full">
                                <SelectValue placeholder="Select City" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialCities.filter(c => c.status === "active").map(city => (
                                  <SelectItem key={city.printName} value={city.printName}>{city.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentTaluka" field="presentAddress.taluka">Taluka</RequiredLabel>
                            <Select
                              value={addressData.present.taluka}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, taluka: value }
                              }))}
                            >
                              <SelectTrigger id="PresentTaluka" className="w-full">
                                <SelectValue placeholder="Select Taluka" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialTalukas.filter(t => t.status === "active").map(taluka => (
                                  <SelectItem key={taluka.printName} value={taluka.printName}>{taluka.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PresentPincode" field="presentAddress.pincode">PIN Code</RequiredLabel>
                            <Input
                              id="PresentPincode"
                              placeholder="PIN Code"
                              value={addressData.present.pincode}
                              onChange={e => setAddressData(prev => ({
                                ...prev,
                                present: { ...prev.present, pincode: e.target.value }
                              }))}
                              className="focus-visible:ring-1 w-full"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 bg-muted/20 p-3 rounded-md border border-dashed">
                        <Checkbox
                          id="SameAsPresent"
                          checked={sameAsPresent}
                          onCheckedChange={handleSameAsPresentCheckbox}
                        />
                        <Label htmlFor="SameAsPresent" className="text-sm font-medium cursor-pointer">Permanent address is same as present address</Label>
                      </div>
                      {/* Permanent Address */}
                      <div className="bg-muted/50 p-3 rounded-t-md flex items-center gap-2 border-b">
                        <MapPin className="h-4 w-4 text-[#800000]" />
                        <h3 className="font-medium">Permanent Address</h3>
                      </div>
                      <div className="p-4 border border-t-0 rounded-b-md">
                        <div className="grid grid-cols-2 gap-6 w-full">
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentAddressLine1" field="permanentAddress.line1">Address Line 1</RequiredLabel>
                            <Input
                              id="PermanentAddressLine1"
                              placeholder="House/Flat No., Building Name"
                              value={addressData.permanent.line1}
                              onChange={e => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, line1: e.target.value }
                              }))}
                              disabled={sameAsPresent}
                              className={`focus-visible:ring-1 w-full ${sameAsPresent ? "bg-gray-100" : ""}`}
                            />
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentAddressLine2" field="permanentAddress.line2">Address Line 2</RequiredLabel>
                            <Input
                              id="PermanentAddressLine2"
                              placeholder="Street, Area"
                              value={addressData.permanent.line2}
                              onChange={e => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, line2: e.target.value }
                              }))}
                              disabled={sameAsPresent}
                              className={`focus-visible:ring-1 w-full ${sameAsPresent ? "bg-gray-100" : ""}`}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-6 w-full mt-4">
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentCountry" field="permanentAddress.country">Country</RequiredLabel>
                            <Select
                              value={addressData.permanent.country}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, country: value }
                              }))}
                              disabled={sameAsPresent}
                            >
                              <SelectTrigger id="PermanentCountry" className={`${sameAsPresent ? "bg-gray-100" : ""}`}>
                                <SelectValue placeholder="Select Country" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialNationalities.filter(n => n.status === "active").map(country => (
                                  <SelectItem key={country.printName} value={country.printName}>{country.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentState" field="permanentAddress.state">State</RequiredLabel>
                            <Select
                              value={addressData.permanent.state}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, state: value }
                              }))}
                              disabled={sameAsPresent}
                            >
                              <SelectTrigger id="PermanentState" className={`${sameAsPresent ? "bg-gray-100" : ""}`}>
                                <SelectValue placeholder="Select State" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialStates.filter(s => s.status === "active").map(state => (
                                  <SelectItem key={state.printName} value={state.printName}>{state.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentDistrict" field="permanentAddress.district">District</RequiredLabel>
                            <Select
                              value={addressData.permanent.district}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, district: value }
                              }))}
                              disabled={sameAsPresent}
                            >
                              <SelectTrigger id="PermanentDistrict" className={`${sameAsPresent ? "bg-gray-100" : ""}`}>
                                <SelectValue placeholder="Select District" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialDistricts.filter(d => d.status === "active").map(district => (
                                  <SelectItem key={district.printName} value={district.printName}>{district.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-6 w-full mt-4">
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentCity" field="permanentAddress.city">City</RequiredLabel>
                            <Select
                              value={addressData.permanent.city}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, city: value }
                              }))}
                              disabled={sameAsPresent}
                            >
                              <SelectTrigger id="PermanentCity" className={`${sameAsPresent ? "bg-gray-100" : ""}`}>
                                <SelectValue placeholder="Select City" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialCities.filter(c => c.status === "active").map(city => (
                                  <SelectItem key={city.printName} value={city.printName}>{city.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentTaluka" field="permanentAddress.taluka">Taluka</RequiredLabel>
                            <Select
                              value={addressData.permanent.taluka}
                              onValueChange={value => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, taluka: value }
                              }))}
                              disabled={sameAsPresent}
                            >
                              <SelectTrigger id="PermanentTaluka" className={`${sameAsPresent ? "bg-gray-100" : ""}`}>
                                <SelectValue placeholder="Select Taluka" />
                              </SelectTrigger>
                              <SelectContent>
                                {initialTalukas.filter(t => t.status === "active").map(taluka => (
                                  <SelectItem key={taluka.printName} value={taluka.printName}>{taluka.printName}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2 w-full">
                            <RequiredLabel htmlFor="PermanentPincode" field="permanentAddress.pincode">PIN Code</RequiredLabel>
                            <Input
                              id="PermanentPincode"
                              placeholder="PIN Code"
                              value={addressData.permanent.pincode}
                              onChange={e => setAddressData(prev => ({
                                ...prev,
                                permanent: { ...prev.permanent, pincode: e.target.value }
                              }))}
                              disabled={sameAsPresent}
                              className={`focus-visible:ring-1 w-full ${sameAsPresent ? "bg-gray-100" : ""}`}
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="employment" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <Briefcase className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Employment Details</CardTitle>
                      </div>
                      <CardDescription>Update your professional information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="institute">Institute <span className='text-red-500'>*</span></Label>
                          <Select
                            value={formData.employment.institute || ''}
                            onValueChange={(value) => handleInputChange('employment', 'institute', value)}
                          >
                            <SelectTrigger id="institute" className="focus-visible:ring-1 focus-visible:ring-[#800000] border-gray-200 shadow-sm w-full">
                              <SelectValue placeholder="Select Institute" />
                            </SelectTrigger>
                            <SelectContent>
                              {institutesMaster.filter(inst => inst.status === "Active").map(institute => (
                                <SelectItem key={institute.fullName} value={institute.fullName}>{institute.fullName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="department">Department <span className='text-red-500'>*</span></Label>
                          <Select
                            value={formData.employment.department || ''}
                            onValueChange={(value) => handleInputChange('employment', 'department', value)}
                          >
                            <SelectTrigger id="department" className="focus-visible:ring-1 focus-visible:ring-[#800000] border-gray-200 shadow-sm w-full">
                              <SelectValue placeholder="Select Department" />
                            </SelectTrigger>
                            <SelectContent>
                              {departmentsMaster.filter(dept => dept.status === "Active").map(department => (
                                <SelectItem key={department.fullName} value={department.fullName}>{department.fullName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="branch">Branch <span className='text-red-500'>*</span></Label>
                          <Select
                            value={formData.employment.branch || ''}
                            onValueChange={(value) => handleInputChange('employment', 'branch', value)}
                          >
                            <SelectTrigger id="branch" className="focus-visible:ring-1 focus-visible:ring-[#800000] border-gray-200 shadow-sm w-full">
                              <SelectValue placeholder="Select Branch" />
                            </SelectTrigger>
                            <SelectContent>
                              {branchMaster.filter(branch => branch.status === "active").map(branch => (
                                <SelectItem key={branch.fullName} value={branch.fullName}>{branch.fullName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="employeeType">Employee Type <span className='text-red-500'>*</span></Label>
                          <Select
                            value={formData.employment.employeeType || ''}
                            onValueChange={(value) => handleInputChange('employment', 'employeeType', value)}
                          >
                            <SelectTrigger id="employeeType" className="focus-visible:ring-1 focus-visible:ring-[#800000] border-gray-200 shadow-sm w-full">
                              <SelectValue placeholder="Select Employee Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Teaching">Teaching</SelectItem>
                              <SelectItem value="Canteen">Canteen</SelectItem>
                              <SelectItem value="Hostel">Hostel</SelectItem>
                              <SelectItem value="Sports">Sports</SelectItem>
                              <SelectItem value="Library">Library</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="joiningDate">Joining Date <span className='text-red-500'>*</span></Label>
                          <Input
                            id="joiningDate"
                            type="date"
                            value={formData.employment.joiningDate || ''}
                            onChange={(e) => handleInputChange('employment', 'joiningDate', e.target.value)}
                            className="focus-visible:ring-1 w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="totalExperienceYears">Total Year of Experience <span className='text-red-500'>*</span></Label>
                          <Input
                            id="totalExperienceYears"
                            type="number"
                            value={formData.employment.experience || ''}
                            onChange={(e) => handleInputChange('employment', 'experience', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="reportingManager">Reporting To</Label>
                          <Input
                            id="reportingManager"
                            placeholder="Reporting Manager"
                            value={formData.employment.reportingManager || ''}
                            onChange={(e) => handleInputChange('employment', 'reportingManager', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="roleType">Role Type</Label>
                          <Input
                            id="roleType"
                            placeholder="Enter role type"
                            value={formData.employment.roleType || ''}
                            onChange={(e) => handleInputChange('employment', 'roleType', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="specialization">Area of Specialization</Label>
                          <Input
                            id="specialization"
                            placeholder="Area of Specialization"
                            value={formData.employment.specialization || ''}
                            onChange={(e) => handleInputChange('employment', 'specialization', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="education" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <GraduationCap className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Education & Qualifications</CardTitle>
                      </div>
                      <CardDescription>Update your educational background</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="highestQualification">Highest Qualification <span className="text-red-500">*</span></Label>
                          <Input
                            id="highestQualification"
                            placeholder="Enter Highest Qualification"
                            value={formData.education.highestQualification || ''}
                            onChange={(e) => handleInputChange('education', 'highestQualification', e.target.value)}
                            className="focus-visible:ring-1"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="university">University/Institute <span className="text-red-500">*</span></Label>
                          <Input
                            id="university"
                            placeholder="Enter University or Institute Name"
                            value={formData.education.university || ''}
                            onChange={(e) => handleInputChange('education', 'university', e.target.value)}
                            className="focus-visible:ring-1"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="qualificationYear">Year of Passing <span className="text-red-500">*</span></Label>
                          <Input
                            id="qualificationYear"
                            placeholder="Year of Passing"
                            value={formData.education.qualificationYear || ''}
                            onChange={(e) => handleInputChange('education', 'qualificationYear', e.target.value)}
                            className="focus-visible:ring-1"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="specialization">Specialization <span className="text-red-500">*</span></Label>
                          <Input
                            id="specialization"
                            placeholder="Specialization"
                            value={formData.education.specialization || ''}
                            onChange={(e) => handleInputChange('education', 'specialization', e.target.value)}
                            className="focus-visible:ring-1"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="percentage">Percentage/Grade <span className="text-red-500">*</span></Label>
                          <Input
                            id="percentage"
                            placeholder="Percentage or Grade"
                            value={formData.education.percentage || ''}
                            onChange={(e) => handleInputChange('education', 'percentage', e.target.value)}
                            className="focus-visible:ring-1"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="certificate">Upload Certificate <span className="text-red-500">*</span></Label>
                          <Input
                            id="certificate"
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                            className="focus-visible:ring-1"
                            onChange={(e) => {
                              const file = e.target.files?.[0] || null;
                              console.log('Certificate file selected:', file?.name);
                              handleInputChange('education', 'certificate', file);
                            }}
                            required
                          />
                          {formData.education.certificate && (
                            <div className="text-sm text-gray-600">
                              {formData.education.certificate instanceof File ? (
                                <span>Selected: {formData.education.certificate.name}</span>
                              ) : (
                                <span>Current: {formData.education.certificate && formData.education.certificate.originalName ? formData.education.certificate.originalName : 'Certificate uploaded'}</span>
                              )}
                            </div>
                          )}
                          <p className="text-xs text-gray-500">
                            Accepted formats: PDF, JPG, PNG, DOC, DOCX (Max: 5MB)
                          </p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="qualifications">Educational Qualifications <span className="text-red-500">*</span></Label>
                        <Textarea
                          id="qualifications"
                          placeholder="List all your academic qualifications with university names and year of completion"
                          value={formData.education.qualifications || ''}
                          onChange={(e) => handleInputChange('education', 'qualifications', e.target.value)}
                          className="min-h-[100px] focus-visible:ring-1"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="certifications">Certifications & Additional Qualifications <span className="text-red-500">*</span></Label>
                        <Textarea
                          id="certifications"
                          placeholder="List relevant certifications and additional qualifications"
                          value={formData.education.certifications || ''}
                          onChange={(e) => handleInputChange('education', 'certifications', e.target.value)}
                          className="min-h-[100px] focus-visible:ring-1"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="skills">Skills & Expertise <span className="text-red-500">*</span></Label>
                        <Textarea
                          id="skills"
                          placeholder="List your professional skills and areas of expertise"
                          value={formData.education.skills || ''}
                          onChange={(e) => handleInputChange('education', 'skills', e.target.value)}
                          className="min-h-[100px] focus-visible:ring-1"
                          required
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="experience" className="mt-6">
                  <Card className="bg-white border shadow-md">
                    <CardHeader className="bg-muted/50 border-b flex flex-row items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <Award className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide flex items-center">Previous Experience</CardTitle>
                      </div>
                      <CardDescription>Update your previous work experience</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      {/* Experience Table View */}
                      {!showExperienceForm && (
                        <div id="experience-table" className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-[#800000]">Experience Summary</h3>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020]"
                              onClick={handleAddExperience}
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add New Experience
                            </Button>
                          </div>
                          {experienceList.length > 0 ? (
                            <div className="border rounded-lg overflow-hidden">
                              <table className="min-w-full text-sm">
                                <thead className="bg-muted/50">
                                  <tr>
                                    <th className="px-4 py-2">Post Held</th>
                                    <th className="px-4 py-2">Institute/Firm</th>
                                    <th className="px-4 py-2">Duration</th>
                                    <th className="px-4 py-2">Experience Type</th>
                                    <th className="px-4 py-2">Specialization</th>
                                    <th className="px-4 py-2 text-right">Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {experienceList.map((exp, index) => (
                                    <tr key={index} className="border-t">
                                      <td className="px-4 py-2 font-medium">{exp.postHeld}</td>
                                      <td className="px-4 py-2">{exp.instituteFirm}</td>
                                      <td className="px-4 py-2">
                                        {exp.fromDate && exp.toDate ? (
                                          <>
                                            {new Date(exp.fromDate).toLocaleDateString()} - {new Date(exp.toDate).toLocaleDateString()}
                                            <br />
                                            <span className="text-xs text-muted-foreground">{exp.totalExperienceYears} years</span>
                                          </>
                                        ) : (
                                          'Not specified'
                                        )}
                                      </td>
                                      <td className="px-4 py-2 capitalize">{exp.experienceType}</td>
                                      <td className="px-4 py-2">{exp.areaSpecialization}</td>
                                      <td className="px-4 py-2 text-right">
                                        <div className="flex justify-end gap-2">
                                          <Button type="button" variant="ghost" size="sm" onClick={() => handleDeleteExperience(index)} className="text-red-500 hover:text-red-700"><X className="h-4 w-4" /></Button>
                                          <Button type="button" variant="ghost" size="sm" onClick={() => handleEditExperience(index)} className="text-[#800000] hover:text-[#a83232]"><Edit className="h-4 w-4" /></Button>
                                        </div>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <div className="text-center py-8 border-2 border-dashed rounded-lg">
                              <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                              <h3 className="text-lg font-semibold mb-2">No Experience Added</h3>
                              <p className="text-muted-foreground mb-4">Add your work experience to showcase your professional background</p>
                            </div>
                          )}
                        </div>
                      )}
                      {/* Experience Form */}
                      {showExperienceForm && (
                        <div id="experience-form" className="space-y-4">
                          <div className="p-4 border rounded-lg bg-muted/20">
                            <div className="flex justify-between items-center mb-4">
                              <h3 className="text-lg font-semibold text-[#800000]">
                                {editingExperienceIndex !== null ? `Edit Experience #${editingExperienceIndex + 1}` : 'Add New Experience'}
                              </h3>
                              <Button type="button" variant="ghost" size="sm" onClick={() => { setShowExperienceForm(false); setEditingExperienceIndex(null); setNewExperience({ postHeld: '', instituteFirm: '', fromDate: null, toDate: null, totalExperienceYears: '', experienceType: '', areaSpecialization: '', workDescription: '' }); }} className="text-red-500 hover:text-red-700"><X className="h-4 w-4" /></Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-2">
                                <Label htmlFor="postHeld">Post Held <span className="text-red-500">*</span></Label>
                                <Input id="postHeld" placeholder="Enter post held" value={newExperience.postHeld} onChange={e => setNewExperience(prev => ({ ...prev, postHeld: e.target.value }))} className="focus-visible:ring-1" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="instituteFirm">Institute/Firm <span className="text-red-500">*</span></Label>
                                <Input id="instituteFirm" placeholder="Enter institute or firm name" value={newExperience.instituteFirm} onChange={e => setNewExperience(prev => ({ ...prev, instituteFirm: e.target.value }))} className="focus-visible:ring-1" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="fromDate">From Date <span className="text-red-500">*</span></Label>
                                <DatePicker selected={newExperience.fromDate} onSelect={date => setNewExperience(prev => ({ ...prev, fromDate: date }))} className="focus-visible:ring-1 w-full" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="toDate">To Date <span className="text-red-500">*</span></Label>
                                <DatePicker selected={newExperience.toDate} onSelect={date => setNewExperience(prev => ({ ...prev, toDate: date }))} className="focus-visible:ring-1 w-full" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="totalExperienceYears">Total Experience (Years) <span className="text-red-500">*</span></Label>
                                <Input id="totalExperienceYears" type="number" placeholder="Enter total years of experience" value={newExperience.totalExperienceYears} onChange={e => setNewExperience(prev => ({ ...prev, totalExperienceYears: e.target.value }))} className="focus-visible:ring-1" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="experienceType">Employee Type <span className="text-red-500">*</span></Label>
                                <Input
                                  id="experienceType"
                                  placeholder="Enter experience type"
                                  value={newExperience.experienceType || ''}
                                  onChange={e => setNewExperience(prev => ({ ...prev, experienceType: e.target.value }))}
                                  className="focus-visible:ring-1"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="areaSpecialization">Area of Specialization <span className="text-red-500">*</span></Label>
                                <Input id="areaSpecialization" placeholder="Enter area of specialization" value={newExperience.areaSpecialization} onChange={e => setNewExperience(prev => ({ ...prev, areaSpecialization: e.target.value }))} className="focus-visible:ring-1" />
                              </div>
                            </div>
                            <div className="mt-4 space-y-2">
                              <Label htmlFor="workDescription">Work Description <span className="text-red-500">*</span></Label>
                              <Textarea id="workDescription" placeholder="Describe your responsibilities and achievements" value={newExperience.workDescription} onChange={e => setNewExperience(prev => ({ ...prev, workDescription: e.target.value }))} className="min-h-[100px] focus-visible:ring-1" />
                            </div>
                            <div className="mt-6 flex justify-end gap-4">
                              <Button type="button" variant="outline" onClick={() => { setShowExperienceForm(false); setEditingExperienceIndex(null); setNewExperience({ postHeld: '', instituteFirm: '', fromDate: null, toDate: null, totalExperienceYears: '', experienceType: '', areaSpecialization: '', workDescription: '' }); }}>Cancel</Button>
                              <Button type="button" className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232]" onClick={handleSaveExperience}>
                                <Save className="h-4 w-4 mr-2" />
                                {editingExperienceIndex !== null ? 'Update Experience' : 'Save Experience'}
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="documents" className="mt-6">
              <Card className="bg-white border shadow-md">
                <CardHeader className="bg-muted/50 border-b flex flex-row items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                      <FileText className="h-6 w-6 text-white" />
                    </span>
                    <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide flex items-center">Documents</CardTitle>
                  </div>
                          {/* <Button
                            type="button"
                            className="bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md flex items-center gap-2 hover:from-[#a83232] hover:to-[#cb2020]"
                            onClick={() => setShowAddDocModal(true)}
                          >
                            <Plus className="h-5 w-5 mr-2" /> Add Document Type
                          </Button> */}
                </CardHeader>
                <CardDescription className="px-6">Upload necessary documents and provide ID information</CardDescription>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {documents.map((doc, idx) => (
                      <div key={doc.key} className="bg-white border rounded-xl shadow-md p-5 flex flex-col justify-between min-h-[120px] transition-all hover:shadow-xl hover:border-[#800000]/60 group relative mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center h-10 w-10">
                              <FileText className="h-6 w-6 text-[#800000]" />
                            </div>
                            <div>
                              <div className="font-extrabold text-lg bg-gradient-to-r from-[#800000] to-[#cb2020] bg-clip-text text-transparent tracking-wide mb-0.5">
                              {doc.name} {doc.required && <span className="text-red-500">*</span>}
                              </div>
                              {doc.uploadedAt ? (
                                <div className="flex items-center gap-1 text-xs font-semibold text-muted-foreground mt-0.5">
                                  <Upload className="h-3 w-3 mr-1 text-gray-500" /> Uploaded on: {safeDateString(doc.uploadedAt)}
                                </div>
                              ) : (
                                <div className="text-xs text-muted-foreground mt-0.5 font-semibold">{doc.required ? 'Required for verification' : 'Optional'}</div>
                              )}
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold shadow transition-colors duration-200 ${doc.uploadedAt ? 'bg-gradient-to-r from-green-400 to-green-600 text-white' : 'bg-yellow-50 text-yellow-700 border border-yellow-200'}`}>{doc.uploadedAt ? 'Uploaded' : 'Pending'}</span>
                        </div>
                        {doc.uploadedAt && doc.file && (
                          <div className="text-xs font-semibold text-blue-700 mt-0.5 flex items-center gap-2">
                            <span className="truncate max-w-[100px] font-bold" title={doc.file?.name || doc.name}>{doc.file?.name || doc.name}</span>
                            <span className="text-gray-400 font-normal">({((doc.file?.size || 0) / 1024).toFixed(1)} KB)</span>
                          </div>
                        )}
                        <div className="mt-2 flex gap-2 items-center flex-wrap">
                          {doc.uploadedAt ? (
                            <>
                              <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white text-xs font-semibold shadow hover:from-blue-600 hover:to-blue-800 transition" onClick={() => handleViewDoc(doc)}>
                                <Eye className="h-4 w-4" /> View
                              </button>
                              <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-green-50 text-green-700 text-xs font-semibold border border-green-100 hover:bg-green-100 transition" onClick={() => { const link = document.createElement('a'); link.href = doc.url; link.download = doc.file?.name || doc.name; link.click(); }}>
                                <Download className="h-4 w-4" /> Download
                              </button>
                              <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-semibold border border-red-100 hover:bg-red-100 transition ml-1" onClick={() => handleDeleteDocument(idx)}>
                                <X className="h-4 w-4" /> Remove
                              </button>
                            </>
                          ) : (
                            <label className="flex items-center gap-1 px-3 py-1 rounded-lg bg-yellow-50 text-yellow-700 text-xs font-semibold border border-yellow-100 hover:bg-yellow-100 cursor-pointer">
                              <Upload className="h-4 w-4" /> Upload
                              <input type="file" className="sr-only" onChange={e => { if (e.target.files && e.target.files[0]) handleDocumentUpload(idx, e.target.files[0]); }} accept=".pdf,.jpg,.jpeg,.png" />
                            </label>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
              {/* Modal for adding new document type */}
              <Modal isOpen={showAddDocModal} onClose={() => setShowAddDocModal(false)}>
                <div className="p-6 w-80 flex flex-col items-center">
                      <h2 className="text-lg font-bold mb-2 text-[#800000]">Add Document Type</h2>
                  <Input
                        id="NewDocName"
                    placeholder="Document Name"
                    value={newDocName}
                    onChange={e => setNewDocName(e.target.value)}
                    className="mb-4"
                  />
                      <div className="flex items-center gap-2 mb-4 w-full">
                        <input
                          type="checkbox"
                          id="NewDocRequired"
                          checked={newDocRequired}
                          onChange={e => setNewDocRequired(e.target.checked)}
                          className="accent-[#800000]"
                        />
                        <label htmlFor="NewDocRequired" className="text-sm font-medium cursor-pointer">Required</label>
                      </div>
                  <div className="flex gap-4 justify-center mt-2">
                        <Button type="button" className="bg-[#800000] text-white border-[#800000] hover:bg-[#a83232]" onClick={handleAddDocumentType}>Add</Button>
                        <Button type="button" variant="outline" onClick={() => setShowAddDocModal(false)}>Cancel</Button>
                  </div>
                </div>
              </Modal>
                  {/* Modal for document preview */}
              <Modal isOpen={viewDoc.open} onClose={() => setViewDoc({ open: false, doc: null })}>
                    <div className="p-4 w-[90vw] max-w-2xl min-h-[300px] flex flex-col items-center">
                  <h2 className="text-lg font-bold mb-4 text-[#800000]">{viewDoc.doc?.name}</h2>
                      {viewDoc.doc?.file instanceof File ? (
                        viewDoc.doc.file.type.startsWith('image/') ? (
                          <img src={viewDoc.doc.url} alt={viewDoc.doc.name} className="max-h-[400px] max-w-full rounded shadow" />
                        ) : viewDoc.doc.file.type === 'application/pdf' ? (
                          <iframe
                            src={viewDoc.doc.url}
                            title={viewDoc.doc.name}
                            className="w-full h-[400px] rounded shadow"
                          />
                        ) : (
                          <div className="text-center">
                            <p className="mb-2">Cannot preview this file type.</p>
                            <Button onClick={() => {
                              if (viewDoc.doc?.url && viewDoc.doc.file) {
                                const link = document.createElement('a');
                                link.href = viewDoc.doc.url;
                                link.download = viewDoc.doc.file.name || viewDoc.doc.name;
                                link.click();
                              }
                            }}>Download</Button>
                          </div>
                        )
                      ) : viewDoc.doc?.url ? (
                        // For backend files, use the url and try to preview as image or PDF
                        viewDoc.doc.url.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                          <img src={viewDoc.doc.url} alt={viewDoc.doc.name} className="max-h-[400px] max-w-full rounded shadow" />
                        ) : viewDoc.doc.url.match(/\.pdf$/i) ? (
                          <iframe
                            src={viewDoc.doc.url}
                            title={viewDoc.doc.name}
                            className="w-full h-[400px] rounded shadow"
                          />
                        ) : (
                          <div className="text-center">
                            <p className="mb-2">Cannot preview this file type.</p>
                            <Button onClick={() => {
                              window.open(viewDoc.doc.url, '_blank');
                            }}>Download</Button>
                          </div>
                        )
                      ) : (
                        <div className="text-center text-muted-foreground">No file uploaded.</div>
                      )}

                      <div className="flex gap-3 mt-4">
                        <Button variant="outline" onClick={() => setViewDoc({ open: false, doc: null })}>Close</Button>
                      </div>
                </div>
              </Modal>
                </CardContent>
              </Card>
            </TabsContent>

                <TabsContent value="banking" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <CreditCard className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Banking Information</CardTitle>
                      </div>
                      <CardDescription>Enter your banking details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="accountName">Account Name <span className="text-red-500">*</span></Label>
                          <div className="relative">
                            <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="accountName"
                              placeholder="Account Holder Name"
                              value={formData.banking?.accountName || ''}
                              onChange={e => handleInputChange('banking', 'accountName', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                          <p className="text-xs text-muted-foreground">Exactly as it appears in bank records</p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="accountNumber">Account Number <span className="text-red-500">*</span></Label>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="accountNumber"
                              placeholder="Account Number"
                              value={formData.banking?.accountNumber || ''}
                              onChange={e => handleInputChange('banking', 'accountNumber', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bankName">Bank Name <span className="text-red-500">*</span></Label>
                          <div className="relative">
                            <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="bankName"
                              placeholder="Bank Name"
                              value={formData.banking?.bankName || ''}
                              onChange={e => handleInputChange('banking', 'bankName', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ifscCode">IFSC Code <span className="text-red-500">*</span></Label>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="ifscCode"
                              placeholder="IFSC Code"
                              value={formData.banking?.ifscCode || ''}
                              onChange={e => handleInputChange('banking', 'ifscCode', e.target.value.toUpperCase())}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                          <p className="text-xs text-muted-foreground">11-character code that identifies the bank branch</p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bankBranch">Branch <span className="text-red-500">*</span></Label>
                          <div className="relative">
                            <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="bankBranch"
                              placeholder="Branch Name"
                              value={formData.banking?.bankBranch || ''}
                              onChange={e => handleInputChange('banking', 'bankBranch', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="passbook">Bank Passbook <span className="text-red-500">*</span></Label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center bg-white shadow-sm">
                            <label className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#800000] text-white text-sm font-semibold shadow hover:bg-[#a83232] cursor-pointer mb-2">
                              <Upload className="h-5 w-5" />
                              {/* Display file name if passbook is uploaded */}
                              {formData.banking?.passbookFile ? formData.banking.passbookFile.name : "Choose File"}
                              <input
                                id="passbook"
                                name="passbook"
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                className="sr-only"
                                onChange={e => handleInputChange('banking', 'passbookFile', e.target.files?.[0] || null)}
                              />
                            </label>
                            {/* Show view and download buttons only if passbook is uploaded */}
                            {formData.banking?.passbookFile && (
                              <div className="flex gap-3 mt-2">
                                <button
                                  type="button"
                                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold shadow hover:bg-blue-700 transition"
                                  onClick={handleViewBankPassbook}
                                >
                                  <Eye className="h-4 w-4" /> View
                                </button>
                                <button
                                  type="button"
                                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-green-500 to-green-700 text-white text-xs font-semibold shadow hover:from-green-600 hover:to-green-800 transition"
                                  onClick={() => {
                                    if (formData.banking.passbookFile instanceof File) {
                                      const downloadUrl = URL.createObjectURL(formData.banking.passbookFile);
                                      const link = document.createElement('a');
                                      link.href = downloadUrl;
                                      link.download = formData.banking.passbookFile.name || 'Bank_Passbook';
                                      document.body.appendChild(link);
                                      link.click();
                                      document.body.removeChild(link);
                                      URL.revokeObjectURL(downloadUrl);
                                    } else if (formData.banking.passbookFile && typeof formData.banking.passbookFile === 'object') {
                                      const downloadUrl = formData.banking.passbookFile.url || 
                                                          `/api/admin/document/${formData.banking.passbookFile.filename}`;
                                      if (downloadUrl) {
                                        const link = document.createElement('a');
                                        link.href = downloadUrl;
                                        link.download = formData.banking.passbookFile.originalName || 
                                                       formData.banking.passbookFile.filename || 
                                                       'Bank_Passbook';
                                        document.body.appendChild(link);
                                        link.click();
                                        document.body.removeChild(link);
                                      }
                                    } else if (typeof formData.banking.passbookFile === 'string') {
                                      window.open(formData.banking.passbookFile, '_blank');
                                    }
                                  }}
                                >
                                  <Download className="h-4 w-4" /> Download
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="bg-muted/20 rounded-md p-4 mt-4 border border-dashed">
                        <div className="flex items-center gap-2 mb-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                          <p className="text-sm font-medium">Verification</p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Please double-check all banking details for accuracy. Errors may lead to failed transactions.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Add tabOrder and activeTab state at the top of the component (if not present) */}
      {!isViewMode && (
        <div className="flex justify-between mt-6">
          {tabOrder.indexOf(activeTab) > 0 && (
            <Button
              type="button"
              className="bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020] flex items-center"
              onClick={() => setActiveTab(tabOrder[tabOrder.indexOf(activeTab) - 1])}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <path d="m15 18-6-6 6-6" />
              </svg>
              Previous{tabOrder.indexOf(activeTab) > 1 ? `: ${tabOrder[tabOrder.indexOf(activeTab) - 1].charAt(0).toUpperCase() + tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1)}` : ''}
            </Button>
          )}
          {/* Save Profile Button */}
          <Button
            onClick={handleSave}
            disabled={isSaving || isLoading}
            className="gap-1 bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020]"
          >
            <Save className="h-4 w-4" />
            <span>{isSaving ? 'Saving...' : 'Save Profile'}</span>
          </Button>
          {tabOrder.indexOf(activeTab) < tabOrder.length - 1 && (
            <Button
              type="button"
              className="bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020] flex items-center ml-auto"
              onClick={() => setActiveTab(tabOrder[tabOrder.indexOf(activeTab) + 1])}
            >
              Next: {tabOrder.indexOf(activeTab) + 1 < tabOrder.length ? tabOrder[tabOrder.indexOf(activeTab) + 1].charAt(0).toUpperCase() + tabOrder[tabOrder.indexOf(activeTab) + 1].slice(1) : ''}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Button>
          )}
        </div>
      )}
      {viewBankPassbook.open && (
        <Modal isOpen={viewBankPassbook.open} onClose={() => setViewBankPassbook({ open: false, doc: null })}>
          <div className="p-4 w-[90vw] max-w-2xl min-h-[300px] flex flex-col items-center relative">
            {/* Badge in the top right */}
            <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500 text-white text-xs font-bold shadow">
              Uploaded
            </span>
            <h2 className="text-lg font-bold mb-4 text-[#800000]">{viewBankPassbook.doc?.name}</h2>
            {viewBankPassbook.doc?.file instanceof File ? (
              viewBankPassbook.doc.file.type.startsWith('image/') ? (
                <img src={viewBankPassbook.doc.url} alt={viewBankPassbook.doc.name} className="max-h-[400px] max-w-full rounded shadow" />
              ) : viewBankPassbook.doc.file.type === 'application/pdf' ? (
                <iframe
                  src={viewBankPassbook.doc.url}
                  title={viewBankPassbook.doc.name}
                  className="w-full h-[400px] rounded shadow"
                />
              ) : (
                <div className="text-gray-500">Cannot preview this file type. <a href={viewBankPassbook.doc.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Download</a></div>
              )
            ) : viewBankPassbook.doc?.url ? (
              /\.(jpg|jpeg|png|gif)$/i.test(viewBankPassbook.doc.url) ? (
                <img src={viewBankPassbook.doc.url} alt={viewBankPassbook.doc.name} className="max-h-[400px] max-w-full rounded shadow" />
              ) : /\.pdf$/i.test(viewBankPassbook.doc.url) ? (
                <iframe
                  src={viewBankPassbook.doc.url}
                  title={viewBankPassbook.doc.name}
                  className="w-full h-[400px] rounded shadow"
                />
              ) : (
                <div className="text-gray-500">Cannot preview this file type. <a href={viewBankPassbook.doc.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Download</a></div>
              )
            ) : (
              <div className="text-gray-500">No file to preview.</div>
            )}
            <button
              className="mt-6 px-4 py-2 rounded bg-[#800000] text-white font-semibold hover:bg-[#a00000] transition"
              onClick={() => setViewBankPassbook({ open: false, doc: null })}
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminProfile;
