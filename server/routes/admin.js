const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Staff = require('../models/Staff');
const Admin = require('../models/Admin');
const auth = require('../middleware/auth');
const authAdmin = require('../middleware/authAdmin');
const mongoose = require('mongoose');
const { 
  BloodGroup, 
  Branch,
  Category, 
  City,
  Department,  // Import Department from MasterData.js
  Gender,
  Institute,  // Import Institute from MasterData.js
  MaritalStatus,
  MotherTongue,
  Religion,
  State,
  Subject,  // Import Subject from MasterData.js
  Taluka
} = require('../models/MasterData');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Certificate upload storage config
const certificateStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../uploads/certificates');
    // Ensure the directory exists
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    // Use timestamp + original name for uniqueness
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

// Multer middleware for certificate upload (max 5MB)
const uploadCertificate = multer({
  storage: certificateStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    // Accept only certain file types
    const allowed = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, JPG, PNG, DOC, DOCX allowed.'));
    }
  }
});

// Document upload storage config
const documentStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../uploads/documents');
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const uploadDocuments = multer({
  storage: documentStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, JPG, PNG, DOC, DOCX allowed.'));
    }
  }
});

// IMPORTANT: Route order matters! More specific routes should come first

// Get current admin profile - Fixed version
router.get('/profile', auth, async (req, res) => {
  try {
    console.log('Fetching profile for user:', req.user);
    
    // Ensure user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied. Admin only.' 
      });
    }
    
    const admin = await Admin.findById(req.user.id).select('-password');
    
    if (!admin) {
      return res.status(404).json({ 
        success: false, 
        message: 'Admin profile not found' 
      });
    }
    
    console.log('Admin profile found:', admin.name);
    
    // Return the admin data with consistent field mapping
    // Flatten file info for each document for frontend compatibility
    const adminObj = admin.toObject();
    if (Array.isArray(adminObj.documents)) {
      adminObj.documents = adminObj.documents.map(doc => {
        const fileObj = doc.file || doc;
        return {
          ...doc,
          filename: fileObj.originalName || fileObj.filename || fileObj.name || '',
          size: fileObj.size || 0,
          url: doc.url || (fileObj.filename ? `/api/file/documents/${fileObj.filename}` : ''),
          uploadedAt: fileObj.uploadedAt || doc.uploadedAt || null,
          file: fileObj,
        };
      });
    } else {
      adminObj.documents = [];
    }
    if (adminObj.banking && adminObj.banking.passbookFile && typeof adminObj.banking.passbookFile === 'object') {
      const pb = adminObj.banking.passbookFile;
      adminObj.banking.passbookFile = {
        filename: pb.originalName || pb.filename || '',
        url: pb.url || (pb.filename ? `/api/file/documents/${pb.filename}` : ''),
        size: pb.size || 0,
        uploadedAt: pb.uploadedAt || null,
        originalName: pb.originalName || pb.filename || '',
      };
    }
    res.json({ 
      success: true, 
      admin: {
        ...adminObj,
        // Ensure consistent field mapping
        aadhar: admin.aadharNumber,
        passport: admin.passportNumber,
        dob: admin.dateOfBirth
      }
    });
  } catch (error) {
    console.error('Error fetching admin profile:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error while fetching profile' 
    });
  }
});

// Create new admin profile
router.post('/profile', auth, async (req, res) => {
  try {
    // Remove fullName and name from request body as they'll be auto-generated
    const { fullName, name, ...adminData } = req.body;
    
    const newAdmin = new Admin(adminData);
    await newAdmin.save(); // fullName and name will be auto-generated by pre-save middleware
    
    res.status(201).json({
      success: true,
      admin: newAdmin,
      message: 'Admin profile created successfully'
    });
  } catch (error) {
    console.error('Error creating admin profile:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error while creating profile'
    });
  }
});

