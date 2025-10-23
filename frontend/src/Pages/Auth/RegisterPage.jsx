import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/RegisterPage.css";

// Import Navbar and Footer from your components folder
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

const RegisterPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [studentID, setStudentID] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password, studentID }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.msg || "Registration failed. Try again.");
        return;
      }

      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      setError("Server error. Check backend connection.");
    }
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Registration Form */}
      <div className="register-container">
        <div className="register-box">
          <h2>Student Registration</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Student ID"
              value={studentID}
              onChange={(e) => setStudentID(e.target.value)}
              required
            />
            <button type="submit">Register</button>
          </form>
          {error && <p className="error">{error}</p>}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default RegisterPage;
