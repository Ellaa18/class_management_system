const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  class_name: { type: String, required: true },
  teacher_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Class", classSchema);
