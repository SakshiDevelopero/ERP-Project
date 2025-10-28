const express = require('express');
const router = express.Router();
const Leave = require('../models/Leave');
const Staff = require('../models/Staff');
const jwt = require('jsonwebtoken');

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Helper function to log approval actions
const logApprovalAction = (leaveId, stage, action, approverInfo, remarks) => {
  console.log(`[LEAVE APPROVAL] ${new Date().toISOString()}`);
  console.log(`Leave ID: ${leaveId}`);
  console.log(`Stage: ${stage}`);
  console.log(`Action: ${action}`);
  console.log(`Approver: ${approverInfo.name} (${approverInfo.role})`);
  console.log(`Remarks: ${remarks || 'None'}`);
  console.log('---');
};

// POST /leaves - Staff submits a leave request
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      staffId,
      staffName,
      department,
      leaveType,
      fromDate,
      toDate,
      reason
    } = req.body;

    // Validate required fields
    if (!staffId) {
      return res.status(400).json({ error: 'staffId is required' });
    }
    if (!staffName) {
      return res.status(400).json({ error: 'staffName is required' });
    }
    if (!department) {
      return res.status(400).json({ error: 'department is required' });
    }
    if (!leaveType) {
      return res.status(400).json({ error: 'leaveType is required' });
    }
    if (!fromDate) {
      return res.status(400).json({ error: 'fromDate is required' });
    }
    if (!toDate) {
      return res.status(400).json({ error: 'toDate is required' });
    }
    if (!reason) {
      return res.status(400).json({ error: 'reason is required' });
    }

    // Get staff role from Staff model
    const staff = await Staff.findOne({ employeeId: staffId });
    const role = staff ? staff.role : 'staff';

    const leave = new Leave({
      staffId,
      staffName,
      role,
      department,
      leaveType,
      fromDate,
      toDate,
      reason,
      status: 'Pending at HOD',
      currentStage: 'hod',
      applicationDate: new Date(),
      approvalHistory: [{
        stage: 'hod',
        action: 'submitted',
        approverId: staffId,
        approverName: staffName,
        approverRole: role,
        remarks: 'Leave application submitted',
        timestamp: new Date()
      }]
    });
    
    await leave.save();
    
    // Log the leave submission
    console.log(`[LEAVE SUBMISSION] ${new Date().toISOString()}`);
    console.log(`Leave ID: ${leave._id}`);
    console.log(`Staff: ${staffName} (${staffId})`);
    console.log(`Department: ${department}`);
    console.log(`Leave Type: ${leaveType}`);
    console.log(`Duration: ${fromDate} to ${toDate}`);
    console.log('---');
    
    res.status(201).json(leave);
  } catch (err) {
    console.error('Error creating leave:', err);
    res.status(400).json({ error: err.message });
  }
});

