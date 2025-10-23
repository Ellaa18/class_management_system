import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside style={styles.sidebar}>
      <h3>Menu</h3>
      <ul style={styles.ul}>
        <li><Link to="/dashboard" style={styles.link}>Dashboard</Link></li>
        <li><Link to="/classes" style={styles.link}>My Classes</Link></li>
        <li><Link to="/assignments" style={styles.link}>Assignments</Link></li>
        <li><Link to="/grades" style={styles.link}>Grades</Link></li>
      </ul>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: "200px",
    padding: "20px",
    backgroundColor: "#f5f5f5",
    height: "100vh",
  },
  ul: { listStyle: "none", padding: 0 },
  link: { textDecoration: "none", color: "#333" },
};

export default Sidebar;
