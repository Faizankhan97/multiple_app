import React from "react";
import { Link } from "react-router-dom";

const styles = {
  nav: {
    display: "flex",
    gap: "60px",
    alignItems: "center",
    background: "#282c34",
    padding: "15px",
  },

  link: {
    color: "white",
    marginLeft: "15px",
    textDecoration: "none",
  },
  heading: {
    margin: "0",
    color: "white",
  },
};

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.heading}>React App</h2>
      <div>
        <Link style={styles.link} to="/">
          Home
        </Link>

        <Link style={styles.link} to="/about">
          About
        </Link>

        <Link style={styles.link} to="/services">
          Services
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
