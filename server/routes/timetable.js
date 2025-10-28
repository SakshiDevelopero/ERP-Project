const express = require('express');
const router = express.Router();
const Timetable = require('../models/Timetable');

// Get timetable by department/year/semester
router.get('/', async (req, res) => {
  const { department, year, semester } = req.query;
  try {
    const timetable = await Timetable.findOne({ department, year, semester });
    res.json({ success: true, timetable });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create or update timetable
router.post('/', async (req, res) => {
  const { department, year, semester, ...data } = req.body;
  try {
    let timetable = await Timetable.findOne({ department, year, semester });
    if (timetable) {
      Object.assign(timetable, data, { lastUpdated: new Date() });
      await timetable.save();
    } else {
      timetable = new Timetable({ department, year, semester, ...data, lastUpdated: new Date() });
      await timetable.save();
    }
    res.json({ success: true, timetable });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
