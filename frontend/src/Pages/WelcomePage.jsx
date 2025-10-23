import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "../styles/WelcomePage.css";

const WelcomePage = () => {
  return (
    <div>
      <Navbar />
      <div className="welcome-container">
        <div className="welcome-box">
          <h1>Welcome to Class Management System</h1>
          <p className="subtitle">
            Manage classes, students, teachers, and subjects easily.
          </p>
          <div className="btn-group">
            <Link to="/login">
              <button className="btn-login">Login</button>
            </Link>
            <Link to="/register">
              <button className="btn-register">Register</button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default WelcomePage;
