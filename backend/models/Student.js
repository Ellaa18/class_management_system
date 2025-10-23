const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  studentID: {
    type: String,
    required: true,
    unique: true,
  },
  // Make classID optional
  classID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: false, // <-- change from true to false
  },
  enrollmentDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Student", StudentSchema);
