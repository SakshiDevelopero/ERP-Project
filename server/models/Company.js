const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: { type: String },
  position: { type: String },
  package: { type: String },
  date: { type: String },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed'] },
  applicationDeadline: { type: String },
  eligibility: {
    cgpa: { type: Number },
    backlogs: { type: Number },
    branches: [{ type: String }],
    yearOfPassing: { type: String },
    requiredYear: { type: String },
    requiredSemester: { type: String }
  },
  jobType: { type: String, enum: ['full-time', 'part-time', 'internship'] },
  workLocation: { type: String, enum: ['remote', 'hybrid', 'onsite'] },
  locationDetails: { type: String },
  jobDescription: { type: String },
  requiredSkills: [{ type: String }],
  additionalInfo: { type: String },
  rounds: [{
    id: String,
    name: String,
    date: String,
    time: String,
    venue: String,
    status: { type: String, enum: ['pending', 'completed'] }
  }],
  links: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema); 