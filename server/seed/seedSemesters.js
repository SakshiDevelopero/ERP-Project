const mongoose = require('mongoose');
const { Semester } = require('../models/MasterData');
const connectDB = require('../db');
require('dotenv').config();

const seedSemesters = async () => {
  try {
    // Connect to the database
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Clear existing semesters
    await Semester.deleteMany({});
    console.log('Existing semester data cleared');
    
    // Create academic year data
    const currentYear = new Date().getFullYear();
    const academicYear = `${currentYear}-${currentYear+1}`;
    
    // Create semester data
    const semesters = [
      {
        code: "SEM1",
        fullName: "Semester 1",
        shortName: "Sem 1",
        printName: "First Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "First semester of the academic year",
        displayOrder: 1,
        status: "active"
      },
      {
        code: "SEM2",
        fullName: "Semester 2",
        shortName: "Sem 2",
        printName: "Second Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "Second semester of the academic year",
        displayOrder: 2,
        status: "active"
      },
      {
        code: "SEM3",
        fullName: "Semester 3",
        shortName: "Sem 3",
        printName: "Third Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "Third semester of the academic year",
        displayOrder: 3,
        status: "active"
      },
      {
        code: "SEM4",
        fullName: "Semester 4",
        shortName: "Sem 4",
        printName: "Fourth Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "Fourth semester of the academic year",
        displayOrder: 4,
        status: "active"
      },
      {
        code: "SEM5",
        fullName: "Semester 5",
        shortName: "Sem 5",
        printName: "Fifth Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "Fifth semester of the academic year",
        displayOrder: 5,
        status: "active"
      },
      {
        code: "SEM6",
        fullName: "Semester 6",
        shortName: "Sem 6",
        printName: "Sixth Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "Sixth semester of the academic year",
        displayOrder: 6,
        status: "active"
      },
      {
        code: "SEM7",
        fullName: "Semester 7",
        shortName: "Sem 7",
        printName: "Seventh Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "Seventh semester of the academic year",
        displayOrder: 7,
        status: "active"
      },
      {
        code: "SEM8",
        fullName: "Semester 8",
        shortName: "Sem 8",
        printName: "Eighth Semester",
        academicYear: academicYear,
        branch: "All Branches",
        description: "Eighth semester of the academic year",
        displayOrder: 8,
        status: "active"
      }
    ];
    
    // Insert semester data
    const result = await Semester.insertMany(semesters);
    console.log(`Successfully inserted ${result.length} semesters`);
    
    // Close the connection
    mongoose.connection.close();
    console.log('Database connection closed');
    
  } catch (error) {
    console.error('Error seeding semester data:', error);
    process.exit(1);
  }
};

// Run the seed function
seedSemesters();