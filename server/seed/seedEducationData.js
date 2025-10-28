const mongoose = require('mongoose');
const connectDB = require('../db');
const { 
  Branch, 
  Department, 
  Institute, 
  Subject 
} = require('../models/MasterData');
require('dotenv').config();

// Rest of your seed file...
const seedEducationData = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Branch.deleteMany({});
    await Department.deleteMany({});
    await Institute.deleteMany({});
    await Subject.deleteMany({});
    console.log('Existing education data cleared');
    
    // Branch data
    const branches = [
      {
        fullName: "Computer Science & Engineering",
        shortName: "CSE",
        code: "CSE",
        printName: "Computer Science & Engineering",
        type: "Engineering",
        affiliatedUniversity: "SPPU",
        department: "Engineering",
        totalSubjects: 48,
        totalIntake: 120,
        description: "Computer Science and Engineering branch focuses on computer systems, software development, and related areas.",
        status: "active",
        displayOrder: 1
      },
      {
        fullName: "Information Technology",
        shortName: "IT",
        code: "IT",
        printName: "Information Technology",
        type: "Engineering",
        affiliatedUniversity: "SPPU",
        department: "Engineering",
        totalSubjects: 44,
        totalIntake: 60,
        description: "Information Technology branch focuses on IT infrastructure, software applications, and networking systems.",
        status: "active",
        displayOrder: 2
      },
      {
        fullName: "Artificial Intelligence and Data Science",
        shortName: "AIDS",
        code: "AIDS",
        printName: "AI & Data Science",
        type: "Engineering",
        affiliatedUniversity: "SPPU",
        department: "Engineering",
        totalSubjects: 46,
        totalIntake: 60,
        description: "AI and Data Science branch focuses on machine learning, data analysis, and artificial intelligence applications.",
        status: "active",
        displayOrder: 3
      },
      {
        fullName: "Electronics & Telecommunication Engineering",
        shortName: "ENTC",
        code: "ENTC",
        printName: "Electronics & Telecom",
        type: "Engineering",
        affiliatedUniversity: "SPPU",
        department: "Engineering",
        totalSubjects: 48,
        totalIntake: 60,
        description: "Electronics and Telecommunication Engineering branch focuses on electronic systems and communication technologies.",
        status: "active",
        displayOrder: 4
      },
      {
        fullName: "Mechanical Engineering",
        shortName: "MECH",
        code: "MECH",
        printName: "Mechanical Engg",
        type: "Engineering",
        affiliatedUniversity: "SPPU",
        department: "Engineering",
        totalSubjects: 50,
        totalIntake: 60,
        description: "Mechanical Engineering branch focuses on design, manufacturing, and operation of mechanical systems.",
        status: "active",
        displayOrder: 5
      },
      {
        fullName: "Civil Engineering",
        shortName: "CIVIL",
        code: "CIVIL",
        printName: "Civil Engg",
        type: "Engineering",
        affiliatedUniversity: "SPPU",
        department: "Engineering",
        totalSubjects: 46,
        totalIntake: 60,
        description: "Civil Engineering branch focuses on design, construction, and maintenance of physical infrastructure.",
        status: "active",
        displayOrder: 6
      },
      {
        fullName: "Computer Engineering (Diploma)",
        shortName: "CO",
        code: "CO",
        printName: "Computer Diploma",
        type: "Diploma",
        affiliatedUniversity: "MSBTE",
        department: "Diploma",
        totalSubjects: 30,
        totalIntake: 60,
        description: "Diploma in Computer Engineering offers technical education in computer systems and programming.",
        status: "active",
        displayOrder: 7
      },
      {
        fullName: "Electrical Engineering",
        shortName: "EE",
        code: "EE",
        printName: "Electrical Engg",
        type: "Engineering",
        affiliatedUniversity: "SPPU",
        department: "Engineering",
        totalSubjects: 48,
        totalIntake: 60,
        description: "Electrical Engineering branch focuses on electrical systems, power generation, and distribution.",
        status: "active",
        displayOrder: 8
      }
    ];
    
    // Department data
    const departments = [
      {
        fullName: "Bachelor of Engineering",
        shortName: "BE",
        code: "5151",
        printName: "Bachelor of Engineering",
        type: "Undergraduate",
        affiliatedUniversity: "SPPU",
        totalBranch: 6,
        totalIntake: 540,
        description: "BE Department offering undergraduate engineering programs",
        displayOrder: 1,
        status: "active"
      },
      {
        fullName: "Master of Engineering",
        shortName: "ME",
        code: "5152",
        printName: "Master of Engineering",
        type: "Postgraduate",
        affiliatedUniversity: "SPPU",
        totalBranch: 3,
        totalIntake: 54,
        description: "ME Department offering postgraduate engineering programs",
        displayOrder: 2,
        status: "active"
      },
      {
        fullName: "Bachelor of Technology",
        shortName: "BTECH",
        code: "5153",
        printName: "Bachelor of Technology",
        type: "Undergraduate",
        affiliatedUniversity: "BATU",
        totalBranch: 3,
        totalIntake: 180,
        description: "BTech Department offering undergraduate technology programs",
        displayOrder: 3,
        status: "active"
      },
      {
        fullName: "Diploma in Engineering",
        shortName: "DIP",
        code: "5154",
        printName: "Diploma",
        type: "Diploma",
        affiliatedUniversity: "MSBTE",
        totalBranch: 5,
        totalIntake: 300,
        description: "Diploma Department offering diploma programs in engineering",
        displayOrder: 4,
        status: "active"
      },
      {
        fullName: "Master of Business Administration",
        shortName: "MBA",
        code: "5155",
        printName: "MBA",
        type: "Postgraduate",
        affiliatedUniversity: "SPPU",
        totalBranch: 2,
        totalIntake: 120,
        description: "MBA Department offering postgraduate business management programs",
        displayOrder: 5,
        status: "active"
      }
    ];
    
    // Institute data
    const institutes = [
      {
        fullName: "MET Bhujbal Knowledge City - Institute of Engineering",
        shortName: "IOE",
        printName: "Institute of Engineering",
        type: "College",
        affiliatedUniversity: "SPPU",
        totalDepartment: 2,
        totalBranch: 6,
        description: "Institute offering undergraduate and postgraduate engineering programs",
        displayOrder: 1,
        status: "active"
      },
      {
        fullName: "MET Bhujbal Knowledge City - Institute of Technology, Polytechnic",
        shortName: "IOTP",
        printName: "Institute of Technology, Polytechnic",
        type: "Polytechnic",
        affiliatedUniversity: "MSBTE",
        totalDepartment: 1,
        totalBranch: 5,
        description: "Institute offering diploma programs in engineering",
        displayOrder: 2,
        status: "active"
      },
      {
        fullName: "MET Bhujbal Knowledge City - Institute of Management",
        shortName: "IOM",
        printName: "Institute of Management",
        type: "College",
        affiliatedUniversity: "SPPU",
        totalDepartment: 1,
        totalBranch: 2,
        description: "Institute offering MBA and management-related programs",
        displayOrder: 3,
        status: "active"
      },
      {
        fullName: "MET Bhujbal Knowledge City - Institute of Pharmacy",
        shortName: "IOP",
        printName: "Institute of Pharmacy",
        type: "College",
        affiliatedUniversity: "SPPU",
        totalDepartment: 1,
        totalBranch: 1,
        description: "Institute offering Bachelor of Pharmacy (B.Pharm) program",
        displayOrder: 4,
        status: "active"
      },
      {
        fullName: "MET Bhujbal Knowledge City - School of Architecture",
        shortName: "ARCH",
        printName: "School of Architecture & Interior Design",
        type: "College",
        affiliatedUniversity: "SPPU",
        totalDepartment: 1,
        totalBranch: 1,
        description: "Institute offering B.Arch and Interior Design programs",
        displayOrder: 5,
        status: "active"
      }
    ];
    
    // Subject data
    const subjects = [
      {
        code: "BTCS101",
        fullName: "Engineering Mathematics I",
        shortName: "Math I",
        printName: "Engineering Mathematics I",
        branch: "CSE",
        semester: 1,
        description: "Fundamental mathematical concepts for engineering applications",
        displayOrder: 1,
        status: "active"
      },
      {
        code: "BTCS102",
        fullName: "Engineering Physics",
        shortName: "Physics",
        printName: "Engineering Physics",
        branch: "CSE",
        semester: 1,
        description: "Basic physics concepts relevant to engineering",
        displayOrder: 2,
        status: "active"
      },
      {
        code: "BTCS103",
        fullName: "Programming Fundamentals",
        shortName: "PF",
        printName: "Programming Fundamentals",
        branch: "CSE",
        semester: 1,
        description: "Introduction to programming concepts and algorithms",
        displayOrder: 3,
        status: "active"
      },
      {
        code: "BTCS201",
        fullName: "Data Structures",
        shortName: "DS",
        printName: "Data Structures",
        branch: "CSE",
        semester: 3,
        description: "Study of data organization, manipulation, and storage",
        displayOrder: 4,
        status: "active"
      },
      {
        code: "BTCS202",
        fullName: "Object Oriented Programming",
        shortName: "OOP",
        printName: "Object Oriented Programming",
        branch: "CSE",
        semester: 3,
        description: "Principles and application of object-oriented programming paradigm",
        displayOrder: 5,
        status: "active"
      },
      {
        code: "BTCS301",
        fullName: "Database Management Systems",
        shortName: "DBMS",
        printName: "Database Management Systems",
        branch: "CSE",
        semester: 5,
        description: "Concepts and techniques for database design, implementation, and administration",
        displayOrder: 6,
        status: "active"
      },
      {
        code: "BTCS302",
        fullName: "Computer Networks",
        shortName: "CN",
        printName: "Computer Networks",
        branch: "CSE",
        semester: 5,
        description: "Principles and practices of computer networking",
        displayOrder: 7,
        status: "active"
      },
      {
        code: "BTCS401",
        fullName: "Machine Learning",
        shortName: "ML",
        printName: "Machine Learning",
        branch: "CSE",
        semester: 7,
        description: "Algorithms and statistical models for computer systems to perform tasks",
        displayOrder: 8,
        status: "active"
      },
      {
        code: "BTIT101",
        fullName: "Information Technology Fundamentals",
        shortName: "ITF",
        printName: "IT Fundamentals",
        branch: "IT",
        semester: 1,
        description: "Basic concepts and technologies in information technology",
        displayOrder: 9,
        status: "active"
      },
      {
        code: "BTIT201",
        fullName: "Web Development",
        shortName: "WebDev",
        printName: "Web Development",
        branch: "IT",
        semester: 3,
        description: "Technologies and practices for developing web applications",
        displayOrder: 10,
        status: "active"
      }
    ];

    // Insert all education data
    const savedBranches = await Branch.insertMany(branches);
    const savedDepartments = await Department.insertMany(departments);
    const savedInstitutes = await Institute.insertMany(institutes);
    const savedSubjects = await Subject.insertMany(subjects);
    
    console.log(`Successfully added education data:
      - ${savedBranches.length} branches
      - ${savedDepartments.length} departments
      - ${savedInstitutes.length} institutes
      - ${savedSubjects.length} subjects`
    );
    
    mongoose.connection.close();
    console.log('Database connection closed');
    
  } catch (error) {
    console.error('Error seeding education data:', error);
    process.exit(1);
  }
};

seedEducationData();