// Update current admin profile - Enhanced version with file upload
router.put(
  '/profile',
  auth,
  uploadDocuments.any(), // Accept any file field
  async (req, res) => {
    try {
      console.log('Update profile request from user:', req.user);
      console.log('Update data received:', req.body);
      console.log('Files received:', req.files);
      
      // Ensure user is admin
      if (req.user.role !== 'admin') {
        return res.status(403).json({ 
          success: false, 
          message: 'Access denied. Admin only.' 
        });
      }
      
      // Remove sensitive fields and let middleware handle name generation
      const { password, role, adminId, fullName, name, ...updateData } = req.body;
      
      // Parse JSON fields if they are strings (for FormData support)
      if (typeof updateData.documents === 'string') {
        try {
          updateData.documents = JSON.parse(updateData.documents);
        } catch (e) {
          updateData.documents = [];
        }
      }
      if (typeof updateData.presentAddress === 'string') {
        try {
          updateData.presentAddress = JSON.parse(updateData.presentAddress);
        } catch (e) {
          updateData.presentAddress = {};
        }
      }
      if (typeof updateData.permanentAddress === 'string') {
        try {
          updateData.permanentAddress = JSON.parse(updateData.permanentAddress);
        } catch (e) {
          updateData.permanentAddress = {};
        }
      }
      if (typeof updateData.banking === 'string') {
        try {
          updateData.banking = JSON.parse(updateData.banking);
        } catch (e) {
          updateData.banking = {};
        }
      }
      if (typeof updateData.experienceList === 'string') {
        try {
          updateData.experienceList = JSON.parse(updateData.experienceList);
        } catch (e) {
          updateData.experienceList = [];
        }
      }
      
      // Handle certificate file upload
      let certificateData = updateData.certificate;
      let passbookFileData = updateData.banking?.passbookFile;
      if (Array.isArray(req.files)) {
        const certFile = req.files.find(f => f.fieldname === 'certificate');
        if (certFile) {
          certificateData = {
            filename: certFile.filename,
            originalName: certFile.originalname,
            path: certFile.path,
            mimetype: certFile.mimetype,
            size: certFile.size,
            uploadedAt: new Date()
          };
          console.log('Certificate file uploaded:', certificateData);
        } else if (typeof updateData.certificate === 'string' && updateData.certificate === '') {
          certificateData = null;
        }
        // Handle passbook file upload
        const passbookFile = req.files.find(f => f.fieldname === 'passbook');
        if (passbookFile) {
          passbookFileData = {
            filename: passbookFile.filename,
            originalName: passbookFile.originalname,
            url: `/api/file/documents/${passbookFile.filename}`,
            size: passbookFile.size,
            uploadedAt: new Date()
          };
        }
      }
      
      // Handle document files upload and update documents array
      if (Array.isArray(updateData.documents) && Array.isArray(req.files)) {
        updateData.documents = updateData.documents.map(doc => {
          const key = doc.key || doc.name.toLowerCase().replace(/\s+/g, '');
          const fieldName = `document_${key}`;
          const file = req.files.find(f => f.fieldname === fieldName);
          if (file) {
            return {
              ...doc,
              file: {
                filename: file.filename,
                originalName: file.originalname,
                path: file.path,
                mimetype: file.mimetype,
                size: file.size,
                uploadedAt: new Date()
              },
              filename: file.originalname,
              url: `/api/file/documents/${file.filename}`,
              size: file.size,
              uploadedAt: new Date()
            };
          }
          if (doc.file) {
            return {
              ...doc,
              filename: doc.file.originalName || doc.file.filename || '',
              url: doc.url || (doc.file.filename ? `/api/file/documents/${doc.file.filename}` : ''),
              size: doc.file.size || 0,
              uploadedAt: doc.file.uploadedAt || doc.uploadedAt || new Date()
            };
          }
          return doc;
        });
      }
      
      // Enhanced field mapping for all sections
      const mappedData = {
        ...updateData,
        
        // Personal details mapping
        aadharNumber: updateData.aadhar || updateData.aadharNumber,
        passportNumber: updateData.passport || updateData.passportNumber,
        dateOfBirth: updateData.dob ? new Date(updateData.dob) : updateData.dateOfBirth,
        
        // Physical Disability mapping
        isHandicapped: updateData.isHandicapped || false,
        handicappedCategory: updateData.handicappedCategory || '',
        disabilityDescription: updateData.disabilityDescription || '',
        wheelchairAccess: updateData.wheelchairAccess || false,
        signLanguage: updateData.signLanguage || false,
        brailleMaterial: updateData.brailleMaterial || false,
        otherAssistance: updateData.otherAssistance || false,
        otherAssistanceDetails: updateData.otherAssistanceDetails || '',
        
        // Employment details mapping
        joiningDate: updateData.joiningDate ? new Date(updateData.joiningDate) : null,
        workLocation: updateData.workLocation || '',
        facultyType: updateData.facultyType || '',
        
        // Education details mapping
        percentage: updateData.percentage || '',
        certificate: certificateData, // Use processed certificate data
        
        // Banking details mapping
        banking: {
          accountName: updateData.banking?.accountName || '',
          accountNumber: updateData.banking?.accountNumber || '',
          bankName: updateData.banking?.bankName || '',
          ifscCode: updateData.banking?.ifscCode || '',
          bankBranch: updateData.banking?.bankBranch || '',
          passbookFile: passbookFileData || updateData.banking?.passbookFile || ''
        },
        
        // Documents mapping
        documents: updateData.documents || [],
        
        // Remove frontend-only fields that don't exist in schema
        aadhar: undefined,
        passport: undefined,
        dob: undefined,
      };
      
      // Remove undefined fields
      Object.keys(mappedData).forEach(key => {
        if (mappedData[key] === undefined) {
          delete mappedData[key];
        }
      });
      
      console.log('Mapped data for update:', mappedData);
      
      // Find and update the admin
      const updatedAdmin = await Admin.findByIdAndUpdate(
        req.user.id,
        { $set: mappedData },
        { 
          new: true,
          runValidators: true
        }
      ).select('-password');
      
      if (!updatedAdmin) {
        return res.status(404).json({
          success: false,
          message: "Admin profile not found"
        });
      }
      
      console.log("Admin profile successfully updated:", updatedAdmin.name);
      
      // After fetching or updating the admin:
      const adminObj = updatedAdmin.toObject();
      if (Array.isArray(adminObj.documents)) {
        adminObj.documents = adminObj.documents.map(doc => {
          const fileObj = doc.file || doc;
          return {
            ...doc,
            filename: fileObj.originalName || fileObj.filename || fileObj.name || '',
            size: fileObj.size || 0,
            url: doc.url || (fileObj.filename ? `/api/file/documents/${fileObj.filename}` : ''),
            uploadedAt: fileObj.uploadedAt || doc.uploadedAt || null,
            file: fileObj,
          };
        });
      }
      if (adminObj.banking && adminObj.banking.passbookFile && typeof adminObj.banking.passbookFile === 'object') {
        const pb = adminObj.banking.passbookFile;
        adminObj.banking.passbookFile = {
          filename: pb.originalName || pb.filename || '',
          url: pb.url || (pb.filename ? `/api/file/documents/${pb.filename}` : ''),
          size: pb.size || 0,
          uploadedAt: pb.uploadedAt || null,
          originalName: pb.originalName || pb.filename || '',
        };
      }
      res.json({ 
        success: true, 
        admin: {
          ...adminObj,
          aadhar: updatedAdmin.aadharNumber,
          passport: updatedAdmin.passportNumber,
          dob: updatedAdmin.dateOfBirth
        }
      });
    } catch (error) {
      console.error('Error updating admin profile:', error);
      
      // Handle multer errors
      if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            success: false,
            message: 'File size too large. Maximum size is 5MB.'
          });
        }
      }
      
      res.status(500).json({ 
        success: false, 
        message: error.message || 'Server error while updating profile'
      });
    }
  }
);

