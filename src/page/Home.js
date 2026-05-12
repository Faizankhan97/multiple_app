import React from "react";
import Card from "../components/Card";
import servicesData from "../data/data";

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
  },
};

const Home = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Welcome to Home Page</h1>
      <div style={styles.container}>
        {servicesData.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
