import React from "react";
import "./PersonalBio.css";

function PersonalBio(props) {
  return (
    <div className="bio-container">
      <h2 className="bio-name">{props.name}</h2>
      <p className="bio-age">Age: {props.age}</p>
      <p className="bio-text">{props.bio}</p>
    </div>
  );
}

export default PersonalBio;
