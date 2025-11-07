import React from "react";

const ProfileCard = ({ name, role, avatarUrl }) => {
  const handleClick = () => {
    alert("Hello from " + name);
  };

  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    width: "250px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    margin: "10px auto",
    fontFamily: "Arial, sans-serif",
  };

  const imgStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
  };

  const nameStyle = {
    fontSize: "1.2rem",
    fontWeight: "bold",
    margin: "5px 0",
  };

  const roleStyle = {
    fontSize: "1rem",
    color: "gray",
    marginBottom: "10px",
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  };

  return (
    <div style={cardStyle}>
      <img src={avatarUrl} alt={name} style={imgStyle} />
      <h2 style={nameStyle}>{name}</h2>
      <h4 style={roleStyle}>{role}</h4>
      <button onClick={handleClick} style={buttonStyle}>
        Say Hello
      </button>
    </div>
  );
};

export default ProfileCard;
