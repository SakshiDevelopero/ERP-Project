const mongoose = require('mongoose');
const connectDB = require('../db');
const { 
  BloodGroup, 
  Category, 
  City, 
  Gender, 
  MaritalStatus, 
  MotherTongue, 
  Religion,
  State,
  Taluka 
} = require('../models/MasterData');
require('dotenv').config();

const seedMasterData = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Clear existing master data
    await BloodGroup.deleteMany({});
    await Category.deleteMany({});
    await City.deleteMany({});
    await Gender.deleteMany({});
    await MaritalStatus.deleteMany({});
    await MotherTongue.deleteMany({});
    await Religion.deleteMany({});
    await State.deleteMany({});
    await Taluka.deleteMany({});
    console.log('Existing master data cleared');
    
    // Blood Group data
    const bloodGroups = [
      { fullName: "A Positive", shortName: "A+", printName: "A VE+", displayOrder: 1, description: "A Positive Blood Group", status: "active" },
      { fullName: "A Negative", shortName: "A-", printName: "A VE-", displayOrder: 2, description: "A Negative Blood Group", status: "active" },
      { fullName: "B Positive", shortName: "B+", printName: "B VE+", displayOrder: 3, description: "B Positive Blood Group", status: "active" },
      { fullName: "B Negative", shortName: "B-", printName: "B VE-", displayOrder: 4, description: "B Negative Blood Group", status: "active" },
      { fullName: "AB Positive", shortName: "AB+", printName: "AB VE+", displayOrder: 5, description: "AB Positive Blood Group", status: "active" },
      { fullName: "AB Negative", shortName: "AB-", printName: "AB VE-", displayOrder: 6, description: "AB Negative Blood Group", status: "active" },
      { fullName: "O Positive", shortName: "O+", printName: "O VE+", displayOrder: 7, description: "O Positive Blood Group", status: "active" },
      { fullName: "O Negative", shortName: "O-", printName: "O VE-", displayOrder: 8, description: "O Negative Blood Group", status: "active" }
    ];
    
    // Category data
    const categories = [
      { fullName: "General", shortName: "GEN", printName: "GENERAL", displayOrder: 1, description: "General Category", status: "active" },
      { fullName: "Other Backward Class", shortName: "OBC", printName: "OBC", displayOrder: 2, description: "Other Backward Class", status: "active" },
      { fullName: "Scheduled Caste", shortName: "SC", printName: "SC", displayOrder: 3, description: "Scheduled Caste", status: "active" },
      { fullName: "Scheduled Tribe", shortName: "ST", printName: "ST", displayOrder: 4, description: "Scheduled Tribe", status: "active" },
      { fullName: "Economically Weaker Section", shortName: "EWS", printName: "EWS", displayOrder: 5, description: "Economically Weaker Section", status: "active" }
    ];
    
    // Gender data
    const genders = [
      { fullName: "Male", shortName: "M", printName: "MALE", displayOrder: 1, description: "Male Gender", status: "active" },
      { fullName: "Female", shortName: "F", printName: "FEMALE", displayOrder: 2, description: "Female Gender", status: "active" },
      { fullName: "Other", shortName: "O", printName: "OTHER", displayOrder: 3, description: "Other Gender", status: "active" }
    ];
    
    // Marital Status data
    const maritalStatuses = [
      { fullName: "Single", shortName: "S", printName: "SINGLE", displayOrder: 1, description: "Single/Unmarried", status: "active" },
      { fullName: "Married", shortName: "M", printName: "MARRIED", displayOrder: 2, description: "Married", status: "active" },
      { fullName: "Divorced", shortName: "D", printName: "DIVORCED", displayOrder: 3, description: "Divorced", status: "active" },
      { fullName: "Widowed", shortName: "W", printName: "WIDOWED", displayOrder: 4, description: "Widowed", status: "active" }
    ];
    
    // Mother Tongue data
    const motherTongues = [
      { fullName: "Hindi", shortName: "HIN", printName: "HINDI", displayOrder: 1, description: "Hindi Language", status: "active" },
      { fullName: "Marathi", shortName: "MAR", printName: "MARATHI", displayOrder: 2, description: "Marathi Language", status: "active" },
      { fullName: "Gujarati", shortName: "GUJ", printName: "GUJARATI", displayOrder: 3, description: "Gujarati Language", status: "active" },
      { fullName: "Bengali", shortName: "BEN", printName: "BENGALI", displayOrder: 4, description: "Bengali Language", status: "active" },
      { fullName: "Tamil", shortName: "TAM", printName: "TAMIL", displayOrder: 5, description: "Tamil Language", status: "active" },
      { fullName: "Telugu", shortName: "TEL", printName: "TELUGU", displayOrder: 6, description: "Telugu Language", status: "active" },
      { fullName: "Kannada", shortName: "KAN", printName: "KANNADA", displayOrder: 7, description: "Kannada Language", status: "active" },
      { fullName: "Malayalam", shortName: "MAL", printName: "MALAYALAM", displayOrder: 8, description: "Malayalam Language", status: "active" },
      { fullName: "Punjabi", shortName: "PUN", printName: "PUNJABI", displayOrder: 9, description: "Punjabi Language", status: "active" },
      { fullName: "Urdu", shortName: "URD", printName: "URDU", displayOrder: 10, description: "Urdu Language", status: "active" }
    ];
    
    // Religion data
    const religions = [
      { fullName: "Hinduism", shortName: "HIN", printName: "HINDU", displayOrder: 1, description: "Hindu Religion", status: "active" },
      { fullName: "Islam", shortName: "ISL", printName: "MUSLIM", displayOrder: 2, description: "Islamic Religion", status: "active" },
      { fullName: "Christianity", shortName: "CHR", printName: "CHRIST", displayOrder: 3, description: "Christian Religion", status: "active" },
      { fullName: "Buddhism", shortName: "BUD", printName: "BUDDH", displayOrder: 4, description: "Buddhist Religion", status: "active" },
      { fullName: "Jainism", shortName: "JAI", printName: "JAIN", displayOrder: 5, description: "Jain Religion", status: "active" },
      { fullName: "Sikhism", shortName: "SIK", printName: "SIKH", displayOrder: 6, description: "Sikh Religion", status: "active" }
    ];
    
    // State data
    const states = [
      // Existing states
      { fullName: "Maharashtra", shortName: "MH", printName: "MAHARASHTRA", code: "MH", displayOrder: 1, description: "State in India", status: "active" },
      { fullName: "Gujarat", shortName: "GJ", printName: "GUJARAT", code: "GJ", displayOrder: 2, description: "State in India", status: "active" },
      { fullName: "Karnataka", shortName: "KA", printName: "KARNATAKA", code: "KA", displayOrder: 3, description: "State in India", status: "active" },
      { fullName: "Tamil Nadu", shortName: "TN", printName: "TAMIL NADU", code: "TN", displayOrder: 4, description: "State in India", status: "active" },
      { fullName: "Rajasthan", shortName: "RJ", printName: "RAJASTHAN", code: "RJ", displayOrder: 5, description: "State in India", status: "active" },
      
      // Additional states
      { fullName: "Andhra Pradesh", shortName: "AP", printName: "ANDHRA PRADESH", code: "AP", displayOrder: 6, description: "State in India", status: "active" },
      { fullName: "Arunachal Pradesh", shortName: "AR", printName: "ARUNACHAL PRADESH", code: "AR", displayOrder: 7, description: "State in India", status: "active" },
      { fullName: "Assam", shortName: "AS", printName: "ASSAM", code: "AS", displayOrder: 8, description: "State in India", status: "active" },
      { fullName: "Bihar", shortName: "BR", printName: "BIHAR", code: "BR", displayOrder: 9, description: "State in India", status: "active" },
      { fullName: "Chhattisgarh", shortName: "CG", printName: "CHHATTISGARH", code: "CG", displayOrder: 10, description: "State in India", status: "active" },
      { fullName: "Goa", shortName: "GA", printName: "GOA", code: "GA", displayOrder: 11, description: "State in India", status: "active" },
      { fullName: "Haryana", shortName: "HR", printName: "HARYANA", code: "HR", displayOrder: 12, description: "State in India", status: "active" },
      { fullName: "Himachal Pradesh", shortName: "HP", printName: "HIMACHAL PRADESH", code: "HP", displayOrder: 13, description: "State in India", status: "active" },
      { fullName: "Jharkhand", shortName: "JH", printName: "JHARKHAND", code: "JH", displayOrder: 14, description: "State in India", status: "active" },
      { fullName: "Kerala", shortName: "KL", printName: "KERALA", code: "KL", displayOrder: 15, description: "State in India", status: "active" },
      { fullName: "Madhya Pradesh", shortName: "MP", printName: "MADHYA PRADESH", code: "MP", displayOrder: 16, description: "State in India", status: "active" },
      { fullName: "Manipur", shortName: "MN", printName: "MANIPUR", code: "MN", displayOrder: 17, description: "State in India", status: "active" },
      { fullName: "Meghalaya", shortName: "ML", printName: "MEGHALAYA", code: "ML", displayOrder: 18, description: "State in India", status: "active" },
      { fullName: "Mizoram", shortName: "MZ", printName: "MIZORAM", code: "MZ", displayOrder: 19, description: "State in India", status: "active" },
      { fullName: "Nagaland", shortName: "NL", printName: "NAGALAND", code: "NL", displayOrder: 20, description: "State in India", status: "active" },
      { fullName: "Odisha", shortName: "OD", printName: "ODISHA", code: "OD", displayOrder: 21, description: "State in India", status: "active" },
      { fullName: "Punjab", shortName: "PB", printName: "PUNJAB", code: "PB", displayOrder: 22, description: "State in India", status: "active" },
      { fullName: "Sikkim", shortName: "SK", printName: "SIKKIM", code: "SK", displayOrder: 23, description: "State in India", status: "active" },
      { fullName: "Telangana", shortName: "TG", printName: "TELANGANA", code: "TG", displayOrder: 24, description: "State in India", status: "active" },
      { fullName: "Tripura", shortName: "TR", printName: "TRIPURA", code: "TR", displayOrder: 25, description: "State in India", status: "active" },
      { fullName: "Uttarakhand", shortName: "UK", printName: "UTTARAKHAND", code: "UK", displayOrder: 26, description: "State in India", status: "active" },
      { fullName: "Uttar Pradesh", shortName: "UP", printName: "UTTAR PRADESH", code: "UP", displayOrder: 27, description: "State in India", status: "active" },
      { fullName: "West Bengal", shortName: "WB", printName: "WEST BENGAL", code: "WB", displayOrder: 28, description: "State in India", status: "active" },
      
      // Union Territories
      { fullName: "Andaman and Nicobar Islands", shortName: "AN", printName: "ANDAMAN AND NICOBAR ISLANDS", code: "AN", displayOrder: 29, description: "Union Territory of India", status: "active" },
      { fullName: "Chandigarh", shortName: "CH", printName: "CHANDIGARH", code: "CH", displayOrder: 30, description: "Union Territory of India", status: "active" },
      { fullName: "Dadra and Nagar Haveli and Daman and Diu", shortName: "DN", printName: "DADRA AND NAGAR HAVELI AND DAMAN AND DIU", code: "DN", displayOrder: 31, description: "Union Territory of India", status: "active" },
      { fullName: "Delhi", shortName: "DL", printName: "DELHI", code: "DL", displayOrder: 32, description: "Union Territory of India", status: "active" },
      { fullName: "Jammu and Kashmir", shortName: "JK", printName: "JAMMU AND KASHMIR", code: "JK", displayOrder: 33, description: "Union Territory of India", status: "active" },
      { fullName: "Ladakh", shortName: "LA", printName: "LADAKH", code: "LA", displayOrder: 34, description: "Union Territory of India", status: "active" },
      { fullName: "Lakshadweep", shortName: "LD", printName: "LAKSHADWEEP", code: "LD", displayOrder: 35, description: "Union Territory of India", status: "active" },
      { fullName: "Puducherry", shortName: "PY", printName: "PUDUCHERRY", code: "PY", displayOrder: 36, description: "Union Territory of India", status: "active" }
    ];

    // City data
    const cities = [
      { fullName: "Nashik", shortName: "NSK", printName: "NASHIK", code: "MH15", state: "Maharashtra", displayOrder: 1, description: "City in Maharashtra", status: "active" },
      { fullName: "Mumbai", shortName: "MUM", printName: "MUMBAI", code: "MH01", state: "Maharashtra", displayOrder: 2, description: "City in Maharashtra", status: "active" },
      { fullName: "Pune", shortName: "PUN", printName: "PUNE", code: "MH12", state: "Maharashtra", displayOrder: 3, description: "City in Maharashtra", status: "active" },
      { fullName: "Ahmedabad", shortName: "AMD", printName: "AHMEDABAD", code: "GJ01", state: "Gujarat", displayOrder: 4, description: "City in Gujarat", status: "active" },
      { fullName: "Bengaluru", shortName: "BLR", printName: "BENGALURU", code: "KA01", state: "Karnataka", displayOrder: 5, description: "City in Karnataka", status: "active" }
    ];
    
    // Taluka data
    const talukas = [
      // Maharashtra Talukas
      { fullName: "Nashik", shortName: "NSK", printName: "Nashik", code: "4220", type: "Urban", district: "Nashik", state: "Maharashtra", description: "Main taluka of Nashik city", displayOrder: 1, status: "active" },
      { fullName: "Malegaon", shortName: "MLG", printName: "Malegaon", code: "4230", type: "Urban", district: "Nashik", state: "Maharashtra", description: "Major taluka in Nashik district", displayOrder: 2, status: "active" },
      { fullName: "Sinnar", shortName: "SNR", printName: "Sinnar", code: "4221", type: "Rural", district: "Nashik", state: "Maharashtra", description: "Industrial taluka in Nashik district", displayOrder: 3, status: "active" },
      { fullName: "Trimbakeshwar", shortName: "TRB", printName: "Trimbakeshwar", code: "4222", type: "Rural", district: "Nashik", state: "Maharashtra", description: "Sacred taluka in Nashik district", displayOrder: 4, status: "active" },
      { fullName: "Dindori", shortName: "DND", printName: "Dindori", code: "4223", type: "Rural", district: "Nashik", state: "Maharashtra", description: "Agricultural taluka in Nashik district", displayOrder: 5, status: "active" },
      { fullName: "Mulshi", shortName: "MLS", printName: "Mulshi", code: "4110", type: "Rural", district: "Pune", state: "Maharashtra", description: "Taluka in Pune district", displayOrder: 6, status: "active" },
      { fullName: "Haveli", shortName: "HVL", printName: "Haveli", code: "4111", type: "Urban", district: "Pune", state: "Maharashtra", description: "Taluka in Pune district", displayOrder: 7, status: "active" },
      { fullName: "Khed", shortName: "KHD", printName: "Khed", code: "4112", type: "Rural", district: "Pune", state: "Maharashtra", description: "Taluka in Pune district", displayOrder: 8, status: "active" },
      { fullName: "Bandra", shortName: "BDR", printName: "Bandra", code: "4001", type: "Urban", district: "Mumbai Suburban", state: "Maharashtra", description: "Taluka in Mumbai", displayOrder: 9, status: "active" },
      { fullName: "Andheri", shortName: "ADR", printName: "Andheri", code: "4002", type: "Urban", district: "Mumbai Suburban", state: "Maharashtra", description: "Taluka in Mumbai", displayOrder: 10, status: "active" },

      // Gujarat Talukas
      { fullName: "Ahmedabad City", shortName: "AHMD", printName: "Ahmedabad City", code: "3801", type: "Urban", district: "Ahmedabad", state: "Gujarat", description: "Main taluka of Ahmedabad", displayOrder: 11, status: "active" },
      { fullName: "Daskroi", shortName: "DSK", printName: "Daskroi", code: "3802", type: "Rural", district: "Ahmedabad", state: "Gujarat", description: "Taluka in Ahmedabad district", displayOrder: 12, status: "active" },
      { fullName: "Dholka", shortName: "DLK", printName: "Dholka", code: "3803", type: "Rural", district: "Ahmedabad", state: "Gujarat", description: "Taluka in Ahmedabad district", displayOrder: 13, status: "active" },
      { fullName: "Vadodara", shortName: "VDR", printName: "Vadodara", code: "3901", type: "Urban", district: "Vadodara", state: "Gujarat", description: "Main taluka of Vadodara", displayOrder: 14, status: "active" },
      { fullName: "Padra", shortName: "PDR", printName: "Padra", code: "3902", type: "Rural", district: "Vadodara", state: "Gujarat", description: "Taluka in Vadodara district", displayOrder: 15, status: "active" },
      { fullName: "Rajkot", shortName: "RJK", printName: "Rajkot", code: "3601", type: "Urban", district: "Rajkot", state: "Gujarat", description: "Main taluka of Rajkot", displayOrder: 16, status: "active" },
      { fullName: "Gondal", shortName: "GDL", printName: "Gondal", code: "3602", type: "Rural", district: "Rajkot", state: "Gujarat", description: "Taluka in Rajkot district", displayOrder: 17, status: "active" },

      // Karnataka Talukas
      { fullName: "Bengaluru North", shortName: "BLN", printName: "Bengaluru North", code: "5601", type: "Urban", district: "Bengaluru Urban", state: "Karnataka", description: "Taluka in Bengaluru", displayOrder: 18, status: "active" },
      { fullName: "Bengaluru South", shortName: "BLS", printName: "Bengaluru South", code: "5602", type: "Urban", district: "Bengaluru Urban", state: "Karnataka", description: "Taluka in Bengaluru", displayOrder: 19, status: "active" },
      { fullName: "Anekal", shortName: "ANK", printName: "Anekal", code: "5603", type: "Rural", district: "Bengaluru Urban", state: "Karnataka", description: "Taluka in Bengaluru district", displayOrder: 20, status: "active" },
      { fullName: "Mysore", shortName: "MYS", printName: "Mysore", code: "5701", type: "Urban", district: "Mysore", state: "Karnataka", description: "Main taluka of Mysore", displayOrder: 21, status: "active" },
      { fullName: "Hunsur", shortName: "HNS", printName: "Hunsur", code: "5702", type: "Rural", district: "Mysore", state: "Karnataka", description: "Taluka in Mysore district", displayOrder: 22, status: "active" },

      // Tamil Nadu Talukas
      { fullName: "Chennai Central", shortName: "CHC", printName: "Chennai Central", code: "6001", type: "Urban", district: "Chennai", state: "Tamil Nadu", description: "Taluka in Chennai", displayOrder: 23, status: "active" },
      { fullName: "Chennai North", shortName: "CHN", printName: "Chennai North", code: "6002", type: "Urban", district: "Chennai", state: "Tamil Nadu", description: "Taluka in Chennai", displayOrder: 24, status: "active" },
      { fullName: "Coimbatore North", shortName: "CBN", printName: "Coimbatore North", code: "6101", type: "Urban", district: "Coimbatore", state: "Tamil Nadu", description: "Taluka in Coimbatore", displayOrder: 25, status: "active" },
      { fullName: "Coimbatore South", shortName: "CBS", printName: "Coimbatore South", code: "6102", type: "Urban", district: "Coimbatore", state: "Tamil Nadu", description: "Taluka in Coimbatore", displayOrder: 26, status: "active" },
      { fullName: "Madurai North", shortName: "MDN", printName: "Madurai North", code: "6201", type: "Urban", district: "Madurai", state: "Tamil Nadu", description: "Taluka in Madurai", displayOrder: 27, status: "active" },

      // Delhi Talukas
      { fullName: "Connaught Place", shortName: "CNP", printName: "Connaught Place", code: "1101", type: "Urban", district: "New Delhi", state: "Delhi", description: "Taluka in Delhi", displayOrder: 28, status: "active" },
      { fullName: "Karol Bagh", shortName: "KRB", printName: "Karol Bagh", code: "1102", type: "Urban", district: "Central Delhi", state: "Delhi", description: "Taluka in Delhi", displayOrder: 29, status: "active" },
      { fullName: "Darya Ganj", shortName: "DYG", printName: "Darya Ganj", code: "1103", type: "Urban", district: "Central Delhi", state: "Delhi", description: "Taluka in Delhi", displayOrder: 30, status: "active" },
      
      // Rajasthan Talukas
      { fullName: "Jaipur", shortName: "JPR", printName: "Jaipur", code: "3001", type: "Urban", district: "Jaipur", state: "Rajasthan", description: "Main taluka of Jaipur", displayOrder: 31, status: "active" },
      { fullName: "Amber", shortName: "AMB", printName: "Amber", code: "3002", type: "Rural", district: "Jaipur", state: "Rajasthan", description: "Taluka in Jaipur district", displayOrder: 32, status: "active" },
      { fullName: "Jodhpur", shortName: "JDP", printName: "Jodhpur", code: "3101", type: "Urban", district: "Jodhpur", state: "Rajasthan", description: "Main taluka of Jodhpur", displayOrder: 33, status: "active" },

      // Uttar Pradesh Talukas
      { fullName: "Lucknow", shortName: "LKO", printName: "Lucknow", code: "2001", type: "Urban", district: "Lucknow", state: "Uttar Pradesh", description: "Main taluka of Lucknow", displayOrder: 34, status: "active" },
      { fullName: "Sarojini Nagar", shortName: "SRN", printName: "Sarojini Nagar", code: "2002", type: "Rural", district: "Lucknow", state: "Uttar Pradesh", description: "Taluka in Lucknow district", displayOrder: 35, status: "active" },
      { fullName: "Varanasi", shortName: "VRN", printName: "Varanasi", code: "2101", type: "Urban", district: "Varanasi", state: "Uttar Pradesh", description: "Main taluka of Varanasi", displayOrder: 36, status: "active" },

      // Kerala Talukas
      { fullName: "Thiruvananthapuram", shortName: "TVM", printName: "Thiruvananthapuram", code: "6901", type: "Urban", district: "Thiruvananthapuram", state: "Kerala", description: "Main taluka of Thiruvananthapuram", displayOrder: 37, status: "active" },
      { fullName: "Kochi", shortName: "KCH", printName: "Kochi", code: "6902", type: "Urban", district: "Ernakulam", state: "Kerala", description: "Main taluka of Kochi", displayOrder: 38, status: "active" },
      
      // West Bengal Talukas
      { fullName: "Kolkata", shortName: "KOL", printName: "Kolkata", code: "7001", type: "Urban", district: "Kolkata", state: "West Bengal", description: "Main taluka of Kolkata", displayOrder: 39, status: "active" },
      { fullName: "Howrah", shortName: "HWR", printName: "Howrah", code: "7002", type: "Urban", district: "Howrah", state: "West Bengal", description: "Main taluka of Howrah", displayOrder: 40, status: "active" },

      // Punjab Talukas
      { fullName: "Amritsar", shortName: "AMR", printName: "Amritsar", code: "1401", type: "Urban", district: "Amritsar", state: "Punjab", description: "Main taluka of Amritsar", displayOrder: 41, status: "active" },
      { fullName: "Ludhiana", shortName: "LDH", printName: "Ludhiana", code: "1402", type: "Urban", district: "Ludhiana", state: "Punjab", description: "Main taluka of Ludhiana", displayOrder: 42, status: "active" },

      // Telangana Talukas
      { fullName: "Hyderabad", shortName: "HYD", printName: "Hyderabad", code: "5001", type: "Urban", district: "Hyderabad", state: "Telangana", description: "Main taluka of Hyderabad", displayOrder: 43, status: "active" },
      { fullName: "Secunderabad", shortName: "SEC", printName: "Secunderabad", code: "5002", type: "Urban", district: "Hyderabad", state: "Telangana", description: "Taluka in Hyderabad district", displayOrder: 44, status: "active" },

      // Andhra Pradesh Talukas
      { fullName: "Visakhapatnam", shortName: "VSK", printName: "Visakhapatnam", code: "5301", type: "Urban", district: "Visakhapatnam", state: "Andhra Pradesh", description: "Main taluka of Visakhapatnam", displayOrder: 45, status: "active" },
      { fullName: "Vijayawada", shortName: "VJW", printName: "Vijayawada", code: "5302", type: "Urban", district: "Krishna", state: "Andhra Pradesh", description: "Main taluka of Vijayawada", displayOrder: 46, status: "active" },

      // Bihar Talukas
      { fullName: "Patna", shortName: "PAT", printName: "Patna", code: "8001", type: "Urban", district: "Patna", state: "Bihar", description: "Main taluka of Patna", displayOrder: 47, status: "active" },
      { fullName: "Gaya", shortName: "GYA", printName: "Gaya", code: "8002", type: "Urban", district: "Gaya", state: "Bihar", description: "Main taluka of Gaya", displayOrder: 48, status: "active" },

      // Assam Talukas
      { fullName: "Guwahati", shortName: "GHY", printName: "Guwahati", code: "7801", type: "Urban", district: "Kamrup Metropolitan", state: "Assam", description: "Main taluka of Guwahati", displayOrder: 49, status: "active" },
      { fullName: "Jorhat", shortName: "JRT", printName: "Jorhat", code: "7802", type: "Urban", district: "Jorhat", state: "Assam", description: "Main taluka of Jorhat", displayOrder: 50, status: "active" }
    ];

    // Insert all master data
    await BloodGroup.insertMany(bloodGroups);
    await Category.insertMany(categories);
    await City.insertMany(cities);
    await Gender.insertMany(genders);
    await MaritalStatus.insertMany(maritalStatuses);
    await MotherTongue.insertMany(motherTongues);
    await Religion.insertMany(religions);
    await State.insertMany(states);
    await Taluka.insertMany(talukas);
    
    console.log(`Successfully added master data:
      - ${bloodGroups.length} blood groups
      - ${categories.length} categories
      - ${cities.length} cities
      - ${genders.length} genders
      - ${maritalStatuses.length} marital statuses
      - ${motherTongues.length} mother tongues
      - ${religions.length} religions
      - ${states.length} states
      - ${talukas.length} talukas`
    );
    
    mongoose.connection.close();
    console.log('Database connection closed');
    
  } catch (error) {
    console.error('Error seeding master data:', error);
    process.exit(1);
  }
};

seedMasterData();