// Get all staff members (regardless of role) - this route should come BEFORE the /:adminId route
router.get('/staff', async (req, res) => {
  try {
    // Remove auth temporarily for testing
    const staff = await Staff.find().select('-password');
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add a staff member
router.post('/staff', async (req, res) => {
  try {
    // Check for minimum required fields
    const { employeeId, firstName, lastName, email, phone, department, designation, gender, dateOfBirth, joiningDate } = req.body;
    
    if (!employeeId || !firstName || !lastName || !email || !phone || !department || !designation || !gender || !dateOfBirth || !joiningDate) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields',
        errors: {
          missing: 'One or more required fields are missing'
        }
      });
    }

    // Generate full name if not provided
    if (!req.body.name) {
      req.body.name = `${firstName} ${req.body.middleName ? req.body.middleName + ' ' : ''}${lastName}`;
    }

    // Set default password to 'password' (will be hashed by the pre-save hook)
    if (!req.body.password) {
      req.body.password = 'password';
    }
    
    // Create new staff member
    const newStaff = new Staff(req.body);
    await newStaff.save();
    
    console.log(`New staff created - ID: ${newStaff.employeeId}, Name: ${newStaff.name}`);
    
    res.status(201).json({ success: true, staff: newStaff });
  } catch (error) {
    console.error('Error adding staff:', error);
    
    // Provide more details about mongoose validation errors
    if (error.name === 'ValidationError') {
      const errors = {};
      
      // Extract validation errors
      for (const field in error.errors) {
        errors[field] = error.errors[field].message;
      }
      
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    
    // Handle duplicate key errors (e.g., email or employeeId already exists)
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({
        success: false,
        message: `A staff member with this ${field} already exists`,
        errors: { [field]: `This ${field} is already in use` }
      });
    }
    
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get a specific staff member by ID
router.get('/staff/:id', async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff details:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update a staff member
router.put('/staff/:id', async (req, res) => {
  try {
    // Remove auth temporarily for testing
    const { password, role, ...updateData } = req.body;
    
    const updatedStaff = await Staff.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!updatedStaff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, staff: updatedStaff });
  } catch (error) {
    console.error('Error updating staff:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Delete a staff member
router.delete('/staff/:id', async (req, res) => {
  try {
    // Remove auth temporarily for testing
    const deletedStaff = await Staff.findByIdAndDelete(req.params.id);
    
    if (!deletedStaff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, message: 'Staff deleted successfully' });
  } catch (error) {
    console.error('Error deleting staff:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// This route fetches users by role
router.get('/users/:role', async (req, res) => {
  try {
    // Remove auth temporarily for testing
    const { role } = req.params;
    let users;
    
    switch (role) {
      case 'staff':
        users = await Staff.find({ 
          $or: [
            { role: 'staff' }, 
            { role: { $exists: false } }
          ] 
        }).select('-password');
        break;
      case 'tpo':
        users = await Staff.find({ role: 'tpo' }).select('-password');
        break;
      case 'student':
        users = await Student.find().select('-password');
        break;
      case 'admin':
        users = await Admin.find().select('-password');
        break;
      default:
        return res.status(400).json({ success: false, message: 'Invalid role' });
    }
    
    if (!users) {
      return res.json({ success: true, users: [] });
    }
    
    res.json({ success: true, users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get admin profile - this generic route comes LAST to avoid catching other routes
router.get('/:adminId', async (req, res) => {
  try {
    // Remove auth temporarily for testing
    const admin = await Admin.findOne({ adminId: req.params.adminId }).select('-password');
    
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }
    
    res.json({ success: true, admin });
  } catch (error) {
    console.error('Error fetching admin:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update admin profile - replace the existing route with this improved version
router.put('/:adminId', async (req, res) => {
  try {
    // Log the update request for debugging
    console.log("Update admin request received for:", req.params.adminId);
    
    let admin;
    
    // Try to find by MongoDB ObjectId first
    if (mongoose.Types.ObjectId.isValid(req.params.adminId)) {
      admin = await Admin.findById(req.params.adminId);
      console.log("Searched by MongoDB ID, found:", admin ? "yes" : "no");
    }
    
    // If not found or not valid ObjectId, try by adminId string
    if (!admin) {
      admin = await Admin.findOne({ adminId: req.params.adminId });
      console.log("Searched by adminId string, found:", admin ? "yes" : "no");
    }
    
    if (!admin) {
      return res.status(404).json({ 
        success: false, 
        message: `Admin not found with ID: ${req.params.adminId}` 
      });
    }
    
    console.log("Found admin:", admin.name, admin.adminId);
    
    // Don't allow updating sensitive fields directly
    const { password, role, adminId, ...updateData } = req.body;
    
    console.log("Processing update data:", Object.keys(updateData).join(", "));
    
    // Instead of updating individual fields, use findByIdAndUpdate with proper options
    // This will create the fields if they don't exist yet and also handle nested objects properly
    const updatedAdmin = await Admin.findByIdAndUpdate(
      admin._id,
      { 
        $set: updateData 
      },
      { 
        new: true,     // Return the updated document
        runValidators: true,  // Run schema validators
        upsert: false  // Don't create if doesn't exist
      }
    ).select('-password');
    
    if (!updatedAdmin) {
      return res.status(404).json({
        success: false,
        message: "Failed to update admin profile"
      });
    }
    
    console.log("Admin profile successfully updated");
    // After fetching or updating the admin:
    const adminObj = updatedAdmin.toObject();
    if (Array.isArray(adminObj.documents)) {
      adminObj.documents = adminObj.documents.map(doc => {
        const fileObj = doc.file || doc;
        return {
          ...doc,
          filename: fileObj.originalName || fileObj.filename || fileObj.name || '',
          size: fileObj.size || 0,
          url: doc.url || (fileObj.filename ? `/api/file/documents/${fileObj.filename}` : ''),
          uploadedAt: fileObj.uploadedAt || doc.uploadedAt || null,
          file: fileObj,
        };
      });
    }
    if (adminObj.banking && adminObj.banking.passbookFile && typeof adminObj.banking.passbookFile === 'object') {
      const pb = adminObj.banking.passbookFile;
      adminObj.banking.passbookFile = {
        filename: pb.originalName || pb.filename || '',
        url: pb.url || (pb.filename ? `/api/file/documents/${pb.filename}` : ''),
        size: pb.size || 0,
        uploadedAt: pb.uploadedAt || null,
        originalName: pb.originalName || pb.filename || '',
      };
    }
    res.json({ success: true, admin: adminObj });
  } catch (error) {
    console.error('Error updating admin profile:', error);
    
    // Detailed error information
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Unknown server error',
      errorType: error.name,
      errorDetails: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Add this route for updating blood groups
// This will handle PUT requests to: /api/admin/master/bloodgroups/:id
router.put('/master/bloodgroups/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    console.log('Processing update for blood group ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Find and update the blood group
    const updatedBloodGroup = await BloodGroup.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedBloodGroup) {
      return res.status(404).json({ 
        success: false, 
        message: 'Blood group not found' 
      });
    }
    
    console.log('Successfully updated blood group:', updatedBloodGroup);
    res.json({ success: true, bloodGroup: updatedBloodGroup });
  } catch (error) {
    console.error('Error updating blood group:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating blood group' 
    });
  }
});

// Add this route for fetching blood groups
router.get('/master/bloodgroups', async (req, res) => {
  try {
    const bloodGroups = await BloodGroup.find().sort('displayOrder');
    res.json({ success: true, bloodGroups });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add this route for updating categories
router.put('/master/categories/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    console.log('Processing update for category ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid category ID format' 
      });
    }
    
    // Find and update the category
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedCategory) {
      return res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
    }
    
    console.log('Successfully updated category:', updatedCategory);
    res.json({ success: true, category: updatedCategory });
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating category' 
    });
  }
});

// Add this route for updating cities
router.put('/master/cities/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, code, state, displayOrder, description, status } = req.body;
    
    console.log('Processing update for city ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid city ID format' 
      });
    }
    
    // Find and update the city
    const updatedCity = await City.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        code,
        state,
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedCity) {
      return res.status(404).json({ 
        success: false, 
        message: 'City not found' 
      });
    }
    
    console.log('Successfully updated city:', updatedCity);
    res.json({ success: true, city: updatedCity });
  } catch (error) {
    console.error('Error updating city:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating city' 
    });
  }
});

// Add this if it doesn't exist already
router.get('/master/cities', async (req, res) => {
  try {
    const cities = await City.find().sort('displayOrder');
    res.json({ success: true, cities });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add these routes for Gender CRUD operations

// Get all genders
router.get('/master/genders', async (req, res) => {
  try {
    const genders = await Gender.find().sort('displayOrder');
    res.json({ success: true, genders });
  } catch (err) {
    console.error('Error fetching genders:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new gender
router.post('/master/genders', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    const newGender = new Gender({
      fullName,
      shortName,
      printName,
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedGender = await newGender.save();
    res.json({ success: true, gender: savedGender });
  } catch (err) {
    console.error('Error creating gender:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating gender' 
    });
  }
});

// Update a gender
router.put('/master/genders/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    console.log('Processing update for gender ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid gender ID format' 
      });
    }
    
    // Find and update the gender
    const updatedGender = await Gender.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedGender) {
      return res.status(404).json({ 
        success: false, 
        message: 'Gender not found' 
      });
    }
    
    console.log('Successfully updated gender:', updatedGender);
    res.json({ success: true, gender: updatedGender });
  } catch (error) {
    console.error('Error updating gender:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating gender' 
    });
  }
});

// Delete a gender
router.delete('/master/genders/:id', async (req, res) => {
  try {
    const gender = await Gender.findByIdAndDelete(req.params.id);
    
    if (!gender) {
      return res.status(404).json({ success: false, message: 'Gender not found' });
    }
    
    res.json({ success: true, message: 'Gender deleted successfully' });
  } catch (error) {
    console.error('Error deleting gender:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting gender' 
    });
  }
});

// Add these routes for Marital Status CRUD operations

// Get all marital statuses
router.get('/master/maritalstatuses', async (req, res) => {
  try {
    const maritalStatuses = await MaritalStatus.find().sort('displayOrder');
    res.json({ success: true, maritalStatuses });
  } catch (err) {
    console.error('Error fetching marital statuses:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new marital status
router.post('/master/maritalstatuses', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    const newMaritalStatus = new MaritalStatus({
      fullName,
      shortName,
      printName,
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedMaritalStatus = await newMaritalStatus.save();
    res.json({ success: true, maritalStatus: savedMaritalStatus });
  } catch (err) {
    console.error('Error creating marital status:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating marital status' 
    });
  }
});

// Update a marital status
router.put('/master/maritalstatuses/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    console.log('Processing update for marital status ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid marital status ID format' 
      });
    }
    
    // Find and update the marital status
    const updatedMaritalStatus = await MaritalStatus.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedMaritalStatus) {
      return res.status(404).json({ 
        success: false, 
        message: 'Marital status not found' 
      });
    }
    
    console.log('Successfully updated marital status:', updatedMaritalStatus);
    res.json({ success: true, maritalStatus: updatedMaritalStatus });
  } catch (error) {
    console.error('Error updating marital status:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating marital status' 
    });
  }
});

