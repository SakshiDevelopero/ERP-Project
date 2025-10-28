const jwt = require('jsonwebtoken');
const Staff = require('../models/Staff');
const Admin = require('../models/Admin');
const Student = require('../models/Student');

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
    
    // Find user based on role
    let user = null;
    
    switch (decoded.role) {
      case 'admin':
        user = await Admin.findById(decoded.id);
        break;
      case 'student':
        user = await Student.findById(decoded.id);
        break;
      case 'staff':
      case 'hod':
      case 'coordinator':
      case 'principal':
      case 'tpo':
        user = await Staff.findById(decoded.id);
        break;
    }
    
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Token is not valid' 
      });
    }
    
    // Set user data in request
    req.user = {
      id: user._id,
      role: decoded.role,
      name: user.name,
      email: user.email
    };
    
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({ 
      success: false, 
      message: 'Token is not valid' 
    });
  }
};