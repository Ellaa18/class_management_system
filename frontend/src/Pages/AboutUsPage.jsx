import React from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "../styles/AboutUsPage.css"; // Create this CSS file

const AboutUsPage = () => {
  return (
    <div className="page-container">
      <Navbar />
      <div className="about-container">
        <div className="about-box">
          <h1>About Us</h1>
          <p className="subtitle">
            Welcome to the Class Management System! Our mission is to make managing classes, students, teachers, and subjects easier, faster, and more organized.
          </p>
          <p>
            Our platform allows administrators to oversee school activities efficiently, while providing teachers and students with a user-friendly interface to manage their academic tasks.
          </p>
          <p>
            We believe that education is the key to a better future, and our goal is to empower schools with simple and effective digital tools.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUsPage;
