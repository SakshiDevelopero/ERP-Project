const mongoose = require('mongoose');

const FacultySchema = new mongoose.Schema({
  name: String,
  role: String, // e.g., 'hod', 'coordinator', 'staff', 'tpo'
  feedbacks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Feedback' }]
});

module.exports = mongoose.model('Faculty', FacultySchema);