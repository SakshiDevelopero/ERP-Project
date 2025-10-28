const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');
const connectDB = require('./db');
require('dotenv').config();
const mongoose = require('mongoose');

// Import routes
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');
const adminRoutes = require('./routes/admin');
const feedbackRoutes = require('./routes/Feedback');
const facultyRoutes = require('./routes/Faculty');
const companyRoutes = require('./routes/companies');
const applicationRoutes = require('./routes/applications');
// Timetable routes
const timetableRoutes = require('./routes/Timetable');
const leavesRoutes = require('./routes/leaves');

// Import master data models
const { 
  BloodGroup, 
  Category,
  City, 
  Gender, 
  MaritalStatus, 
  MotherTongue, 
  Religion,
  State,
  Semester,
  Taluka,
  Subject
} = require('./models/MasterData');

// Assignment and Submission routes
const assignmentRoutes = require('./routes/assignments');
const submissionRoutes = require('./routes/submissions');
const semesterRoutes = require('./routes/semesterRoutes');



// Initialize Express
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
const assignmentsDir = path.join(uploadsDir, 'assignments');
const submissionsDir = path.join(uploadsDir, 'submissions');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(assignmentsDir)) {
  fs.mkdirSync(assignmentsDir, { recursive: true });
}
if (!fs.existsSync(submissionsDir)) {
  fs.mkdirSync(submissionsDir, { recursive: true });
}

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// FIXED: Enable CORS for the correct frontend URL
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:8080'], // Added port 8080
  credentials: true
}));

// FIXED: Add CORS middleware for both ports
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:8080'); // Changed to 8080
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Log all incoming requests for debugging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Register routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes); // This should come BEFORE other routes
app.use('/api/students', studentRoutes);
app.use('/api/admin/students', studentRoutes);

// Use assignment and submission routes
app.use('/api/assignments', assignmentRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/admin/master/semesters', semesterRoutes);

// Timetable routes
app.use('/api/timetable', timetableRoutes);

// Master data routes
app.get('/api/admin/master/bloodgroups', async (req, res) => {
  try {
    const bloodGroups = await BloodGroup.find().sort('displayOrder');
    res.json({ success: true, bloodGroups });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort('displayOrder');
    res.json({ success: true, categories });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/cities', async (req, res) => {
  try {
    const cities = await City.find().sort('displayOrder');
    res.json({ success: true, cities });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/genders', async (req, res) => {
  try {
    const genders = await Gender.find().sort('displayOrder');
    res.json({ success: true, genders });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/maritalstatuses', async (req, res) => {
  try {
    const maritalStatuses = await MaritalStatus.find().sort('displayOrder');
    res.json({ success: true, maritalStatuses });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/mothertongues', async (req, res) => {
  try {
    const motherTongues = await MotherTongue.find().sort('displayOrder');
    res.json({ success: true, motherTongues });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/religions', async (req, res) => {
  try {
    const religions = await Religion.find().sort('displayOrder');
    res.json({ success: true, religions });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/states', async (req, res) => {
  try {
    const states = await State.find().sort('displayOrder');
    res.json({ success: true, states });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/talukas', async (req, res) => {
  try {
    const talukas = await Taluka.find().sort('displayOrder');
    res.json({ success: true, talukas });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/admin/master/semesters', async (req, res) => {
  try {
    const semesters = await Semester.find().sort('displayOrder');
    res.json({ success: true, semesters });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add subjects route
app.get('/api/admin/master/subjects', async (req, res) => {
  try {
    const subjects = await Subject.find().sort('displayOrder');
    res.json({ success: true, subjects });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add a simple test endpoint
app.get('/api/test', (req, res) => {
  res.json({ success: true, message: 'API is working properly' });
});

// Default route
app.get('/', (req, res) => {
  res.send('ERP System API is running');
});

// Feedback routes
app.use('/api/feedback', feedbackRoutes);

// Faculty routes
app.use('/api/faculties', facultyRoutes);

// Register the new companies route
app.use('/api/companies', companyRoutes);

// Register the new applications route
app.use('/api/applications', applicationRoutes);

// Register the new leaves route
app.use('/api/leaves', leavesRoutes);

// Error handling middleware - Add this after your routes
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Resource not found'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});