const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
  type: { type: String, enum: ['course', 'facilities'], required: true },
  course: String,
  faculty: String,
  ratings: Object,
  strengths: String,
  improvements: String,
  additionalComments: String,
  facilityType: String,
  facilityRatings: Object,
  facilityLikes: String,
  facilityImprovements: String,
  facilityComments: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', FeedbackSchema);
