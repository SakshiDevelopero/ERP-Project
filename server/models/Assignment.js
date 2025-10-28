const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  filename: String,
  originalName: String,
  path: String,
  mimetype: String,
  size: Number
});

const assignmentSchema = new mongoose.Schema({
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff',
    required: true
  },
  staffEmail: {
    type: String,
    required: true
  },
  creatorRole: {
    type: String,
    enum: ['staff', 'hod', 'coordinator', 'tpo'],
    required: true
  },
  creatorId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  jobdesc: String,
  detail: String,
  conclusion: String,
  subject: String,
  semester: String,
  dueDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'deleted'],
    default: 'active'
  },
  files: [fileSchema],
  images: [fileSchema],
  answerKey: {
    title: String,
    jobdesc: String,
    detail: String,
    conclusion: String
  },
  answerFiles: [fileSchema],
  answerImages: [fileSchema]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for file URLs
assignmentSchema.virtual('fileUrls').get(function() {
  if (!this.files) return [];
  return this.files.map(file => ({
    ...file.toObject(),
    url: `/uploads/assignments/${file.filename}`
  }));
});

assignmentSchema.virtual('imageUrls').get(function() {
  if (!this.images) return [];
  return this.images.map(image => ({
    ...image.toObject(),
    url: `/uploads/assignments/${image.filename}`
  }));
});

module.exports = mongoose.model('Assignment', assignmentSchema);