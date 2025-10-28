const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Student = require('../models/Student');
const auth = require('../middleware/auth');
const staffAuth = require('../middleware/staffAuth');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

// Set up file storage with multer
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../uploads/submissions');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

const fileFields = [
  { name: 'files', maxCount: 5 },
  { name: 'images', maxCount: 5 }
];

// Submit or update assignment submission - Student only
router.post('/:assignmentId', auth, upload.fields(fileFields), async (req, res) => {
  try {
    const studentId = req.user.id;
    const assignmentId = req.params.assignmentId;
    
    // Find student record
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ 
        success: false, 
        message: 'Student not found' 
      });
    }
    
    // Find assignment
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ 
        success: false, 
        message: 'Assignment not found' 
      });
    }
    
    const now = new Date();
    const isLate = now > assignment.dueDate;
    
    // Create or update submission
    let submission = await Submission.findOne({
      assignmentId,
      studentId
    });

    if (!submission) {
      submission = new Submission({
        assignmentId,
        studentId,
        studentGrNumber: student.studentId,
        studentEmail: student.email,
        title: assignment.title, // Use assignment title
        jobdesc: req.body.jobdesc || '',
        detail: req.body.detail || '',
        conclusion: req.body.conclusion || '',
        status: isLate ? 'late' : 'submitted',
        submittedAt: now,
        isSubmittedBeforeDeadline: !isLate
      });
    } else {
      submission.title = assignment.title; // Always use assignment title
      submission.jobdesc = req.body.jobdesc || submission.jobdesc;
      submission.detail = req.body.detail || submission.detail;
      submission.conclusion = req.body.conclusion || submission.conclusion;
      submission.status = isLate ? 'late' : 'submitted';
      submission.submittedAt = now;
      submission.isSubmittedBeforeDeadline = !isLate;
    }

    // Handle files
    if (req.files) {
      if (req.files.files) {
        submission.files = req.files.files.map(file => ({
          filename: file.filename,
          originalName: file.originalname,
          path: file.path,
          mimetype: file.mimetype,
          size: file.size
        }));
      }
      if (req.files.images) {
        submission.images = req.files.images.map(file => ({
          filename: file.filename,
          originalName: file.originalname,
          path: file.path,
          mimetype: file.mimetype,
          size: file.size
        }));
      }
    }

    // Save AI mark if provided
    if (req.body.aiMark !== undefined) {
      submission.aiMark = req.body.aiMark;
      submission.aiGradedAt = now;
    }

    await submission.save();

    res.status(201).json({
      success: true,
      message: 'Assignment submitted successfully',
      submission: submission
    });

  } catch (error) {
    console.error('Error submitting assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting assignment',
      error: error.message
    });
  }
});

// Get all submissions for a specific assignment - Staff only
router.get('/assignment/:assignmentId', staffAuth, async (req, res) => {
  try {
    const staffId = req.user.id;
    const assignmentId = req.params.assignmentId;
    
    // Verify the assignment belongs to this staff
    const assignment = await Assignment.findOne({ 
      _id: assignmentId,
      staffId: staffId
    });
    
    if (!assignment) {
      return res.status(404).json({ 
        success: false, 
        message: 'Assignment not found or not authorized' 
      });
    }
    
    // Get all submissions for this assignment
    const submissions = await Submission.find({ 
      assignmentId: assignmentId,
      status: { $ne: 'draft' } // Exclude drafts
    }).populate('studentId', 'name firstName lastName email');
    
    res.status(200).json({ 
      success: true, 
      submissions: submissions
    });
    
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching submissions', 
      error: error.message 
    });
  }
});

