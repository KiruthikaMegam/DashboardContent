import React from "react";

export default function StatCard({
  icon,
  title,
  value,
  change,
  description
}) {
  return (
    <div className="statCard">

      <div className="statTop">
        <div className="statIcon">
          {icon}
        </div>

        <span className="statChange">
          {change}
        </span>
      </div>

      <div className="statInfo">
        <p>{title}</p>

        <h2>{value}</h2>

        <span>{description}</span>
      </div>

    </div>
  );
}