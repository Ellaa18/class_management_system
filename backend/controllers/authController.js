const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Student = require("../models/Student");

exports.registerStudent = async (req, res) => {
  try {
    const { fullName, email, password, studentID } = req.body;

    // Check required fields
    if (!fullName || !email || !password || !studentID) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // Check if email exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "Email already exists" });

    // Check if studentID exists
    const existingStudentID = await Student.findOne({ studentID });
    if (existingStudentID) return res.status(400).json({ msg: "Student ID already exists" });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = new User({ fullName, email, password: hashedPassword, role: "student" });
    await user.save();

    // Create student record WITHOUT classID
    const student = new Student({ userId: user._id, studentID });
    await student.save();

    res.status(201).json({ msg: "Student registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
