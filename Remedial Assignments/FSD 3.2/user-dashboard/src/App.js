import React, { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import ActivityList from "./components/ActivityList";
import "./App.css";

function App() {
  // ✅ User information stored in state
  const [user] = useState({
    name: "Mrugank Patil",
    email: "mrugank@example.com",
    bio: "Passionate Full Stack Developer | Building modern web apps.",
    avatar: "https://i.pravatar.cc/150?img=5"
  });

  // ✅ Activity list
  const [activities, setActivities] = useState([
    "Completed FSD Assignment 1 ✅",
    "Learning React Components ⚛️",
    "Deployed first MERN project 🚀"
  ]);

  // ✅ Add new activity
  const addActivity = () => {
    const newActivity = prompt("Enter new activity:");
    if (newActivity && newActivity.trim() !== "") {
      setActivities([newActivity, ...activities]);
    }
  };

  return (
    <div className="dashboard">
      <h1 className="title">👤 User Profile Dashboard</h1>
      <ProfileCard user={user} />
      <ActivityList activities={activities} addActivity={addActivity} />
    </div>
  );
}

export default App;