// Delete a marital status (optional)
router.delete('/master/maritalstatuses/:id', async (req, res) => {
  try {
    const maritalStatus = await MaritalStatus.findByIdAndDelete(req.params.id);
    
    if (!maritalStatus) {
      return res.status(404).json({ success: false, message: 'Marital status not found' });
    }
    
    res.json({ success: true, message: 'Marital status deleted successfully' });
  } catch (error) {
    console.error('Error deleting marital status:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting marital status' 
    });
  }
});

// Add these routes for Mother Tongue CRUD operations

// Get all mother tongues
router.get('/master/mothertongues', async (req, res) => {
  try {
    const motherTongues = await MotherTongue.find().sort('displayOrder');
    res.json({ success: true, motherTongues });
  } catch (err) {
    console.error('Error fetching mother tongues:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new mother tongue
router.post('/master/mothertongues', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    const newMotherTongue = new MotherTongue({
      fullName,
      shortName,
      printName,
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedMotherTongue = await newMotherTongue.save();
    res.json({ success: true, motherTongue: savedMotherTongue });
  } catch (err) {
    console.error('Error creating mother tongue:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating mother tongue' 
    });
  }
});

// Update a mother tongue
router.put('/master/mothertongues/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    console.log('Processing update for mother tongue ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid mother tongue ID format' 
      });
    }
    
    // Find and update the mother tongue
    const updatedMotherTongue = await MotherTongue.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedMotherTongue) {
      return res.status(404).json({ 
        success: false, 
        message: 'Mother tongue not found' 
      });
    }
    
    console.log('Successfully updated mother tongue:', updatedMotherTongue);
    res.json({ success: true, motherTongue: updatedMotherTongue });
  } catch (error) {
    console.error('Error updating mother tongue:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating mother tongue' 
    });
  }
});