// Get all submissions for a student - Student only
router.get('/student', auth, async (req, res) => {
  try {
    const studentId = req.user.id;
    
    // Get all submissions for this student with assignment details
    const submissions = await Submission.find({ 
      studentId: studentId
    })
    .populate('assignmentId', 'title dueDate status subject detail jobdesc conclusion')
    .populate('staffId', 'name firstName lastName email')
    .sort({ submittedAt: -1 });
    
    // Format submissions for student view
    const formattedSubmissions = submissions.map(submission => ({
      _id: submission._id,
      assignmentId: submission.assignmentId,
      title: submission.title || submission.assignmentId?.title,
      detail: submission.detail,
      submittedAt: submission.submittedAt,
      status: submission.status,
      aiMark: submission.aiMark,
      staffMark: submission.staffMark,
      remark: submission.remark,
      rating: submission.rating,
      staffName: submission.staffId ? `${submission.staffId.firstName} ${submission.staffId.lastName}` : null,
      files: submission.files?.map(file => ({
        ...file.toObject(),
        url: `/uploads/submissions/${file.filename}`
      })) || [],
      images: submission.images?.map(image => ({
        ...image.toObject(),
        url: `/uploads/submissions/${image.filename}`
      })) || []
    }));
    
    res.status(200).json({ 
      success: true, 
      submissions: formattedSubmissions
    });
    
  } catch (error) {
    console.error('Error fetching student submissions:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching student submissions', 
      error: error.message 
    });
  }
});

// Get all submissions for staff to grade - Staff only
router.get('/staff/all', staffAuth, async (req, res) => {
  try {
    const staffId = req.user.id;
    
    // Get staff's assignments
    const staffAssignments = await Assignment.find({ 
      staffId: staffId,
      status: { $ne: 'deleted' }
    });
    
    const assignmentIds = staffAssignments.map(a => a._id);

    // Get submissions for those assignments
    const submissions = await Submission.find({
      assignmentId: { $in: assignmentIds }
    })
    .populate('assignmentId', 'title subject dueDate detail jobdesc conclusion')
    .populate('studentId', 'name firstName lastName email studentId')
    .populate('staffId', 'name firstName lastName email')
    .sort({ submittedAt: -1 });

    // Format submissions
    const formattedSubmissions = submissions.map(sub => {
      return {
        _id: sub._id,
        assignmentId: sub.assignmentId,
        studentId: sub.studentId,
        studentGrNumber: sub.studentGrNumber,
        studentEmail: sub.studentEmail,
        title: sub.title || sub.assignmentId?.title,
        detail: sub.detail,
        submittedAt: sub.submittedAt,
        status: sub.status,
        aiMark: sub.aiMark,
        staffMark: sub.staffMark,
        remark: sub.remark,
        rating: sub.rating,
        files: sub.files?.map(file => ({
          ...file.toObject(),
          url: `/uploads/submissions/${file.filename}`
        })) || [],
        images: sub.images?.map(image => ({
          ...image.toObject(),
          url: `/uploads/submissions/${image.filename}`
        })) || []
      };
    });

    res.json({ 
      success: true, 
      submissions: formattedSubmissions 
    });

  } catch (error) {
    console.error('Error fetching staff submissions:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching submissions',
      error: error.message 
    });
  }
});

// Update the GET all submissions route
router.get('/all', staffAuth, async (req, res) => {
  try {
    const staffId = req.user.id;
    
    // Get staff's assignments
    const staffAssignments = await Assignment.find({ 
      staffId: staffId,
      status: { $ne: 'deleted' }
    });
    
    const assignmentIds = staffAssignments.map(a => a._id);

    // Get submissions for those assignments
    const submissions = await Submission.find({
      assignmentId: { $in: assignmentIds }
    })
    .populate('assignmentId');

    // Format submissions
    const formattedSubmissions = submissions.map(sub => {
      // Get the actual submission date from the document
      const submissionDate = sub.submittedAt || sub.createdAt;

      return {
        _id: sub._id,
        studentEmail: sub.studentEmail,
        title: sub.assignmentId?.title || sub.title,
        submittedAt: submissionDate, // Store the actual date
        aiMark: sub.aiMark,
        staffMark: sub.staffMark,
        status: sub.status,
        files: sub.files?.map(file => ({
          ...file.toObject(),
          filename: file.filename,
          originalName: file.originalName,
          mimetype: file.mimetype,
          url: `/uploads/submissions/${file.filename}`
        })) || [],
        images: sub.images?.map(image => ({
          ...image.toObject(),
          filename: image.filename,
          originalName: image.originalName,
          mimetype: image.mimetype,
          url: `/uploads/submissions/${image.filename}`
        })) || []
      };
    });

    // Sort by actual submission date, newest first
    const sortedSubmissions = formattedSubmissions.sort((a, b) => {
      return new Date(b.submittedAt) - new Date(a.submittedAt);
    });

    res.json({ 
      success: true, 
      submissions: sortedSubmissions 
    });

  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching submissions',
      error: error.message 
    });
  }
});

