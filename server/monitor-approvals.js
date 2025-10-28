const mongoose = require('mongoose');
const Leave = require('./models/Leave');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/erp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

console.log('🔍 Leave Approval Monitor Started');
console.log('📊 Monitoring real-time approval actions...\n');

// Function to display approval statistics
const displayApprovalStats = async () => {
  try {
    const stats = await Leave.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    console.log('📈 Current Leave Statistics:');
    console.log('─'.repeat(40));
    stats.forEach(stat => {
      console.log(`${stat._id}: ${stat.count}`);
    });
    console.log('─'.repeat(40));
  } catch (error) {
    console.error('Error fetching stats:', error);
  }
};

// Function to display recent approvals
const displayRecentApprovals = async () => {
  try {
    const recentApprovals = await Leave.find({
      'approvalHistory.action': { $in: ['approved', 'rejected'] }
    })
    .sort({ 'approvalHistory.timestamp': -1 })
    .limit(5);
    
    console.log('\n🕒 Recent Approval Actions:');
    console.log('─'.repeat(80));
    
    recentApprovals.forEach(leave => {
      const latestApproval = leave.approvalHistory[leave.approvalHistory.length - 1];
      if (latestApproval && latestApproval.action !== 'submitted') {
        console.log(`📋 Leave ID: ${leave._id}`);
        console.log(`👤 Staff: ${leave.staffName} (${leave.staffId})`);
        console.log(`🏢 Department: ${leave.department}`);
        console.log(`🎯 Action: ${latestApproval.action.toUpperCase()}`);
        console.log(`👨‍💼 Approver: ${latestApproval.approverName} (${latestApproval.approverRole})`);
        console.log(`⏰ Time: ${new Date(latestApproval.timestamp).toLocaleString()}`);
        console.log('─'.repeat(40));
      }
    });
  } catch (error) {
    console.error('Error fetching recent approvals:', error);
  }
};

// Function to display pending approvals
const displayPendingApprovals = async () => {
  try {
    const pendingLeaves = await Leave.find({
      status: { $regex: /Pending/, $options: 'i' }
    }).sort({ applicationDate: -1 });
    
    console.log('\n⏳ Pending Approvals:');
    console.log('─'.repeat(60));
    
    pendingLeaves.forEach(leave => {
      console.log(`📋 Leave ID: ${leave._id}`);
      console.log(`👤 Staff: ${leave.staffName} (${leave.staffId})`);
      console.log(`🏢 Department: ${leave.department}`);
      console.log(`📅 Period: ${new Date(leave.fromDate).toLocaleDateString()} - ${new Date(leave.toDate).toLocaleDateString()}`);
      console.log(`📊 Status: ${leave.status}`);
      console.log(`📅 Applied: ${new Date(leave.applicationDate).toLocaleDateString()}`);
      console.log('─'.repeat(30));
    });
  } catch (error) {
    console.error('Error fetching pending approvals:', error);
  }
};

// Function to export approval data
const exportApprovalData = async () => {
  try {
    const leaves = await Leave.find({}).sort({ applicationDate: -1 });
    
    const csvData = leaves.map(leave => {
      const latestApproval = leave.approvalHistory[leave.approvalHistory.length - 1];
      return {
        leaveId: leave._id,
        staffId: leave.staffId,
        staffName: leave.staffName,
        department: leave.department,
        leaveType: leave.leaveType,
        fromDate: new Date(leave.fromDate).toLocaleDateString(),
        toDate: new Date(leave.toDate).toLocaleDateString(),
        status: leave.status,
        currentStage: leave.currentStage,
        applicationDate: new Date(leave.applicationDate).toLocaleDateString(),
        finalApprover: leave.finalApproval?.approvedByName || '',
        finalApprovalDate: leave.finalApproval?.approvedAt ? new Date(leave.finalApproval.approvedAt).toLocaleDateString() : '',
        finalRemarks: leave.finalApproval?.remarks || ''
      };
    });
    
    const fs = require('fs');
    const csv = require('csv-writer').createObjectCsvWriter({
      path: `approval_export_${new Date().toISOString().split('T')[0]}.csv`,
      header: [
        { id: 'leaveId', title: 'Leave ID' },
        { id: 'staffId', title: 'Staff ID' },
        { id: 'staffName', title: 'Staff Name' },
        { id: 'department', title: 'Department' },
        { id: 'leaveType', title: 'Leave Type' },
        { id: 'fromDate', title: 'From Date' },
        { id: 'toDate', title: 'To Date' },
        { id: 'status', title: 'Status' },
        { id: 'currentStage', title: 'Current Stage' },
        { id: 'applicationDate', title: 'Application Date' },
        { id: 'finalApprover', title: 'Final Approver' },
        { id: 'finalApprovalDate', title: 'Final Approval Date' },
        { id: 'finalRemarks', title: 'Final Remarks' }
      ]
    });
    
    await csv.writeRecords(csvData);
    console.log(`\n📁 Approval data exported to: approval_export_${new Date().toISOString().split('T')[0]}.csv`);
  } catch (error) {
    console.error('Error exporting data:', error);
  }
};

// Main monitoring function
const startMonitoring = async () => {
  console.log('🚀 Starting Leave Approval Monitor...\n');
  
  // Initial display
  await displayApprovalStats();
  await displayRecentApprovals();
  await displayPendingApprovals();
  
  // Set up change stream for real-time monitoring
  const changeStream = Leave.watch();
  
  changeStream.on('change', async (change) => {
    if (change.operationType === 'update') {
      console.log('\n🔄 Database Change Detected!');
      console.log('─'.repeat(50));
      
      // Get the updated document
      const updatedLeave = await Leave.findById(change.documentKey._id);
      if (updatedLeave) {
        const latestApproval = updatedLeave.approvalHistory[updatedLeave.approvalHistory.length - 1];
        
        if (latestApproval && latestApproval.action !== 'submitted') {
          console.log(`🎯 [REAL-TIME UPDATE] ${new Date().toLocaleString()}`);
          console.log(`📋 Leave ID: ${updatedLeave._id}`);
          console.log(`👤 Staff: ${updatedLeave.staffName} (${updatedLeave.staffId})`);
          console.log(`🏢 Department: ${updatedLeave.department}`);
          console.log(`🎯 Action: ${latestApproval.action.toUpperCase()}`);
          console.log(`👨‍💼 Approver: ${latestApproval.approverName} (${latestApproval.approverRole})`);
          console.log(`📊 New Status: ${updatedLeave.status}`);
          console.log(`💬 Remarks: ${latestApproval.remarks || 'None'}`);
          console.log('─'.repeat(50));
        }
      }
    }
  });
  
  // Periodic updates every 30 seconds
  setInterval(async () => {
    console.log('\n📊 Periodic Update...');
    await displayApprovalStats();
  }, 30000);
  
  // Export data every hour
  setInterval(async () => {
    console.log('\n📁 Auto-exporting approval data...');
    await exportApprovalData();
  }, 3600000);
};

// Handle process termination
process.on('SIGINT', async () => {
  console.log('\n🛑 Stopping Leave Approval Monitor...');
  await mongoose.connection.close();
  process.exit(0);
});

// Start monitoring
startMonitoring().catch(console.error); 