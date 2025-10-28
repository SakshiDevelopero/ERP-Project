const mongoose = require('mongoose');
const Leave = require('./models/Leave');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/erp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

console.log('🧪 Testing Principal Approval Functionality...\n');

// Function to create a test leave request
const createTestLeave = async () => {
  try {
    const testLeave = new Leave({
      staffId: 'STAFF00001',
      staffName: 'Test Staff Member',
      role: 'staff',
      department: 'Computer Science',
      leaveType: 'Casual Leave',
      fromDate: new Date('2024-02-15'),
      toDate: new Date('2024-02-17'),
      reason: 'Personal work',
      status: 'Pending at Principal',
      currentStage: 'principal',
      applicationDate: new Date(),
      approvalHistory: [{
        stage: 'hod',
        action: 'forwarded',
        approverId: 'HOD001',
        approverName: 'HOD Test',
        approverRole: 'hod',
        remarks: 'Forwarded to Principal',
        timestamp: new Date()
      }]
    });
    
    await testLeave.save();
    console.log('✅ Test leave created successfully');
    console.log(`📋 Leave ID: ${testLeave._id}`);
    console.log(`👤 Staff: ${testLeave.staffName} (${testLeave.staffId})`);
    console.log(`📊 Status: ${testLeave.status}`);
    console.log(`📅 Stage: ${testLeave.currentStage}`);
    console.log('─'.repeat(50));
    
    return testLeave;
  } catch (error) {
    console.error('❌ Error creating test leave:', error);
    return null;
  }
};

// Function to simulate principal approval
const simulatePrincipalApproval = async (leaveId) => {
  try {
    const updatedLeave = await Leave.findByIdAndUpdate(
      leaveId,
      {
        status: 'Approved by Principal',
        currentStage: 'completed',
        remarks: 'Approved by Principal - Test',
        $push: {
          approvalHistory: {
            stage: 'principal',
            action: 'approved',
            approverId: 'PRINCIPAL001',
            approverName: 'Principal Test',
            approverRole: 'principal',
            remarks: 'Approved by Principal - Test',
            timestamp: new Date()
          }
        },
        finalApproval: {
          approvedBy: 'PRINCIPAL001',
          approvedByName: 'Principal Test',
          approvedByRole: 'principal',
          approvedAt: new Date(),
          remarks: 'Approved by Principal - Test'
        }
      },
      { new: true }
    );
    
    console.log('✅ Principal approval simulated successfully');
    console.log(`📋 Leave ID: ${updatedLeave._id}`);
    console.log(`📊 New Status: ${updatedLeave.status}`);
    console.log(`📅 New Stage: ${updatedLeave.currentStage}`);
    console.log(`👨‍💼 Final Approver: ${updatedLeave.finalApproval.approvedByName}`);
    console.log(`💬 Final Remarks: ${updatedLeave.finalApproval.remarks}`);
    console.log('─'.repeat(50));
    
    return updatedLeave;
  } catch (error) {
    console.error('❌ Error simulating principal approval:', error);
    return null;
  }
};

// Function to display leave details
const displayLeaveDetails = async (leaveId) => {
  try {
    const leave = await Leave.findById(leaveId);
    if (!leave) {
      console.log('❌ Leave not found');
      return;
    }
    
    console.log('📋 Leave Details:');
    console.log('─'.repeat(40));
    console.log(`Leave ID: ${leave._id}`);
    console.log(`Staff: ${leave.staffName} (${leave.staffId})`);
    console.log(`Department: ${leave.department}`);
    console.log(`Leave Type: ${leave.leaveType}`);
    console.log(`From: ${new Date(leave.fromDate).toLocaleDateString()}`);
    console.log(`To: ${new Date(leave.toDate).toLocaleDateString()}`);
    console.log(`Status: ${leave.status}`);
    console.log(`Stage: ${leave.currentStage}`);
    console.log(`Application Date: ${new Date(leave.applicationDate).toLocaleDateString()}`);
    
    if (leave.finalApproval) {
      console.log('\n🎯 Final Approval:');
      console.log(`Approver: ${leave.finalApproval.approvedByName}`);
      console.log(`Role: ${leave.finalApproval.approvedByRole}`);
      console.log(`Date: ${new Date(leave.finalApproval.approvedAt).toLocaleDateString()}`);
      console.log(`Remarks: ${leave.finalApproval.remarks}`);
    }
    
    console.log('\n📜 Approval History:');
    leave.approvalHistory.forEach((approval, index) => {
      console.log(`${index + 1}. ${approval.stage.toUpperCase()} - ${approval.action.toUpperCase()}`);
      console.log(`   Approver: ${approval.approverName} (${approval.approverRole})`);
      console.log(`   Time: ${new Date(approval.timestamp).toLocaleString()}`);
      console.log(`   Remarks: ${approval.remarks || 'None'}`);
    });
    
    console.log('─'.repeat(40));
  } catch (error) {
    console.error('❌ Error displaying leave details:', error);
  }
};

// Main test function
const runTest = async () => {
  console.log('🚀 Starting Principal Approval Test...\n');
  
  // Create test leave
  const testLeave = await createTestLeave();
  if (!testLeave) {
    console.log('❌ Test failed - could not create test leave');
    return;
  }
  
  // Display initial state
  console.log('📋 Initial Leave State:');
  await displayLeaveDetails(testLeave._id);
  
  // Simulate principal approval
  const approvedLeave = await simulatePrincipalApproval(testLeave._id);
  if (!approvedLeave) {
    console.log('❌ Test failed - could not simulate approval');
    return;
  }
  
  // Display final state
  console.log('📋 Final Leave State:');
  await displayLeaveDetails(testLeave._id);
  
  console.log('✅ Principal approval test completed successfully!');
  console.log('🎯 The leave is now approved and stored in MongoDB');
  console.log('📊 You can verify this in your MongoDB database');
  
  // Clean up - remove test leave
  await Leave.findByIdAndDelete(testLeave._id);
  console.log('🧹 Test leave cleaned up');
  
  await mongoose.connection.close();
  console.log('🔚 Test completed');
};

// Run the test
runTest().catch(console.error); 