// Delete a mother tongue (optional)
router.delete('/master/mothertongues/:id', async (req, res) => {
  try {
    const motherTongue = await MotherTongue.findByIdAndDelete(req.params.id);
    
    if (!motherTongue) {
      return res.status(404).json({ success: false, message: 'Mother tongue not found' });
    }
    
    res.json({ success: true, message: 'Mother tongue deleted successfully' });
  } catch (error) {
    console.error('Error deleting mother tongue:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting mother tongue' 
    });
  }
});

// Add these routes for Religion CRUD operations

// Get all religions
router.get('/master/religions', async (req, res) => {
  try {
    const religions = await Religion.find().sort('displayOrder');
    res.json({ success: true, religions });
  } catch (err) {
    console.error('Error fetching religions:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new religion
router.post('/master/religions', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    const newReligion = new Religion({
      fullName,
      shortName,
      printName,
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedReligion = await newReligion.save();
    res.json({ success: true, religion: savedReligion });
  } catch (err) {
    console.error('Error creating religion:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating religion' 
    });
  }
});

// Update a religion
router.put('/master/religions/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    console.log('Processing update for religion ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid religion ID format' 
      });
    }
    
    // Find and update the religion
    const updatedReligion = await Religion.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedReligion) {
      return res.status(404).json({ 
        success: false, 
        message: 'Religion not found' 
      });
    }
    
    console.log('Successfully updated religion:', updatedReligion);
    res.json({ success: true, religion: updatedReligion });
  } catch (error) {
    console.error('Error updating religion:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating religion' 
    });
  }
});

// Delete a religion (optional)
router.delete('/master/religions/:id', async (req, res) => {
  try {
    const religion = await Religion.findByIdAndDelete(req.params.id);
    
    if (!religion) {
      return res.status(404).json({ success: false, message: 'Religion not found' });
    }
    
    res.json({ success: true, message: 'Religion deleted successfully' });
  } catch (error) {
    console.error('Error deleting religion:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting religion' 
    });
  }
});

// Add these routes for State CRUD operations

