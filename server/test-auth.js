const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./db');
const Staff = require('./models/Staff');
const Admin = require('./models/Admin');
const Student = require('./models/Student');

const testAuth = async () => {
  try {
    await connectDB();
    console.log('Testing ID-based authentication...\n');

    // Test Admin by adminId
    const admin = await Admin.findOne({ adminId: 'ADMIN001' });
    if (admin) {
      console.log('✅ Admin found by ID:', admin.name, admin.adminId);
      const isMatch = await bcrypt.compare('password', admin.password);
      console.log('✅ Admin password test:', isMatch ? 'PASS' : 'FAIL');
    } else {
      console.log('❌ Admin not found with ID: ADMIN001');
    }

    // Test Staff with different roles by employeeId
    const staffIds = [
      'STAFF00001',
      'STAFF00002', 
      'STAFF00003',
      'STAFF00004',
      'STAFF00005'
    ];

    for (const employeeId of staffIds) {
      const staff = await Staff.findOne({ employeeId });
      if (staff) {
        console.log(`✅ Staff found by ID: ${staff.name} (${staff.employeeId}) - Role: ${staff.role}`);
        const isMatch = await bcrypt.compare('password', staff.password);
        console.log(`✅ Password test: ${isMatch ? 'PASS' : 'FAIL'}`);
      } else {
        console.log(`❌ Staff not found with ID: ${employeeId}`);
      }
    }

    // Test Student by studentId
    const student = await Student.findOne({ studentId: 'N04112100064' });
    if (student) {
      console.log('✅ Student found by ID:', student.name, student.studentId);
      const isMatch = await bcrypt.compare('password', student.password);
      console.log('✅ Student password test:', isMatch ? 'PASS' : 'FAIL');
    } else {
      console.log('❌ Student not found with ID: N04112100064');
    }

    mongoose.connection.close();
  } catch (error) {
    console.error('Test error:', error);
  }
};

testAuth();