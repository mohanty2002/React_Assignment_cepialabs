import React from "react";

const Greeting = ({ name, favoriteColor }) => {
  const handleClick = () => {
    console.log(`${name} clicked the button!`);
  };

  const messageStyle = {
    color: favoriteColor,
    fontSize: "1.2rem",
    marginBottom: "10px",
  };

  return (
    <div style={{ margin: "15px 0" }}>
      <p style={messageStyle}>
        Hello {name}! Your favorite color is {favoriteColor}.
      </p>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
};

export default Greeting;
