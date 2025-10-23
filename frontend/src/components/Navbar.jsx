import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Class Management</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/profile" style={styles.link}>Profile</Link>
        <Link to="/about-us" style={styles.link}>About Us</Link>
        <Link to="/logout" style={styles.link}>Logout</Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#4a90e2",
    color: "white",
    alignItems: "center",
  },
  logo: { margin: 0 },
  link: { marginLeft: "15px", color: "white", textDecoration: "none" },
};

export default Navbar;
