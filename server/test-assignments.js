const mongoose = require('mongoose');
const connectDB = require('./db');
const Assignment = require('./models/Assignment');
const Submission = require('./models/Submission');
const Staff = require('./models/Staff');
const Student = require('./models/Student');
const { Subject } = require('./models/MasterData');

require('dotenv').config();

const testAssignments = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');

    // Test 1: Check if subjects exist
    console.log('\n=== Testing Subjects ===');
    const subjects = await Subject.find().limit(5);
    console.log(`Found ${subjects.length} subjects`);
    subjects.forEach(subject => {
      console.log(`- ${subject.code}: ${subject.fullName}`);
    });

    // Test 2: Check if staff exist
    console.log('\n=== Testing Staff ===');
    const staff = await Staff.find().limit(3);
    console.log(`Found ${staff.length} staff members`);
    staff.forEach(s => {
      console.log(`- ${s.firstName} ${s.lastName} (${s.email})`);
    });

    // Test 3: Check if students exist
    console.log('\n=== Testing Students ===');
    const students = await Student.find().limit(3);
    console.log(`Found ${students.length} students`);
    students.forEach(s => {
      console.log(`- ${s.firstName} ${s.lastName} (${s.email})`);
    });

    // Test 4: Check assignments
    console.log('\n=== Testing Assignments ===');
    const assignments = await Assignment.find().limit(5);
    console.log(`Found ${assignments.length} assignments`);
    assignments.forEach(assignment => {
      console.log(`- ${assignment.title} (${assignment.subject}) - Due: ${assignment.dueDate}`);
    });

    // Test 5: Check submissions
    console.log('\n=== Testing Submissions ===');
    const submissions = await Submission.find().limit(5);
    console.log(`Found ${submissions.length} submissions`);
    submissions.forEach(submission => {
      console.log(`- ${submission.title} - Status: ${submission.status} - Submitted: ${submission.submittedAt}`);
    });

    console.log('\n=== Test completed successfully ===');
    process.exit(0);

  } catch (error) {
    console.error('Test failed:', error);
    process.exit(1);
  }
};

testAssignments(); 