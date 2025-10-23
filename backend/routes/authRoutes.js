const express = require("express");
const router = express.Router();
const { registerStudent } = require("../controllers/authController");

// POST /api/auth/register-student
router.post("/register-student", registerStudent);

module.exports = router;
