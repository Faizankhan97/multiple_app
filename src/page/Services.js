import React from "react";
import servicesData from "../data/data";

const styles = {
  box: {
    border: "1px solid gray",
    padding: "15px",
    margin: "10px",
    borderRadius: "10px",
  },
};

const Services = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Services Page</h1>

      {servicesData.map((service) => (
        <div key={service.id} style={styles.box}>
          <h2>{service.title}</h2>
          <p>{service.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Services;
