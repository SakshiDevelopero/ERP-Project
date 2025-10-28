const mongoose = require('mongoose');
const connectDB = require('../db');
const Admin = require('../models/Admin');
require('dotenv').config();
const bcrypt = require('bcrypt');

const createAdminData = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Clear existing admin data
    await Admin.deleteMany({});
    console.log('Existing admin records cleared');
    
    // Hash password for security
    const salt = await bcrypt.genSalt(10);
    const commonPassword = await bcrypt.hash('password', salt);
    
    // Array of admin dummy data with complete information
    const adminData = [
      {
        // Admin 1 - Super Admin
        adminId: 'ADMIN001',
        name: 'Tejas Kahinath Aher',
        email: 'admin@met.edu',
        phone: '9876543200',
        password: commonPassword,
        avatar: 'https://randomuser.me/api/portraits/men/10.jpg',
        role: 'admin',
        
        // Personal details
        firstName: 'Tejas',
        middleName: 'Kahinath',
        lastName: 'Aher',
        // fullName: 'Tejas Kahinath Aher',
        // get fullName() {
        //   return `${this.firstName} ${this.middleName} ${this.lastName}`;
        // },
        // get name() {
        //   return `${this.firstName} ${this.middleName} ${this.lastName}`;
        // },
        gender: 'male',
        dateOfBirth: new Date('1985-05-15'),
        // dob: new Date('1985-05-15'),
        birthPlace: 'Nashik',
        nationality: 'Indian',
        aadharNumber: '1234-5678-9012',
        maritalStatus: 'Single',
        bloodGroup: 'AB+',
        religion: 'Hindu',
        category: 'OBC',
        caste: 'Maratha',
        motherTongue: 'Marathi',
        // isPhysicallyChallenged: false,
        languages: 'marathi,hindi,english',
        panNumber: 'ABCDE1234F',
        passportNumber: 'A1234567',
        drivingLicense: 'DL1234567890',
        voterID: 'ABC1234567',
        
        // ADD THESE MISSING FIELDS
        domicile: 'Maharashtra',
        noOfChild: '2',
        yourNo: '1',
        annualFamilyIncome: '1500000',
        guardianName: 'Kahinath Aher',
        guardianRelation: 'father',
        
        // Family details
        fatherName: 'Kahinath Aher',
        motherName: 'Sunita Aher',
        fatherOccupation: 'Teacher',
        spouseName: 'Priya Aher',
        spouseRelation: 'wife',
        
        // Vehicle information
        vehicleOwnerName: 'Tejas Kahinath Aher',
        vehicleType: '4 wheeler',
        vehicleBrandModel: 'Honda City',
        vehicleRegistrationNumber: 'MH15AB1234',
        vehicleColor: 'White',
        vehicleParkingLocation: 'College Parking Area A',
        
        // Academic/Employment details
        designation: 'Super Admin',
        department: 'Bachelor of Technology',
        institute: 'Institute of Technology, Polytechnic',
        branch: 'Computer Science and Design',
        employeeType: 'Hostel',
        experience: '8',
        
        // ADD THESE MISSING EMPLOYMENT FIELDS
        joiningDate: new Date('2020-08-15'),
        workLocation: 'Main Campus',
        facultyType: 'Administrative',
        
        highestQualification: 'MBA',
        qualificationYear: '2010',
        university: 'Delhi University',
        specialization: 'Database Management & System Administration',
        researchInterests: 'Educational Technology, Database Systems, Cloud Computing',
        reportingManager: 'Dr. Principal',
        roleType: 'administrative',
        
        // ADD THESE MISSING EDUCATION FIELDS
        percentage: '78.5',
        certificate: null,
        
        // Contact details
        personalEmail: 'ahertejas150@gmail.com',
        alternatePhone: '09021844386',
        emergencyContactName: 'Kahinath Aher',
        emergencyContactRelation: 'father',
        emergencyContactPhone: '09021844385',
        emergencyContactEmail: 'kahinath.aher@gmail.com',
        emergencyName2: 'Priya Aher',
        emergencyPhone2: '09021844387',
        emergencyRelation2: 'spouse',
        
        // Address
        presentAddress: {
          line1: 'MET Boys Hostel, Near Lokmanya Hospital',
          line2: 'Flat No 17, Building No 13, Adgaon',
          city: 'Nashik',
          state: 'Maharashtra',
          district: 'Nashik',
          taluka: 'Nashik',
          pincode: '422003',
          country: 'Indian'
        },
        permanentAddress: {
          line1: 'Plot No 45, Aher Nagar',
          line2: 'Behind Government Hospital',
          city: 'Nashik',
          state: 'Maharashtra',
          district: 'Nashik',
          taluka: 'Nashik',
          pincode: '422001',
          country: 'Indian',
          sameAsPresentAddress: false
        },
        
        // Education details
        skills: 'System Administration, Database Management, Network Security, Web Development, Project Management',
        certifications: 'Microsoft Certified Systems Administrator, Oracle Database Administrator, AWS Solutions Architect',
        qualifications: 'MBA in Information Technology (2010), B.Tech in Computer Engineering (2007), Diploma in Computer Science (2004)',
        
        // Experience
        experienceList: [
          {
            postHeld: 'IT Manager',
            instituteFirm: 'Tech Solutions Pvt Ltd',
            fromDate: new Date('2015-06-01'),
            toDate: new Date('2020-07-31'),
            totalExperienceYears: '5.2',
            experienceType: 'Industry',
            areaSpecialization: 'System Administration',
            workDescription: 'Managed IT infrastructure, database systems, and network security for corporate clients'
          },
          {
            postHeld: 'System Administrator',
            instituteFirm: 'ABC Technologies',
            fromDate: new Date('2012-01-15'),
            toDate: new Date('2015-05-30'),
            totalExperienceYears: '3.4',
            experienceType: 'Industry',
            areaSpecialization: 'Network Management',
            workDescription: 'Maintained server infrastructure, implemented backup solutions, and managed user accounts'
          }
        ],
        
        // Banking details
        banking: {
          accountName: 'Tejas Kahinath Aher',
          accountNumber: '12345678901234',
          bankName: 'State Bank of India',
          ifscCode: 'SBIN0001234',
          bankBranch: 'Nashik Main Branch',
          passbookFile: 'tejas_passbook.pdf' // ADD THIS
        },
        
        // Documents
        documents: [],
        
        // Disability support
        isHandicapped: false,
        handicappedCategory: '',
        disabilityDescription: '',
        wheelchairAccess: false,
        signLanguage: false,
        brailleMaterial: false,
        otherAssistance: false,
        otherAssistanceDetails: '',
        
        // System fields
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    // Insert all admin records
    await Admin.insertMany(adminData);
    
    console.log(`Successfully added ${adminData.length} admin records with complete information`);
    console.log('Admin accounts created:');
    adminData.forEach(admin => {
      console.log(`- ${admin.name} (${admin.adminId}) - ${admin.email} - Role: ${admin.designation}`);
    });
    console.log('\nDefault password for all accounts: password');
    
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error seeding admin data:', error);
    process.exit(1);
  }
};

createAdminData();