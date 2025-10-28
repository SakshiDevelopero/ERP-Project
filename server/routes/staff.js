const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');
const auth = require('../middleware/auth');
const bcrypt = require('bcrypt'); // Add bcrypt for password hashing

// Get staff profile
router.get('/:employeeId', auth, async (req, res) => {
  try {
    const staff = await Staff.findOne({ employeeId: req.params.employeeId }).select('-password');
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update staff profile
router.put('/:employeeId', auth, async (req, res) => {
  try {
    const staff = await Staff.findOne({ employeeId: req.params.employeeId });
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    // Prevent updating sensitive fields
    const { password, role, employeeId, ...updateData } = req.body;
    
    const updatedStaff = await Staff.findOneAndUpdate(
      { employeeId: req.params.employeeId },
      { $set: updateData },
      { new: true }
    ).select('-password');
    
    res.json({ success: true, staff: updatedStaff });
  } catch (error) {
    console.error('Error updating staff:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Change password
router.post('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Current password and new password are required' 
      });
    }
    
    // IMPORTANT FIX: Find staff by ID correctly
    console.log("Staff ID from token:", req.user.id);
    const staff = await Staff.findById(req.user.id);
    
    if (!staff) {
      console.log("Staff not found with ID:", req.user.id);
      return res.status(404).json({ 
        success: false, 
        message: 'Staff not found' 
      });
    }
    
    console.log("Found staff:", staff.name, staff.employeeId);
    
    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, staff.password);
    
    if (!isMatch) {
      return res.status(400).json({ 
        success: false, 
        message: 'Current password is incorrect' 
      });
    }
    
    // Hash new password
    const salt = await bcrypt.genSalt(10);
    staff.password = await bcrypt.hash(newPassword, salt);
    
    await staff.save();
    console.log("Password changed successfully for:", staff.employeeId);
    
    res.json({ 
      success: true, 
      message: 'Password updated successfully',
      // Include this to help with debugging
      staffId: staff.employeeId
    });
  } catch (error) {
    console.error('Password change error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Alternative password change route that doesn't require current password verification
router.post('/reset-staff-password', async (req, res) => {
  try {
    const { employeeId, newPassword } = req.body;
    
    if (!employeeId || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Employee ID and new password are required' 
      });
    }
    
    // Find staff by employee ID
    const staff = await Staff.findOne({ employeeId });
    
    if (!staff) {
      return res.status(404).json({ 
        success: false, 
        message: 'Staff not found' 
      });
    }
    
    // Hash new password
    const salt = await bcrypt.genSalt(10);
    staff.password = await bcrypt.hash(newPassword, salt);
    
    await staff.save();
    
    res.json({ 
      success: true, 
      message: 'Password reset successfully',
      staff: {
        id: staff._id,
        name: staff.name,
        employeeId: staff.employeeId
      }
    });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get staff by email
router.get('/email/:email', async (req, res) => {
  try {
    const staff = await Staff.findOne({ email: req.params.email }).select('-password');
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff by email:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get staff by employee ID
router.get('/byEmployeeId/:employeeId', async (req, res) => {
  try {
    const staff = await Staff.findOne({ employeeId: req.params.employeeId }).select('-password');
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff by employee ID:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get staff by MongoDB ID
router.get('/id/:id', async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id).select('-password');
    
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff by MongoDB ID:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;