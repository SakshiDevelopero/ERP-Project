const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { Schema } = mongoose;

// Add any missing fields to the admin schema
const adminSchema = new mongoose.Schema({
  adminId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String //,
    // required: true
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
  avatar: String,
  role: {
    type: String,
    default: 'admin'
  },
  
  // Personal details
  firstName: { type: String, required: true },
  middleName: String,
  lastName: { type: String, required: true },
  fullName: String,
  dateOfBirth: Date,
  // dob: Date, // Alias for dateOfBirth
  birthPlace: String,
  gender: String,
  nationality: String,
  aadharNumber: String,
  maritalStatus: String,
  bloodGroup: String,
  religion: String,
  category: String,
  caste: String,
  motherTongue: String,
  languages: String,
  // isPhysicallyChallenged: {
  //   type: Boolean,
  //   default: false
  // },
  panNumber: String,
  passportNumber: String,
  drivingLicense: String,
  voterID: String,
  
  // Family details
  fatherName: String,
  motherName: String,
  fatherOccupation: String,
  spouseName: String,
  spouseRelation: String,
  
  // Vehicle information
  vehicleOwnerName: String,
  vehicleType: String,
  vehicleBrandModel: String,
  vehicleRegistrationNumber: String,
  vehicleColor: String,
  vehicleParkingLocation: String,
  
  // Academic/Employment details
  designation: String,
  department: String,
  institute: String,
  branch: String,
  employeeType: String,
  experience: String,
  highestQualification: String,
  qualificationYear: String,
  university: String,
  specialization: String,
  researchInterests: String,
  reportingManager: String,
  roleType: String,
  
  // Contact details
  personalEmail: String,
  alternatePhone: String,
  emergencyContactName: String,
  emergencyContactRelation: String,
  emergencyContactPhone: String,
  emergencyContactEmail: String,
  emergencyName2: String,
  emergencyPhone2: String,
  emergencyRelation2: String,
  
  // Address
  presentAddress: {
    line1: String,
    line2: String,
    city: String,
    state: String,
    district: String,
    taluka: String,
    pincode: String,
    country: String
  },
  permanentAddress: {
    line1: String,
    line2: String,
    city: String,
    state: String,
    district: String,
    taluka: String,
    pincode: String,
    country: String,
    sameAsPresentAddress: Boolean
  },
  
  // Education details
  skills: String,
  certifications: String,
  qualifications: String,
  
  // Experience
  experienceList: [{
    postHeld: String,
    instituteFirm: String,
    fromDate: Date,
    toDate: Date,
    totalExperienceYears: String,
    experienceType: String,
    areaSpecialization: String,
    workDescription: String
  }],
  
  // Banking details
  banking: {
    accountName: String,
    accountNumber: String,
    bankName: String,
    ifscCode: String,
    bankBranch: String,
    passbookFile: Schema.Types.Mixed
  },
  
  // Documents
  documents: [{
    name: String,
    filename: String,
    path: String,
    required: Boolean,
    uploadedAt: Date,
    url: String
  }],
  
  // Disability support
  wheelchairAccess: {
    type: Boolean,
    default: false
  },
  signLanguage: {
    type: Boolean,
    default: false
  },
  brailleMaterial: {
    type: Boolean,
    default: false
  },
  otherAssistance: {
    type: Boolean,
    default: false
  },
  otherAssistanceDetails: String,
  
  // System fields
  status: { type: String, default: 'active' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  
  // Make sure these fields exist
  domicile: String,
  noOfChild: String,
  yourNo: String,
  annualFamilyIncome: String,
  guardianName: String,
  guardianRelation: String,
  physicalChallengeDetails: String,
  additionalInfo: String,
  isHandicapped: {
    type: Boolean,
    default: false
  },
  handicappedCategory: String,
  disabilityDescription: String,
  
  // Employment additional fields
  joiningDate: Date,
  workLocation: String,
  facultyType: String,
  
  // Education additional fields
  percentage: String,
  certificate: {
    filename: String,
    originalName: String,
    path: String,
    mimetype: String,
    size: Number,
    uploadedAt: Date
  }, // Change from String to Object to handle file info
});

// Update the updatedAt field on save
adminSchema.pre('save', function(next) {
  // Auto-generate fullName and name from firstName, middleName, lastName
  const nameParts = [this.firstName, this.middleName, this.lastName].filter(Boolean);
  this.fullName = nameParts.join(' ').trim();
  this.name = nameParts.join(' ').trim();
  
  // Update the updatedAt field
  this.updatedAt = new Date();
  
  next();
});

// Hash password before saving if it's modified
adminSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    try {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
      next(error);
    }
  }
  next();
});

// module.exports = mongoose.model('Admin', adminSchema);
// Pre-update middleware for findOneAndUpdate operations
adminSchema.pre(['findOneAndUpdate', 'updateOne', 'updateMany'], function(next) {
  const update = this.getUpdate();
  
  // Check if any name fields are being updated
  if (update.firstName || update.middleName || update.lastName || 
      update.$set?.firstName || update.$set?.middleName || update.$set?.lastName) {
    
    // Get the current document to merge with updates
    this.model.findOne(this.getQuery()).then(doc => {
      if (doc) {
        // Merge current values with updates
        const firstName = update.$set?.firstName || update.firstName || doc.firstName;
        const middleName = update.$set?.middleName || update.middleName || doc.middleName;
        const lastName = update.$set?.lastName || update.lastName || doc.lastName;
        
        // Generate new fullName and name
        const nameParts = [firstName, middleName, lastName].filter(Boolean);
        const generatedName = nameParts.join(' ').trim();
        
        // Add to update object
        if (update.$set) {
          update.$set.fullName = generatedName;
          update.$set.name = generatedName;
          update.$set.updatedAt = new Date();
        } else {
          update.fullName = generatedName;
          update.name = generatedName;
          update.updatedAt = new Date();
        }
      }
      next();
    }).catch(next);
  } else {
    // Just update the updatedAt field
    if (update.$set) {
      update.$set.updatedAt = new Date();
    } else {
      update.updatedAt = new Date();
    }
    next();
  }
});

// Virtual fields for read-only computed names (optional - for flexibility)
adminSchema.virtual('computedFullName').get(function() {
  const nameParts = [this.firstName, this.middleName, this.lastName].filter(Boolean);
  return nameParts.join(' ').trim();
});

adminSchema.virtual('computedName').get(function() {
  const nameParts = [this.firstName, this.middleName, this.lastName].filter(Boolean);
  return nameParts.join(' ').trim();
});

// Ensure virtual fields are serialized
adminSchema.set('toJSON', { virtuals: true });
adminSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Admin', adminSchema);