import React from "react";
import AnalyticsDisplay from "./components/AnalyticsDisplay";
import FunctionalComponent from "./FunctionalComponent";
import Welcome from "./Welcome";
import Btn_component from "./Btn_component";
import ProfileCard from "./ProfileCard";
import Greeting from "./Greeting";


function App() {
  return (
    <div>
      <AnalyticsDisplay />
      <FunctionalComponent />
      <Welcome name="Amit" />
      <Btn_component/>

       <ProfileCard
        name="ram"
        role="Frontend Developer"
        avatarUrl="https://i.pravatar.cc/150?img=3"
      />

      <Greeting name="ankit" favoriteColor="blue" />
    </div>
  );
}

export default App;
