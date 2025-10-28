const express = require('express');
const router = express.Router();
const { Semester } = require('../models/MasterData');
const { adminAuth } = require('../middleware/auth');

// Get all semesters
router.get('/', async (req, res) => {
  try {
    const semesters = await Semester.find().sort({ displayOrder: 1 });
    res.json({ success: true, semesters });
  } catch (error) {
    console.error('Error fetching semesters:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create new semester
router.post('/', async (req, res) => {
  try {
    const semester = new Semester(req.body);
    await semester.save();
    res.json({ success: true, semester });
  } catch (error) {
    console.error('Error creating semester:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update semester
router.put('/:id', async (req, res) => {
  try {
    const semester = await Semester.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!semester) {
      return res.status(404).json({ success: false, message: 'Semester not found' });
    }

    res.json({ success: true, semester });
  } catch (error) {
    console.error('Error updating semester:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete semester
router.delete('/:id', async (req, res) => {
  try {
    const semester = await Semester.findByIdAndDelete(req.params.id);
    if (!semester) {
      return res.status(404).json({ success: false, message: 'Semester not found' });
    }
    res.json({ success: true, message: 'Semester deleted successfully' });
  } catch (error) {
    console.error('Error deleting semester:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;