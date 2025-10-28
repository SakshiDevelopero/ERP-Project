const mongoose = require('mongoose');

const LeaveSchema = new mongoose.Schema({
  staffId: { type: String, required: true },
  staffName: { type: String, required: true },
  role: { type: String, required: true },
  department: { type: String, required: true },
  leaveType: { type: String, required: true },
  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: [
    'Pending at HOD',
    'Rejected by HOD',
    'Pending at Principal',
    'Rejected by Principal',
    'Approved by Principal'
  ], default: 'Pending at HOD' },
  currentStage: { type: String, enum: ['hod', 'principal', 'completed'], default: 'hod' },
  applicationDate: { type: Date, default: Date.now },
  remarks: { type: String },
  
  // Approval tracking
  approvalHistory: [{
    stage: { type: String, enum: ['hod', 'principal'] },
    action: { type: String, enum: ['approved', 'rejected', 'forwarded', 'submitted'] },
    approverId: { type: String },
    approverName: { type: String },
    approverRole: { type: String },
    remarks: { type: String },
    timestamp: { type: Date, default: Date.now }
  }],
  
  // Final approval details
  finalApproval: {
    approvedBy: { type: String },
    approvedByName: { type: String },
    approvedByRole: { type: String },
    approvedAt: { type: Date },
    remarks: { type: String }
  }
}, { timestamps: true });

module.exports = mongoose.model('Leave', LeaveSchema); 