// Get all states
router.get('/master/states', async (req, res) => {
  try {
    const states = await State.find().sort('displayOrder');
    res.json({ success: true, states });
  } catch (err) {
    console.error('Error fetching states:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new state
router.post('/master/states', async (req, res) => {
  try {
    const { fullName, shortName, printName, code, displayOrder, description, status } = req.body;
    
    const newState = new State({
      fullName,
      shortName,
      printName,
      code,
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedState = await newState.save();
    res.json({ success: true, state: savedState });
  } catch (err) {
    console.error('Error creating state:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating state' 
    });
  }
});

// Update a state
router.put('/master/states/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, code, displayOrder, description, status } = req.body;
    
    console.log('Processing update for state ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid state ID format' 
      });
    }
    
    // Find and update the state
    const updatedState = await State.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        code,
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedState) {
      return res.status(404).json({ 
        success: false, 
        message: 'State not found' 
      });
    }
    
    console.log('Successfully updated state:', updatedState);
    res.json({ success: true, state: updatedState });
  } catch (error) {
    console.error('Error updating state:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating state' 
    });
  }
});

// Delete a state (optional)
router.delete('/master/states/:id', async (req, res) => {
  try {
    const state = await State.findByIdAndDelete(req.params.id);
    
    if (!state) {
      return res.status(404).json({ success: false, message: 'State not found' });
    }
    
    res.json({ success: true, message: 'State deleted successfully' });
  } catch (error) {
    console.error('Error deleting state:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting state' 
    });
  }
});

// Add these routes for Taluka CRUD operations

// Get all talukas
router.get('/master/talukas', async (req, res) => {
  try {
    const talukas = await Taluka.find().sort('displayOrder');
    res.json({ success: true, talukas });
  } catch (err) {
    console.error('Error fetching talukas:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new taluka
router.post('/master/talukas', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      printName, 
      code, 
      type,
      district,
      state,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    const newTaluka = new Taluka({
      fullName,
      shortName,
      printName,
      code,
      type,
      district,
      state,
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedTaluka = await newTaluka.save();
    res.json({ success: true, taluka: savedTaluka });
  } catch (err) {
    console.error('Error creating taluka:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating taluka' 
    });
  }
});

// Update a taluka
router.put('/master/talukas/:id', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      printName, 
      code, 
      type,
      district,
      state,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    console.log('Processing update for taluka ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid taluka ID format' 
      });
    }
    
    // Find and update the taluka
    const updatedTaluka = await Taluka.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName,
        code,
        type,
        district,
        state,
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedTaluka) {
      return res.status(404).json({ 
        success: false, 
        message: 'Taluka not found' 
      });
    }
    
    console.log('Successfully updated taluka:', updatedTaluka);
    res.json({ success: true, taluka: updatedTaluka });
  } catch (error) {
    console.error('Error updating taluka:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating taluka' 
    });
  }
});

// Delete a taluka (optional)
router.delete('/master/talukas/:id', async (req, res) => {
  try {
    const taluka = await Taluka.findByIdAndDelete(req.params.id);
    
    if (!taluka) {
      return res.status(404).json({ success: false, message: 'Taluka not found' });
    }
    
    res.json({ success: true, message: 'Taluka deleted successfully' });
  } catch (error) {
    console.error('Error deleting taluka:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting taluka' 
    });
  }
});

// Add these routes for Branch CRUD operations

// Get all branches
router.get('/master/branches', async (req, res) => {
  try {
    const branches = await Branch.find().sort('displayOrder');
    res.json({ success: true, branches });
  } catch (err) {
    console.error('Error fetching branches:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new branch
router.post('/master/branches', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      printName, 
      code, 
      type,
      affiliatedUniversity,
      department,
      totalSubjects,
      totalIntake,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    const newBranch = new Branch({
      fullName,
      shortName,
      printName,
      code,
      type,
      affiliatedUniversity,
      department,
      totalSubjects: Number(totalSubjects),
      totalIntake: Number(totalIntake),
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedBranch = await newBranch.save();
    res.json({ success: true, branch: savedBranch });
  } catch (err) {
    console.error('Error creating branch:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating branch' 
    });
  }
});

// Update a branch
router.put('/master/branches/:id', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      printName, 
      code, 
      type,
      affiliatedUniversity,
      department,
      totalSubjects,
      totalIntake,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    console.log('Processing update for branch ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid branch ID format' 
      });
    }
    
    // Find and update the branch
    const updatedBranch = await Branch.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName,
        code,
        type,
        affiliatedUniversity,
        department,
        totalSubjects: Number(totalSubjects),
        totalIntake: Number(totalIntake),
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedBranch) {
      return res.status(404).json({ 
        success: false, 
        message: 'Branch not found' 
      });
    }
    
    console.log('Successfully updated branch:', updatedBranch);
    res.json({ success: true, branch: updatedBranch });
  } catch (error) {
    console.error('Error updating branch:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating branch' 
    });
  }
});

// Delete a branch (optional)
router.delete('/master/branches/:id', async (req, res) => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);
    
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }
    
    res.json({ success: true, message: 'Branch deleted successfully' });
  } catch (error) {
    console.error('Error deleting branch:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting branch' 
    });
  }
});

// Department routes
router.get('/master/departments', async (req, res) => {
  try {
    const departments = await Department.find().sort('displayOrder');
    res.json({ success: true, departments });
  } catch (err) {
    console.error('Error fetching departments:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/master/departments', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      code, 
      printName, 
      type,
      affiliatedUniversity,
      totalBranch,
      totalIntake,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    const newDepartment = new Department({
      fullName,
      shortName,
      code,
      printName,
      type,
      affiliatedUniversity,
      totalBranch: Number(totalBranch),
      totalIntake: Number(totalIntake),
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedDepartment = await newDepartment.save();
    res.json({ success: true, department: savedDepartment });
  } catch (err) {
    console.error('Error creating department:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating department' 
    });
  }
});

router.put('/master/departments/:id', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      code, 
      printName, 
      type,
      affiliatedUniversity,
      totalBranch,
      totalIntake,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    console.log('Processing update for department ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid department ID format' 
      });
    }
    
    // Find and update the department
    const updatedDepartment = await Department.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        code, 
        printName, 
        type,
        affiliatedUniversity,
        totalBranch: Number(totalBranch),
        totalIntake: Number(totalIntake),
        displayOrder: Number(displayOrder),
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedDepartment) {
      return res.status(404).json({ 
        success: false, 
        message: 'Department not found' 
      });
    }
    
    console.log('Successfully updated department:', updatedDepartment);
    res.json({ success: true, department: updatedDepartment });
  } catch (error) {
    console.error('Error updating department:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating department' 
    });
  }
});

