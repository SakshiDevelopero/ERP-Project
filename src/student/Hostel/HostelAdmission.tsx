import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button, Input, Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import toast from 'react-hot-toast';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface HostelAdmissionFormData {
  // Personal Details
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;

  // Academic Details
  rollNumber: string;
  course: string;
  year: string;
  division: string;
  semester: string;
  cgpa: string;
  scholarship: string;
  backlogs: string;
  achievements: string;

  // Parent/Guardian Details
  parentName: string;
  parentRelation: string;
  parentPhone: string;
  parentEmail: string;
  parentOccupation: string;
  parentAddress: string;

  // Hostel Preferences
  roomType: string;
  roommatePreference: string;
  specialRequirements: string;

  // Documents
  photoUpload: File | null;
  idProof: File | null;
  addressProof: File | null;
  academicDocuments: File | null;

  // Terms
  termsAccepted: boolean;
}

interface FormErrors {
  [key: string]: string;
}

const StudentHostelAdmission = () => {
  const [formData, setFormData] = useState<HostelAdmissionFormData>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    rollNumber: '',
    course: '',
    year: '',
    division: '',
    semester: '',
    cgpa: '',
    scholarship: '',
    backlogs: '',
    achievements: '',
    parentName: '',
    parentRelation: '',
    parentPhone: '',
    parentEmail: '',
    parentOccupation: '',
    parentAddress: '',
    roomType: '',
    roommatePreference: '',
    specialRequirements: '',
    photoUpload: null,
    idProof: null,
    addressProof: null,
    academicDocuments: null,
    termsAccepted: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const applicationRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    console.log("Download button clicked");
    setViewModalOpen(true); // Open the modal to ensure content is rendered
    setTimeout(async () => {
      if (!applicationRef.current) {
        console.log("applicationRef.current is null");
        toast.error('Failed to generate PDF: Application content not found.');
        setViewModalOpen(false);
        return;
      }
      const input = applicationRef.current;
      console.log("Capturing element:", input);
      try {
        const canvas = await html2canvas(input, { scale: 2 });
        console.log("Canvas created:", canvas);

        const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        let heightLeft = canvasHeight;
        let currentCanvasY = 0;

        while (heightLeft > 0) {
          const imgData = canvas.toDataURL('image/png', 1.0); // Get full quality image data

          // Calculate the height of the slice to be added to the current page
          const sliceHeight = Math.min(heightLeft, pdfHeight / (pdfWidth / canvasWidth));

          // Create a temporary canvas for the current slice
          const tempCanvas = document.createElement('canvas');
          tempCanvas.width = canvasWidth;
          tempCanvas.height = sliceHeight;
          const tempCtx = tempCanvas.getContext('2d');

          // Draw the specific slice from the main canvas onto the temporary canvas
          if (tempCtx) {
            tempCtx.drawImage(canvas, 0, currentCanvasY, canvasWidth, sliceHeight, 0, 0, canvasWidth, sliceHeight);
          }

          const sliceImgData = tempCanvas.toDataURL('image/png', 1.0);

          if (currentCanvasY > 0) {
            pdf.addPage();
          }

          pdf.addImage(sliceImgData, 'PNG', 0, 0, pdfWidth, (sliceHeight * pdfWidth) / canvasWidth);

          heightLeft -= sliceHeight;
          currentCanvasY += sliceHeight;
        }

        pdf.save('Hostel_Admission_Application.pdf');
        console.log("PDF saved successfully");
        toast.success('Hostel Admission Application PDF downloaded!');
      } catch (error) {
        console.error("Error generating PDF:", error);
        toast.error('Failed to generate PDF. Please try again.');
      } finally {
        setViewModalOpen(false); // Close the modal after download attempt
      }
    }, 2000); // Increased delay to allow modal to render
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    // Personal Details Validation
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.bloodGroup) newErrors.bloodGroup = 'Blood group is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.pincode) newErrors.pincode = 'Pincode is required';

    // Academic Details Validation
    if (!formData.rollNumber) newErrors.rollNumber = 'Roll number is required';
    if (!formData.course) newErrors.course = 'Course is required';
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.division) newErrors.division = 'Division is required';
    if (!formData.semester) newErrors.semester = 'Semester is required';
    if (!formData.cgpa) newErrors.cgpa = 'CGPA is required';
    else if (isNaN(Number(formData.cgpa)) || Number(formData.cgpa) < 0 || Number(formData.cgpa) > 10) {
      newErrors.cgpa = 'CGPA must be between 0 and 10';
    }
    if (!formData.scholarship) newErrors.scholarship = 'Scholarship details are required';
    if (!formData.backlogs) newErrors.backlogs = 'Number of backlogs is required';
    if (!formData.achievements) newErrors.achievements = 'Achievements are required';

    // Parent/Guardian Details Validation
    if (!formData.parentName) newErrors.parentName = 'Parent/Guardian name is required';
    if (!formData.parentRelation) newErrors.parentRelation = 'Relation is required';
    if (!formData.parentPhone) newErrors.parentPhone = 'Parent/Guardian phone number is required';
    if (!formData.parentEmail) newErrors.parentEmail = 'Parent/Guardian email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.parentEmail)) newErrors.parentEmail = 'Invalid email format';
    if (!formData.parentOccupation) newErrors.parentOccupation = 'Parent/Guardian occupation is required';
    if (!formData.parentAddress) newErrors.parentAddress = 'Parent/Guardian address is required';

    // Hostel Preferences Validation
    if (!formData.roomType) newErrors.roomType = 'Room type is required';
    if (!formData.roommatePreference) newErrors.roommatePreference = 'Roommate preference is required';
    if (!formData.specialRequirements) newErrors.specialRequirements = 'Special requirements are required';

    // Document Upload Validation
    if (!formData.photoUpload) newErrors.photoUpload = 'Photo is required';
    if (!formData.idProof) newErrors.idProof = 'ID proof is required';
    if (!formData.addressProof) newErrors.addressProof = 'Address proof is required';
    if (!formData.academicDocuments) newErrors.academicDocuments = 'Academic documents are required';

    // Terms and Conditions Validation
    if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept the terms and conditions';

    return newErrors;
  };

  const handleSubmit = async () => {
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Show error toast for validation
      toast.error('Please fill in all required fields correctly', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#FEE2E2',
          color: '#991B1B',
          border: '1px solid #FCA5A5',
        },
      });
      // Scroll to the first error
      const firstError = document.querySelector('.border-red-500');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    try {
      // Create FormData object for file uploads
      const submitData = new FormData();
      
      // Append all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value instanceof File) {
          submitData.append(key, value);
        } else {
          submitData.append(key, value.toString());
        }
      });

      // Make API call to submit the form
      const response = await fetch('/api/hostel-admission', {
        method: 'POST',
        body: submitData,
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      const data = await response.json();
      
      // Show success toast
      toast.success('Hostel admission request submitted successfully!', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#DCFCE7',
          color: '#166534',
          border: '1px solid #86EFAC',
        },
      });
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: '',
        bloodGroup: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        rollNumber: '',
        course: '',
        year: '',
        division: '',
        semester: '',
        cgpa: '',
        scholarship: '',
        backlogs: '',
        achievements: '',
        parentName: '',
        parentRelation: '',
        parentPhone: '',
        parentEmail: '',
        parentOccupation: '',
        parentAddress: '',
        roomType: '',
        roommatePreference: '',
        specialRequirements: '',
        photoUpload: null,
        idProof: null,
        addressProof: null,
        academicDocuments: null,
        termsAccepted: false
      });
      setCurrentStep(1);
      setErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
      // Show error toast
      toast.error('Failed to submit form. Please try again.', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#FEE2E2',
          color: '#991B1B',
          border: '1px solid #FCA5A5',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-lg shadow-lg p-8"
        >
          <div className="flex justify-between items-center mb-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-[#800000] mb-2 text-center">Hostel Admission Request</h1>
              <p className="text-gray-600 text-center">Please fill out the form below to apply for hostel admission</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setViewModalOpen(true)}>
                View Application
              </Button>
             
            </div>
          </div>

          <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
            <DialogContent className="w-full max-w-4xl overflow-y-auto max-h-[90vh]">
              <div className="p-8" ref={applicationRef}>
                <div className="flex flex-col items-center mb-8 border-b pb-4 relative">
                  <div className="w-full text-center">
                    <img src="/metlogo.jpg" alt="MET ERP Logo" className="mx-auto mb-4" style={{ maxWidth: '100px', height: 'auto' }} />
                    <DialogTitle>
                      <h2 className="text-2xl font-bold text-[#800000] text-center">Hostel Admission Application</h2>
                    </DialogTitle>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Personal Details Section */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <h3 className="text-xl font-semibold text-[#800000]">Personal Details</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Full Name</p>
                        <p className="text-base font-semibold">{formData.firstName} {formData.lastName}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Date of Birth</p>
                        <p className="text-base font-semibold">{formData.dateOfBirth}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Gender</p>
                        <p className="text-base font-semibold">{formData.gender}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Blood Group</p>
                        <p className="text-base font-semibold">{formData.bloodGroup}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Email</p>
                        <p className="text-base font-semibold">{formData.email}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Phone</p>
                        <p className="text-base font-semibold">{formData.phone}</p>
                      </div>
                      <div className="space-y-1 md:col-span-2 lg:col-span-3">
                        <p className="text-sm font-medium text-gray-500">Address</p>
                        <p className="text-base font-semibold">{formData.address}</p>
                        <p className="text-base font-semibold">{formData.city}, {formData.state} - {formData.pincode}</p>
                      </div>
                    </div>
                  </div>

                  {/* Academic Details Section */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <h3 className="text-xl font-semibold text-[#800000]">Academic Details</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Roll Number</p>
                        <p className="text-base font-semibold">{formData.rollNumber}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Course</p>
                        <p className="text-base font-semibold">{formData.course}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Year</p>
                        <p className="text-base font-semibold">{formData.year}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Division</p>
                        <p className="text-base font-semibold">{formData.division}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Semester</p>
                        <p className="text-base font-semibold">{formData.semester}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">CGPA</p>
                        <p className="text-base font-semibold">{formData.cgpa}</p>
                      </div>
                      <div className="space-y-1 md:col-span-2 lg:col-span-3">
                        <p className="text-sm font-medium text-gray-500">Achievements</p>
                        <p className="text-base font-semibold">{formData.achievements || 'None'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Parent/Guardian Details Section */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <h3 className="text-xl font-semibold text-[#800000]">Parent/Guardian Details</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Name</p>
                        <p className="text-base font-semibold">{formData.parentName}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Relation</p>
                        <p className="text-base font-semibold">{formData.parentRelation}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Occupation</p>
                        <p className="text-base font-semibold">{formData.parentOccupation}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Phone</p>
                        <p className="text-base font-semibold">{formData.parentPhone}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Email</p>
                        <p className="text-base font-semibold">{formData.parentEmail}</p>
                      </div>
                      <div className="space-y-1 md:col-span-2 lg:col-span-3">
                        <p className="text-sm font-medium text-gray-500">Address</p>
                        <p className="text-base font-semibold">{formData.parentAddress}</p>
                      </div>
                    </div>
                  </div>

                  {/* Hostel Preferences Section */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <h3 className="text-xl font-semibold text-[#800000]">Hostel Preferences</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Room Type</p>
                        <p className="text-base font-semibold">{formData.roomType}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Roommate Preference</p>
                        <p className="text-base font-semibold">{formData.roommatePreference}</p>
                      </div>
                      <div className="space-y-1 md:col-span-2">
                        <p className="text-sm font-medium text-gray-500">Special Requirements</p>
                        <p className="text-base font-semibold">{formData.specialRequirements || 'None'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Documents Section */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <h3 className="text-xl font-semibold text-[#800000]">Uploaded Documents</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Photo</p>
                        <p className="text-base font-semibold">{formData.photoUpload ? formData.photoUpload.name : 'Not uploaded'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">ID Proof</p>
                        <p className="text-base font-semibold">{formData.idProof ? formData.idProof.name : 'Not uploaded'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Address Proof</p>
                        <p className="text-base font-semibold">{formData.addressProof ? formData.addressProof.name : 'Not uploaded'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Academic Documents</p>
                        <p className="text-base font-semibold">{formData.academicDocuments ? formData.academicDocuments.name : 'Not uploaded'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button variant="outline" onClick={handleDownload}>
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <div ref={formRef}>
            <div className="mb-8">
              <div className="flex justify-between items-center">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div
                    key={step}
                    className={`flex items-center ${
                      step < 5 ? 'flex-1' : ''
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        currentStep >= step
                          ? 'bg-[#800000] text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {step}
                    </div>
                    {step < 5 && (
                      <div
                        className={`flex-1 h-1 mx-2 ${
                          currentStep > step ? 'bg-[#800000]' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-600">Personal Details</span>
                <span className="text-sm text-gray-600">Academic Details</span>
                <span className="text-sm text-gray-600">Parent Details</span>
                <span className="text-sm text-gray-600">Documents</span>
                <span className="text-sm text-gray-600">Terms and Conditions</span>
              </div>
            </div>

            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-[#800000] mb-4">Personal Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className={errors.firstName ? 'border-red-500' : ''}
                          required
                        />
                        {errors.firstName && (
                          <p className="text-sm text-red-500">{errors.firstName}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className={errors.lastName ? 'border-red-500' : ''}
                          required
                        />
                        {errors.lastName && (
                          <p className="text-sm text-red-500">{errors.lastName}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={formData.dateOfBirth}
                          onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                          className={errors.dateOfBirth ? 'border-red-500' : ''}
                          required
                        />
                        {errors.dateOfBirth && (
                          <p className="text-sm text-red-500">{errors.dateOfBirth}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
                        <Select
                          value={formData.gender}
                          onValueChange={(value) => setFormData({ ...formData, gender: value })}
                          required
                        >
                          <SelectTrigger id="gender" className={errors.gender ? 'border-red-500' : ''}>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.gender && (
                          <p className="text-sm text-red-500">{errors.gender}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bloodGroup">Blood Group *</Label>
                        <Select
                          value={formData.bloodGroup}
                          onValueChange={(value) => setFormData({ ...formData, bloodGroup: value })}
                          required
                        >
                          <SelectTrigger id="bloodGroup" className={errors.bloodGroup ? 'border-red-500' : ''}>
                            <SelectValue placeholder="Select blood group" />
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
                        {errors.bloodGroup && (
                          <p className="text-sm text-red-500">{errors.bloodGroup}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={errors.email ? 'border-red-500' : ''}
                          required
                        />
                        {errors.email && (
                          <p className="text-sm text-red-500">{errors.email}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={errors.phone ? 'border-red-500' : ''}
                          required
                        />
                        {errors.phone && (
                          <p className="text-sm text-red-500">{errors.phone}</p>
                        )}
                      </div>
                      <div className="space-y-2 md:col-span-2 lg:col-span-3">
                        <Label htmlFor="address">Address *</Label>
                        <Textarea
                          id="address"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className={errors.address ? 'border-red-500' : ''}
                          placeholder="Enter your permanent address"
                          required
                        />
                        {errors.address && (
                          <p className="text-sm text-red-500">{errors.address}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className={errors.city ? 'border-red-500' : ''}
                          required
                        />
                        {errors.city && (
                          <p className="text-sm text-red-500">{errors.city}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className={errors.state ? 'border-red-500' : ''}
                          required
                        />
                        {errors.state && (
                          <p className="text-sm text-red-500">{errors.state}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pincode">Pincode *</Label>
                        <Input
                          id="pincode"
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                          className={errors.pincode ? 'border-red-500' : ''}
                          required
                        />
                        {errors.pincode && (
                          <p className="text-sm text-red-500">{errors.pincode}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between space-x-4 mt-8">
                  <Button
                    onClick={() => setCurrentStep(1)}
                    variant="outline"
                    className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                    disabled
                  >
                    Previous Step
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(2)}
                    className="bg-[#800000] hover:bg-[#600000] text-white"
                  >
                    Next Step
                  </Button>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-[#800000] mb-4">Current Academic Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="rollNumber">Roll Number *</Label>
                        <Input
                          id="rollNumber"
                          value={formData.rollNumber}
                          onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                          className={errors.rollNumber ? 'border-red-500' : ''}
                          required
                        />
                        {errors.rollNumber && (
                          <p className="text-sm text-red-500">{errors.rollNumber}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="course">Course *</Label>
                        <Input
                          id="course"
                          value={formData.course}
                          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                          className={errors.course ? 'border-red-500' : ''}
                          required
                        />
                        {errors.course && (
                          <p className="text-sm text-red-500">{errors.course}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="year">Year *</Label>
                        <Input
                          id="year"
                          value={formData.year}
                          onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                          className={errors.year ? 'border-red-500' : ''}
                          required
                        />
                        {errors.year && (
                          <p className="text-sm text-red-500">{errors.year}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="division">Division *</Label>
                        <Input
                          id="division"
                          value={formData.division}
                          onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                          className={errors.division ? 'border-red-500' : ''}
                          required
                        />
                        {errors.division && (
                          <p className="text-sm text-red-500">{errors.division}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="semester">Semester *</Label>
                        <Input
                          id="semester"
                          value={formData.semester}
                          onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                          className={errors.semester ? 'border-red-500' : ''}
                          required
                        />
                        {errors.semester && (
                          <p className="text-sm text-red-500">{errors.semester}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cgpa">CGPA (Out of 10) *</Label>
                        <Input
                          id="cgpa"
                          type="number"
                          step="0.01"
                          value={formData.cgpa}
                          onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                          className={errors.cgpa ? 'border-red-500' : ''}
                          required
                        />
                        {errors.cgpa && (
                          <p className="text-sm text-red-500">{errors.cgpa}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#800000] mb-4">Additional Academic Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="scholarship">Scholarship Details *</Label>
                        <Input
                          id="scholarship"
                          value={formData.scholarship}
                          onChange={(e) => setFormData({ ...formData, scholarship: e.target.value })}
                          className={errors.scholarship ? 'border-red-500' : ''}
                          placeholder="Enter scholarship details"
                          required
                        />
                        {errors.scholarship && (
                          <p className="text-sm text-red-500">{errors.scholarship}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="backlogs">Number of Backlogs *</Label>
                        <Input
                          id="backlogs"
                          type="number"
                          min="0"
                          value={formData.backlogs}
                          onChange={(e) => setFormData({ ...formData, backlogs: e.target.value })}
                          className={errors.backlogs ? 'border-red-500' : ''}
                          required
                        />
                        {errors.backlogs && (
                          <p className="text-sm text-red-500">{errors.backlogs}</p>
                        )}
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="achievements">Achievements/Awards *</Label>
                        <Textarea
                          id="achievements"
                          value={formData.achievements}
                          onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
                          className={errors.achievements ? 'border-red-500' : ''}
                          placeholder="Mention any academic or extracurricular achievements"
                          required
                        />
                        {errors.achievements && (
                          <p className="text-sm text-red-500">{errors.achievements}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between space-x-4 mt-8">
                  <Button
                    onClick={() => setCurrentStep(1)}
                    variant="outline"
                    className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                  >
                    Previous Step
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(3)}
                    className="bg-[#800000] hover:bg-[#600000] text-white"
                  >
                    Next Step
                  </Button>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-[#800000] mb-4">Parent/Guardian Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="parentName">Full Name *</Label>
                        <Input
                          id="parentName"
                          value={formData.parentName}
                          onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                          className={errors.parentName ? 'border-red-500' : ''}
                          required
                        />
                        {errors.parentName && (
                          <p className="text-sm text-red-500">{errors.parentName}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentRelation">Relation *</Label>
                        <Input
                          id="parentRelation"
                          value={formData.parentRelation}
                          onChange={(e) => setFormData({ ...formData, parentRelation: e.target.value })}
                          className={errors.parentRelation ? 'border-red-500' : ''}
                          required
                        />
                        {errors.parentRelation && (
                          <p className="text-sm text-red-500">{errors.parentRelation}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentPhone">Phone Number *</Label>
                        <Input
                          id="parentPhone"
                          type="tel"
                          value={formData.parentPhone}
                          onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                          className={errors.parentPhone ? 'border-red-500' : ''}
                          required
                        />
                        {errors.parentPhone && (
                          <p className="text-sm text-red-500">{errors.parentPhone}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentEmail">Email *</Label>
                        <Input
                          id="parentEmail"
                          type="email"
                          value={formData.parentEmail}
                          onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                          className={errors.parentEmail ? 'border-red-500' : ''}
                          required
                        />
                        {errors.parentEmail && (
                          <p className="text-sm text-red-500">{errors.parentEmail}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentOccupation">Occupation *</Label>
                        <Input
                          id="parentOccupation"
                          value={formData.parentOccupation}
                          onChange={(e) => setFormData({ ...formData, parentOccupation: e.target.value })}
                          className={errors.parentOccupation ? 'border-red-500' : ''}
                          required
                        />
                        {errors.parentOccupation && (
                          <p className="text-sm text-red-500">{errors.parentOccupation}</p>
                        )}
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="parentAddress">Address *</Label>
                        <Textarea
                          id="parentAddress"
                          value={formData.parentAddress}
                          onChange={(e) => setFormData({ ...formData, parentAddress: e.target.value })}
                          className={errors.parentAddress ? 'border-red-500' : ''}
                          placeholder="Enter parent/guardian's address"
                          required
                        />
                        {errors.parentAddress && (
                          <p className="text-sm text-red-500">{errors.parentAddress}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between space-x-4 mt-8">
                  <Button
                    onClick={() => setCurrentStep(2)}
                    variant="outline"
                    className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                  >
                    Previous Step
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(4)}
                    className="bg-[#800000] hover:bg-[#600000] text-white"
                  >
                    Next Step
                  </Button>
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-[#800000] mb-4">Hostel Preferences</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="roomType">Room Type *</Label>
                        <Select
                          value={formData.roomType}
                          onValueChange={(value) => setFormData({ ...formData, roomType: value })}
                          required
                        >
                          <SelectTrigger id="roomType" className={errors.roomType ? 'border-red-500' : ''}>
                            <SelectValue placeholder="Select room type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="single">Single Room</SelectItem>
                            <SelectItem value="double">Double Room</SelectItem>
                            <SelectItem value="triple">Triple Room</SelectItem>
                            <SelectItem value="dormitory">Dormitory</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.roomType && (
                          <p className="text-sm text-red-500">{errors.roomType}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="roommatePreference">Roommate Preference *</Label>
                        <Input
                          id="roommatePreference"
                          value={formData.roommatePreference}
                          onChange={(e) => setFormData({ ...formData, roommatePreference: e.target.value })}
                          className={errors.roommatePreference ? 'border-red-500' : ''}
                          placeholder="Enter preferred roommate (optional)"
                          required
                        />
                        {errors.roommatePreference && (
                          <p className="text-sm text-red-500">{errors.roommatePreference}</p>
                        )}
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="specialRequirements">Special Requirements *</Label>
                        <Textarea
                          id="specialRequirements"
                          value={formData.specialRequirements}
                          onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                          className={errors.specialRequirements ? 'border-red-500' : ''}
                          placeholder="Please mention any special requirements or accommodations needed"
                          required
                        />
                        {errors.specialRequirements && (
                          <p className="text-sm text-red-500">{errors.specialRequirements}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between space-x-4 mt-8">
                  <Button
                    onClick={() => setCurrentStep(3)}
                    variant="outline"
                    className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                  >
                    Previous Step
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(5)}
                    className="bg-[#800000] hover:bg-[#600000] text-white"
                  >
                    Next Step
                  </Button>
                </div>
              </motion.div>
            )}

            {currentStep === 5 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-[#800000] mb-4">Documents Upload</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="photoUpload">Passport Size Photo *</Label>
                        <Input
                          id="photoUpload"
                          type="file"
                          onChange={(e) => setFormData({ ...formData, photoUpload: e.target.files ? e.target.files[0] : null })}
                          className={errors.photoUpload ? 'border-red-500' : ''}
                          required
                        />
                        {formData.photoUpload && <p className="text-sm text-gray-500">Uploaded: {formData.photoUpload.name}</p>}
                        {errors.photoUpload && (
                          <p className="text-sm text-red-500">{errors.photoUpload}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="idProof">ID Proof (e.g., Aadhar Card, Passport) *</Label>
                        <Input
                          id="idProof"
                          type="file"
                          onChange={(e) => setFormData({ ...formData, idProof: e.target.files ? e.target.files[0] : null })}
                          className={errors.idProof ? 'border-red-500' : ''}
                          required
                        />
                        {formData.idProof && <p className="text-sm text-gray-500">Uploaded: {formData.idProof.name}</p>}
                        {errors.idProof && (
                          <p className="text-sm text-red-500">{errors.idProof}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="addressProof">Address Proof (e.g., Electricity Bill, Rent Agreement) *</Label>
                        <Input
                          id="addressProof"
                          type="file"
                          onChange={(e) => setFormData({ ...formData, addressProof: e.target.files ? e.target.files[0] : null })}
                          className={errors.addressProof ? 'border-red-500' : ''}
                          required
                        />
                        {formData.addressProof && <p className="text-sm text-gray-500">Uploaded: {formData.addressProof.name}</p>}
                        {errors.addressProof && (
                          <p className="text-sm text-red-500">{errors.addressProof}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="academicDocuments">Academic Documents (e.g., Marksheets, Certificates) *</Label>
                        <Input
                          id="academicDocuments"
                          type="file"
                          onChange={(e) => setFormData({ ...formData, academicDocuments: e.target.files ? e.target.files[0] : null })}
                          className={errors.academicDocuments ? 'border-red-500' : ''}
                          required
                        />
                        {formData.academicDocuments && <p className="text-sm text-gray-500">Uploaded: {formData.academicDocuments.name}</p>}
                        {errors.academicDocuments && (
                          <p className="text-sm text-red-500">{errors.academicDocuments}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#800000] mb-4">Terms and Conditions</h3>
                    <div className="space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Hostel Rules and Regulations</h4>
                        <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
                          <li>Students must maintain discipline and follow hostel rules</li>
                          <li>No unauthorized guests are allowed in the hostel</li>
                          <li>Hostel fees must be paid on time</li>
                          <li>Students must maintain cleanliness in their rooms</li>
                          <li>No smoking or consumption of alcohol is allowed</li>
                          <li>Students must inform the hostel warden before leaving the hostel</li>
                        </ul>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Fee Structure</h4>
                        <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
                          <li>Hostel fees are to be paid semester-wise</li>
                          <li>Additional charges may apply for special facilities</li>
                          <li>Refund policy is subject to college rules</li>
                        </ul>
                      </div>

                      <div className="flex items-start space-x-2">
                        <input
                          type="checkbox"
                          id="termsAccepted"
                          checked={formData.termsAccepted}
                          onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                          className="mt-1"
                          required
                        />
                        <label htmlFor="termsAccepted" className="text-sm text-gray-600">
                          I have read and agree to the terms and conditions, hostel rules, and fee structure. I understand that any violation of these rules may result in disciplinary action.
                        </label>
                      </div>
                      {errors.termsAccepted && (
                        <p className="text-sm text-red-500">{errors.termsAccepted}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#800000]">Review Your Application</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">
                        Please review all the information you have provided. Once submitted, you will not be able to make changes to your application.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between space-x-4">
                  <Button
                    onClick={() => setCurrentStep(4)}
                    variant="outline"
                    className="border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white"
                  >
                    Previous Step
                  </Button>
                  <Button
                    onClick={() => {
                      console.log('Submit button clicked in UI'); // Debug log
                      handleSubmit();
                    }}
                    className="bg-[#800000] hover:bg-[#600000] text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting...</span>
                      </div>
                    ) : (
                      'Submit Application'
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentHostelAdmission;
