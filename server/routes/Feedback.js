const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const Faculty = require('../models/Faculty'); // Import Faculty model

// POST: Submit feedback
router.post('/', async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();

    // Associate feedback with faculty
    if (req.body.faculty) {
      await Faculty.findOneAndUpdate(
        { _id: req.body.faculty }, // or { name: req.body.faculty } if you use names
        { $push: { feedbacks: feedback._id } }
      );
    }

    res.json({ success: true, message: 'Feedback submitted successfully' });
  } catch (err) {
    console.error('Feedback submission error:', err);
    res.status(500).json({ success: false, message: 'Failed to submit feedback', error: err.message });
  }
});

// GET: List all feedback (admin)
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json({ success: true, feedbacks });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch feedback', error: err.message });
  }
});

// GET: List feedback for a specific faculty
router.get('/faculty/:facultyId', async (req, res) => {
  const { facultyId } = req.params;
  try {
    const faculty = await Faculty.findById(facultyId).populate('feedbacks').exec();
    if (!faculty) {
      return res.status(404).json({ success: false, message: 'Faculty not found' });
    }
    res.json({ success: true, feedbacks: faculty.feedbacks });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch feedback', error: err.message });
  }
});

// GET: Aggregated feedback for a faculty
router.get('/summary/faculty/:facultyId', async (req, res) => {
  const { facultyId } = req.params;
  try {
    const feedbacks = await Feedback.find({ faculty: facultyId });
    const summary = aggregateFeedback(feedbacks);
    res.json({ success: true, summary });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch summary', error: err.message });
  }
});

// GET: Aggregated feedback for a department (by faculty role/department field)
router.get('/summary/department/:department', async (req, res) => {
  const { department } = req.params;
  try {
    // Find all faculties in this department
    const faculties = await Faculty.find({ department });
    const facultyIds = faculties.map(f => f._id);
    const feedbacks = await Feedback.find({ faculty: { $in: facultyIds } });
    const summary = aggregateFeedback(feedbacks);
    res.json({ success: true, summary });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch summary', error: err.message });
  }
});

// GET: Aggregated feedback for a program (for coordinator)
router.get('/summary/program/:program', async (req, res) => {
  const { program } = req.params;
  try {
    const feedbacks = await Feedback.find({ course: program });
    const summary = aggregateFeedback(feedbacks);
    res.json({ success: true, summary });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch summary', error: err.message });
  }
});

// Helper function to aggregate feedback
function aggregateFeedback(feedbacks) {
  // Aggregate ratings by category/question
  const ratings = {};
  let strengths = [];
  let improvements = [];
  let additionalComments = [];

  feedbacks.forEach(fb => {
    // Ratings (course feedback)
    if (fb.ratings) {
      Object.entries(fb.ratings).forEach(([cat, questions]) => {
        if (!ratings[cat]) ratings[cat] = {};
        Object.entries(questions).forEach(([q, val]) => {
          if (!ratings[cat][q]) ratings[cat][q] = [];
          ratings[cat][q].push(Number(val));
        });
      });
    }
    // Comments
    if (fb.strengths) strengths.push(fb.strengths);
    if (fb.improvements) improvements.push(fb.improvements);
    if (fb.additionalComments) additionalComments.push(fb.additionalComments);
  });

  // Calculate averages
  const averageRatings = {};
  Object.entries(ratings).forEach(([cat, questions]) => {
    averageRatings[cat] = {};
    Object.entries(questions).forEach(([q, arr]) => {
      const avg = arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length) : 0;
      averageRatings[cat][q] = avg.toFixed(2);
    });
  });

  return {
    totalFeedbacks: feedbacks.length,
    averageRatings,
    strengthsCount: strengths.length,
    improvementsCount: improvements.length,
    additionalCommentsCount: additionalComments.length,
    strengths,
    improvements,
    additionalComments
  };
}

module.exports = router;