// Get specific submission by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    
    // Find the submission
    const submission = await Submission.findById(req.params.id)
      .populate('assignmentId')
      .populate('studentId', 'name firstName lastName email');
    
    if (!submission) {
      return res.status(404).json({ 
        success: false, 
        message: 'Submission not found' 
      });
    }
    
    // Security check - only allow staff who created the assignment or the student who submitted
    if (userRole === 'staff') {
      const assignment = await Assignment.findById(submission.assignmentId);
      if (!assignment || assignment.staffId.toString() !== userId) {
        return res.status(403).json({ 
          success: false, 
          message: 'Not authorized to view this submission' 
        });
      }
    } else if (userRole === 'student' && submission.studentId.toString() !== userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to view this submission' 
      });
    }
    
    res.status(200).json({ 
      success: true, 
      submission: submission
    });
    
  } catch (error) {
    console.error('Error fetching submission:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching submission', 
      error: error.message 
    });
  }
});

// Grade a submission - Staff only
router.put('/:id/grade', staffAuth, async (req, res) => {
  try {
    const staffId = req.user.id;
    const submissionId = req.params.id;
    
    // Find the submission
    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ 
        success: false, 
        message: 'Submission not found' 
      });
    }
    
    // Verify the assignment belongs to this staff
    const assignment = await Assignment.findOne({ 
      _id: submission.assignmentId,
      staffId: staffId
    });
    
    if (!assignment) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to grade this submission' 
      });
    }
    
    // Update the submission with grades
    submission.staffMark = req.body.staffMark;
    submission.remark = req.body.remark || '';
    submission.staffGradedAt = new Date();
    submission.staffId = staffId;
    submission.status = 'graded';
    
    // Calculate rating if not provided (based on mark)
    if (req.body.rating) {
      submission.rating = req.body.rating;
    } else if (req.body.staffMark) {
      const mark = parseFloat(req.body.staffMark);
      if (mark >= 9) submission.rating = 5;
      else if (mark >= 7) submission.rating = 4;
      else if (mark >= 5) submission.rating = 3;
      else if (mark >= 3) submission.rating = 2;
      else submission.rating = 1;
    }
    
    await submission.save();
    
    res.status(200).json({ 
      success: true, 
      message: 'Submission graded successfully',
      submission: submission
    });
    
  } catch (error) {
    console.error('Error grading submission:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error grading submission', 
      error: error.message 
    });
  }
});

