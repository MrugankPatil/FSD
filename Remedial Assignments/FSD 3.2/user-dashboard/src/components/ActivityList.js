import React from "react";

function ActivityList({ activities, addActivity }) {
  return (
    <div className="activity-section">
      <h3>🧩 Recent Activities</h3>
      <button onClick={addActivity} className="add-btn">+ Add Activity</button>
      <ul className="activity-list">
        {activities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ActivityList;
