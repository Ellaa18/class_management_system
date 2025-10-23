import React from "react";

const Card = ({ title, value, style }) => {
  return (
    <div style={{ ...styles.card, ...style }}>
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
};

const styles = {
  card: {
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    margin: "10px",
    textAlign: "center",
  },
};

export default Card;
