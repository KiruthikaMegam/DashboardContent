import React from "react";

export default function LoadingState() {
  return (
    <div className="loadingPage">

      <div className="loadingSpinner"></div>

      <h2>Loading Dashboard...</h2>

      <p>
        Please wait while we prepare your dashboard.
      </p>

    </div>
  );
}