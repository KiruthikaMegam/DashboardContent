import React from "react";

function DashboardChart({ period }) {

  const chartData = {

    week: [
      { label: "Mon", value: 40 },
      { label: "Tue", value: 70 },
      { label: "Wed", value: 50 },
      { label: "Thu", value: 85 },
      { label: "Fri", value: 65 },
      { label: "Sat", value: 90 },
      { label: "Sun", value: 55 },
    ],

    month: [
      { label: "Week 1", value: 30 },
      { label: "Week 2", value: 60 },
      { label: "Week 3", value: 80 },
      { label: "Week 4", value: 95 },
    ],

    year: [
      { label: "Jan", value: 30 },
      { label: "Feb", value: 50 },
      { label: "Mar", value: 70 },
      { label: "Apr", value: 40 },
      { label: "May", value: 80 },
      { label: "Jun", value: 60 },
      { label: "Jul", value: 90 },
      { label: "Aug", value: 75 },
      { label: "Sep", value: 65 },
      { label: "Oct", value: 85 },
      { label: "Nov", value: 55 },
      { label: "Dec", value: 95 },
    ],

  };


  const currentData = chartData[period];


  const periodName = {
    week: "This Week",
    month: "This Month",
    year: "This Year",
  };


  return (

    <div className="chartWrapper">

      <div className="selectedChartPeriod">

        Showing data for{" "}

        <strong>
          {periodName[period]}
        </strong>

      </div>


      <div className="chart">

        {/* Y AXIS */}

        <div className="chartYAxis">

          <span>100</span>

          <span>75</span>

          <span>50</span>

          <span>25</span>

          <span>0</span>

        </div>


        {/* CHART AREA */}

        <div className="chartArea">

          {/* GRID LINES */}

          <div className="chartLines">

            <span></span>

            <span></span>

            <span></span>

            <span></span>

            <span></span>

          </div>


          {/* BARS */}

          <div className="chartBars">

            {currentData.map((item) => (

              <div
                className="barColumn"
                key={item.label}
              >

                <span className="barValue">
                  {item.value}
                </span>


                <div
                  className="chartBar"
                  style={{
                    height: `${item.value}%`,
                  }}
                ></div>


                <span className="barLabel">
                  {item.label}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );
}

export default DashboardChart;