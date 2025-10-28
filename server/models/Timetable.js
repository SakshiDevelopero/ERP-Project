const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
  code: String,
  name: String,
  professor: String,
  room: String
}, { _id: false });

const BatchSchema = new mongoose.Schema({
  name: String,
  rollNumbers: String
}, { _id: false });

const TimeSlotSchema = new mongoose.Schema({
  subject: String,
  type: String,
  batch: String,
  room: String
}, { _id: false });

const TimetableSchema = new mongoose.Schema({
  department: String,
  year: String,
  semester: String,
  headerText: {
    title: String,
    subtitle: String,
    department: String,
    timetableInfo: String
  },
  timeSlots: [String],
  timetableData: mongoose.Schema.Types.Mixed, // { MON: [TimeSlot], ... }
  subjects: { type: Map, of: SubjectSchema },
  batchInfo: [BatchSchema],
  lastUpdated: Date
});

module.exports = mongoose.model('Timetable', TimetableSchema);
