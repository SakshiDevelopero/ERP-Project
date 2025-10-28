const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const mongoose = require('mongoose');

// Get all students
router.get('/', async (req, res) => {
  try {
    console.log("Fetching all students...");
    const students = await Student.find().select('-password');
    console.log(`Found ${students.length} students`);
    res.json({ success: true, students });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ success: false, message: 'Server error fetching students', error: error.message });
  }
});

// Get a specific student
router.get('/:studentId', async (req, res) => {
  try {
    console.log(`Fetching student with ID: ${req.params.studentId}`);
    let student;
    
    if (mongoose.Types.ObjectId.isValid(req.params.studentId)) {
      student = await Student.findById(req.params.studentId).select('-password');
    }
    
    if (!student) {
      student = await Student.findOne({ studentId: req.params.studentId }).select('-password');
    }
    
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    
    res.json({ success: true, student });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// Create a new student
router.post('/', async (req, res) => {
  try {
    console.log("Creating new student:", req.body.name);
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ success: true, student });
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update a student
router.put('/:studentId', async (req, res) => {
  try {
    console.log(`Updating student ${req.params.studentId}`);
    let student;
    
    if (mongoose.Types.ObjectId.isValid(req.params.studentId)) {
      student = await Student.findByIdAndUpdate(
        req.params.studentId,
        { $set: req.body },
        { new: true }
      ).select('-password');
    } else {
      student = await Student.findOneAndUpdate(
        { studentId: req.params.studentId },
        { $set: req.body },
        { new: true }
      ).select('-password');
    }
    
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    
    res.json({ success: true, student });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

module.exports = router;