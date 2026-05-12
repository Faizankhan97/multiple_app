import React from "react";

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <p>© 2026 React Multipage App</p>
    </footer>
  );
};

const footerStyle = {
  background: "#282c34",
  color: "white",
  textAlign: "center",
  padding: "10px",
  marginTop: "20px",
};

export default Footer;
