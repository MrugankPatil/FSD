import React from "react";

function TabContent({ activeTab }) {
  switch (activeTab) {
    case "profile":
      return (
        <div className="tab-content">
          <h2>👤 User Profile</h2>
          <p><strong>Name:</strong> Mrugank Patil</p>
          <p><strong>Email:</strong> mrugank@example.com</p>
          <p><strong>Role:</strong> Full Stack Developer</p>
        </div>
      );

    case "activity":
      return (
        <div className="tab-content">
          <h2>📊 Recent Activity</h2>
          <ul>
            <li>Completed FSD Assignment 4 ✅</li>
            <li>Worked on React Routing ⚛️</li>
            <li>Updated portfolio website 💼</li>
          </ul>
        </div>
      );

    case "settings":
      return (
        <div className="tab-content">
          <h2>⚙️ Settings</h2>
          <p>Change password, update preferences, or logout securely.</p>
          <button className="save-btn">Save Changes</button>
        </div>
      );

    default:
      return (
        <div className="tab-content">
          <p>Select a tab to view details.</p>
        </div>
      );
  }
}

export default TabContent;
