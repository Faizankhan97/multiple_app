import React from "react";

const cardStyle = {
  border: "1px solid #ccc",
  borderRadius: "10px",
  padding: "20px",
  width: "250px",
  textAlign: "center",
  margin: "10px",
  boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
};

const Card = (props) => {
  return (
    <div style={cardStyle}>
      <img src={props.image} alt={props.title} width="100" />

      <h2>{props.title}</h2>

      <p>{props.description}</p>
    </div>
  );
};

export default Card;
