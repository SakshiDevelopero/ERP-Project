const mongoose = require('mongoose');
const connectDB = require('../db');
const Staff = require('../models/Staff');
require('dotenv').config();
const bcrypt = require('bcrypt');

const createStaffData = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Clear existing staff data
    await Staff.deleteMany({});
    console.log('Existing staff records cleared');
    
    // Hash password for security
    const salt = await bcrypt.genSalt(10);
    const commonPassword = await bcrypt.hash('password', salt);
    
    // Array of staff dummy data with ALL fields populated
    const staffData = [
      {
        // Basic Info - ALL REQUIRED FIELDS
        employeeId: 'STAFF00001',
        firstName: 'John',
        lastName: 'Smith',
        name: 'John Smith',
        email: 'john.smith@college.edu',
        phone: '9876543210',
        password: commonPassword,
        role: 'staff',  // Regular staff
        gender: 'male',
        dateOfBirth: new Date('1985-03-12'),
        department: 'Computer Science',
        designation: 'Assistant Professor',
        joiningDate: new Date('2020-08-15'), // REQUIRED FIELD ADDED
        
        // Personal Details
        birthPlace: 'Mumbai',
        bloodGroup: 'A+',
        religion: 'Hindu',
        category: 'General',
        maritalStatus: 'Married',
        spouseName: 'Emma Smith',
        nationality: 'Indian',
        languages: 'English,Hindi,Marathi',
        drivingLicense: 'MH12-20080012345',
        voterId: 'ABC1234567',
        
        // Contact Details
        personalEmail: 'johnsmith.personal@gmail.com',
        alternatePhone: '9876543219',
        emergencyContactName: 'Emma Smith',
        emergencyContactPhone: '9876543218',
        emergencyContactRelation: 'Spouse',
        emergencyContactEmail: 'emma.smith@gmail.com',
        
        // Address Information
        presentAddress: {
          addressLine1: '301, Sunshine Apartments',
          addressLine2: 'MG Road',
          city: 'Mumbai',
          district: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          country: 'India'
        },
        permanentAddress: {
          addressLine1: '301, Sunshine Apartments',
          addressLine2: 'MG Road',
          city: 'Mumbai',
          district: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          country: 'India',
          sameAsPresentAddress: true
        },
        
        // Employment Details
        employeeType: 'Full-Time',
        facultyType: 'Regular',
        reportingManager: 'Dr. Priya Patel',
        workLocation: 'Main Campus',
        
        // Education & Qualifications
        highestQualification: 'Ph.D.',
        university: 'MIT University',
        qualificationYear: '2015',
        qualifications: 'Ph.D. in Computer Science (2015)\nM.Tech in Computer Science (2010)\nB.Tech in Computer Engineering (2008)',
        certifications: 'Oracle Certified Professional\nMicrosoft Certified Solutions Expert\nAWS Solutions Architect',
        skills: 'Database Design, Java, Python, Cloud Computing, Machine Learning',
        researchInterests: 'Big Data Analytics, Cloud Databases',
        publications: 'Smith, J. (2018). Modern Database Systems. Journal of Computer Science, 15(2), 45-60.',
        achievements: 'Best Faculty Award 2021\nCorporate Excellence Award 2019',
        
        // Previous Employment
        previousEmployer: 'Tech Solutions Inc.',
        previousDesignation: 'Senior Software Engineer',
        previousExperience: '3 years',
        previousSalary: '950000',
        reasonForLeaving: 'Career growth and opportunity to work in academic environment',
        
        // Documents
        aadharNumber: '1234-5678-9012',
        panNumber: 'ABCDE1234F',
        passportNumber: 'A1234567',
        esiNumber: 'ESI12345678',
        pfNumber: 'PF876543219',
        
        // Banking Details
        accountName: 'John Smith',
        accountNumber: '12345678901234',
        bankName: 'State Bank of India',
        ifscCode: 'SBIN0001234',
        bankBranch: 'Mumbai Main Branch',
        
        // Additional Info
        isPhysicallyChallenged: false,
        physicalChallengeDetails: '',
        additionalInfo: 'Fluent in English, Hindi and Marathi',
        
        status: 'active',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // Coordinator
        employeeId: 'STAFF00002',
        firstName: 'Sakshi',
        lastName: 'Otari',
        name: 'Prof.Sakshi Otari',
        email: 'sakshi.otari@college.edu',
        phone: '9876543211',
        password: commonPassword,
        role: 'coordinator',  // Coordinator role
        gender: 'female',
        dateOfBirth: new Date('1980-11-08'),
        department: 'Computer Science',
        designation: 'Associate Professor',
        joiningDate: new Date('2018-07-10'), // REQUIRED FIELD ADDED
        
        // Personal Details
        birthPlace: 'Ahmedabad',
        bloodGroup: 'B+',
        religion: 'Hindu',
        category: 'General',
        maritalStatus: 'Married',
        spouseName: 'Rahul Patel',
        nationality: 'Indian',
        languages: 'English,Hindi,Gujarati',
        drivingLicense: 'GJ01-20050034567',
        voterId: 'DEF7654321',
        
        // Contact Details
        personalEmail: 'priya.personal@gmail.com',
        alternatePhone: '9876543220',
        emergencyContactName: 'Rahul Patel',
        emergencyContactPhone: '9876543221',
        emergencyContactRelation: 'Spouse',
        emergencyContactEmail: 'rahul.patel@gmail.com',
        
        // Address Information
        presentAddress: {
          addressLine1: '502, Royal Heights',
          addressLine2: 'Civil Lines',
          city: 'Pune',
          district: 'Pune',
          state: 'Maharashtra',
          pincode: '411001',
          country: 'India'
        },
        permanentAddress: {
          addressLine1: '45, Krishna Nagar',
          addressLine2: 'Near Station',
          city: 'Ahmedabad',
          district: 'Ahmedabad',
          state: 'Gujarat',
          pincode: '380001',
          country: 'India',
          sameAsPresentAddress: false
        },
        
        // Employment Details
        employeeType: 'Full-Time',
        facultyType: 'Regular',
        reportingManager: 'Dr. Rajesh Kumar',
        workLocation: 'Main Campus',
        
        // Education & Qualifications
        highestQualification: 'Ph.D.',
        university: 'Stanford University',
        qualificationYear: '2013',
        qualifications: 'Ph.D. in Computer Science (2013)\nM.S. in Computer Science (2008)\nB.Tech in Information Technology (2005)',
        certifications: 'Google Cloud Certified Professional\nMachine Learning Specialist\nAdvanced Deep Learning Certification',
        skills: 'Machine Learning, AI, Deep Learning, Python, TensorFlow, PyTorch, Cloud Computing',
        researchInterests: 'Deep Learning, Natural Language Processing, Computer Vision',
        publications: 'Patel, P. (2020). Advances in Neural Networks. AI Journal, 8(3), 112-128.',
        achievements: 'Outstanding Research Award 2019\nBest Paper Award at IEEE Conference 2018',
        
        // Previous Employment
        previousEmployer: 'Google Research',
        previousDesignation: 'Research Scientist',
        previousExperience: '5 years',
        previousSalary: '1800000',
        reasonForLeaving: 'Wanted to contribute to academic research and teaching',
        
        // Documents
        aadharNumber: '2345-6789-0123',
        panNumber: 'BCDFE2345G',
        passportNumber: 'B2345678',
        esiNumber: 'ESI23456789',
        pfNumber: 'PF765432108',
        
        // Banking Details
        accountName: 'Priya Patel',
        accountNumber: '23456789012345',
        bankName: 'HDFC Bank',
        ifscCode: 'HDFC0002345',
        bankBranch: 'Pune Main Branch',
        
        // Additional Info
        isPhysicallyChallenged: false,
        physicalChallengeDetails: '',
        additionalInfo: 'Published 15 research papers in international journals',
        
        status: 'active',
        avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // HOD
        employeeId: 'STAFF00003',
        firstName: 'Sadhana',
        lastName: 'Pansare',
        name: 'Prof.Sadhana Pansare',
        email: 'sadhana.pansare@college.edu',
        phone: '9876543212',
        password: commonPassword,
        role: 'hod',  // HOD role
        gender: 'female',
        dateOfBirth: new Date('1975-06-15'),
        department: 'Information Technology',
        designation: 'Professor',
        joiningDate: new Date('2015-06-01'), // REQUIRED FIELD ADDED
        
        // Personal Details
        birthPlace: 'Delhi',
        bloodGroup: 'O+',
        religion: 'Hindu',
        category: 'OBC',
        maritalStatus: 'Married',
        spouseName: 'Sunita Kumar',
        nationality: 'Indian',
        languages: 'English,Hindi,Punjabi',
        drivingLicense: 'DL-0720100098765',
        voterId: 'GHI9876543',
        
        // Contact Details
        personalEmail: 'rajesh.personal@gmail.com',
        alternatePhone: '9876543222',
        emergencyContactName: 'Sunita Kumar',
        emergencyContactPhone: '9876543223',
        emergencyContactRelation: 'Spouse',
        emergencyContactEmail: 'sunita.kumar@gmail.com',
        
        // Address Information
        presentAddress: {
          addressLine1: '703, Green Valley Apartments',
          addressLine2: 'Andheri West',
          city: 'Mumbai',
          district: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400053',
          country: 'India'
        },
        permanentAddress: {
          addressLine1: '703, Green Valley Apartments',
          addressLine2: 'Andheri West',
          city: 'Mumbai',
          district: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400053',
          country: 'India',
          sameAsPresentAddress: true
        },
        
        // Employment Details
        employeeType: 'Full-Time',
        facultyType: 'Regular',
        reportingManager: 'Dr. Sarah Khan',
        workLocation: 'Main Campus',
        
        // Education & Qualifications
        highestQualification: 'Ph.D.',
        university: 'IIT Delhi',
        qualificationYear: '2005',
        qualifications: 'Ph.D. in Computer Networks (2005)\nM.Tech in Computer Engineering (2000)\nB.E. in Electronics (1998)',
        certifications: 'Cisco Certified Network Professional (CCNP)\nCisco Certified Design Professional (CCDP)\nCompTIA Network+',
        skills: 'Network Design, Network Security, IoT, Cloud Networking, SDN, NFV',
        researchInterests: 'Network Security, IoT Security, Distributed Systems',
        publications: 'Kumar, R. (2019). Secure IoT Architectures. Journal of Network Security, 12(4), 78-92.',
        achievements: '2 Patents in Network Security\nNetworking Excellence Award 2017',
        
        // Previous Employment
        previousEmployer: 'Cisco Systems',
        previousDesignation: 'Network Engineer',
        previousExperience: '8 years',
        previousSalary: '1600000',
        reasonForLeaving: 'Academic interest and research opportunities',
        
        // Documents
        aadharNumber: '3456-7890-1234',
        panNumber: 'CDEFG3456H',
        passportNumber: 'C3456789',
        esiNumber: 'ESI34567890',
        pfNumber: 'PF654321097',
        
        // Banking Details
        accountName: 'Rajesh Kumar',
        accountNumber: '34567890123456',
        bankName: 'ICICI Bank',
        ifscCode: 'ICIC0003456',
        bankBranch: 'Mumbai Andheri Branch',
        
        // Additional Info
        isPhysicallyChallenged: false,
        physicalChallengeDetails: '',
        additionalInfo: 'Has filed 2 patents in network security domain',
        
        status: 'active',
        avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // TPO
        employeeId: 'STAFF00004',
        firstName: 'Sahil',
        lastName: 'Pardeshi',
        name: 'Prof.Sahil Pardeshi',
        email: 'sahil.pardeshi@college.edu',
        phone: '9876543213',
        password: commonPassword,
        role: 'tpo',  // TPO role
        gender: 'female',
        dateOfBirth: new Date('1988-09-25'),
        department: 'Training & Placement',
        designation: 'TPO Officer',
        joiningDate: new Date('2019-01-15'), // REQUIRED FIELD ADDED
        
        // Personal Details
        birthPlace: 'Hyderabad',
        bloodGroup: 'AB+',
        religion: 'Muslim',
        category: 'General',
        maritalStatus: 'Single',
        spouseName: '',
        nationality: 'Indian',
        languages: 'English,Hindi,Urdu,Telugu',
        drivingLicense: 'AP09-20100054321',
        voterId: 'JKL5432109',
        
        // Contact Details
        personalEmail: 'sarah.personal@gmail.com',
        alternatePhone: '9876543224',
        emergencyContactName: 'Imran Khan',
        emergencyContactPhone: '9876543225',
        emergencyContactRelation: 'Brother',
        emergencyContactEmail: 'imran.khan@gmail.com',
        
        // Address Information
        presentAddress: {
          addressLine1: '201, Skyline Towers',
          addressLine2: 'Bandra East',
          city: 'Mumbai',
          district: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400051',
          country: 'India'
        },
        permanentAddress: {
          addressLine1: '78, Old City',
          addressLine2: 'Near Charminar',
          city: 'Hyderabad',
          district: 'Hyderabad',
          state: 'Telangana',
          pincode: '500002',
          country: 'India',
          sameAsPresentAddress: false
        },
        
        // Employment Details
        employeeType: 'Full-Time',
        facultyType: 'Administrative',
        reportingManager: 'Dr. David Sharma',
        workLocation: 'Main Campus',
        
        // Education & Qualifications
        highestQualification: 'MBA',
        university: 'IIM Ahmedabad',
        qualificationYear: '2016',
        qualifications: 'MBA in HR (2016)\nB.Tech in Computer Science (2010)',
        certifications: 'Certified HR Professional\nCertified Placement Officer\nCareer Counselling Certification',
        skills: 'Corporate Relations, Student Mentoring, Career Counselling, HR Management, Soft Skills Training',
        researchInterests: 'Employability Enhancement, Industry-Academia Interface',
        publications: 'Khan, S. (2022). Bridging the Industry-Academia Gap. HR Journal, 5(2), 35-48.',
        achievements: 'Achieved 98% placement rate for 2023 batch\nBest TPO Award 2022',
        
        // Previous Employment
        previousEmployer: 'TCS',
        previousDesignation: 'HR Manager',
        previousExperience: '4 years',
        previousSalary: '1200000',
        reasonForLeaving: 'Better opportunity in academic environment',
        
        // Documents
        aadharNumber: '4567-8901-2345',
        panNumber: 'DEFGH4567I',
        passportNumber: 'D4567890',
        esiNumber: 'ESI45678901',
        pfNumber: 'PF543210986',
        
        // Banking Details
        accountName: 'Sarah Khan',
        accountNumber: '45678901234567',
        bankName: 'Axis Bank',
        ifscCode: 'UTIB0004567',
        bankBranch: 'Mumbai Bandra Branch',
        
        // Additional Info
        isPhysicallyChallenged: false,
        physicalChallengeDetails: '',
        additionalInfo: 'Fluent in English, Hindi, Urdu and Telugu',
        
        status: 'active',
        avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        // Principal
        employeeId: 'STAFF00005',
        firstName: 'Shreyash',
        lastName: 'Principal',
        name: 'Hon.Principal Shreyash',
        email: 'principal@college.edu',
        phone: '9876543214',
        password: commonPassword,
        role: 'principal',  // Principal role
        gender: 'male',
        dateOfBirth: new Date('1970-01-10'),
        department: 'Administration',
        designation: 'Principal',
        joiningDate: new Date('2010-07-01'), // REQUIRED FIELD ADDED
        
        // Personal Details
        birthPlace: 'Delhi',
        bloodGroup: 'A+',
        religion: 'Hindu',
        category: 'General',
        maritalStatus: 'Married',
        spouseName: 'Geeta Principal',
        nationality: 'Indian',
        languages: 'English,Hindi',
        drivingLicense: 'DL-0120000000001',
        voterId: 'XYZ1234567',
        
        // Contact Details
        personalEmail: 'shreyash.personal@gmail.com',
        alternatePhone: '9876543225',
        emergencyContactName: 'Geeta Principal',
        emergencyContactPhone: '9876543226',
        emergencyContactRelation: 'Spouse',
        emergencyContactEmail: 'geeta.principal@gmail.com',
        
        // Address Information
        presentAddress: {
          addressLine1: '101, Red Fort Apartments',
          addressLine2: 'Rajpath',
          city: 'Delhi',
          district: 'Delhi',
          state: 'Delhi',
          pincode: '110001',
          country: 'India'
        },
        permanentAddress: {
          addressLine1: '101, Red Fort Apartments',
          addressLine2: 'Rajpath',
          city: 'Delhi',
          district: 'Delhi',
          state: 'Delhi',
          pincode: '110001',
          country: 'India',
          sameAsPresentAddress: true
        },
        
        // Employment Details
        employeeType: 'Full-Time',
        facultyType: 'Administrative',
        reportingManager: 'Dr. David Sharma',
        workLocation: 'Main Campus',
        
        // Education & Qualifications
        highestQualification: 'Ph.D.',
        university: 'Harvard University',
        qualificationYear: '2000',
        qualifications: 'Ph.D. in Educational Leadership (2000)\nM.Ed. in Educational Management (1995)\nB.A. in History (1992)',
        certifications: 'Certified Principal (CP)\nSchool Management Certification\nLeadership in Education Certificate',
        skills: 'Strategic Planning, Educational Leadership, School Management, Teacher Training',
        researchInterests: 'Educational Leadership, School Improvement, Teacher Professional Development',
        publications: 'Principal, S. (2019). Effective School Management. Journal of Educational Administration, 57(3), 245-260.',
        achievements: 'National Award for Best Principal 2020\nExcellence in Education Award 2018',
        
        // Previous Employment
        previousEmployer: 'Delhi Public School',
        previousDesignation: 'Vice Principal',
        previousExperience: '10 years',
        previousSalary: '2000000',
        reasonForLeaving: 'Promotion to Principal and to lead the institution',
        
        // Documents
        aadharNumber: '9012-3456-7890',
        panNumber: 'IJKLM9012N',
        passportNumber: 'J9012345',
        esiNumber: 'ESI90123456',
        pfNumber: 'PF098765431',
        
        // Banking Details
        accountName: 'Shreyash Principal',
        accountNumber: '90123456789012',
        bankName: 'State Bank of India',
        ifscCode: 'SBIN0009012',
        bankBranch: 'Delhi Main Branch',
        
        // Additional Info
        isPhysicallyChallenged: false,
        physicalChallengeDetails: '',
        additionalInfo: 'Visionary leader with 20 years of experience in educational administration',
        
        status: 'active',
        avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    // Insert all staff records
    await Staff.insertMany(staffData);
    
    console.log(`Successfully added ${staffData.length} staff records with complete information`);
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error seeding staff data:', error);
    process.exit(1);
  }
};

createStaffData();