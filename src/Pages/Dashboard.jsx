import React, { useEffect, useState } from "react";

import DashboardChart from "../Components/DashboardChart";
import RecentActivities from "../Components/RecentActivities";
import RecentUsers from "../Components/RecentUsers";
import QuickActions from "../Components/QuickActions";
import EmptyState from "../Components/EmptyState";

import "./Dashboard.css";

function Dashboard() {

  /* =====================================================
     STATES
  ===================================================== */

  const [selectedPeriod, setSelectedPeriod] = useState("week");

  const [loading, setLoading] = useState(true);

  const [showActivities, setShowActivities] = useState(false);

  const [showUsers, setShowUsers] = useState(false);


  /* =====================================================
     USERS
  ===================================================== */

  const [users, setUsers] = useState([
  {
    id: 1,
    name: "Priya Kumar",
    email: "priya@gmail.com",
    status: "Active",
    initials: "PK",
  },
  {
    id: 2,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    status: "Active",
    initials: "AK",
  },
  {
    id: 3,
    name: "John Smith",
    email: "john@gmail.com",
    status: "Active",
    initials: "JS",
  },
  {
    id: 4,
    name: "Meena Raj",
    email: "meena@gmail.com",
    status: "Inactive",
    initials: "MR",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david@gmail.com",
    status: "Active",
    initials: "DW",
  },
  {
    id: 6,
    name: "Sarah Johnson",
    email: "sarah@gmail.com",
    status: "Active",
    initials: "SJ",
  },
  {
    id: 7,
    name: "Michael Brown",
    email: "michael@gmail.com",
    status: "Inactive",
    initials: "MB",
  },
  {
    id: 8,
    name: "Anitha Devi",
    email: "anitha@gmail.com",
    status: "Active",
    initials: "AD",
  },
  {
    id: 9,
    name: "Robert Martin",
    email: "robert@gmail.com",
    status: "Active",
    initials: "RM",
  },
  {
    id: 10,
    name: "Kavya Shankar",
    email: "kavya@gmail.com",
    status: "Active",
    initials: "KS",
  },
  {
    id: 11,
    name: "James Anderson",
    email: "james@gmail.com",
    status: "Inactive",
    initials: "JA",
  },
  {
    id: 12,
    name: "Divya Priya",
    email: "divya@gmail.com",
    status: "Active",
    initials: "DP",
  },
  {
    id: 13,
    name: "William Thomas",
    email: "william@gmail.com",
    status: "Active",
    initials: "WT",
  },
  {
    id: 14,
    name: "Sneha Raj",
    email: "sneha@gmail.com",
    status: "Inactive",
    initials: "SR",
  },
  {
    id: 15,
    name: "Daniel Joseph",
    email: "daniel@gmail.com",
    status: "Active",
    initials: "DJ",
  },
]);


  /* =====================================================
     ACTIVITIES
  ===================================================== */

  const [activities, setActivities] = useState([
    {
      id: 1,
      icon: "📁",
      title: "John created a new project",
      time: "10 minutes ago",
    },
    {
      id: 2,
      icon: "✅",
      title: "Priya completed a task",
      time: "25 minutes ago",
    },
    {
      id: 3,
      icon: "👤",
      title: "David registered as a new user",
      time: "1 hour ago",
    },
    {
      id: 4,
      icon: "✏️",
      title: "Sarah updated a project",
      time: "2 hours ago",
    },
    {
      id: 5,
      icon: "💬",
      title: "Mike added a new comment",
      time: "3 hours ago",
    },
    {
      id: 6,
      icon: "📁",
      title: "Emma created a new project",
      time: "4 hours ago",
    },
    {
      id: 7,
      icon: "✅",
      title: "Alex completed a task",
      time: "5 hours ago",
    },
    {
      id: 8,
      icon: "👤",
      title: "James registered as a new user",
      time: "6 hours ago",
    },
    {
      id: 9,
      icon: "✏️",
      title: "Lisa updated a project",
      time: "7 hours ago",
    },
    {
      id: 10,
      icon: "💬",
      title: "Robert added a new comment",
      time: "8 hours ago",
    },
    {
      id: 11,
      icon: "📁",
      title: "Michael created a new project",
      time: "9 hours ago",
    },
    {
      id: 12,
      icon: "✅",
      title: "Sophia completed a task",
      time: "10 hours ago",
    },
    {
      id: 13,
      icon: "👤",
      title: "Daniel registered as a new user",
      time: "11 hours ago",
    },
    {
      id: 14,
      icon: "✏️",
      title: "Olivia updated a project",
      time: "12 hours ago",
    },
    {
      id: 15,
      icon: "💬",
      title: "William added a new comment",
      time: "13 hours ago",
    },
    {
      id: 16,
      icon: "📁",
      title: "James created a new project",
      time: "14 hours ago",
    },
    {
      id: 17,
      icon: "✅",
      title: "Charlotte completed a task",
      time: "15 hours ago",
    },
    {
      id: 18,
      icon: "👤",
      title: "Henry registered as a new user",
      time: "16 hours ago",
    },
    {
      id: 19,
      icon: "✏️",
      title: "Amelia updated a project",
      time: "17 hours ago",
    },
    {
      id: 20,
      icon: "💬",
      title: "George added a new comment",
      time: "18 hours ago",
    },
  ]);


  /* =====================================================
     PROJECTS
  ===================================================== */

  const projects = [
    {
      name: "Portfolio Website",
      percentage: 85,
    },
    {
      name: "Student Portal",
      percentage: 70,
    },
    {
      name: "Tourist Website",
      percentage: 60,
    },
    {
      name: "Admin Dashboard",
      percentage: 45,
    },
  ];


  /* =====================================================
     STATISTICS
  ===================================================== */

  const statistics = [
    {
      icon: "👥",
      title: "Total Users",
      value: "1,250",
      change: "+12.5%",
      text: "from last month",
    },
    {
      icon: "📁",
      title: "Total Projects",
      value: "85",
      change: "+8.2%",
      text: "from last month",
    },
    {
      icon: "⏳",
      title: "Active Tasks",
      value: "32",
      change: "+4.6%",
      text: "from last week",
    },
    {
      icon: "✓",
      title: "Completed Tasks",
      value: "120",
      change: "+18.4%",
      text: "from last month",
    },
  ];


  /* =====================================================
     LOADING
  ===================================================== */

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);

  }, []);


  /* =====================================================
     ADD USER
  ===================================================== */

  const handleAddUser = (newUser) => {

    setUsers((previousUsers) => [
      newUser,
      ...previousUsers,
    ]);


    const newActivity = {
      id: Date.now(),
      icon: "👤",
      title: `${newUser.name} registered as a new user`,
      time: "Just now",
    };


    setActivities((previousActivities) => [
      newActivity,
      ...previousActivities,
    ]);

  };


  /* =====================================================
     ADD PROJECT
  ===================================================== */

  const handleAddProject = (project) => {

    const newActivity = {
      id: Date.now(),
      icon: "📁",
      title: `Admin created a new project: ${project.name}`,
      time: "Just now",
    };


    setActivities((previousActivities) => [
      newActivity,
      ...previousActivities,
    ]);

  };


  /* =====================================================
     ADD TASK
  ===================================================== */

  const handleAddTask = (task) => {

    const newActivity = {
      id: Date.now(),
      icon: "✓",
      title: `Admin created a new task: ${task.name}`,
      time: "Just now",
    };


    setActivities((previousActivities) => [
      newActivity,
      ...previousActivities,
    ]);

  };


  /* =====================================================
     LOADING SCREEN
  ===================================================== */

  if (loading) {

    return (
      <div className="dashboardLoading">

        <div className="loadingSpinner"></div>

        <h2>
          Loading Dashboard...
        </h2>

        <p>
          Please wait a moment
        </p>

      </div>
    );

  }


  /* =====================================================
     DASHBOARD
  ===================================================== */

  return (

    <div className="dashboard">


      {/* =================================================
          HEADER
      ================================================= */}

      <div className="dashboardHeader">

        <div>

          <p className="dashboardLabel">
            ADMIN PANEL
          </p>

          <h1>
            Dashboard
          </h1>

          <p className="dashboardSubtitle">
            Welcome back! Here's an overview of your application.
          </p>

        </div>


        <div className="dashboardDate">
          📅 August 28, 2026
        </div>

      </div>


      {/* =================================================
          STATISTICS
      ================================================= */}

      <div className="statsContainer">

        {statistics.map((item) => (

          <div
            className="statCard"
            key={item.title}
          >

            <div className="statTop">

              <div className="statIcon">
                {item.icon}
              </div>

              <span className="statChange">
                {item.change}
              </span>

            </div>


            <div className="statInfo">

              <p>
                {item.title}
              </p>

              <h2>
                {item.value}
              </h2>

              <span>
                {item.text}
              </span>

            </div>

          </div>

        ))}

      </div>


      {/* =================================================
          TASK OVERVIEW + RECENT ACTIVITIES
      ================================================= */}

      <div className="dashboardGrid">


        {/* =================================================
            TASK OVERVIEW
        ================================================= */}

        <div className="dashboardCard chartCard">

          <div className="cardHeader">

            <div>

              <h2>
                Task Overview
              </h2>

              <p>
                Task performance during the selected period
              </p>

            </div>


            <select
              className="chartSelect"
              value={selectedPeriod}
              onChange={(e) => {
                setSelectedPeriod(e.target.value);
              }}
            >

              <option value="week">
                This Week
              </option>

              <option value="month">
                This Month
              </option>

              <option value="year">
                This Year
              </option>

            </select>

          </div>


          <DashboardChart
            period={selectedPeriod}
          />

        </div>


        {/* =================================================
            RECENT ACTIVITIES
        ================================================= */}

        <div className="dashboardCard">

          <div className="cardHeader">

            <div>

              <h2>
                Recent Activities
              </h2>

              <p>
                Latest actions
              </p>

            </div>


            <button
              className="viewButton"
              onClick={() => {
                setShowActivities(true);
              }}
            >
              View All
            </button>

          </div>


          <RecentActivities
            activities={activities.slice(0, 5)}
          />

        </div>

      </div>


      {/* =================================================
          PROJECT PROGRESS + QUICK ACTIONS
      ================================================= */}

      <div className="dashboardGrid">


        {/* =================================================
            PROJECT PROGRESS
        ================================================= */}

        <div className="dashboardCard">

          <div className="cardHeader">

            <div>

              <h2>
                Project Progress
              </h2>

              <p>
                Current project completion
              </p>

            </div>

          </div>


          <div className="progressContainer">

            {projects.map((project) => (

              <div
                className="progressItem"
                key={project.name}
              >

                <div className="progressHeader">

                  <span>
                    {project.name}
                  </span>

                  <strong>
                    {project.percentage}%
                  </strong>

                </div>


                <div className="progressTrack">

                  <div
                    className="progressFill"
                    style={{
                      width: `${project.percentage}%`,
                    }}
                  ></div>

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <div className="dashboardCard">

          <div className="cardHeader">

            <div>

              <h2>
                Quick Actions
              </h2>

              <p>
                Frequently used actions
              </p>

            </div>

          </div>


          <QuickActions
            onAddUser={handleAddUser}
            onAddProject={handleAddProject}
            onAddTask={handleAddTask}
          />

        </div>

      </div>


      {/* =================================================
          RECENT USERS
      ================================================= */}

      <div className="dashboardCard usersCard">

        <div className="cardHeader">

          <div>

            <h2>
              Recent Users
            </h2>

            <p>
              Recently registered users
            </p>

          </div>


          <button
            className="viewButton"
            onClick={() => {
              setShowUsers(true);
            }}
          >
            View All
          </button>

        </div>


        {users.length === 0 ? (

          <EmptyState
            icon="👥"
            title="No Users Found"
            message="There are no recent users to display."
          />

        ) : (

          <RecentUsers
            users={users.slice(0, 4)}
          />

        )}

      </div>


      {/* =================================================
          ALL USERS MODAL
      ================================================= */}

      {showUsers && (

        <div
          className="modalOverlay"
          onClick={() => {
            setShowUsers(false);
          }}
        >

          <div
            className="usersModal"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >

            <div className="modalHeader">

              <div>

                <h2>
                  Recent Users
                </h2>

                <p>
                  All registered users
                </p>

              </div>


              <button
                className="closeModalButton"
                onClick={() => {
                  setShowUsers(false);
                }}
              >
                ×
              </button>

            </div>


            <div className="modalContent">

              <RecentUsers
                users={users}
              />

            </div>


            <div className="modalFooter">

              <span>
                {users.length} users found
              </span>

              <button
                className="closeActivityButton"
                onClick={() => {
                  setShowUsers(false);
                }}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}


      {/* =================================================
          ALL ACTIVITIES MODAL
      ================================================= */}

      {showActivities && (

        <div
          className="modalOverlay"
          onClick={() => {
            setShowActivities(false);
          }}
        >

          <div
            className="activityModal"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >

            <div className="modalHeader">

              <div>

                <h2>
                  Recent Activities
                </h2>

                <p>
                  Showing the latest activities
                </p>

              </div>


              <button
                className="closeModalButton"
                onClick={() => {
                  setShowActivities(false);
                }}
              >
                ×
              </button>

            </div>


            <div className="modalContent">

              <RecentActivities
                activities={activities}
              />

            </div>


            <div className="modalFooter">

              <span>
                {activities.length} activities found
              </span>

              <button
                className="closeActivityButton"
                onClick={() => {
                  setShowActivities(false);
                }}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default Dashboard;