// Delete a department (optional)
router.delete('/master/departments/:id', async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }
    
    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (error) {
    console.error('Error deleting department:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting department' 
    });
  }
});

// Institute routes
router.get('/master/institutes', async (req, res) => {
  try {
    const institutes = await Institute.find().sort('displayOrder');
    res.json({ success: true, institutes });
  } catch (err) {
    console.error('Error fetching institutes:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/master/institutes', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      printName, 
      type,
      affiliatedUniversity,
      totalDepartment,
      totalBranch,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    const newInstitute = new Institute({
      fullName,
      shortName,
      printName,
      type,
      affiliatedUniversity,
      totalDepartment: Number(totalDepartment),
      totalBranch: Number(totalBranch),
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedInstitute = await newInstitute.save();
    res.json({ success: true, institute: savedInstitute });
  } catch (err) {
    console.error('Error creating institute:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating institute' 
    });
  }
});

router.put('/master/institutes/:id', async (req, res) => {
  try {
    const { 
      fullName, 
      shortName, 
      printName, 
      type,
      affiliatedUniversity,
      totalDepartment,
      totalBranch,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    console.log('Processing update for institute ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid institute ID format' 
      });
    }
    
    // Find and update the institute
    const updatedInstitute = await Institute.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName,
        type,
        affiliatedUniversity,
        totalDepartment: Number(totalDepartment),
        totalBranch: Number(totalBranch),
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedInstitute) {
      return res.status(404).json({ 
        success: false, 
        message: 'Institute not found' 
      });
    }
    
    console.log('Successfully updated institute:', updatedInstitute);
    res.json({ success: true, institute: updatedInstitute });
  } catch (error) {
    console.error('Error updating institute:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating institute' 
    });
  }
});

// Delete a institute (optional)
router.delete('/master/institutes/:id', async (req, res) => {
  try {
    const institute = await Institute.findByIdAndDelete(req.params.id);
    
    if (!institute) {
      return res.status(404).json({ success: false, message: 'Institute not found' });
    }
    
    res.json({ success: true, message: 'Institute deleted successfully' });
  } catch (error) {
    console.error('Error deleting institute:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting institute' 
    });
  }
});

// Subject routes
router.get('/master/subjects', async (req, res) => {
  try {
    const subjects = await Subject.find().sort('displayOrder');
    res.json({ success: true, subjects });
  } catch (err) {
    console.error('Error fetching subjects:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/master/subjects', async (req, res) => {
  try {
    const { 
      code, 
      fullName, 
      shortName, 
      printName,
      branch,
      semester,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    const newSubject = new Subject({
      code,
      fullName,
      shortName,
      printName,
      branch,
      semester: Number(semester),
      displayOrder: Number(displayOrder),
      description,
      status
    });
    
    const savedSubject = await newSubject.save();
    res.json({ success: true, subject: savedSubject });
  } catch (err) {
    console.error('Error creating subject:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Error creating subject' 
    });
  }
});

router.put('/master/subjects/:id', async (req, res) => {
  try {
    const { 
      code, 
      fullName, 
      shortName, 
      printName,
      branch,
      semester,
      displayOrder, 
      description, 
      status 
    } = req.body;
    
    console.log('Processing update for subject ID:', req.params.id);
    console.log('Update data:', req.body);
    
    // Explicitly check if it's a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid subject ID format' 
      });
    }
    
    // Find and update the subject
    const updatedSubject = await Subject.findByIdAndUpdate(
      req.params.id,
      { 
        code, 
        fullName, 
        shortName, 
        printName,
        branch,
        semester: Number(semester),
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedSubject) {
      return res.status(404).json({ 
        success: false, 
        message: 'Subject not found' 
      });
    }
    
    console.log('Successfully updated subject:', updatedSubject);
    res.json({ success: true, subject: updatedSubject });
  } catch (error) {
    console.error('Error updating subject:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating subject' 
    });
  }
});

// Delete a subject (optional)
router.delete('/master/subjects/:id', async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }
    
    res.json({ success: true, message: 'Subject deleted successfully' });
  } catch (error) {
    console.error('Error deleting subject:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting subject' 
    });
  }
});

