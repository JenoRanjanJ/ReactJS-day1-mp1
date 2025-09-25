import React from "react";
import PersonalBio from "./PersonalBio";

function App() {
  return (
    <div>
      <h1>My Personal Bio</h1>
      <PersonalBio 
        name="Jeno Ranjan" 
        age={22} 
        bio="I am a passionate learner who enjoys coding, web development, and exploring new technologies." 
      />
    </div>
  );
}

export default App;
