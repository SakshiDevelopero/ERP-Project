const jwt = require('jsonwebtoken');
const Staff = require('../models/Staff');

module.exports = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'No token, authorization denied' 
      });
    }
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'erp_secret_key');
    
    // Check if user exists and is a staff member
    if (!decoded.id) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid token format' 
      });
    }
    
    // Find the staff by ID
    const staff = await Staff.findById(decoded.id).select('-password');
    
    if (!staff) {
      return res.status(401).json({ 
        success: false, 
        message: 'Staff not found' 
      });
    }
    
    // Check if role is staff, tpo, or hod (all staff roles)
    const staffRoles = ['staff', 'tpo', 'hod'];
    if (!staffRoles.includes(decoded.role) && !staffRoles.includes(staff.role)) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied. Staff only.' 
      });
    }
    
    // Add user info to request
    req.user = {
      id: staff._id,
      employeeId: staff.employeeId,
      email: staff.email,
      role: staff.role || decoded.role
    };
    
    next();
  } catch (error) {
    console.error('Staff authentication error:', error);
    res.status(401).json({ 
      success: false, 
      message: 'Token is not valid' 
    });
  }
};