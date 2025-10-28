const express = require('express');
const router = express.Router();
// const Faculty = require('../models/Faculty');
const Staff = require('../models/Staff'); // Use Staff instead of Faculty

// GET: List all faculties (actually staff with teaching roles)
router.get('/', async (req, res) => {
  try {
    // Only include staff with teaching roles
    const teachingRoles = ['staff', 'hod', 'coordinator', 'tpo', 'principal'];
    const faculties = await Staff.find({ role: { $in: teachingRoles } });
    res.json({ success: true, faculties });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch faculties', error: err.message });
  }
});

module.exports = router; 