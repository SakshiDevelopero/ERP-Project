import React, { useState, useEffect, useRef } from "react";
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
  Star, Eye, Download, User2, Globe, Heart, X, Plus, Edit, Users, Car, Loader2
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
import html2pdf from "html2pdf.js";
const semesters = ["1", "2", "3", "4", "5", "6", "7", "8"];

const requiredFields = [
  // Personal
  'fullName', 'firstName', 'middleName', 'lastName', 'dob', 'gender', 'nationality', 'aadhar', 'maritalStatus', 'bloodGroup', 'religion', 'category', 'physicallyChallenged', 'languages', 'panNumber', 'passport', 'drivingLicense', 'voterID', 'birthPlace', 'caste', 'motherTongue', 'fatherName', 'motherName', 'fatherOccupation', 'annualFamilyIncome', 'noOfChild', 'yourNo', 'domicile', 'spouseName', 'spouseRelation', 'vehicleName', 'vehicleNumber', 'vehicleType', 'vehiclePurchaseDate', 'vehicleOwnerName', 'vehicleBrandModel', 'vehicleRegistrationNumber', 'vehicleColor', 'vehicleParkingLocation', 'guardianName', 'guardianRelation',
  // Academic
  'designation', 'department', 'employmentType', 'experience', 'qualification', 'qualificationYear', 'university', 'specialization', 'researchInterests', 'cet', 'aiee', 'otherEntrance', 'hscName', 'hscSeatNo', 'hscPercentage', 'previousClgName', 'hscPassingYear', 'sscPercentage', 'sscSeatNo', 'sscPassingYear', 'sscSchoolName',
  // Contact
  'email', 'personalEmail', 'phone', 'alternatePhone', 'emergencyName', 'emergencyPhone', 'emergencyRelation', 'emergencyName2', 'emergencyPhone2', 'emergencyRelation2',
  // Address
  'presentAddress.line1', 'presentAddress.line2', 'presentAddress.state', 'presentAddress.district', 'presentAddress.city', 'presentAddress.taluka', 'presentAddress.pincode', 'presentAddress.country',
  'permanentAddress.line1', 'permanentAddress.line2', 'permanentAddress.state', 'permanentAddress.district', 'permanentAddress.city', 'permanentAddress.taluka', 'permanentAddress.pincode', 'permanentAddress.country',
  // Admission
  'capRound', 'admissionType', 'applicationId', 'stateMeritNo', 'generalMeritNo', 'admissionDate', 'institute', 'department', 'branch', 'year', 'semester', 'batch',
  // Banking
  'accountName', 'accountNumber', 'bankName', 'ifscCode', 'bankBranch',
  'passbookPhoto',
];

function RequiredLabel({ htmlFor, field, children, className = "" }) {
  const isRequired = requiredFields.includes(field);
  return (
    <Label htmlFor={htmlFor} className={(className ? className + " " : "") + "flex items-center gap-1 font-medium"}>
      {children} {isRequired && <span className="text-red-500">*</span>}
    </Label>
  );
}

// Define a type for personal details that includes id, prnNo, and rollNo
interface PersonalDetails {
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  bloodGroup: string;
  dob: string;
  birthPlace: string;
  nationality: string;
  religion: string;
  category: string;
  caste: string;
  aadhar: string;
  panNumber: string;
  maritalStatus: string;
  motherTongue: string;
  domicile: string;
  fatherName: string;
  motherName: string;
  fatherOccupation: string;
  noOfChild: string;
  yourNo: string;
  annualFamilyIncome: string;
  spouseName: string;
  spouseRelation: string;
  guardianName: string;
  guardianRelation: string;
  vehicleOwnerName: string;
  vehicleType: string;
  vehicleBrandModel: string;
  vehicleRegistrationNumber: string;
  vehicleColor: string;
  vehicleParkingLocation: string;
  prnNo: string;
  rollNo: string;
}

// Add this type above the StudentUpdateProfile component
type OtherDetails = {
  hostelRequired: boolean;
  transportRequired: boolean;
  scholarshipRequired: boolean;
  scholarshipType: string;
  isHandicapped: boolean;
  handicappedCategory: string;
  disabilityDescription: string;
  wheelchairAccess: boolean;
  signLanguage: boolean;
  brailleMaterial: boolean;
  otherAssistance: boolean;
  otherAssistanceDetails: string;
};

interface StudentFormData {
  personal: {
    firstName: string;
    middleName: string;
    lastName: string;
    gender: string;
    bloodGroup: string;
    dob: string;
    birthPlace: string;
    nationality: string;
    religion: string;
    category: string;
    caste: string;
    aadhar: string;
    panNumber: string;
    maritalStatus: string;
    motherTongue: string;
    domicile: string;
    fatherName: string;
    motherName: string;
    fatherOccupation: string;
    noOfChild: string;
    yourNo: string;
    annualFamilyIncome: string;
    spouseName: string;
    spouseRelation: string;
    guardianName: string;
    guardianRelation: string;
    vehicleOwnerName: string;
    vehicleType: string;
    vehicleBrandModel: string;
    vehicleRegistrationNumber: string;
    vehicleColor: string;
    vehicleParkingLocation: string;
    prnNo: string;
    rollNo: string;
  };
  contact: {
    email: string;
    phone: string;
    personalEmail: string;
    alternatePhone: string;
    emergencyName: string;
    emergencyPhone: string;
    emergencyRelation: string;
    emergencyEmail: string;
    emergencyName2: string;
    emergencyPhone2: string;
    emergencyRelation2: string;
  };
  presentAddress: {
    line1: string;
    line2: string;
    country: string;
    state: string;
    district: string;
    city: string;
    taluka: string;
    pincode: string;
  };
  permanentAddress: {
    line1: string;
    line2: string;
    country: string;
    state: string;
    district: string;
    city: string;
    taluka: string;
    pincode: string;
  };
  academic: {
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
    institute: string;
    department: string;
    designation: string;
    employmentType: string;
    experience: string;
    qualification: string;
    qualificationYear: string;
    university: string;
    specialization: string;
    researchInterests: string;
    cet: string;
    aiee: string;
    otherEntrance: string;
    hscName: string;
    hscSeatNo: string;
    hscPercentage: string;
    previousClgName: string;
    hscPassingYear: string;
    sscPercentage: string;
    sscSeatNo: string;
    sscPassingYear: string;
    sscSchoolName: string;
  };
  admission: {
    capRound: string;
    admissionType: string;
    applicationId: string;
    stateMeritNo: string;
    generalMeritNo: string;
    admissionDate: Date | null;
    institute: string;
    department: string;
    branch: string;
    year: string;
    semester: string;
    batch: string;
  };
  banking: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    ifscCode: string;
    bankBranch: string;
  };
  other: {
    isHandicapped: boolean;
    handicappedCategory: string;
    disabilityDescription: string;
    wheelchairAccess: boolean;
    signLanguage: boolean;
    brailleMaterial: boolean;
    otherAssistance: boolean;
    otherAssistanceDetails: string;
  };
  declaration: boolean;
  consent: boolean;
}