// AI Grading endpoint - Student or Staff
router.post('/:id/ai-grade', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const submissionId = req.params.id;
    
    // Find the submission
    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ 
        success: false, 
        message: 'Submission not found' 
      });
    }
    
    // Security check - only allow staff who created the assignment or the student who submitted
    if (req.user.role === 'staff') {
      const assignment = await Assignment.findById(submission.assignmentId);
      if (!assignment || assignment.staffId.toString() !== userId) {
        return res.status(403).json({ 
          success: false, 
          message: 'Not authorized to grade this submission' 
        });
      }
    } else if (req.user.role === 'student' && submission.studentId.toString() !== userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to grade this submission' 
        });
    }
    
    // Get assignment for comparison
    const assignment = await Assignment.findById(submission.assignmentId);
    if (!assignment) {
      return res.status(404).json({ 
        success: false, 
        message: 'Assignment not found' 
      });
    }
    
    // Call AI service to grade the assignment
    // This would typically be an API call to your AI grading service
    // For now, we'll simulate a simple AI grading system
    
    let aiScore = 0;
    
    // Update the AI grading logic
    // Compare submission content with assignment answer key
    const maxScore = 10;
    const minScore = 1; // Ensure minimum score
    const baseScore = Math.max(minScore, 7); // Start with a base score of at least 1
    
    // Content relevance score (0-3 points)
    let contentScore = 0;
    const submissionContent = `${submission.jobdesc} ${submission.detail} ${submission.conclusion}`.toLowerCase();
    const answerKeyContent = `${assignment.answerKey?.jobdesc} ${assignment.answerKey?.detail} ${assignment.answerKey?.conclusion}`.toLowerCase();
    
    // Simple keyword matching
    const answerKeywords = answerKeyContent.split(/\s+/).filter(word => word.length > 4);
    const uniqueKeywords = [...new Set(answerKeywords)];
    
    // Count matches and calculate percentage
    let matchCount = 0;
    uniqueKeywords.forEach(keyword => {
      if (submissionContent.includes(keyword)) {
        matchCount++;
      }
    });
    
    // Calculate content score based on keyword matches
    if (uniqueKeywords.length > 0) {
      const matchPercentage = matchCount / uniqueKeywords.length;
      if (matchPercentage >= 0.7) contentScore = 3;
      else if (matchPercentage >= 0.5) contentScore = 2;
      else if (matchPercentage >= 0.3) contentScore = 1;
    }
    
    // Calculate final AI score with minimum of 1
    aiScore = Math.max(minScore, Math.min(maxScore, baseScore + contentScore));
    
    // Update submission with AI grade
    submission.aiMark = aiScore;
    submission.aiGradedAt = new Date();
    await submission.save();
    
    res.status(200).json({ 
      success: true, 
      message: 'AI grading completed successfully',
      aiScore: aiScore
    });
    
  } catch (error) {
    console.error('Error performing AI grading:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error performing AI grading', 
      error: error.message 
    });
  }
});

// Remove specific file from submission - Student only
router.delete('/:id/file/:fileId', auth, async (req, res) => {
  try {
    const studentId = req.user.id;
    const submissionId = req.params.id;
    const fileId = req.params.fileId;
    
    // Find the submission
    const submission = await Submission.findOne({ 
      _id: submissionId,
      studentId: studentId,
      status: { $in: ['draft', 'submitted'] } // Only allow removing files from drafts or recent submissions
    });
    
    if (!submission) {
      return res.status(404).json({ 
        success: false, 
        message: 'Submission not found or not authorized' 
      });
    }
    
    // Don't allow file removal after grading
    if (submission.staffMark !== undefined) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot remove files after submission has been graded' 
      });
    }
    
    // Remove the file from appropriate array based on type parameter
    const fileType = req.query.type || 'files';
    
    if (!['files', 'images'].includes(fileType)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid file type specified' 
      });
    }
    
    const fileIndex = submission[fileType].findIndex(file => file._id.toString() === fileId);
    
    if (fileIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'File not found' 
      });
    }
    
    // Get the file path to delete
    const filePath = submission[fileType][fileIndex].path;
    
    // Remove file from array
    submission[fileType].splice(fileIndex, 1);
    await submission.save();
    
    // Delete the file from filesystem
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    
    res.status(200).json({ 
      success: true, 
      message: 'File removed successfully'
    });
    
  } catch (error) {
    console.error('Error removing file:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error removing file', 
      error: error.message 
    });
  }
});

module.exports = router;