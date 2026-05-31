import React from "react";

// Component hien thi thong tin nguoi dung dang Card
function UserCard({ name, email, avatar }) {
  return (
    <div className="user-card">
      <img src={avatar} alt={name} className="user-avatar" />
      <div className="user-details">
        <h4 className="user-name">{name}</h4>
        <p className="user-email">{email}</p>
      </div>
    </div>
  );
}

export default UserCard;