const AddStudentForm = () => {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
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

  const [formData, setFormData] = useState<StudentFormData>({
    personal: {
      firstName: '',
      middleName: '',
      lastName: '',
      gender: '',
      bloodGroup: '',
      dob: '',
      birthPlace: '',
      nationality: '',
      religion: '',
      category: '',
      caste: '',
      aadhar: '',
      panNumber: '',
      maritalStatus: '',
      motherTongue: '',
      domicile: '',
      fatherName: '',
      motherName: '',
      fatherOccupation: '',
      noOfChild: '',
      yourNo: '',
      annualFamilyIncome: '',
      spouseName: '',
      spouseRelation: '',
      guardianName: '',
      guardianRelation: '',
      vehicleOwnerName: '',
      vehicleType: '',
      vehicleBrandModel: '',
      vehicleRegistrationNumber: '',
      vehicleColor: '',
      vehicleParkingLocation: '',
      prnNo: '',
      rollNo: ''
    },
    contact: {
      email: '',
      phone: '',
      personalEmail: '',
      alternatePhone: '',
      emergencyName: '',
      emergencyPhone: '',
      emergencyRelation: '',
      emergencyEmail: '',
      emergencyName2: '',
      emergencyPhone2: '',
      emergencyRelation2: ''
    },
    presentAddress: {
      line1: '',
      line2: '',
      country: '',
      state: '',
      district: '',
      city: '',
      taluka: '',
      pincode: ''
    },
    permanentAddress: {
      line1: '',
      line2: '',
      country: '',
      state: '',
      district: '',
      city: '',
      taluka: '',
      pincode: ''
    },
    academic: {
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
      institute: '',
      department: '',
      designation: '',
      employmentType: '',
      experience: '',
      qualification: '',
      qualificationYear: '',
      university: '',
      specialization: '',
      researchInterests: '',
      cet: '',
      aiee: '',
      otherEntrance: '',
      hscName: '',
      hscSeatNo: '',
      hscPercentage: '',
      previousClgName: '',
      hscPassingYear: '',
      sscPercentage: '',
      sscSeatNo: '',
      sscPassingYear: '',
      sscSchoolName: ''
    },
    admission: {
      capRound: '',
      admissionType: '',
      applicationId: '',
      stateMeritNo: '',
      generalMeritNo: '',
      admissionDate: null,
      institute: '',
      department: '',
      branch: '',
      year: '',
      semester: '',
      batch: ''
    },
    banking: {
      accountName: '',
      accountNumber: '',
      bankName: '',
      ifscCode: '',
      bankBranch: ''
    },
    other: {
      isHandicapped: false,
      handicappedCategory: '',
      disabilityDescription: '',
      wheelchairAccess: false,
      signLanguage: false,
      brailleMaterial: false,
      otherAssistance: false,
      otherAssistanceDetails: ''
    },
    declaration: false,
    consent: false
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
      guardianName: "",
      guardianRelation: "",
      vehicleOwnerName: "",
      vehicleType: "",
      vehicleNumber: "",
      vehicleColor: "",
      vehicleBrandModel: "",
      vehicleRegistrationNumber: "",
      vehicleParkingLocation: "",
      id: "",
      prnNo: "",
      rollNo: "",
    } as PersonalDetails,
    academic: {
      designation: "",
      department: "",
      employmentType: "",
      experience: "",
      qualification: "",
      qualificationYear: "",
      university: "",
      specialization: "",
      researchInterests: "",
      cet: "",
      aiee: "",
      otherEntrance: "",
      hscName: "",
      hscSeatNo: "",
      hscPercentage: "",
      previousClgName: "",
      hscPassingYear: "",
      sscPercentage: "",
      sscSeatNo: "",
      sscPassingYear: "",
      sscSchoolName: "",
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

  const [profileImage, setProfileImage] = useState<string>('/default-avatar.png'); // Add a default avatar image
  const [isUploading, setIsUploading] = useState(false);

  // Change tabOrder and remove experience
  const tabOrder = [
    'personal',
    'contact',
    'address',
    'admission',
    'academic',
    'documents',
    'banking',
    'other'
  ];
  const [activeTab, setActiveTab] = useState('personal');

  // At the top of the StaffProfile component, add state for log box visibility and mock log data
  const [showLogs, setShowLogs] = useState(false);
  const logs = [
    { date: '2024-06-01', in: '09:30 AM', out: '05:45 PM' },
    { date: '2024-05-31', in: '09:32 AM', out: '05:40 PM' },
    { date: '2024-05-30', in: '09:28 AM', out: '05:50 PM' },
  ];

  // Document State (copied/adapted from AddStaff.tsx)
  const documentList = [
    { name: 'Allotment Letter', key: 'allotmentLetter', required: true },
    { name: '12th Leaving Certificate', key: 'leavingCertificate12', required: true },
    { name: '12th Marksheet', key: 'marksheet12', required: true },
    { name: '10th Marksheet', key: 'marksheet10', required: true },
    { name: '10th Leaving Certificate', key: 'leavingCertificate10', required: true },
    { name: 'Birth Certificate', key: 'birthCertificate', required: true },
    { name: 'Caste Validity', key: 'casteValidity', required: true },
    { name: 'Caste Certificate', key: 'casteCertificate', required: true },
    { name: 'Income Certificate', key: 'incomeCertificate', required: true },
    { name: 'Nationality', key: 'nationality', required: true },
    { name: 'Domicile', key: 'domicile', required: true },
    { name: 'Ration Card', key: 'rationCard', required: true },
    { name: 'Aadhar Card', key: 'aadharCard', required: true },
    { name: 'PAN Card', key: 'panCard', required: false },
  ];
  const [documents, setDocuments] = useState(() =>
    documentList.map(doc => ({ ...doc, file: null, uploadedAt: null, url: '' }))
  );
  const [showAddDocModal, setShowAddDocModal] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocRequired, setNewDocRequired] = useState(false);
  const [viewDoc, setViewDoc] = useState({ open: false, doc: null });

  // Document Handlers
  const handleDeleteDocument = (index) => {
    setDocuments(prev => prev.map((doc, i) =>
      i === index ? { ...doc, file: null, uploadedAt: null, url: '', required: doc.required } : doc
    ));
  };
  const handleDocumentUpload = (index, file) => {
    const url = URL.createObjectURL(file);
    setDocuments(prev => prev.map((doc, i) =>
      i === index ? { ...doc, file, uploadedAt: new Date(), url, required: doc.required } : doc
    ));
  };
  const handleAddDocumentType = () => {
    if (!newDocName.trim()) return;
    setDocuments(prev => [
      ...prev,
      { name: newDocName, key: newDocName.toLowerCase().replace(/\s+/g, ''), file: null, uploadedAt: null, url: '', required: newDocRequired }
    ]);
    setNewDocName('');
    setNewDocRequired(false);
    setShowAddDocModal(false);
  };
  const handleViewDoc = (doc) => {
    setViewDoc({ open: true, doc });
  };

  // Add these state variables at the top with other state declarations
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update the handleSave function to use isSubmitting
  const handleSave = async (section: string) => {
    try {
      setIsSubmitting(true);
      // Your existing save logic here
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setIsSubmitting(false);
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

  const handleSameAsPresent = (e) => {
    const isChecked = e.target.checked;
    setSameAsPresent(isChecked);

    if (isChecked) {
      setAddressData(prev => ({
        ...prev,
        permanent: { ...prev.present }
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

   
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  // useEffect(() => {
  //   // Update document title
  // document.title = `Profile | ${[formData.personal.firstName, formData.personal.middleName, formData.personal.lastName].filter(Boolean).join(' ').trim()}`;

  // }, [formData.personal.firstName, formData.personal.middleName, formData.personal.lastName]);

  const [passbookFile, setPassbookFile] = useState<{ file: File | null, url: string, name: string, type: string } | null>(null);
  const [showPassbookModal, setShowPassbookModal] = useState(false);

  // Add this function above the return statement
  const handleSameAsPresentCheckbox = (checked: boolean) => {
    setSameAsPresent(checked);
    if (checked) {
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

  // Sync displayData with formData and addressData when switching to view mode
  useEffect(() => {
    if (isViewMode) {
      setDisplayData(prev => ({
        ...prev,
        personal: { ...formData.personal },
        academic: { ...formData.academic },
        contact: { ...formData.contact },
        addressData: { ...addressData },
      }));
    }
  }, [isViewMode, formData, addressData]);

  const viewFormRef = useRef(null);

  // Add these state variables at the top of the component
  const [completion, setCompletion] = useState(0);
  const [isEditMode, setIsEditMode] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Add this function to calculate completion percentage
  const calculateCompletion = () => {
    let totalFields = 0;
    let filledFields = 0;

    // Photo upload
    totalFields++;
    if (photoPreview) filledFields++;

    // Personal Details
    const personalFields = ['firstName', 'lastName', 'gender', 'dob', 'bloodGroup', 'nationality', 'religion', 'category', 'caste', 'aadhar'] as const;
    personalFields.forEach((field: keyof PersonalDetails) => {
      totalFields++;
      if (formData.personal[field]) filledFields++;
    });

    // Contact Details
    const contactFields = ['email', 'phone', 'emergencyName', 'emergencyPhone', 'emergencyRelation'] as const;
    contactFields.forEach((field: keyof typeof formData.contact) => {
      totalFields++;
      if (formData.contact[field]) filledFields++;
    });

    // Address Details
    const addressFields = ['line1', 'country', 'state', 'district', 'city', 'pincode'] as const;
    addressFields.forEach((field: keyof typeof formData.presentAddress) => {
      totalFields++;
      if (formData.presentAddress[field]) filledFields++;
    });

    // Academic Details
    const academicFields = ['branch', 'semester', 'division', 'rollNumber', 'batch'] as const;
    academicFields.forEach((field: keyof typeof formData.academic) => {
      totalFields++;
      if (formData.academic[field]) filledFields++;
    });

    // Admission Details
    const admissionFields = ['capRound', 'admissionType', 'applicationId', 'institute', 'department', 'branch', 'year', 'semester'] as const;
    admissionFields.forEach((field: keyof typeof formData.admission) => {
      totalFields++;
      if (formData.admission[field]) filledFields++;
    });

    // Calculate percentage
    const percentage = Math.round((filledFields / totalFields) * 100);
    setCompletion(percentage);
  };

  // Add useEffect to update completion whenever formData changes
  useEffect(() => {
    calculateCompletion();
  }, [formData]);

  // Add handlePhotoUpload function
  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        // Create a preview URL
        const previewUrl = URL.createObjectURL(file);
        setPhotoPreview(previewUrl);
        setProfileImage(previewUrl);
        
        
        calculateCompletion();
      } catch (error) {
        console.error('Error handling photo upload:', error);
      }
    }
  };

  // Add these functions before the return statement
  const goToPreviousTab = () => {
    const currentIndex = tabOrder.indexOf(activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabOrder[currentIndex - 1]);
    }
  };

  const goToNextTab = () => {
    const currentIndex = tabOrder.indexOf(activeTab);
    if (currentIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentIndex + 1]);
    }
  };

  // Add the resetForm function
  const resetForm = () => {
    setFormData({
      personal: {
        firstName: '',
        middleName: '',
        lastName: '',
        gender: '',
        bloodGroup: '',
        dob: '',
        birthPlace: '',
        nationality: '',
        religion: '',
        category: '',
        caste: '',
        aadhar: '',
        panNumber: '',
        maritalStatus: '',
        motherTongue: '',
        domicile: '',
        fatherName: '',
        motherName: '',
        fatherOccupation: '',
        noOfChild: '',
        yourNo: '',
        annualFamilyIncome: '',
        spouseName: '',
        spouseRelation: '',
        guardianName: '',
        guardianRelation: '',
        vehicleOwnerName: '',
        vehicleType: '',
        vehicleBrandModel: '',
        vehicleRegistrationNumber: '',
        vehicleColor: '',
        vehicleParkingLocation: '',
        prnNo: '',
        rollNo: ''
      },
      contact: {
        email: '',
        phone: '',
        personalEmail: '',
        alternatePhone: '',
        emergencyName: '',
        emergencyPhone: '',
        emergencyRelation: '',
        emergencyEmail: '',
        emergencyName2: '',
        emergencyPhone2: '',
        emergencyRelation2: ''
      },
      presentAddress: {
        line1: '',
        line2: '',
        country: '',
        state: '',
        district: '',
        city: '',
        taluka: '',
        pincode: ''
      },
      permanentAddress: {
        line1: '',
        line2: '',
        country: '',
        state: '',
        district: '',
        city: '',
        taluka: '',
        pincode: ''
      },
      academic: {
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
        institute: '',
        department: '',
        designation: '',
        employmentType: '',
        experience: '',
        qualification: '',
        qualificationYear: '',
        university: '',
        specialization: '',
        researchInterests: '',
        cet: '',
        aiee: '',
        otherEntrance: '',
        hscName: '',
        hscSeatNo: '',
        hscPercentage: '',
        previousClgName: '',
        hscPassingYear: '',
        sscPercentage: '',
        sscSeatNo: '',
        sscPassingYear: '',
        sscSchoolName: ''
      },
      admission: {
        capRound: '',
        admissionType: '',
        applicationId: '',
        stateMeritNo: '',
        generalMeritNo: '',
        admissionDate: null,
        institute: '',
        department: '',
        branch: '',
        year: '',
        semester: '',
        batch: ''
      },
      banking: {
        accountName: '',
        accountNumber: '',
        bankName: '',
        ifscCode: '',
        bankBranch: ''
      },
      other: {
        isHandicapped: false,
        handicappedCategory: '',
        disabilityDescription: '',
        wheelchairAccess: false,
        signLanguage: false,
        brailleMaterial: false,
        otherAssistance: false,
        otherAssistanceDetails: ''
      },
      declaration: false,
      consent: false
    });
    setPhotoPreview(null);
    setProfileImage('/default-avatar.png');
    setCompletion(0);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        

        <AnimatePresence mode="wait">
          {isViewMode ? (
            <motion.div
              key="view"
              ref={viewFormRef}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-8 space-y-8 bg-white rounded-2xl shadow-2xl max-w-6xl mx-auto my-8 print:shadow-none print:rounded-none print:max-w-full print:p-4 border border-gray-300"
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
                    <h2 className="text-xl text-gray-600">MET's {formData.admission.institute || ''}</h2>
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
                      <AvatarImage src={profileImage} alt="Student" className="object-cover h-full w-full rounded-md" />
                      <AvatarFallback className="bg-white text-[#DC2626] text-xl rounded-md">STUDENT</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                {/* Info */}
                <div className="flex-1 w-full">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-900">{[formData.personal.firstName, formData.personal.middleName, formData.personal.lastName].filter(Boolean).join(' ').trim()}</span>
                      <Badge variant="outline" className="border-amber-500 text-amber-500 flex items-center gap-1 bg-white/10 px-3 py-1 font-bold"> <Star className="h-4 w-4 fill-amber-500" /> STUDENT</Badge>
                    </div>
                    {/* Institute and Department on same line */}
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-base font-semibold text-gray-700">MET's {formData.admission.institute || ''}</span>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-base font-semibold text-gray-700">Department of {formData.admission.department || ''}</span>
                        <span className="mx-2 text-gray-400">|</span>
                        <span className="text-base font-semibold text-gray-700">Branch of {formData.admission.branch || ''}</span>
                      </div>
                    </div>
                    {/* Email and Phone below */}
                    <div className="flex flex-wrap gap-6 mt-1">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Mail className="h-4 w-4 text-[#800000]" />
                        <span className="font-semibold">Email:</span>
                        <span>{formData.contact.email }</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Phone className="h-4 w-4 text-[#800000]" />
                        <span className="font-semibold">Phone:</span>
                        <span>{formData.contact.phone || '+91 '}</span>
                      </div>
                    </div>
                   
                 
                  </div>
                </div>
              </div>

              {/* Personal Information (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8" id="PersonalDetailsView">
                <h3 className="text-lg font-semibold text-gray-800 mb-4" id="PersonalDetailsHeading">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700">
                  <div id="FirstNameView"><span className="font-semibold">First Name:</span> {displayData.personal.firstName}</div>
                  <div id="MiddleNameView"><span className="font-semibold">Middle Name:</span> {displayData.personal.middleName}</div>
                  <div id="LastNameView"><span className="font-semibold">Last Name:</span> {displayData.personal.lastName}</div>
                  <div><span className="font-semibold">Date of Birth:</span> {displayData.personal.dob}</div>
                  <div><span className="font-semibold">Birth Place:</span> {displayData.personal.birthPlace}</div>
                  <div><span className="font-semibold">Gender:</span> {displayData.personal.gender}</div>
                  <div><span className="font-semibold">Blood Group:</span> {displayData.personal.bloodGroup}</div>
                  <div><span className="font-semibold">Marital Status:</span> {displayData.personal.maritalStatus}</div>
                  <div><span className="font-semibold">Mother Tongue:</span> {displayData.personal.motherTongue}</div>
                  <div><span className="font-semibold">Nationality:</span> {displayData.personal.nationality}</div>
                  <div><span className="font-semibold">Religion:</span> {displayData.personal.religion}</div>
                  <div><span className="font-semibold">Category:</span> {displayData.personal.category}</div>
                  <div><span className="font-semibold">Caste:</span> {displayData.personal.caste}</div>
                  <div><span className="font-semibold">Domicile:</span> {displayData.personal.domicile}</div>
                  <div><span className="font-semibold">Aadhar Number:</span> {displayData.personal.aadhar}</div>
                  <div><span className="font-semibold">PAN Number:</span> {displayData.personal.panNumber}</div>
                </div>
                <Separator className="my-4" />
                <div className="mb-2">
                  <h3 className="text-lg font-semibold">Family Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700">
                  <div><span className="font-semibold">Father's Name:</span> {displayData.personal.fatherName}</div>
                  <div><span className="font-semibold">Mother's Name:</span> {displayData.personal.motherName}</div>
                  <div><span className="font-semibold">Father's Occupation:</span> {displayData.personal.fatherOccupation}</div>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                  <div><span className="font-semibold">No. of Children:</span> {displayData.personal.noOfChild}</div>
                  <div><span className="font-semibold">Your No.:</span> {displayData.personal.yourNo}</div>
                  <div><span className="font-semibold">Annual Family Income:</span> {displayData.personal.annualFamilyIncome}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  <div><span className="font-semibold">Spouse Name:</span> {displayData.personal.spouseName}</div>
                  <div><span className="font-semibold">Spouse Relation:</span> {displayData.personal.spouseRelation}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                  <div><span className="font-semibold">Guardian Name:</span> {displayData.personal.guardianName}</div>
                  <div><span className="font-semibold">Guardian Relation:</span> {displayData.personal.guardianRelation}</div>
                </div>
                {/* Vehicle Information Section (view mode) */}
                <Separator className="my-4" />
                <div className="mb-2">
                  <h3 className="text-lg font-semibold">Vehicle Information</h3>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-3 gap-6">
                  <div><span className="font-semibold">Owner Name:</span> {displayData.personal.vehicleOwnerName}</div>
                  <div><span className="font-semibold">Vehicle Type:</span> {displayData.personal.vehicleType}</div>
                  <div><span className="font-semibold">Vehicle Brand/Model:</span> {displayData.personal.vehicleBrandModel}</div>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                  <div><span className="font-semibold">Registration Number:</span> {displayData.personal.vehicleRegistrationNumber}</div>
                  <div><span className="font-semibold">Vehicle Color:</span> {displayData.personal.vehicleColor}</div>
                  <div><span className="font-semibold">Parking Location:</span> {displayData.personal.vehicleParkingLocation}</div>
                </div>
              </div>

              {/* Contact Information (view mode, unified box style) */}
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

              {/* Address Information (view mode, unified box style) */}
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

              {/* Academic Details (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8" id="AcademicDetailsView">
                <h3 className="text-lg font-semibold text-gray-800 mb-4" id="AcademicDetailsHeading">Academic Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">Designation:</span> {displayData.academic.designation}</div>
                  <div><span className="font-semibold">Department:</span> {displayData.academic.department}</div>
                  <div><span className="font-semibold">Employment Type:</span> {displayData.academic.employmentType}</div>
                  <div><span className="font-semibold">Experience:</span> {displayData.academic.experience}</div>
                  <div><span className="font-semibold">Qualification:</span> {displayData.academic.qualification}</div>
                  <div><span className="font-semibold">Qualification Year:</span> {displayData.academic.qualificationYear}</div>
                  <div><span className="font-semibold">University:</span> {displayData.academic.university}</div>
                  <div><span className="font-semibold">Specialization:</span> {displayData.academic.specialization}</div>
                  <div><span className="font-semibold">Research Interests:</span> {displayData.academic.researchInterests}</div>
                </div>
                <h3 className="text-lg mb-2">Entrance Detail</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">CET:</span> {displayData.academic.cet}</div>
                  <div><span className="font-semibold">AIEE:</span> {displayData.academic.aiee}</div>
                  <div><span className="font-semibold">Other Entrance:</span> {displayData.academic.otherEntrance}</div>
                </div>
                <h3 className="text-lg mt-8 mb-2">HSC / Diploma Detail</h3> 
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">Name:</span> {displayData.academic.hscName}</div>
                  <div><span className="font-semibold">Seat number:</span> {displayData.academic.hscSeatNo}</div>
                  <div><span className="font-semibold">Percentage:</span> {displayData.academic.hscPercentage}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">Previous college name:</span> {displayData.academic.previousClgName}</div>
                  <div><span className="font-semibold">Passing year:</span> {displayData.academic.hscPassingYear}</div>
                </div>
                <h3 className="text-lg mt-8 mb-2">SSC Detail</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">Percentage:</span> {displayData.academic.sscPercentage}</div>
                  <div><span className="font-semibold">Seat number:</span> {displayData.academic.sscSeatNo}</div>
                  <div><span className="font-semibold">Year of passing:</span> {displayData.academic.sscPassingYear}</div>
                  <div><span className="font-semibold">School name:</span> {displayData.academic.sscSchoolName}</div>
                </div>
              </div>

              {/* Admission Details (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Admission Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-gray-700 mb-6">
                  <div><span className="font-semibold">CAP Round:</span> {formData.admission.capRound}</div>
                  <div><span className="font-semibold">Admission Type:</span> {formData.admission.admissionType}</div>
                  <div><span className="font-semibold">Application ID:</span> {formData.admission.applicationId}</div>
                  <div><span className="font-semibold">State Merit Number:</span> {formData.admission.stateMeritNo}</div>
                  <div><span className="font-semibold">General Merit Number:</span> {formData.admission.generalMeritNo}</div>
                  <div><span className="font-semibold">Admission Date:</span> {formData.admission.admissionDate ? formData.admission.admissionDate.toString() : ''}</div>
                  <div><span className="font-semibold">Institute:</span> {formData.admission.institute}</div>
                  <div><span className="font-semibold">Department:</span> {formData.admission.department}</div>
                  <div><span className="font-semibold">Branch:</span> {formData.admission.branch}</div>
                  <div><span className="font-semibold">Year:</span> {formData.admission.year}</div>
                  <div><span className="font-semibold">Semester:</span> {formData.admission.semester}</div>
                  <div><span className="font-semibold">Batch:</span> {formData.admission.batch}</div>
                </div>
              </div>

              {/* Banking Information (view mode, unified box style) */}
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mt-8" id="BankingDetailsView">
                <h3 className="text-lg font-semibold text-gray-800 mb-4" id="BankingDetailsHeading">Banking Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700">
                  <div id="AccountNameView"><span className="font-semibold">Account Name:</span> {formData.banking?.accountName}</div>
                  <div id="AccountNumberView"><span className="font-semibold">Account Number:</span> {formData.banking?.accountNumber}</div>
                  <div><span className="font-semibold">Bank Name:</span> {formData.banking?.bankName}</div>
                  <div><span className="font-semibold">IFSC Code:</span> {formData.banking?.ifscCode}</div>
                  <div><span className="font-semibold">Bank Branch:</span> {formData.banking?.bankBranch}</div>
                  {isViewMode && passbookFile && (
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Bank Passbook</span>
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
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
                    </div>
                  ))}
                </div>
{/* Buttons Edit Download */}
                
              </div>
              <div className="flex justify-end gap-4 mt-6 print:hidden">
            <Button
              onClick={() => setIsViewMode(false)}
              className="gap-1 bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020] "
            >
              <Save className="h-4 w-4" />
              <span>Edit</span>
            </Button>
           
            <Button
              onClick={() => {
                if (viewFormRef.current) {
                  // Temporarily hide buttons before generating PDF
                  const buttonsDiv = viewFormRef.current.querySelector('.flex.justify-end.gap-4.mt-6');
                  if (buttonsDiv) {
                    buttonsDiv.classList.add('hidden');
                  }

                  html2pdf()
                    .set({
                      margin: 0.5,
                      filename: "StudentAdmission-Form.pdf",
                      image: { type: "jpeg", quality: 0.98 },
                      html2canvas: { scale: 2 },
                      jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
                    })
                    .from(viewFormRef.current)
                    .save();

                  // Show buttons again after generating PDF (with a slight delay to ensure rendering)
                  setTimeout(() => {
                    if (buttonsDiv) {
                      buttonsDiv.classList.remove('hidden');
                    }
                  }, 100);
                }
              }}
              className="gap-1 bg-red-700 text-white border-none shadow-md hover:bg-red-800"
            >
              <Download className="h-4 w-4" />
              <span>Download</span>
            </Button>
        </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >  <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#800000]">{isEditMode ? 'Edit Student' : 'Add New Student'}</h1>
              <p className="text-muted-foreground text-base mt-1">{isEditMode ? "Update the student's information" : 'Complete all details to add a new student to the system'}</p>
            </div>
            <div className="md:ml-8 flex-shrink-0 flex flex-col items-center justify-start md:justify-end mt-0">
              {photoPreview ? (
                <div className="relative h-36 w-28 rounded-md overflow-hidden border-2 border-primary">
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
                <label htmlFor="photo-upload" className="h-36 w-28 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-md cursor-pointer hover:border-primary transition-colors">
                  <div className="text-center">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto" />
                    <span className="text-sm text-gray-500 mt-2 block">Upload Photo</span>
                    <input
                      id="photo-upload"
                      type="file"
                      className="sr-only"
                      onChange={handlePhotoUpload}
                      accept="image/*"
                    />
                  </div>
                </label>
              )}
            </div>
          </div>

          {/* Progress bar above tabs, full width, thin, with percentage to the right */}
          <div className="flex items-center space-x-2 mt-2 mb-2">
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#800000] transition-all duration-500" 
                style={{ width: `${completion}%` }} 
              />
            </div>
            <span className="text-sm font-medium text-[#800000]">{completion}%</span>
          </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <ScrollArea className="w-full">
                  <TabsList className="w-full border-b px-0 mb-4 flex justify-between">
                    <TabsTrigger value="personal" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
                      <User className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'personal' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'personal' ? 'active' : undefined}>Personal</span>
                    </TabsTrigger>
                    <TabsTrigger value="contact" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
                      <Phone className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'contact' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'contact' ? 'active' : undefined}>Contact</span>
                    </TabsTrigger>
                    <TabsTrigger value="address" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
                      <MapPin className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'address' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'address' ? 'active' : undefined}>Address</span>
                    </TabsTrigger>
                    <TabsTrigger value="admission" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
                      <Calendar className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'admission' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'admission' ? 'active' : undefined}>Admission</span>
                    </TabsTrigger>
                    <TabsTrigger value="academic" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
                      <BookOpen className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'academic' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'academic' ? 'active' : undefined}>Academic</span>
                    </TabsTrigger>
                    <TabsTrigger value="documents" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
                      <FileText className="h-4 w-4 text-black data-[state=active]:text-white transition-colors duration-200" data-state={activeTab === 'documents' ? 'active' : undefined} />
                      <span className="text-black transition-colors duration-200 data-[state=active]:text-white" data-state={activeTab === 'documents' ? 'active' : undefined}>Documents</span>
                    </TabsTrigger>
                    <TabsTrigger value="banking" className="flex items-center gap-2 flex-1 font-semibold text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:border-none data-[state=active]:z-10 bg-white/30 text-black data-[state=active]:text-white transition-all duration-200 hover:bg-white/40 hover:text-white shadow-sm hover:shadow-md" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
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
                          <RequiredLabel htmlFor="FirstName" field="firstName">First Name</RequiredLabel>
                          <Input
                            id="FirstName"
                            placeholder="First Name"
                            value={formData.personal.firstName || ''}
                            onChange={(e) => handleInputChange('personal', 'firstName', e.target.value)}
                          />
                        </div>
                        {/* Middle Name */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="MiddleName" field="middleName">Middle Name</RequiredLabel>
                          <Input
                            id="MiddleName"
                            placeholder="Middle Name"
                            value={formData.personal.middleName || ''}
                            onChange={(e) => handleInputChange('personal', 'middleName', e.target.value)}
                          />
                        </div>
                        {/* Last Name */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="LastName" field="lastName">Last Name</RequiredLabel>
                          <Input
                            id="LastName"
                            placeholder="Last Name"
                            value={formData.personal.lastName || ''}
                            onChange={(e) => handleInputChange('personal', 'lastName', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Gender */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="Gender" field="gender">Gender</RequiredLabel>
                          <Select
                            value={formData.personal.gender || ''}
                            onValueChange={(value) => handleInputChange('personal', 'gender', value)}
                          >
                            <SelectTrigger id="Gender">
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
                          <RequiredLabel htmlFor="BloodGroup" field="bloodGroup">Blood Group</RequiredLabel>
                          <Select
                            value={formData.personal.bloodGroup || ''}
                            onValueChange={(value) => handleInputChange('personal', 'bloodGroup', value)}
                          >
                            <SelectTrigger id="BloodGroup">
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
                          <RequiredLabel htmlFor="Dob" field="dob">Date of Birth</RequiredLabel>
                          <Input
                            id="Dob"
                            type="date"
                            value={formData.personal.dob || ''}
                            onChange={(e) => handleInputChange('personal', 'dob', e.target.value)}
                          />
                        </div>
                        {/* Birth Place */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="BirthPlace" field="birthPlace">Birth Place</RequiredLabel>
                          <Input
                            id="BirthPlace"
                            placeholder="Place of Birth"
                            value={formData.personal.birthPlace || ''}
                            onChange={(e) => handleInputChange('personal', 'birthPlace', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Nationality */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="Nationality" field="nationality">Nationality</RequiredLabel>
                          <Select
                            value={formData.personal.nationality || ''}
                            onValueChange={(value) => handleInputChange('personal', 'nationality', value)}
                          >
                            <SelectTrigger id="Nationality">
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
                          <RequiredLabel htmlFor="Religion" field="religion">Religion</RequiredLabel>
                          <Select
                            value={formData.personal.religion || ''}
                            onValueChange={(value) => handleInputChange('personal', 'religion', value)}
                          >
                            <SelectTrigger id="Religion">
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
                          <RequiredLabel htmlFor="Category" field="category">Category</RequiredLabel>
                          <Select
                            value={formData.personal.category || ''}
                            onValueChange={(value) => handleInputChange('personal', 'category', value)}
                          >
                            <SelectTrigger id="Category">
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
                          <RequiredLabel htmlFor="Caste" field="caste">Caste</RequiredLabel>
                          <Input
                            id="Caste"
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
                          <Label htmlFor="PersonalFathersName">Father's Name</Label>
                          <Input
                            id="PersonalFathersName"
                            placeholder="Father's Name"
                            value={formData.personal.fatherName || ''}
                            onChange={e => handleInputChange('personal', 'fatherName', e.target.value)}
                          />
                        </div>
                        {/* Mother Name */}
                        <div className="space-y-2">
                          <Label htmlFor="PersonalMothersName">Mother's Name</Label>
                          <Input
                            id="PersonalMothersName"
                            placeholder="Mother's Name"
                            value={formData.personal.motherName || ''}
                            onChange={e => handleInputChange('personal', 'motherName', e.target.value)}
                          />
                        </div>
                        {/* Father Occupation */}
                        <div className="space-y-2">
                          <Label htmlFor="FatherOccupation">Father's Occupation</Label>
                          <Input
                            id="FatherOccupation"
                            placeholder="Father's Occupation"
                            value={formData.personal.fatherOccupation || ''}
                            onChange={e => handleInputChange('personal', 'fatherOccupation', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mt-4">
                        {/* No of Child */}
                        <div className="space-y-2">
                          <Label htmlFor="childNo">No. of Children</Label>
                          <Input
                          id="ChildNo"
                          placeholder="No. of Children"
                          value={formData.personal.noOfChild || ''}
                          onChange={e => handleInputChange('personal', 'noOfChild', e.target.value)}
                        />
                      </div>
                      {/* Your No. */}
                      <div className="space-y-2">
                        <Label htmlFor="yourNo">Your No.</Label>
                        <Input
                          id="YourNo"
                          placeholder="Your No."
                          value={formData.personal.yourNo || ''}
                          onChange={e => handleInputChange('personal', 'yourNo', e.target.value)}
                        />
                      </div>
                      {/* Annual Family Income */}
                      <div className="space-y-2">
                        <Label htmlFor="annualIncome">Annual Family Income</Label>
                          <Input
                          id="AnnualIncome" 
                            placeholder="Annual Income"
                          value={formData.personal.annualFamilyIncome || ''}
                          onChange={e => handleInputChange('personal', 'annualFamilyIncome', e.target.value)}
                          />
                        </div>
                      </div>
                      {/* Spouse Name and Relation (always show below annual income) */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="spouseName">Spouse Name</Label>
                          <Input
                            id="SpouseName"
                            placeholder="Spouse Name"
                            value={formData.personal.spouseName || ''}
                            onChange={e => handleInputChange('personal', 'spouseName', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="spouseRelation">Spouse Relation</Label>
                          <Input
                            id="SpouseRelation"
                            placeholder="Relation"
                            value={formData.personal.spouseRelation || ''}
                            onChange={e => handleInputChange('personal', 'spouseRelation', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="guardianName">Guardian Name</Label>
                          <Input
                            id="GuardianName"
                            placeholder="Guardian Name"
                            value={formData.personal.guardianName || ''}
                            onChange={e => handleInputChange('personal', 'guardianName', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="guardianRelation">Guardian Relation</Label>
                          <Input
                            id="GuardianRelation"
                            placeholder="Relation"
                            value={formData.personal.guardianRelation || ''}
                            onChange={e => handleInputChange('personal', 'guardianRelation', e.target.value)}
                          />
                        </div>
                      </div>
                      {/* Vehicle Information Section */}
                      <Separator className="my-4" />
                      <div className="mb-2">
                        <h3 className="text-lg font-semibold">Vehicle Information</h3>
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
                          <Label htmlFor="vehicleRegistrationNumber">Registration Number</Label>
                          <Input
                            id="vehicleRegistrationNumber"
                            placeholder="Registration Number"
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
                      {/* Physical Disability Information section from Addstudent.tsx */}
                      <Separator className="my-4" />
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-5 w-5 text-[#800000]" />
                        <h3 className="text-lg font-semibold">Physical Disability Information</h3>
                      </div>
                      <div className="bg-muted/20 rounded-lg p-6 border border-dashed">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                              <Switch
                                id="isHandicapped"
                                checked={formData.other.isHandicapped}
                                onCheckedChange={checked => handleInputChange('other', 'isHandicapped', checked)}
                                className="data-[state=checked]:bg-[#800000]"
                              />
                              <Label htmlFor="isHandicapped" className="text-base font-medium">Do you have any physical disability?</Label>
                            </div>
                            {formData.other.isHandicapped && (
                              <div className="space-y-4 pl-8 border-l-2 border-[#800000]/20">
                                <div className="space-y-2">
                                  <Label className="text-sm font-medium">Disability Category</Label>
                                  <div className="grid grid-cols-2 gap-4 mt-2">
                                    <RadioGroup
                                      value={formData.other.handicappedCategory}
                                      onValueChange={value => handleInputChange('other', 'handicappedCategory', value)}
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
                                    value={formData.other.disabilityDescription || ''}
                                    onChange={e => handleInputChange('other', 'disabilityDescription', e.target.value)}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="assistanceRequired" className="text-sm font-medium">Assistance Required</Label>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-2">
                                      <Checkbox
                                        id="wheelchairAccess"
                                        checked={formData.other.wheelchairAccess}
                                        onCheckedChange={checked => handleInputChange('other', 'wheelchairAccess', checked)}
                                      />
                                      <Label htmlFor="wheelchairAccess" className="text-sm">Wheelchair Access</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Checkbox
                                        id="signLanguage"
                                        checked={formData.other.signLanguage}
                                        onCheckedChange={checked => handleInputChange('other', 'signLanguage', checked)}
                                      />
                                      <Label htmlFor="signLanguage" className="text-sm">Sign Language Interpreter</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Checkbox
                                        id="brailleMaterial"
                                        checked={formData.other.brailleMaterial}
                                        onCheckedChange={checked => handleInputChange('other', 'brailleMaterial', checked)}
                                      />
                                      <Label htmlFor="brailleMaterial" className="text-sm">Braille Material</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Checkbox
                                        id="otherAssistance"
                                        checked={formData.other.otherAssistance}
                                        onCheckedChange={checked => handleInputChange('other', 'otherAssistance', checked)}
                                      />
                                      <Label htmlFor="otherAssistance" className="text-sm">Other Assistance</Label>
                                    </div>
                                  </div>
                                </div>
                                {formData.other.otherAssistance && (
                                  <div className="space-y-2">
                                    <Label htmlFor="otherAssistanceDetails" className="text-sm font-medium">Other Assistance Details</Label>
                                    <Textarea
                                      id="otherAssistanceDetails"
                                      placeholder="Please specify other assistance required"
                                      className="min-h-[80px]"
                                      value={formData.other.otherAssistanceDetails || ''}
                                      onChange={e => handleInputChange('other', 'otherAssistanceDetails', e.target.value)}
                                    />
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                          {formData.other.isHandicapped && (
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
                                      Our institution provides comprehensive support for students with disabilities. We ensure equal opportunities and accessibility for all.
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
                      <div className="flex justify-between mt-6">


                      <div className="flex gap-2 ml-auto">
                        <Button
                          type="button"
                          className="btn-gradient-maroon"
                          onClick={() => {
                            const currentIndex = tabOrder.indexOf(activeTab);
                            if (currentIndex < tabOrder.length - 1) {
                              setActiveTab(tabOrder[currentIndex + 1]);
                            }
                          }}
                          disabled={tabOrder.indexOf(activeTab) === tabOrder.length - 1}
                        >
                          Next: {tabOrder[tabOrder.indexOf(activeTab) + 1]?.charAt(0).toUpperCase() + 
                                 tabOrder[tabOrder.indexOf(activeTab) + 1]?.slice(1) || 'Documents'}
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
                            className="ml-2"
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </Button>
                        
                      </div>
                    </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="academic" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <BookOpen className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Academic Information</CardTitle>
                      </div>
                      <CardDescription>Update your academic details</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {/* Entrance Detail */}
                      <h3 className="text-lg mb-2">Entrance Detail</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="Cet" field="cet">CET</RequiredLabel>
                          <Input id="Cet" value={formData.academic.cet || ''} onChange={e => handleInputChange('academic', 'cet', e.target.value)} placeholder="Enter CET Score" />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="Aiee" field="aiee">AIEE</RequiredLabel>
                          <Input id="Aiee" value={formData.academic.aiee || ''} onChange={e => handleInputChange('academic', 'aiee', e.target.value)} placeholder="Enter AIEE Score" />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="OtherEntrance" field="otherEntrance">Other</RequiredLabel>
                          <Input id="OtherEntrance" value={formData.academic.otherEntrance || ''} onChange={e => handleInputChange('academic', 'otherEntrance', e.target.value)} placeholder="Enter Other Entrance" />
                        </div>
                      </div>
                      {/* HSC / Diploma Detail */}
                      <h3 className="text-lg mt-8 mb-2">HSC / Diploma Detail</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="HscName" field="hscName">Name</RequiredLabel>
                          <Input id="HscName" value={formData.academic.hscName || ''} onChange={e => handleInputChange('academic', 'hscName', e.target.value)} placeholder="HSC/DIPLOMA" />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="HscSeatNo" field="hscSeatNo">Seat number</RequiredLabel>
                          <Input id="HscSeatNo" value={formData.academic.hscSeatNo || ''} onChange={e => handleInputChange('academic', 'hscSeatNo', e.target.value)} placeholder="Enter HSC Seat Number" />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="HscPercentage" field="hscPercentage">Percentage</RequiredLabel>
                          <Input id="HscPercentage" value={formData.academic.hscPercentage || ''} onChange={e => handleInputChange('academic', 'hscPercentage', e.target.value)} placeholder="Enter HSC Percentage" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="PreviousClgName" field="previousClgName">Previous college name</RequiredLabel>
                          <Input id="PreviousClgName" value={formData.academic.previousClgName || ''} onChange={e => handleInputChange('academic', 'previousClgName', e.target.value)} placeholder="Enter Previous College Name" />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="HscPassingYear" field="hscPassingYear">Passing year</RequiredLabel>
                          <Input id="HscPassingYear" value={formData.academic.hscPassingYear || ''} onChange={e => handleInputChange('academic', 'hscPassingYear', e.target.value)} placeholder="Enter HSC Passing Year" />
                        </div>
                      </div>
                      {/* SSC Detail */}
                      <h3 className="text-lg mt-8 mb-2">SSC Detail</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="SscPercentage" field="sscPercentage">Percentage</RequiredLabel>
                          <Input id="SscPercentage" value={formData.academic.sscPercentage || ''} onChange={e => handleInputChange('academic', 'sscPercentage', e.target.value)} placeholder="Enter SSC Percentage" />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="SscSeatNo" field="sscSeatNo">Seat number</RequiredLabel>
                          <Input id="SscSeatNo" value={formData.academic.sscSeatNo || ''} onChange={e => handleInputChange('academic', 'sscSeatNo', e.target.value)} placeholder="Enter SSC Seat Number" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-gray-700">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="SscPassingYear" field="sscPassingYear">Year of passing</RequiredLabel>
                          <Input id="SscPassingYear" value={formData.academic.sscPassingYear || ''} onChange={e => handleInputChange('academic', 'sscPassingYear', e.target.value)} placeholder="Enter SSC Passing Year" />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="SscSchoolName" field="sscSchoolName">School name</RequiredLabel>
                          <Input id="SscSchoolName" value={formData.academic.sscSchoolName || ''} onChange={e => handleInputChange('academic', 'sscSchoolName', e.target.value)} placeholder="Enter SSC School Name" />
                        </div>
                      </div>
                      <div className="flex justify-between mt-6">
                      <Button
                        type="button"
                        className="btn-gradient-maroon"
                        onClick={goToPreviousTab}
                      >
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
                          className="mr-2"
                        >
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                        Previous
                        {tabOrder.indexOf(activeTab) > 1
                          ? `: ${
                              tabOrder[tabOrder.indexOf(activeTab) - 1]
                                .charAt(0)
                                .toUpperCase() +
                              tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1)
                            }`
                          : ""}
                      </Button>

                      <Button
                        type="button"
                        className="btn-gradient-maroon ml-auto"
                        onClick={goToNextTab}
                      >
                        Next: Documents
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
                          className="ml-2"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </Button>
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
                          Emergency Contact Details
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
                      <div className="flex justify-between mt-6">
                      <Button
                        type="button"
                        className="btn-gradient-maroon"
                        onClick={goToPreviousTab}
                      >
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
                          className="mr-2"
                        >
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                        Previous
                        {tabOrder.indexOf(activeTab) > 1
                          ? `: ${
                              tabOrder[tabOrder.indexOf(activeTab) - 1]
                                .charAt(0)
                                .toUpperCase() +
                              tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1)
                            }`
                          : ""}
                      </Button>

                      <Button
                        type="button"
                        className="btn-gradient-maroon ml-auto"
                        onClick={goToNextTab}
                      >
                        Next: Admission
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
                          className="ml-2"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </Button>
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
                      <div className="flex justify-between mt-6">
                      <Button
                        type="button"
                        className="btn-gradient-maroon"
                        onClick={goToPreviousTab}
                      >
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
                          className="mr-2"
                        >
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                        Previous
                        {tabOrder.indexOf(activeTab) > 1
                          ? `: ${
                              tabOrder[tabOrder.indexOf(activeTab) - 1]
                                .charAt(0)
                                .toUpperCase() +
                              tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1)
                            }`
                          : ""}
                      </Button>

                      <Button
                        type="button"
                        className="btn-gradient-maroon ml-auto"
                        onClick={goToNextTab}
                      >
                        Next: Admission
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
                          className="ml-2"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </Button>
                    </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="admission" className="mt-6">
                  <Card className="border-0 shadow-2xl ring-2 ring-primary/10 ring-offset-2 ring-offset-white">
                    <CardHeader className="bg-gray-50 border-b">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-[#800000] to-[#cb2020] shadow mr-2">
                          <Calendar className="h-6 w-6 text-white" />
                        </span>
                        <CardTitle className="text-2xl font-bold text-[#800000] drop-shadow-sm tracking-wide">Admission Information</CardTitle>
                      </div>
                      <CardDescription>Update your admission details</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="CapRound" field="capRound">CAP Round</RequiredLabel>
                          <Select
                            value={formData.admission.capRound}
                            onValueChange={(value) => handleInputChange('admission', 'capRound', value)}
                          >
                            <SelectTrigger id="CapRound" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select CAP Round" />
                            </SelectTrigger>
                            <SelectContent>
                              {initialCapRounds.filter(r => r.status === "Active").map(round => (
                                <SelectItem key={round.printName} value={round.printName}>{round.printName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="AdmissionType" field="admissionType">Admission Type</RequiredLabel>
                          <Select
                            value={formData.admission.admissionType}
                            onValueChange={(value) => handleInputChange('admission', 'admissionType', value)}
                          >
                            <SelectTrigger id="AdmissionType" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select Admission Type" />
                            </SelectTrigger>
                            <SelectContent>
                              {["CAP", "Management Quota", "Institute Level", "J&K Quota", "NRI", "Foreign National"].map((type) => (
                                <SelectItem key={type} value={type}>{type}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="ApplicationId" field="applicationId">Application ID</RequiredLabel>
                          <Input
                            id="ApplicationId"
                            placeholder="Enter Application ID"
                            value={formData.admission.applicationId}
                            onChange={(e) => handleInputChange('admission', 'applicationId', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="StateMeritNo" field="stateMeritNo">State Merit Number</RequiredLabel>
                          <Input
                            id="StateMeritNo"
                            placeholder="Enter State Merit Number"
                            value={formData.admission.stateMeritNo}
                            onChange={(e) => handleInputChange('admission', 'stateMeritNo', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="GeneralMeritNo" field="generalMeritNo">General Merit Number</RequiredLabel>
                          <Input
                            id="GeneralMeritNo"
                            placeholder="Enter General Merit Number"
                            value={formData.admission.generalMeritNo}
                            onChange={(e) => handleInputChange('admission', 'generalMeritNo', e.target.value)}
                            className="focus-visible:ring-1"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="AdmissionDate">Admission Date <span className="text-red-500">*</span></Label>
                          <DatePicker
                            selected={formData.admission.admissionDate}
                            onSelect={(date) => handleInputChange('admission', 'admissionDate', date)}
                            className="focus-visible:ring-1"
                            id="AdmissionDate"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="Institute" field="institute">Institute</RequiredLabel>
                          <Select
                            value={formData.admission.institute}
                            onValueChange={(value) => handleInputChange('admission', 'institute', value)}
                          >
                            <SelectTrigger id="Institute" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select Institute" />
                            </SelectTrigger>
                            <SelectContent>
                              {institutesMaster.filter(i => i.status === "Active").map(i => (
                                <SelectItem key={i.fullName} value={i.fullName}>{i.fullName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="Department" field="department">Department</RequiredLabel>
                          <Select
                            value={formData.admission.department}
                            onValueChange={(value) => handleInputChange('admission', 'department', value)}
                          >
                            <SelectTrigger id="department" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select Department" />
                            </SelectTrigger>
                            <SelectContent>
                              {departmentsMaster.filter(d => d.status === "Active").map(d => (
                                <SelectItem key={d.fullName} value={d.fullName}>{d.fullName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="branch" field="branch">Branch</RequiredLabel>
                          <Select
                            value={formData.admission.branch}
                            onValueChange={(value) => handleInputChange('admission', 'branch', value)}
                          >
                            <SelectTrigger id="branch" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select Branch" />
                            </SelectTrigger>
                            <SelectContent>
                              {branchMaster.filter(b => b.status === "active").map(b => (
                                <SelectItem key={b.fullName} value={b.fullName}>{b.fullName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {/* Year, Semester, Batch Dropdowns */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="year" field="year">Year</RequiredLabel>
                          <Select
                            value={formData.admission.year}
                            onValueChange={(value) => handleInputChange('admission', 'year', value)}
                          >
                            <SelectTrigger id="Year" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select Year" />
                            </SelectTrigger>
                            <SelectContent>
                              {["1", "2", "3", "4"].map(year => (
                                <SelectItem key={year} value={year}>{year}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="semester" field="semester">Semester</RequiredLabel>
                          <Select
                            value={formData.admission.semester}
                            onValueChange={(value) => handleInputChange('admission', 'semester', value)}
                          >
                            <SelectTrigger id="Semester" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select Semester" />
                            </SelectTrigger>
                            <SelectContent>
                              {["1", "2", "3", "4", "5", "6", "7", "8"].map(sem => (
                                <SelectItem key={sem} value={sem}>{sem}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="batch" field="batch">Batch</RequiredLabel>
                          <Select
                            value={formData.admission.batch}
                            onValueChange={(value) => handleInputChange('admission', 'batch', value)}
                          >
                            <SelectTrigger id="Batch" className="focus-visible:ring-1">
                              <SelectValue placeholder="Select Batch" />
                            </SelectTrigger>
                            <SelectContent>
                              {["2020-2024", "2021-2025", "2022-2026", "2023-2027"].map(batch => (
                                <SelectItem key={batch} value={batch}>{batch}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="flex justify-between mt-6">
                      <Button
                        type="button"
                        className="btn-gradient-maroon"
                        onClick={goToPreviousTab}
                      >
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
                          className="mr-2"
                        >
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                        Previous
                        {tabOrder.indexOf(activeTab) > 1
                          ? `: ${
                              tabOrder[tabOrder.indexOf(activeTab) - 1]
                                .charAt(0)
                                .toUpperCase() +
                              tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1)
                            }`
                          : ""}
                      </Button>

                      <Button
                        type="button"
                        className="btn-gradient-maroon ml-auto"
                        onClick={goToNextTab}
                      >
                        Next: Academic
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
                          className="ml-2"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </Button>
                    </div>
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
                          {viewDoc.doc?.file && viewDoc.doc.file.type.startsWith('image/') ? (
                            <img src={viewDoc.doc.url} alt={viewDoc.doc.name} className="max-h-[400px] max-w-full rounded shadow" />
                          ) : viewDoc.doc?.file && viewDoc.doc.file.type === 'application/pdf' ? (
                            <iframe src={viewDoc.doc.url} title={viewDoc.doc.name} className="w-full h-[400px] rounded shadow" />
                          ) : viewDoc.doc?.file ? (
                            <div className="text-center">
                              <p className="mb-2">Cannot preview this file type.</p>
                              <Button onClick={() => { const link = document.createElement('a'); link.href = viewDoc.doc.url; link.download = viewDoc.doc.file?.name || viewDoc.doc.name; link.click(); }}>Download</Button>
                            </div>
                          ) : null}
                        </div>
                      </Modal>
                    </CardHeader>
                    <CardDescription className="px-6">Upload necessary documents and provide ID information</CardDescription>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                                      <Upload className="h-3 w-3 mr-1 text-gray-500" /> Uploaded on: {doc.uploadedAt.toLocaleDateString()}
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
                                <span className="truncate max-w-[100px] font-bold" title={doc.file.name}>{doc.file.name}</span>
                                <span className="text-gray-400 font-normal">({(doc.file.size / 1024).toFixed(1)} KB)</span>
                              </div>
                            )}
                            <div className="mt-2 flex gap-2 items-center flex-wrap">
                              {doc.uploadedAt ? (
                                <>
                                  <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100 hover:bg-blue-100 transition" onClick={() => handleViewDoc(doc)}>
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
                      <div className="flex justify-between mt-6">
                      <Button
                        type="button"
                        className="btn-gradient-maroon"
                        onClick={goToPreviousTab}
                      >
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
                          className="mr-2"
                        >
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                        Previous
                        {tabOrder.indexOf(activeTab) > 1
                          ? `: ${
                              tabOrder[tabOrder.indexOf(activeTab) - 1]
                                .charAt(0)
                                .toUpperCase() +
                              tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1)
                            }`
                          : ""}
                      </Button>

                      <Button
                        type="button"
                        className="btn-gradient-maroon ml-auto"
                        onClick={goToNextTab}
                      >
                        Next: Banking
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
                          className="ml-2"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </Button>
                    </div>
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
                          <RequiredLabel htmlFor="accountName" field="accountName">Account Name</RequiredLabel>
                          <div className="relative">
                            <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="AccountName"
                              placeholder="Account Holder Name"
                              value={formData.banking?.accountName || ''}
                              onChange={(e) => handleInputChange('banking', 'accountName', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                          <p className="text-xs text-muted-foreground">Exactly as it appears in bank records</p>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="accountNumber" field="accountNumber">Account Number</RequiredLabel>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="AccountNumber"  
                              placeholder="Account Number"
                              value={formData.banking?.accountNumber || ''}
                              onChange={(e) => handleInputChange('banking', 'accountNumber', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="bankName" field="bankName">Bank Name</RequiredLabel>
                          <div className="relative">
                            <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="BankName"
                              placeholder="Bank Name"
                              value={formData.banking?.bankName || ''}
                              onChange={(e) => handleInputChange('banking', 'bankName', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="ifscCode" field="ifscCode">IFSC Code</RequiredLabel>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="IFSCCode"
                              placeholder="IFSC Code"
                              value={formData.banking?.ifscCode || ''}
                              onChange={(e) => handleInputChange('banking', 'ifscCode', e.target.value.toUpperCase())}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                          <p className="text-xs text-muted-foreground">11-character code that identifies the bank branch</p>
                        </div>
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="bankBranch" field="bankBranch">Branch</RequiredLabel>
                          <div className="relative">
                            <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="BranchName"
                              placeholder="Branch Name"
                              value={formData.banking?.bankBranch || ''}
                              onChange={(e) => handleInputChange('banking', 'bankBranch', e.target.value)}
                              className="pl-10 focus-visible:ring-1"
                            />
                          </div>
                        </div>
                        {/* Upload Passbook Section */}
                        <div className="space-y-2">
                          <RequiredLabel htmlFor="passbookPhoto" field="passbookPhoto">Upload Passbook</RequiredLabel>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center bg-white shadow-sm">
                            <label className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#800000] text-white text-sm font-semibold shadow hover:bg-[#a83232] cursor-pointer mb-2">
                              <Upload className="h-5 w-5" />
                              {passbookFile?.name ? passbookFile.name : "Choose File"}
                              <input
                                id="PassbookPhoto"
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                className="sr-only"
                                onChange={async e => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    if (file.type === 'application/pdf') {
                                      const url = URL.createObjectURL(file);
                                      setPassbookFile({ file, url, name: file.name, type: file.type });
                                    } else {
                                      const reader = new FileReader();
                                      reader.onload = () => setPassbookFile({ file, url: reader.result as string, name: file.name, type: file.type });
                                      reader.readAsDataURL(file);
                                    }
                                  }
                                }}
                              />
                            </label>
                            {passbookFile && (
                              <div className="flex gap-3 mt-2">
                                <button
                                  type="button"
                                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white text-xs font-semibold shadow hover:from-blue-600 hover:to-blue-800 transition"
                                  onClick={() => setShowPassbookModal(true)}
                                >
                                  <Eye className="h-4 w-4" /> View
                                </button>
                                <button
                                  type="button"
                                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-gradient-to-r from-green-500 to-green-700 text-white text-xs font-semibold shadow hover:from-green-600 hover:to-green-800 transition"
                                  onClick={() => {
                                    if (passbookFile.file) {
                                      const link = document.createElement('a');
                                      link.href = passbookFile.type === 'application/pdf' ? URL.createObjectURL(passbookFile.file) : passbookFile.url;
                                      link.download = passbookFile.name;
                                      link.click();
                                    }
                                  }}
                                >
                                  <Download className="h-4 w-4" /> Download
                                </button>
                              </div>
                            )}
                          </div>
                          {/* Passbook Modal */}
                          {showPassbookModal && passbookFile && (
                            <Modal isOpen={showPassbookModal} onClose={() => setShowPassbookModal(false)}>
                              <div className="p-4 w-[90vw] max-w-2xl min-h-[300px] flex flex-col items-center">
                                <h2 className="text-lg font-bold mb-4 text-[#800000]">Passbook Preview</h2>
                                {passbookFile.type.startsWith('image/') ? (
                                  <img src={passbookFile.url} alt="Passbook Preview" className="max-h-[400px] max-w-full rounded shadow" />
                                ) : passbookFile.type === 'application/pdf' ? (
                                  <iframe src={URL.createObjectURL(passbookFile.file)} title="Passbook PDF" className="w-full h-[400px] rounded shadow" />
                                ) : (
                                  <div className="text-center">Cannot preview this file type.</div>
                                )}
                                <Button className="mt-4" onClick={() => setShowPassbookModal(false)}>Close</Button>
                              </div>
                            </Modal>
                          )}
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
                      <div className="flex justify-between mt-6">
                      <Button
                        type="button"
                        className="btn-gradient-maroon"
                        onClick={goToPreviousTab}
                      >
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
                          className="mr-2"
                        >
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                        Previous
                        {tabOrder.indexOf(activeTab) > 1
                          ? `: ${
                              tabOrder[tabOrder.indexOf(activeTab) - 1]
                                .charAt(0)
                                .toUpperCase() +
                              tabOrder[tabOrder.indexOf(activeTab) - 1].slice(1)
                            }`
                          : ""}
                      </Button>
                    </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          )}

<div className="flex justify-end gap-4 mt-6 print:hidden">
            
            <Button
              type="button"
              className="btn-gradient-maroon"
              onClick={() => setShowResetDialog(true)}
            ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
              Reset
            </Button>
            <Button
              onClick={() => setIsViewMode(true)}
              className="gap-1 bg-gradient-to-r from-[#800000] to-[#cb2020] text-white border-none shadow-md hover:from-[#a83232] hover:to-[#cb2020]"
            >
              <Eye className="h-4 w-4" />
              <span>View Form</span>
            </Button>
            


            <Button
              type="submit"
              disabled={
                !formData.declaration || !formData.consent || isSubmitting
              }
              className="btn-gradient-maroon px-6"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Add Employee
                </>
              )}
            </Button>
          </div>
        </AnimatePresence>
        
      </div>
      {/* Reset Confirmation Modal */}
      <Modal isOpen={showResetDialog} onClose={() => setShowResetDialog(false)}>
        <div className="p-6 w-80 flex flex-col items-center">
          <h2 className="text-lg font-bold mb-2 text-[#800000]">Reset Form?</h2>
          <p className="mb-4 text-center text-muted-foreground">
            Are you sure you want to reset all form fields? This cannot be
            undone.
          </p>
          <div className="flex gap-4 justify-center mt-2">
            <Button
              type="button"
              className="btn-gradient-maroon"
              onClick={() => {
                resetForm(); // Call the reset function
                setShowResetDialog(false);
              }}
            >
              Yes, Reset
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowResetDialog(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddStudentForm;
