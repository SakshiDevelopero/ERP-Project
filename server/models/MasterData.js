const mongoose = require('mongoose');

// Common schema for most master data entities
const masterDataSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  shortName: {
    type: String,
    required: true
  },
  printName: {
    type: String,
    required: true
  },
  displayOrder: {
    type: Number,
    default: 0
  },
  description: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date
  }
});

// Pre-save middleware to set updatedAt timestamp
masterDataSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Add a pre-update middleware if needed
masterDataSchema.pre('findOneAndUpdate', function(next) {
  this.set({ updatedAt: new Date() });
  next();
});

// Create models for each master data type
const BloodGroup = mongoose.model('BloodGroup', masterDataSchema);
const Category = mongoose.model('Category', masterDataSchema);
const Gender = mongoose.model('Gender', masterDataSchema);
const MaritalStatus = mongoose.model('MaritalStatus', masterDataSchema);
const MotherTongue = mongoose.model('MotherTongue', masterDataSchema);
const Religion = mongoose.model('Religion', masterDataSchema);

// Extended schema for City with additional fields
const citySchema = new mongoose.Schema({
  ...masterDataSchema.obj,
  code: String,
  state: String
});

const City = mongoose.model('City', citySchema);

// Extended schema for State with additional fields
const stateSchema = new mongoose.Schema({
  ...masterDataSchema.obj,
  code: String
});

const State = mongoose.model('State', stateSchema);

// Extended schema for Taluka with additional fields
const talukaSchema = new mongoose.Schema({
  ...masterDataSchema.obj,
  code: String,
  type: String,
  district: String,
  state: String
});

const Taluka = mongoose.model('Taluka', talukaSchema);

// Extended schema for Branch with additional fields
const branchSchema = new mongoose.Schema({
  ...masterDataSchema.obj,
  code: String,
  type: String,
  affiliatedUniversity: String,
  department: String,
  totalSubjects: Number,
  totalIntake: Number
});

const Branch = mongoose.model('Branch', branchSchema);

// Extended schema for Department
const departmentSchema = new mongoose.Schema({
  ...masterDataSchema.obj,
  code: String,
  type: String,
  affiliatedUniversity: String,
  totalBranch: Number,
  totalIntake: Number
});

const Department = mongoose.model('Department', departmentSchema);

// Extended schema for Institute
const instituteSchema = new mongoose.Schema({
  ...masterDataSchema.obj,
  type: String,
  affiliatedUniversity: String,
  totalDepartment: Number,
  totalBranch: Number
});

const Institute = mongoose.model('Institute', instituteSchema);

// Extended schema for Subject
const subjectSchema = new mongoose.Schema({
  ...masterDataSchema.obj,
  code: String,
  branch: String,
  semester: Number
});

const Subject = mongoose.model('Subject', subjectSchema);

// Update the semester schema
const semesterSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true
  },
  fullName: {
    type: String,
    required: true
  },
  shortName: {
    type: String,
    required: true
  },
  printName: {
    type: String,
    required: true
  },
  academicYear: {
    type: String,
    required: true
  },
  branch: {
    type: String,
    required: true
  },
  description: String,
  displayOrder: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, { timestamps: true });

const Semester = mongoose.model('Semester', semesterSchema);

// Update the exports to include these models
module.exports = {
  BloodGroup,
  Branch,
  Category,
  City,
  Department,
  Gender,
  Institute,
  MaritalStatus,
  MotherTongue,
  Religion,
  State,
  Subject,
  Semester,
  Taluka
};