// GET /leaves - Fetch leaves (optionally filtered)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { currentStage, status, staffId, department } = req.query;
    const filter = {};
    if (currentStage) filter.currentStage = currentStage;
    if (status) filter.status = status;
    if (staffId) filter.staffId = staffId;
    if (department) filter.department = department;
    
    const leaves = await Leave.find(filter).sort({ applicationDate: -1 });
    
    // If role is missing, populate it from Staff model
    const leavesWithRole = await Promise.all(leaves.map(async (leave) => {
      if (!leave.role) {
        const staff = await Staff.findOne({ employeeId: leave.staffId });
        if (staff) {
          leave.role = staff.role;
          await leave.save();
        }
      }
      return leave;
    }));
    
    res.json(leavesWithRole);
  } catch (err) {
    console.error('Error fetching leaves:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /leaves/approvals - Get approval statistics and history
router.get('/approvals', authenticateToken, async (req, res) => {
  try {
    const { department, fromDate, toDate } = req.query;
    const filter = {};
    
    if (department) filter.department = department;
    if (fromDate || toDate) {
      filter.applicationDate = {};
      if (fromDate) filter.applicationDate.$gte = new Date(fromDate);
      if (toDate) filter.applicationDate.$lte = new Date(toDate);
    }
    
    const leaves = await Leave.find(filter).sort({ applicationDate: -1 });
    
    // Calculate approval statistics
    const stats = {
      total: leaves.length,
      pending: leaves.filter(l => l.status.includes('Pending')).length,
      approved: leaves.filter(l => l.status.includes('Approved')).length,
      rejected: leaves.filter(l => l.status.includes('Rejected')).length,
      byDepartment: {},
      byRole: {},
      approvalHistory: []
    };
    
    // Group by department
    leaves.forEach(leave => {
      if (!stats.byDepartment[leave.department]) {
        stats.byDepartment[leave.department] = { total: 0, pending: 0, approved: 0, rejected: 0 };
      }
      stats.byDepartment[leave.department].total++;
      if (leave.status.includes('Pending')) stats.byDepartment[leave.department].pending++;
      else if (leave.status.includes('Approved')) stats.byDepartment[leave.department].approved++;
      else if (leave.status.includes('Rejected')) stats.byDepartment[leave.department].rejected++;
      
      // Group by role
      if (!stats.byRole[leave.role]) {
        stats.byRole[leave.role] = { total: 0, pending: 0, approved: 0, rejected: 0 };
      }
      stats.byRole[leave.role].total++;
      if (leave.status.includes('Pending')) stats.byRole[leave.role].pending++;
      else if (leave.status.includes('Approved')) stats.byRole[leave.role].approved++;
      else if (leave.status.includes('Rejected')) stats.byRole[leave.role].rejected++;
      
      // Collect approval history
      if (leave.approvalHistory && leave.approvalHistory.length > 0) {
        leave.approvalHistory.forEach(approval => {
          stats.approvalHistory.push({
            leaveId: leave._id,
            staffName: leave.staffName,
            staffId: leave.staffId,
            department: leave.department,
            stage: approval.stage,
            action: approval.action,
            approverName: approval.approverName,
            approverRole: approval.approverRole,
            remarks: approval.remarks,
            timestamp: approval.timestamp
          });
        });
      }
    });
    
    // Sort approval history by timestamp
    stats.approvalHistory.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    res.json(stats);
  } catch (err) {
    console.error('Error fetching approval statistics:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /leaves/:id/approval-history - Get approval history for a specific leave
router.get('/:id/approval-history', authenticateToken, async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) {
      return res.status(404).json({ error: 'Leave not found' });
    }
    
    res.json({
      leaveId: leave._id,
      staffName: leave.staffName,
      staffId: leave.staffId,
      department: leave.department,
      currentStatus: leave.status,
      currentStage: leave.currentStage,
      approvalHistory: leave.approvalHistory || [],
      finalApproval: leave.finalApproval
    });
  } catch (err) {
    console.error('Error fetching approval history:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /leaves/department/:department - Get all leaves for a specific department
router.get('/department/:department', authenticateToken, async (req, res) => {
  try {
    const { department } = req.params;
    const leaves = await Leave.find({ department }).sort({ applicationDate: -1 });
    
    // If role is missing, populate it from Staff model
    const leavesWithRole = await Promise.all(leaves.map(async (leave) => {
      if (!leave.role) {
        const staff = await Staff.findOne({ employeeId: leave.staffId });
        if (staff) {
          leave.role = staff.role;
          await leave.save();
        }
      }
      return leave;
    }));
    
    res.json(leavesWithRole);
  } catch (err) {
    console.error('Error fetching department leaves:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /leaves/export - Export leave data to CSV
router.get('/export', authenticateToken, async (req, res) => {
  try {
    const { department, status, fromDate, toDate } = req.query;
    const filter = {};
    
    if (department) filter.department = department;
    if (status) filter.status = status;
    if (fromDate || toDate) {
      filter.applicationDate = {};
      if (fromDate) filter.applicationDate.$gte = new Date(fromDate);
      if (toDate) filter.applicationDate.$lte = new Date(toDate);
    }
    
    const leaves = await Leave.find(filter).sort({ applicationDate: -1 });
    
    // Convert to CSV format
    const csvHeaders = [
      'Application ID',
      'Staff ID',
      'Staff Name',
      'Role',
      'Department',
      'Leave Type',
      'From Date',
      'To Date',
      'Duration (Days)',
      'Reason',
      'Status',
      'Current Stage',
      'Application Date',
      'Remarks',
      'Final Approver',
      'Final Approval Date',
      'Final Approval Remarks'
    ];
    
    const csvData = leaves.map(leave => [
      leave._id,
      leave.staffId,
      leave.staffName,
      leave.role || 'Staff',
      leave.department,
      leave.leaveType,
      new Date(leave.fromDate).toLocaleDateString(),
      new Date(leave.toDate).toLocaleDateString(),
      Math.ceil((new Date(leave.toDate).getTime() - new Date(leave.fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1,
      leave.reason,
      leave.status,
      leave.currentStage,
      new Date(leave.applicationDate).toLocaleDateString(),
      leave.remarks || '',
      leave.finalApproval?.approvedByName || '',
      leave.finalApproval?.approvedAt ? new Date(leave.finalApproval.approvedAt).toLocaleDateString() : '',
      leave.finalApproval?.remarks || ''
    ]);
    
    const csvContent = [csvHeaders, ...csvData]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="leaves_export_${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csvContent);
  } catch (err) {
    console.error('Error exporting leaves:', err);
    res.status(500).json({ error: err.message });
  }
});

// PATCH /leaves/:id/status - Update leave status and stage
router.patch('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { status, currentStage, remarks } = req.body;
    const approverId = req.user.id || req.user.employeeId;
    const approverName = req.user.name || req.user.firstName + ' ' + req.user.lastName;
    const approverRole = req.user.role || 'admin';
    
    const leave = await Leave.findById(req.params.id);
    if (!leave) {
      return res.status(404).json({ error: 'Leave not found' });
    }
    
    // Determine the action based on status change
    let action = 'forwarded';
    if (status.includes('Approved')) action = 'approved';
    else if (status.includes('Rejected')) action = 'rejected';
    
    // Determine the stage
    let stage = 'hod';
    if (currentStage === 'principal' || status.includes('Principal')) stage = 'principal';
    
    // Add to approval history
    const approvalEntry = {
      stage,
      action,
      approverId,
      approverName,
      approverRole,
      remarks,
      timestamp: new Date()
    };
    
    // Update the leave
    const updatedLeave = await Leave.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        currentStage, 
        ...(remarks && { remarks }),
        $push: { approvalHistory: approvalEntry },
        ...(action === 'approved' && currentStage === 'completed' && {
          finalApproval: {
            approvedBy: approverId,
            approvedByName: approverName,
            approvedByRole: approverRole,
            approvedAt: new Date(),
            remarks
          }
        })
      },
      { new: true }
    );
    
    // Enhanced logging for principal approvals
    if (stage === 'principal') {
      console.log(`\n🎯 [PRINCIPAL APPROVAL ACTION] ${new Date().toISOString()}`);
      console.log(`📋 Leave ID: ${req.params.id}`);
      console.log(`👤 Staff: ${leave.staffName} (${leave.staffId})`);
      console.log(`🏢 Department: ${leave.department}`);
      console.log(`📅 Leave Period: ${new Date(leave.fromDate).toLocaleDateString()} - ${new Date(leave.toDate).toLocaleDateString()}`);
      console.log(`🎯 Action: ${action.toUpperCase()}`);
      console.log(`👨‍💼 Approver: ${approverName} (${approverRole})`);
      console.log(`💬 Remarks: ${remarks || 'None'}`);
      console.log(`📊 Final Status: ${status}`);
      console.log(`⏰ Timestamp: ${new Date().toLocaleString()}`);
      console.log('─'.repeat(80));
    }
    
    // Log the approval action
    logApprovalAction(
      req.params.id,
      stage,
      action,
      { name: approverName, role: approverRole },
      remarks
    );
    
    res.json(updatedLeave);
  } catch (err) {
    console.error('Error updating leave status:', err);
    res.status(400).json({ error: err.message });
  }
});

// GET /leaves/principal - Get leaves pending principal approval
router.get('/principal', authenticateToken, async (req, res) => {
  try {
    const leaves = await Leave.find({ 
      currentStage: 'principal',
      status: { $regex: /Pending/, $options: 'i' }
    }).sort({ applicationDate: -1 });
    
    // If role is missing, populate it from Staff model
    const leavesWithRole = await Promise.all(leaves.map(async (leave) => {
      if (!leave.role) {
        const staff = await Staff.findOne({ employeeId: leave.staffId });
        if (staff) {
          leave.role = staff.role;
          await leave.save();
        }
      }
      return leave;
    }));
    
    res.json(leavesWithRole);
  } catch (err) {
    console.error('Error fetching principal leaves:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /leaves/logs/approvals - Get approval logs for monitoring
router.get('/logs/approvals', authenticateToken, async (req, res) => {
  try {
    const { fromDate, toDate, approver, action } = req.query;
    const filter = {};
    
    if (fromDate || toDate) {
      filter['approvalHistory.timestamp'] = {};
      if (fromDate) filter['approvalHistory.timestamp'].$gte = new Date(fromDate);
      if (toDate) filter['approvalHistory.timestamp'].$lte = new Date(toDate);
    }
    
    if (approver) {
      filter['approvalHistory.approverName'] = { $regex: approver, $options: 'i' };
    }
    
    if (action) {
      filter['approvalHistory.action'] = action;
    }
    
    const leaves = await Leave.find(filter)
      .select('staffName staffId department approvalHistory status currentStage')
      .sort({ 'approvalHistory.timestamp': -1 });
    
    const logs = [];
    leaves.forEach(leave => {
      leave.approvalHistory.forEach(approval => {
        if (approval.action !== 'submitted') {
          logs.push({
            leaveId: leave._id,
            staffName: leave.staffName,
            staffId: leave.staffId,
            department: leave.department,
            stage: approval.stage,
            action: approval.action,
            approverName: approval.approverName,
            approverRole: approval.approverRole,
            remarks: approval.remarks,
            timestamp: approval.timestamp,
            currentStatus: leave.status
          });
        }
      });
    });
    
    // Sort by timestamp
    logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    res.json(logs);
  } catch (err) {
    console.error('Error fetching approval logs:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router; 