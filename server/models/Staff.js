const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Staff = require('../models/Staff');

const staffSchema = new mongoose.Schema({
  // Basic Information - REQUIRED
  employeeId: {
    type: String,
    required: true,
    unique: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    required: true
  },
  joiningDate: {
    type: Date,
    required: true
  },
  
  // Required for authentication
  password: {
    type: String,
    required: true
  },
  
  // ALL OTHER FIELDS - OPTIONAL
  name: {
    type: String
  },
  middleName: {
    type: String
  },
  avatar: {
    type: String,
    default: function() {
      return `https://ui-avatars.com/api/?name=${this.name}&background=random`;
    }
  },
  
  // Personal Details
  birthPlace: {
    type: String
  },
  bloodGroup: {
    type: String
  },
  religion: {
    type: String
  },
  category: {
    type: String
  },
  maritalStatus: {
    type: String
  },
  spouseName: {
    type: String
  },
  nationality: {
    type: String,
    default: 'Indian'
  },
  
  // Contact Details
  personalEmail: {
    type: String
  },
  alternatePhone: {
    type: String
  },
  emergencyContactName: {
    type: String
  },
  emergencyContactPhone: {
    type: String
  },
  emergencyContactRelation: {
    type: String
  },
  
  // Address Details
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
    sameAsPresentAddress: {
      type: Boolean,
      default: false
    }
  },
  
  // Employment Details
  role: {
    type: String,
    required: true,  // Make it required
    default: 'staff',
    enum: ['staff', 'hod', 'coordinator', 'principal', 'tpo']
  },
  employeeType: {
    type: String
  },
  experience: {
    type: String
  },
  specialization: {
    type: String
  },
  facultyType: {
    type: String
  },
  reportingManager: {
    type: String
  },
  workLocation: {
    type: String
  },
  status: {
    type: String,
    default: 'active',
    enum: ['active', 'inactive']
  },
  
  // Education & Qualifications
  highestQualification: {
    type: String
  },
  qualifications: {
    type: String
  },
  certifications: {
    type: String
  },
  skills: {
    type: String
  },
  
  // Previous Employment
  previousEmployer: {
    type: String
  },
  previousDesignation: {
    type: String
  },
  previousExperience: {
    type: String
  },
  reasonForLeaving: {
    type: String
  },
  
  // Documents
  aadharNumber: {
    type: String
  },
  panNumber: {
    type: String
  },
  passportNumber: {
    type: String
  },
  
  // Banking Details
  accountName: {
    type: String
  },
  accountNumber: {
    type: String
  },
  bankName: {
    type: String
  },
  ifscCode: {
    type: String
  },
  bankBranch: {
    type: String
  },
  
  // Additional Information
  isPhysicallyChallenged: {
    type: Boolean,
    default: false
  },
  physicalChallengeDetails: {
    type: String
  },
  additionalInfo: {
    type: String
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date
  }
});

// Pre-save middleware to set updatedAt timestamp
staffSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Hash password before saving if it's modified
staffSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    try {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
      next();
    } catch (error) {
      next(error);
    }
  } else {
    next();
  }
});

module.exports = mongoose.model('Staff', staffSchema);

// Fix in server/routes/staff.js - change-password route
router.post('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Current password and new password are required' 
      });
    }
    
    // Get staff ID from auth middleware
    console.log("Auth user data:", req.user);
    
    // Find staff by MongoDB _id (from token)
    const staff = await Staff.findById(req.user.id);
    
    if (!staff) {
      console.error("Staff not found with ID:", req.user.id);
      return res.status(404).json({ 
        success: false, 
        message: 'Staff not found' 
      });
    }
    
    console.log(`Staff found: ${staff.name} (${staff.employeeId})`);
    console.log("Old password hash:", staff.password.substring(0, 10) + "...");
    
    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, staff.password);
    
    if (!isMatch) {
      console.log("Current password verification failed");
      return res.status(400).json({ 
        success: false, 
        message: 'Current password is incorrect' 
      });
    }
    
    console.log("Password verification successful, hashing new password");
    
    // Hash and set new password
    const salt = await bcrypt.genSalt(10);
    staff.password = await bcrypt.hash(newPassword, salt);
    
    // Save with explicit callback to ensure it completes
    await staff.save();
    
    console.log("New password hash:", staff.password.substring(0, 10) + "...");
    console.log(`Password changed successfully for staff: ${staff.employeeId}`);
    
    res.json({
      success: true,
      message: 'Password updated successfully',
      employeeId: staff.employeeId
    });
  } catch (error) {
    console.error('Password change error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});