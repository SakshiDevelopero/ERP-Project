const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();

const Student = require('../models/Student');
const Staff = require('../models/Staff');
const Admin = require('../models/Admin');

// Login route - modified to support ID-based authentication
router.post('/login', async (req, res) => {
  try {
    const { id, password } = req.body; // Changed from email to id
    console.log(`Login attempt - ID: ${id}`);
    
    if (!id || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'ID and password are required' 
      });
    }

    let user = null;
    let userRole = null;
    let userIdField = null;

    // Try to find user by ID in each collection
    // First try Admin by adminId
    user = await Admin.findOne({ adminId: id });
    if (user) {
      userRole = 'admin';
      userIdField = user.adminId;
      console.log(`Admin found: ${user.name} (${user.adminId})`);
    }

    // Then try Staff by employeeId (includes all staff roles)
    if (!user) {
      user = await Staff.findOne({ employeeId: id });
      if (user) {
        // Get the actual role from the staff record
        userRole = user.role || 'staff'; // staff, hod, coordinator, principal, tpo
        userIdField = user.employeeId;
        console.log(`Staff found: ${user.name} (${user.employeeId}) - Role: ${userRole}`);
      }
    }

    // Finally try Student by studentId
    if (!user) {
      user = await Student.findOne({ studentId: id });
      if (user) {
        userRole = 'student';
        userIdField = user.studentId;
        console.log(`Student found: ${user.name} (${user.studentId})`);
      }
    }

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found with this ID' 
      });
    }

    // Check if user is active
    if (user.status && user.status !== 'active') {
      return res.status(401).json({ 
        success: false, 
        message: 'Account is not active' 
      });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid password' 
      });
    }

    // Generate JWT token with actual role from database
    const token = jwt.sign(
      { 
        id: user._id, 
        role: userRole,
        userIdField: userIdField 
      },
      process.env.JWT_SECRET || 'erp_secret_key',
      { expiresIn: '1d' }
    );

    console.log(`Login successful - User: ${user.name}, Role: ${userRole}, ID: ${userIdField}`);

    // Send success response
    res.json({
      success: true,
      user: {
        id: userIdField,
        mongoId: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: userRole,
        department: user.department || null,
        designation: user.designation || null
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Debug login route - for testing with IDs
router.post('/debug-login', async (req, res) => {
  try {
    const { id, password } = req.body;
    console.log('🔍 Debug login - ID:', id);
    
    // Find user in all collections by ID
    const admin = await Admin.findOne({ adminId: id });
    const staff = await Staff.findOne({ employeeId: id });
    const student = await Student.findOne({ studentId: id });
    
    let user = null;
    let userRole = null;
    
    if (admin) {
      user = admin;
      userRole = 'admin';
    } else if (staff) {
      user = staff;
      userRole = staff.role;
    } else if (student) {
      user = student;
      userRole = 'student';
    }
    
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      
      res.json({
        debug: true,
        found: !!user,
        userRole: userRole,
        passwordMatch: isMatch,
        userInfo: {
          name: user.name,
          email: user.email,
          role: userRole,
          id: user.employeeId || user.studentId || user.adminId
        }
      });
    } else {
      res.json({
        debug: true,
        found: false,
        message: 'User not found'
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Register route
router.post('/register', async (req, res) => {
  try {
    const { role, ...userData } = req.body;
    
    let User;
    let idField;
    
    switch (role) {
      case 'student':
        User = Student;
        idField = 'studentId';
        break;
      case 'staff':
      case 'tpo':
        User = Staff;
        idField = 'employeeId';
        break;
      case 'admin':
        User = Admin;
        idField = 'adminId';
        break;
      default:
        return res.status(400).json({ success: false, message: 'Invalid role' });
    }
    
    // Check if user already exists
    const query = {};
    query[idField] = userData[idField];
    
    const existingUser = await User.findOne(query);
    
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }
    
    // Create new user
    const newUser = new User(userData);
    await newUser.save();
    
    res.status(201).json({ success: true, message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Change password route - Enhanced for better admin support
router.post('/change-password', async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const token = req.headers.authorization?.split(' ')[1];
    
    console.log('Change password request received');
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Authentication required' 
      });
    }
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Current password and new password are required' 
      });
    }
    
    // Verify token and get user data
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'erp_secret_key');
    const { id, role } = decoded;
    
    console.log(`Password change request for user ID: ${id}, role: ${role}`);
    
    // Determine which model to use
    let User;
    
    switch (role) {
      case 'admin':
        User = Admin;
        break;
      case 'student':
        User = Student;
        break;
      case 'staff':
      case 'hod':
      case 'coordinator':
      case 'principal':
      case 'tpo':
        User = Staff;
        break;
      default:
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid user role' 
        });
    }
    
    // Find the user
    const user = await User.findById(id);
    
    if (!user) {
      console.log(`User not found with ID: ${id}`);
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }
    
    console.log(`User found: ${user.name} (${user.email})`);
    
    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    
    if (!isMatch) {
      console.log('Current password verification failed');
      return res.status(400).json({ 
        success: false, 
        message: 'Current password is incorrect' 
      });
    }
    
    console.log('Current password verified successfully');
    
    // Validate new password
    if (newPassword.length < 8) {
      return res.status(400).json({ 
        success: false, 
        message: 'New password must be at least 8 characters long' 
      });
    }
    
    // Set new password (pre-save middleware will hash it)
    user.password = newPassword;
    await user.save();
    
    console.log(`Password updated successfully for user: ${user.name}`);
    
    res.json({ 
      success: true, 
      message: 'Password changed successfully' 
    });
    
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      console.error('Invalid token:', error.message);
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid authentication token' 
      });
    }
    
    console.error('Change password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error occurred while changing password' 
    });
  }
});

module.exports = router;