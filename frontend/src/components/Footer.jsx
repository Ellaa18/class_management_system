import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      &copy; {new Date().getFullYear()} Class Management System. All rights reserved.
    </footer>
  );
};

const styles = {
  footer: {
    textAlign: "center",
    padding: "15px",
    backgroundColor: "#4a90e2",
    color: "white",
    position: "fixed",
    bottom: 0,
    width: "100%",
  },
};

export default Footer;
