import React from "react";

export default function EmptyState({
  icon,
  title,
  message
}) {
  return (
    <div className="emptyState">

      <div className="emptyIcon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{message}</p>

    </div>
  );
}