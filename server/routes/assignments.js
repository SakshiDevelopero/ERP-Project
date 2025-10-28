const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Staff = require('../models/Staff');
const Student = require('../models/Student');
const auth = require('../middleware/auth');
const staffAuth = require('../middleware/staffAuth');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '../uploads');
const assignmentsDir = path.join(uploadsDir, 'assignments');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(assignmentsDir)) {
  fs.mkdirSync(assignmentsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    // Use absolute path and create directory if it doesn't exist
    const dir = path.join(__dirname, '../uploads/assignments');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    // Keep original filename but make it unique
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    const ext = path.extname(file.originalname);
    const filename = `${uniqueSuffix}${ext}`;
    cb(null, filename);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type: ${file.mimetype}`), false);
  }
};

// Define form field types with proper IDs and names
const formFields = {
  basic: [
    { id: 'title', name: 'title', label: 'Title', required: true },
    { id: 'jobdesc', name: 'jobdesc', label: 'Job Description' },
    { id: 'detail', name: 'detail', label: 'Detail' },
    { id: 'conclusion', name: 'conclusion', label: 'Conclusion' },
    { id: 'subject', name: 'subject', label: 'Subject', required: true },
    { id: 'semester', name: 'semester', label: 'Semester', required: true },
    { id: 'dueDate', name: 'dueDate', label: 'Due Date', required: true }
  ],
  answer: [
    { id: 'answerTitle', name: 'answerTitle', label: 'Answer Title' },
    { id: 'answerDesc', name: 'answerDesc', label: 'Answer Description' },
    { id: 'answerDetail', name: 'answerDetail', label: 'Answer Detail' },
    { id: 'answerConclusion', name: 'answerConclusion', label: 'Answer Conclusion' }
  ]
};

const fileFields = [
  { name: 'files', maxCount: 10, id: 'assignment-files', label: 'Assignment Files' },
  { name: 'images', maxCount: 10, id: 'assignment-images', label: 'Assignment Images' },
  { name: 'answerFiles', maxCount: 10, id: 'answer-files', label: 'Answer Files' },
  { name: 'answerImages', maxCount: 10, id: 'answer-images', label: 'Answer Images' }
];

const upload = multer({
  storage,
  fileFilter,
  limits: { 
    fileSize: 10 * 1024 * 1024, // 10MB
    files: 40 // Allow up to 40 files total
  }
});

const assignmentFields = [
  'title', 'jobdesc', 'detail', 'conclusion', 'subject', 
  'semester', 'dueDate', 
  'answerTitle', 'answerDesc', 'answerDetail', 'answerConclusion'
];

// Create new assignment - Staff, HOD, Coordinator, TPO
router.post('/', staffAuth, upload.fields(fileFields), async (req, res) => {
  try {
    const staffId = req.user.id;
    const staff = await Staff.findById(staffId);
    const creatorRole = req.user.role || 'staff';
    const creatorId = staffId;

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: 'Staff not found'
      });
    }

    // Validate required fields
    const missingFields = formFields.basic
      .filter(field => field.required && !req.body[field.name])
      .map(field => field.label);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }

    // Format the date and time
    const dueDate = new Date(req.body.dueDate);
    if (isNaN(dueDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid due date format'
      });
    }

    const assignmentData = {
      staffId,
      staffEmail: staff.email,
      creatorRole,
      creatorId,
      title: req.body.title.trim(),
      jobdesc: req.body.jobdesc?.trim() || '',
      detail: req.body.detail?.trim() || '',
      conclusion: req.body.conclusion?.trim() || '',
      subject: req.body.subject.trim(),
      semester: req.body.semester.trim(),
      dueDate: dueDate,
      status: 'active',
      createdAt: new Date(),
      answerKey: {
        title: req.body.answerTitle?.trim() || '',
        jobdesc: req.body.answerDesc?.trim() || '',
        detail: req.body.answerDetail?.trim() || '',
        conclusion: req.body.answerConclusion?.trim() || ''
      },
      files: [],
      images: [],
      answerFiles: [],
      answerImages: []
    };

    // Handle file uploads with proper error handling
    if (req.files) {
      Object.keys(req.files).forEach(fieldName => {
        const files = req.files[fieldName];
        if (!files) return;

        files.forEach(file => {
          const fileData = {
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            mimetype: file.mimetype,
            size: file.size
          };

          switch(fieldName) {
            case 'files':
              assignmentData.files.push(fileData);
              break;
            case 'images':
              assignmentData.images.push(fileData);
              break;
            case 'answerFiles':
              assignmentData.answerFiles.push(fileData);
              break;
            case 'answerImages':
              assignmentData.answerImages.push(fileData);
              break;
          }
        });
      });
    }

    const assignment = new Assignment(assignmentData);
    await assignment.save();

    res.status(201).json({
      success: true,
      message: 'Assignment created successfully',
      assignment: assignment
    });

  } catch (error) {
    console.error('Error creating assignment:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error creating assignment'
    });
  }
});

// Get all assignments - For staff, hod, coordinator, tpo (by creatorId)
router.get('/staff', staffAuth, async (req, res) => {
  try {
    const creatorId = req.user.id;
    const creatorRole = req.user.role || 'staff';
    const assignments = await Assignment.find({
      creatorId: creatorId,
      creatorRole: creatorRole,
      status: { $ne: 'deleted' }
    })
    .populate('staffId', 'name firstName lastName email')
    .sort({ createdAt: -1 });

    // Format assignments for staff view
    const formattedAssignments = assignments.map(assignment => ({
      _id: assignment._id,
      title: assignment.title,
      subject: assignment.subject,
      detail: assignment.detail,
      jobdesc: assignment.jobdesc,
      conclusion: assignment.conclusion,
      dueDate: assignment.dueDate,
      status: assignment.status,
      createdAt: assignment.createdAt,
      files: assignment.files?.map(file => ({
        ...file.toObject(),
        url: `/uploads/assignments/${file.filename}`
      })) || [],
      images: assignment.images?.map(image => ({
        ...image.toObject(),
        url: `/uploads/assignments/${image.filename}`
      })) || [],
      answerKey: assignment.answerKey,
      answerFiles: assignment.answerFiles?.map(file => ({
        ...file.toObject(),
        url: `/uploads/assignments/${file.filename}`
      })) || [],
      answerImages: assignment.answerImages?.map(image => ({
        ...image.toObject(),
        url: `/uploads/assignments/${image.filename}`
      })) || []
    }));

    res.status(200).json({
      success: true,
      assignments: formattedAssignments
    });
  } catch (error) {
    console.error('Error fetching assignments:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching assignments',
      error: error.message
    });
  }
});

// Get all assignments - For students
router.get('/student', auth, async (req, res) => {
  try {
    // Get all active assignments with staff information
    const assignments = await Assignment.find({
      status: 'active'
    })
    .populate('staffId', 'name firstName lastName email')
    .sort({ dueDate: 1 });

    // Format assignments for student view
    const formattedAssignments = assignments.map(assignment => ({
      _id: assignment._id,
      title: assignment.title,
      subject: assignment.subject,
      detail: assignment.detail,
      jobdesc: assignment.jobdesc,
      conclusion: assignment.conclusion,
      dueDate: assignment.dueDate,
      status: assignment.status,
      staffName: assignment.staffId ? `${assignment.staffId.firstName} ${assignment.staffId.lastName}` : 'Unknown Staff',
      files: assignment.files?.map(file => ({
        ...file.toObject(),
        url: `/uploads/assignments/${file.filename}`
      })) || [],
      images: assignment.images?.map(image => ({
        ...image.toObject(),
        url: `/uploads/assignments/${image.filename}`
      })) || []
    }));

    res.status(200).json({
      success: true,
      assignments: formattedAssignments
    });

  } catch (error) {
    console.error('Error fetching assignments:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching assignments',
      error: error.message
    });
  }
});

// Get specific assignment by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found'
      });
    }

    res.status(200).json({
      success: true,
      assignment: assignment
    });
  } catch (error) {
    console.error('Error fetching assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching assignment',
      error: error.message
    });
  }
});

// Update assignment - Staff only
router.put('/:id', staffAuth, upload.fields(fileFields), async (req, res) => {
  try {
    const staffId = req.user.id;

    // Find the assignment
    const assignment = await Assignment.findOne({
      _id: req.params.id,
      staffId: staffId
    });

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found or not authorized'
      });
    }

    // Update fields
    if (req.body.title) assignment.title = req.body.title;
    if (req.body.description) assignment.description = req.body.description;
    if (req.body.jobdesc !== undefined) assignment.jobdesc = req.body.jobdesc;
    if (req.body.detail !== undefined) assignment.detail = req.body.detail;
    if (req.body.conclusion !== undefined) assignment.conclusion = req.body.conclusion;
    if (req.body.subject) assignment.subject = req.body.subject;
    if (req.body.semester) assignment.semester = req.body.semester;
    if (req.body.status) assignment.status = req.body.status;

    // Update due date if provided
    if (req.body.dueDate) {
      assignment.dueDate = new Date(req.body.dueDate);
    } else if (req.body.date) {
      const date = req.body.date || '';
      const time = req.body.time || '23:59';
      const ampm = req.body.ampm || 'PM';

      assignment.dueDate = new Date(`${date} ${time} ${ampm}`);
    }

    // Update answer key
    if (req.body.answerTitle !== undefined ||
      req.body.answerDesc !== undefined ||
      req.body.answerDetail !== undefined ||
      req.body.answerConclusion !== undefined) {

      assignment.answerKey = {
        title: req.body.answerTitle || assignment.answerKey?.title || '',
        jobdesc: req.body.answerDesc || assignment.answerKey?.jobdesc || '',
        detail: req.body.answerDetail || assignment.answerKey?.detail || '',
        conclusion: req.body.answerConclusion || assignment.answerKey?.conclusion || ''
      };
    }

    // Process uploaded files (would add any new files to the existing arrays)
    if (req.files) {
      // Process regular files
      if (req.files.files && req.files.files.length > 0) {
        req.files.files.forEach(file => {
          assignment.files.push({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            mimetype: file.mimetype,
            size: file.size
          });
        });
      }

      // Process images
      if (req.files.images && req.files.images.length > 0) {
        req.files.images.forEach(file => {
          assignment.images.push({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            mimetype: file.mimetype,
            size: file.size
          });
        });
      }

      // Process answer files
      if (req.files.answerFiles && req.files.answerFiles.length > 0) {
        req.files.answerFiles.forEach(file => {
          assignment.answerFiles.push({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            mimetype: file.mimetype,
            size: file.size
          });
        });
      }

      // Process answer images
      if (req.files.answerImages && req.files.answerImages.length > 0) {
        req.files.answerImages.forEach(file => {
          assignment.answerImages.push({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            mimetype: file.mimetype,
            size: file.size
          });
        });
      }
    }

    await assignment.save();

    res.status(200).json({
      success: true,
      message: 'Assignment updated successfully',
      assignment: assignment
    });

  } catch (error) {
    console.error('Error updating assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating assignment',
      error: error.message
    });
  }
});

// Delete assignment - Staff only (soft delete)
router.delete('/:id', staffAuth, async (req, res) => {
  try {
    const staffId = req.user.id;

    // Find the assignment
    const assignment = await Assignment.findOne({
      _id: req.params.id,
      staffId: staffId
    });

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found or not authorized'
      });
    }

    // Soft delete - just change status
    assignment.status = 'deleted';
    await assignment.save();

    res.status(200).json({
      success: true,
      message: 'Assignment deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting assignment',
      error: error.message
    });
  }
});

// Remove specific file from assignment - Staff only
router.delete('/:id/file/:fileId', staffAuth, async (req, res) => {
  try {
    const staffId = req.user.id;
    const assignmentId = req.params.id;
    const fileId = req.params.fileId;

    // Find the assignment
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

    // Remove the file from appropriate array based on type parameter
    const fileType = req.query.type || 'files';

    if (!['files', 'images', 'answerFiles', 'answerImages'].includes(fileType)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid file type specified'
      });
    }

    const fileIndex = assignment[fileType].findIndex(file => file._id.toString() === fileId);

    if (fileIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }

    // Get the file path to delete
    const filePath = assignment[fileType][fileIndex].path;

    // Remove file from array
    assignment[fileType].splice(fileIndex, 1);
    await assignment.save();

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