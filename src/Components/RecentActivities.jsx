import React from "react";
import EmptyState from "./EmptyState";

export default function RecentActivities({
  activities = [],
}) {

  if (activities.length === 0) {
    return (
      <EmptyState
        icon="📭"
        title="No Recent Activities"
        message="Activities will appear here when something happens."
      />
    );
  }

  return (
    <div className="activityList">

      {activities.map((activity) => (

        <div
          className="activityItem"
          key={activity.id}
        >

          <div className="activityIcon">
            {activity.icon}
          </div>

          <div className="activityContent">

            <h4>
              {activity.title}
            </h4>

            <p>
              {activity.time}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}