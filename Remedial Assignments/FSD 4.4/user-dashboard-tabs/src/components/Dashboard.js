import React, { useState } from "react";
import TabContent from "./TabContent";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="dashboard">
      <div className="tabs">
        <button
          className={activeTab === "profile" ? "active" : ""}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>
        <button
          className={activeTab === "activity" ? "active" : ""}
          onClick={() => setActiveTab("activity")}
        >
          Activity
        </button>
        <button
          className={activeTab === "settings" ? "active" : ""}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </div>

      {/* Render content dynamically */}
      <TabContent activeTab={activeTab} />
    </div>
  );
}

export default Dashboard;
