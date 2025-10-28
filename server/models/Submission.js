const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  // Assignment reference
  assignmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Assignment',
    required: true
  },
  
  // Student reference
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  studentGrNumber: {
    type: String,
    required: true
  },
  studentEmail: {
    type: String,
    required: true
  },
  
  // Content
  title: String,
  jobdesc: String,
  detail: String,
  conclusion: String,
  
  // Submission status and timing
  submittedAt: {
    type: Date,
    default: Date.now
  },
  isSubmittedBeforeDeadline: {
    type: Boolean,
    default: true
  },
  status: {
    type: String,
    enum: ['draft', 'submitted', 'late', 'graded', 'completed'],
    default: 'submitted'
  },
  
  // Grading
  aiMark: {
    type: Number,
    min: 0,
    max: 10
  },
  aiGradedAt: Date,
  staffMark: {
    type: Number,
    min: 0,
    max: 10
  },
  staffGradedAt: Date,
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff'
  },
  remark: String,
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  
  // Files and resources
  files: [{
    filename: String,
    originalName: String,
    path: String,
    mimetype: String,
    size: Number,
    uploadDate: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Images
  images: [{
    filename: String,
    originalName: String,
    path: String,
    mimetype: String,
    size: Number,
    uploadDate: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date
});

// Pre-save middleware
submissionSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

const Submission = mongoose.model('Submission', submissionSchema);
module.exports = Submission;