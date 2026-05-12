import React from "react";

const About = () => {
  return (
    <div>
      <style>
        {`
          .about-box{
            padding: 20px;
            background-color: #f4f4f4;
            margin: 20px;
            border-radius: 10px;
          }
        `}
      </style>

      <div className="about-box">
        <h1>About Page</h1>

        <p>This is a React multi-page application.</p>
      </div>
    </div>
  );
};

export default About;
