import React from "react";
import EmptyState from "./EmptyState";

export default function RecentUsers({ users = [] }) {

  if (users.length === 0) {
    return (
      <EmptyState
        icon="👥"
        title="No Users Found"
        message="New users will appear here."
      />
    );
  }

  return (
    <div className="usersList">

      {users.map((user) => (

        <div
          className="userItem"
          key={user.id}
        >

          <div className="userAvatar">
            {user.initials}
          </div>

          <div className="userInfo">

            <h4>
              {user.name}
            </h4>

            <p>
              {user.email}
            </p>

          </div>

          <span
            className={`userStatus ${
              user.status.toLowerCase()
            }`}
          >
            {user.status}
          </span>

        </div>

      ))}

    </div>
  );
}