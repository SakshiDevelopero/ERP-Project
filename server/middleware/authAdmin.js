const Admin = require('../models/Admin');

module.exports = async (req, res, next) => {
  try {
    // Check if req.user exists and has a role
    if (!req.user) {
      return res.status(403).json({ success: false, message: 'Access denied. User not authenticated.' });
    }
    
    // Check for admin role - make this check more defensive
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied. Admin only.' });
    }
    
    next();
  } catch (error) {
    console.error('Admin authorization error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};