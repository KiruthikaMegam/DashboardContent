import React from "react";

export default function ProgressBar({
  title,
  percentage
}) {
  return (
    <div className="progressItem">

      <div className="progressHeader">

        <span>{title}</span>

        <strong>{percentage}%</strong>

      </div>

      <div className="progressTrack">

        <div
          className="progressFill"
          style={{
            width: `${percentage}%`
          }}
        ></div>

      </div>

    </div>
  );
}