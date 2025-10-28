const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  studentName: { type: String },
  studentId: { type: String },
  branch: { type: String },
  cgpa: { type: Number },
  companyName: { type: String },
  position: { type: String },
  applicationDate: { type: String },
  status: { type: String, enum: ['ongoing', 'shortlisted', 'registered', 'waitlisted', 'rejected'] },
  roundStatus: {
    aptitude: { type: String, enum: ['pending', 'qualified', 'disqualified'], default: 'pending' },
    gd: { type: String, enum: ['pending', 'qualified', 'disqualified'], default: 'pending' },
    coding: { type: String, enum: ['pending', 'qualified', 'disqualified'], default: 'pending' },
    hr: { type: String, enum: ['pending', 'qualified', 'disqualified'], default: 'pending' }
  },
  resume: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema); 