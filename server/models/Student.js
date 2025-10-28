const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const studentSchema = new mongoose.Schema({
  // Basic identification (required fields)
  studentId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  firstName: {
    type: String,
    required: true
  },
  middleName: String,
  lastName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  
  // UI/display fields
  shortName: String,
  printName: String,
  avatar: String,
  description: String,
  displayOrder: Number,
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  
  // Admission details
  grNumber: String,
  capRound: String,
  admissionType: String,
  applicationId: String,
  stateMeritNo: String,
  generalMeritNo: String,
  admissionDate: Date,
  
  // Personal details 
  gender: {
    type: String,
    required: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  birthPlace: String,
  bloodGroup: String,
  nationality: {
    type: String,
    default: 'Indian'
  },
  domicile: String,
  
  // Family details
  fathersName: String,
  mothersName: String,
  fatherOccupation: String,
  childNo: String,
  annualIncome: String,
  religion: String,
  category: String,
  motherTongue: String,
  
  // Contact details
  personalEmail: String,
  alternatePhone: String,
  parentPhone: String,
  emergencyContactName: String,
  emergencyContactPhone: String,
  
  // Address information
  presentAddress: {
    addressLine1: String,
    addressLine2: String,
    city: String,
    district: String,
    state: String,
    pincode: String
  },
  permanentAddress: {
    addressLine1: String,
    addressLine2: String,
    city: String,
    district: String,
    state: String,
    pincode: String,
    sameAsPresentAddress: Boolean
  },
  
  // Academic details
  branch: {
    type: String,
    required: true
  },
  department: String,
  semester: {
    type: String,
    required: true
  },
  year: String,
  division: String,
  rollNumber: String,
  batch: String,
  yearOfPassing: String,
  
  // Previous education
  previousInstituteName: String,
  previousQualification: String,
  previousScore: String,
  
  // Document details
  aadharNumber: String,
  panNumber: String,
  passportNumber: String,
  
  // Banking details
  accountName: String,
  accountNumber: String,
  bankName: String,
  ifscCode: String,
  bankBranch: String,
  
  // Other details
  hostelRequired: {
    type: Boolean,
    default: false
  },
  transportRequired: {
    type: Boolean,
    default: false
  },
  scholarshipRequired: {
    type: Boolean,
    default: false
  },
  scholarshipType: String,
  isHandicapped: {
    type: Boolean,
    default: false
  },
  handicappedCategory: String,
  
  // System fields
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date
  }
});

// Pre-save middleware: Update timestamp
studentSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Pre-save middleware: Hash password
studentSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    try {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
      return next(error);
    }
  }
  next();
});

module.exports = mongoose.model('Student', studentSchema);