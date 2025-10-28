const mongoose = require('mongoose');
const connectDB = require('../db');
const Student = require('../models/Student');
require('dotenv').config();
const bcrypt = require('bcrypt');

const createStudentData = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Clear existing student data
    await Student.deleteMany({});
    console.log('Existing student records cleared');
    
    // Hash password for security
    const salt = await bcrypt.genSalt(10);
    const commonPassword = await bcrypt.hash('password', salt);
    
    // Array of student dummy data with ALL fields populated
    const studentData = [
      {
        // Basic identification
        studentId: 'N04112100064',
        name: 'Rahul Sharma',
        firstName: 'Rahul',
        middleName: 'Vikas',
        lastName: 'Sharma',
        email: 'rahul.sharma@met.edu',
        collegeEmail: 'rahul.sharma0064@collegename.edu',
        phone: '9876543301',
        password: commonPassword,
        shortName: 'RS',
        printName: 'RAHUL V. SHARMA',
        description: '2021 batch Computer Engineering student',
        displayOrder: 1,
        status: 'active',
        role: 'student',
        avatar: 'https://randomuser.me/api/portraits/men/20.jpg',
        
        // Admission details
        grNumber: 'N04112100064',
        capRound: '2',
        admissionType: 'CAP',
        applicationId: 'CAP2021765432',
        stateMeritNo: '14567',
        generalMeritNo: '24589',
        admissionDate: new Date('2021-08-12'),
        
        // Personal details
        gender: 'male',
        dateOfBirth: new Date('2002-05-15'),
        birthPlace: 'Mumbai',
        bloodGroup: 'B+',
        nationality: 'Indian',
        domicile: 'Maharashtra',
        
        // Family details
        fathersName: 'Vikas Sharma',
        mothersName: 'Anjali Sharma',
        fatherOccupation: 'Business Owner',
        childNo: '1',
        annualIncome: '850000',
        religion: 'Hindu',
        category: 'Open',
        motherTongue: 'Hindi',
        
        // Contact details
        personalEmail: 'rahul.sharma2002@gmail.com',
        alternatePhone: '8765432109',
        parentPhone: '9876543311',
        emergencyContactName: 'Vikas Sharma',
        emergencyContactPhone: '9876543311',
        
        // Address information
        presentAddress: {
          addressLine1: '123 Student Housing',
          addressLine2: 'Near College Campus',
          city: 'Nashik',
          district: 'Nashik',
          state: 'Maharashtra',
          pincode: '422003'
        },
        permanentAddress: {
          addressLine1: 'Flat 303, Sunrise Apartments',
          addressLine2: 'Andheri West',
          city: 'Mumbai',
          district: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400053',
          sameAsPresentAddress: false
        },
        
        // Academic details
        department: 'Computer Science',
        branch: 'Computer Engineering',
        year: 'Third Year',
        semester: '5',
        division: 'A',
        rollNumber: '042',
        batch: '2021-25',
        yearOfPassing: '2025',
        cgpa: 8.7,
        attendance: 85,
        
        // Previous education
        previousInstituteName: 'St. Xavier\'s High School, Mumbai',
        previousQualification: 'HSC Science',
        previousScore: '89%',
        
        // Document details
        aadharNumber: '2345-6789-0123',
        panNumber: 'BHDPS4321M',
        passportNumber: 'M4567890',
        
        // Banking details
        accountName: 'Rahul Vikas Sharma',
        accountNumber: '12345678901234',
        bankName: 'State Bank of India',
        ifscCode: 'SBIN0001234',
        bankBranch: 'Nashik Main Branch',
        
        // Other details
        hostelRequired: true,
        transportRequired: false,
        scholarshipRequired: false,
        scholarshipType: '',
        isHandicapped: false,
        handicappedCategory: '',
        additionalInfo: 'Part of college coding team',
        
        // System fields
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // Basic identification
        studentId: 'N04112100065',
        name: 'Priya Patel',
        firstName: 'Priya',
        middleName: '',
        lastName: 'Patel',
        email: 'priya.patel@met.edu',
        collegeEmail: 'priya.patel0065@collegename.edu',
        phone: '9876543302',
        password: commonPassword,
        shortName: 'PP',
        printName: 'PRIYA PATEL',
        description: '2022 batch Information Technology student',
        displayOrder: 2,
        status: 'active',
        role: 'student',
        avatar: 'https://randomuser.me/api/portraits/women/20.jpg',
        
        // Admission details
        grNumber: 'N04112100065',
        capRound: '1',
        admissionType: 'CAP',
        applicationId: 'CAP2022876543',
        stateMeritNo: '5678',
        generalMeritNo: '12456',
        admissionDate: new Date('2022-08-05'),
        
        // Personal details
        gender: 'female',
        dateOfBirth: new Date('2003-08-24'),
        birthPlace: 'Ahmedabad',
        bloodGroup: 'A+',
        nationality: 'Indian',
        domicile: 'Gujarat',
        
        // Family details
        fathersName: 'Rajesh Patel',
        mothersName: 'Sunita Patel',
        fatherOccupation: 'Government Officer',
        childNo: '2',
        annualIncome: '1200000',
        religion: 'Hindu',
        category: 'OBC',
        motherTongue: 'Gujarati',
        
        // Contact details
        personalEmail: 'priya.patel2003@gmail.com',
        alternatePhone: '7890123456',
        parentPhone: '9876543312',
        emergencyContactName: 'Rajesh Patel',
        emergencyContactPhone: '9876543312',
        
        // Address information
        presentAddress: {
          addressLine1: '456 Student Apartment',
          addressLine2: 'College Road',
          city: 'Nashik',
          district: 'Nashik',
          state: 'Maharashtra',
          pincode: '422003'
        },
        permanentAddress: {
          addressLine1: '23 Gokul Society',
          addressLine2: 'Satellite Area',
          city: 'Ahmedabad',
          district: 'Ahmedabad',
          state: 'Gujarat',
          pincode: '380015',
          sameAsPresentAddress: false
        },
        
        // Academic details
        department: 'Information Technology',
        branch: 'Information Technology',
        year: 'Second Year',
        semester: '3',
        division: 'B',
        rollNumber: '034',
        batch: '2022-26',
        yearOfPassing: '2026',
        cgpa: 9.2,
        attendance: 92,
        
        // Previous education
        previousInstituteName: 'Delhi Public School, Ahmedabad',
        previousQualification: 'HSC Science',
        previousScore: '94%',
        
        // Document details
        aadharNumber: '3456-7890-1234',
        panNumber: 'APDPP5678N',
        passportNumber: 'P5678901',
        
        // Banking details
        accountName: 'Priya Rajesh Patel',
        accountNumber: '23456789012345',
        bankName: 'HDFC Bank',
        ifscCode: 'HDFC0002345',
        bankBranch: 'Nashik City Branch',
        
        // Other details
        hostelRequired: true,
        transportRequired: false,
        scholarshipRequired: true,
        scholarshipType: 'Merit-based',
        isHandicapped: false,
        handicappedCategory: '',
        additionalInfo: 'Class representative, member of cultural committee',
        
        // System fields
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // Basic identification
        studentId: 'N04112100066',
        name: 'Mohammed Ali Khan',
        firstName: 'Mohammed',
        middleName: 'Ali',
        lastName: 'Khan',
        email: 'mohammed.khan@met.edu',
        collegeEmail: 'mohammed.khan0066@collegename.edu',
        phone: '9876543303',
        password: commonPassword,
        shortName: 'MK',
        printName: 'MOHAMMED A. KHAN',
        description: '2020 batch Electronics student',
        displayOrder: 3,
        status: 'active',
        role: 'student',
        avatar: 'https://randomuser.me/api/portraits/men/21.jpg',
        
        // Admission details
        grNumber: 'N04112100066',
        capRound: '3',
        admissionType: 'CAP',
        applicationId: 'CAP2020654321',
        stateMeritNo: '23456',
        generalMeritNo: '34567',
        admissionDate: new Date('2020-08-20'),
        
        // Personal details
        gender: 'male',
        dateOfBirth: new Date('2001-02-10'),
        birthPlace: 'Hyderabad',
        bloodGroup: 'O+',
        nationality: 'Indian',
        domicile: 'Telangana',
        
        // Family details
        fathersName: 'Imran Khan',
        mothersName: 'Fatima Khan',
        fatherOccupation: 'Doctor',
        childNo: '3',
        annualIncome: '1800000',
        religion: 'Islam',
        category: 'General',
        motherTongue: 'Urdu',
        
        // Contact details
        personalEmail: 'mohammed.khan2001@gmail.com',
        alternatePhone: '8901234567',
        parentPhone: '9876543313',
        emergencyContactName: 'Imran Khan',
        emergencyContactPhone: '9876543313',
        
        // Address information
        presentAddress: {
          addressLine1: '789 Student Hostel',
          addressLine2: 'MET Campus',
          city: 'Nashik',
          district: 'Nashik',
          state: 'Maharashtra',
          pincode: '422003'
        },
        permanentAddress: {
          addressLine1: '45 Jubilee Hills',
          addressLine2: 'Road No. 5',
          city: 'Hyderabad',
          district: 'Hyderabad',
          state: 'Telangana',
          pincode: '500033',
          sameAsPresentAddress: false
        },
        
        // Academic details
        department: 'Electronics',
        branch: 'Electronics and Telecom',
        year: 'Final Year',
        semester: '7',
        division: 'A',
        rollNumber: '021',
        batch: '2020-24',
        yearOfPassing: '2024',
        cgpa: 8.4,
        attendance: 78,
        
        // Previous education
        previousInstituteName: 'Narayana Junior College, Hyderabad',
        previousQualification: 'HSC Science',
        previousScore: '88%',
        
        // Document details
        aadharNumber: '4567-8901-2345',
        panNumber: 'DXFPK7890P',
        passportNumber: 'K6789012',
        
        // Banking details
        accountName: 'Mohammed Ali Khan',
        accountNumber: '34567890123456',
        bankName: 'ICICI Bank',
        ifscCode: 'ICIC0003456',
        bankBranch: 'Nashik Branch',
        
        // Other details
        hostelRequired: true,
        transportRequired: false,
        scholarshipRequired: false,
        scholarshipType: '',
        isHandicapped: false,
        handicappedCategory: '',
        additionalInfo: 'Student coordinator for technical fest',
        
        // System fields
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // Basic identification
        studentId: 'N04112100067',
        name: 'Ananya Deshmukh',
        firstName: 'Ananya',
        middleName: 'Suresh',
        lastName: 'Deshmukh',
        email: 'ananya.deshmukh@met.edu',
        collegeEmail: 'ananya.deshmukh0067@collegename.edu',
        phone: '9876543304',
        password: commonPassword,
        shortName: 'AD',
        printName: 'ANANYA S. DESHMUKH',
        description: '2022 batch Mechanical Engineering student',
        displayOrder: 4,
        status: 'active',
        role: 'student',
        avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
        
        // Admission details
        grNumber: 'N04112100067',
        capRound: '2',
        admissionType: 'Institute Level',
        applicationId: 'INS2022123456',
        stateMeritNo: '',
        generalMeritNo: '',
        admissionDate: new Date('2022-08-10'),
        
        // Personal details
        gender: 'female',
        dateOfBirth: new Date('2003-11-18'),
        birthPlace: 'Pune',
        bloodGroup: 'AB+',
        nationality: 'Indian',
        domicile: 'Maharashtra',
        
        // Family details
        fathersName: 'Suresh Deshmukh',
        mothersName: 'Meena Deshmukh',
        fatherOccupation: 'Engineer',
        childNo: '1',
        annualIncome: '1400000',
        religion: 'Hindu',
        category: 'SC',
        motherTongue: 'Marathi',
        
        // Contact details
        personalEmail: 'ananya.deshmukh2003@gmail.com',
        alternatePhone: '7654321098',
        parentPhone: '9876543314',
        emergencyContactName: 'Meena Deshmukh',
        emergencyContactPhone: '9876543315',
        
        // Address information
        presentAddress: {
          addressLine1: '203 Girls Hostel',
          addressLine2: 'MET Campus',
          city: 'Nashik',
          district: 'Nashik',
          state: 'Maharashtra',
          pincode: '422003'
        },
        permanentAddress: {
          addressLine1: 'Flat 502, Sunshine Heights',
          addressLine2: 'Kothrud',
          city: 'Pune',
          district: 'Pune',
          state: 'Maharashtra',
          pincode: '411038',
          sameAsPresentAddress: false
        },
        
        // Academic details
        department: 'Mechanical Engineering',
        branch: 'Mechanical Engineering',
        year: 'Second Year',
        semester: '3',
        division: 'A',
        rollNumber: '015',
        batch: '2022-26',
        yearOfPassing: '2026',
        cgpa: 8.6,
        attendance: 90,
        
        // Previous education
        previousInstituteName: 'Fergusson College, Pune',
        previousQualification: 'HSC Science',
        previousScore: '91%',
        
        // Document details
        aadharNumber: '5678-9012-3456',
        panNumber: 'CRTPD6789Q',
        passportNumber: 'D7890123',
        
        // Banking details
        accountName: 'Ananya Suresh Deshmukh',
        accountNumber: '45678901234567',
        bankName: 'Bank of Maharashtra',
        ifscCode: 'MAHB0004567',
        bankBranch: 'Nashik Main Branch',
        
        // Other details
        hostelRequired: true,
        transportRequired: false,
        scholarshipRequired: true,
        scholarshipType: 'SC Scholarship',
        isHandicapped: false,
        handicappedCategory: '',
        additionalInfo: 'Member of robotics club, sports representative',
        
        // System fields
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    // Insert all student records
    await Student.insertMany(studentData);
    
    console.log(`Successfully added ${studentData.length} student records with complete information`);
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error seeding student data:', error);
    process.exit(1);
  }
};

createStudentData();