// Endpoint to approve a student registration
// Replace the student approval route with this updated version
// Endpoint to approve a student registration - without using transactions
router.put('/students/:id/approve', auth, async (req, res) => {
  try {
    // Get the current student
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // Check if student already has a real GR number
    if (!student.studentId.startsWith('TEMP_')) {
      // If student already has a real GR number, just update status
      student.status = 'active';
      await student.save();
      return res.json({ 
        success: true, 
        student,
        message: 'Student re-approved successfully.'
      });
    }

    // Generate a new GR number with findOneAndUpdate to avoid race conditions
    let maxAttempts = 5;  // Try up to 5 times in case of conflicts
    let attempt = 0;
    let success = false;
    let grNumber = '';
    
    while (attempt < maxAttempts && !success) {
      try {
        // Find the current highest GR number using aggregation
        const highestGRResult = await Student.aggregate([
          { $match: { studentId: { $regex: /^N\d+/ } } },
          { $project: { 
            numericPart: { 
              $toLong: { $substr: ["$studentId", 1, -1] }
            },
            studentId: 1
          }},
          { $sort: { numericPart: -1 } },
          { $limit: 1 }
        ]);
        
        let nextGRNumber;
        
        if (highestGRResult.length === 0) {
          nextGRNumber = 1;
          console.log("No existing GR numbers found, starting with 1");
        } else {
          const highestRecord = highestGRResult[0];
          console.log(`Found highest GR: ${highestRecord.studentId}, numeric part: ${highestRecord.numericPart}`);
          nextGRNumber = highestRecord.numericPart + 1;
        }
        
        // Format with guaranteed leading zero for numeric part after N
        grNumber = `N0${nextGRNumber}`;  // Always ensure N0 prefix
        console.log(`Generated new GR number: ${grNumber}`);

        // Update student with new GR number and active status
        student.studentId = grNumber;
        student.status = 'active';

        // Generate college email
        const firstName = student.firstName.toLowerCase().replace(/\s+/g, '');
        const lastName = student.lastName.toLowerCase().replace(/\s+/g, '');
        student.collegeEmail = `${firstName}.${lastName}${grNumber.slice(-4)}@collegename.edu`;
        
        await student.save();
        success = true;
      } catch (err) {
        if (err.code === 11000) {
          // Duplicate key error - try again with incremented number
          console.log(`Attempt ${attempt+1}: Duplicate key error for GR number ${grNumber}, retrying...`);
          attempt++;
        } else {
          // Other error - rethrow
          throw err;
        }
      }
    }

    if (!success) {
      return res.status(409).json({ 
        success: false, 
        message: `Failed to generate unique GR number after ${maxAttempts} attempts`
      });
    }
    
    res.json({ 
      success: true, 
      student,
      message: 'Student approved successfully. GR number and college email have been assigned.'
    });
  } catch (error) {
    console.error('Error approving student:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Endpoint to reject a student - this will NOT remove the GR number
router.put('/students/:id/reject', auth, async (req, res) => {
  try {
    // Only update the status, leave the GR number intact if it exists
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { status: 'inactive' },
      { new: true }
    );
    
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    
    res.json({ success: true, student });
  } catch (error) {
    console.error('Error rejecting student:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Approve staff and generate staff ID
router.put('/staff/:id/approve', auth, async (req, res) => {
  try {
    // Get the staff record
    const staff = await Staff.findById(req.params.id);
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    let updatedData = { status: 'active' };
    
    // Only generate and assign a staff ID if the current one is temporary
    if (staff.employeeId && staff.employeeId.startsWith('TEMP_')) {
      // Get all staff to find the highest ID
      const allStaff = await Staff.find({ 
        employeeId: { $exists: true, $ne: null, $regex: /^STAFF\d+/ } 
      });
      
      // Find the highest staff ID
      let highestNumber = 0;
      allStaff.forEach((s) => {
        if (s.employeeId) {
          const match = s.employeeId.match(/STAFF(\d+)/);
          if (match && match[1]) {
            const number = parseInt(match[1], 10);
            if (!isNaN(number) && number > highestNumber) {
              highestNumber = number;
            }
          }
        }
      });
      
      // Generate the next staff ID
      const nextNumber = highestNumber + 1;
      const staffId = `STAFF${nextNumber.toString().padStart(5, '0')}`;
      
      // Update with the new permanent staff ID
      updatedData.employeeId = staffId;
      
      // Generate institution email based on name and new staff ID
      const firstName = staff.firstName.toLowerCase().replace(/\s+/g, '');
      const lastName = staff.lastName.toLowerCase().replace(/\s+/g, '');
      updatedData.institutionEmail = `${firstName}.${lastName}@collegename.edu`;
    }
    
    // Update the staff record
    const updatedStaff = await Staff.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );
    
    res.json({ 
      success: true, 
      staff: updatedStaff,
      message: updatedData.employeeId ? 
        `Staff approved with ID: ${updatedData.employeeId}` : 
        'Staff approved'
    });
  } catch (error) {
    console.error('Error approving staff:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Endpoint to reject a staff member - this will NOT remove the staff ID
router.put('/staff/:id/reject', auth, async (req, res) => {
  try {
    // Only update the status, leave the staff ID intact if it exists
    const staff = await Staff.findByIdAndUpdate(
      req.params.id,
      { status: 'inactive' },
      { new: true }
    );
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error rejecting staff:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Download certificate file (KEEP THIS AT THE BOTTOM)
router.get('/certificate/:filename', auth, async (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, '../uploads/certificates', filename);
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'Certificate file not found'
      });
    }
    
    // Send file
    res.download(filePath);
  } catch (error) {
    console.error('Error downloading certificate:', error);
    res.status(500).json({
      success: false,
      message: 'Error downloading certificate'
    });
  }
});

// Download bank passbook file
router.get('/passbook/:filename', auth, async (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, '../uploads/passbooks', filename);
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'Passbook file not found'
      });
    }
    
    // Send file
    res.download(filePath);
  } catch (error) {
    console.error('Error downloading passbook:', error);
    res.status(500).json({
      success: false,
      message: 'Error downloading passbook'
    });
  }
});

module.exports = router;