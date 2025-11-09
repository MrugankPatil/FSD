import React from "react";

function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <img src={user.avatar} alt="User Avatar" className="avatar" />
      <h2>{user.name}</h2>
      <p className="bio">{user.bio}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}

export default ProfileCard;
