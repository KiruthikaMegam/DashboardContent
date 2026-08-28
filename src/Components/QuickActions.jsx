import React, { useState } from "react";

export default function QuickActions({
  onAddUser,
  onAddProject,
  onAddTask,
}) {
  const [selectedAction, setSelectedAction] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectName: "",
    taskName: "",
    description: "",
  });

  const [reports, setReports] = useState(false);

  const actions = [
    {
      id: 1,
      icon: "👤",
      title: "Add User",
      description: "Create a new user",
    },
    {
      id: 2,
      icon: "📁",
      title: "Add Project",
      description: "Create a new project",
    },
    {
      id: 3,
      icon: "✓",
      title: "Add Task",
      description: "Create a new task",
    },
    {
      id: 4,
      icon: "📊",
      title: "View Reports",
      description: "Check project reports",
    },
  ];

  const reportData = [
    {
      id: 1,
      title: "Total Users",
      value: "1,250",
      status: "Good",
    },
    {
      id: 2,
      title: "Total Projects",
      value: "85",
      status: "Good",
    },
    {
      id: 3,
      title: "Active Tasks",
      value: "32",
      status: "In Progress",
    },
    {
      id: 4,
      title: "Completed Tasks",
      value: "120",
      status: "Completed",
    },
    {
      id: 5,
      title: "Pending Tasks",
      value: "18",
      status: "Pending",
    },
    {
      id: 6,
      title: "Active Projects",
      value: "42",
      status: "Active",
    },
    {
      id: 7,
      title: "Completed Projects",
      value: "28",
      status: "Completed",
    },
    {
      id: 8,
      title: "Pending Projects",
      value: "15",
      status: "Pending",
    },
    {
      id: 9,
      title: "New Users This Month",
      value: "145",
      status: "Good",
    },
    {
      id: 10,
      title: "New Projects This Month",
      value: "12",
      status: "Good",
    },
    {
      id: 11,
      title: "Tasks Created This Week",
      value: "45",
      status: "Good",
    },
    {
      id: 12,
      title: "Tasks Completed This Week",
      value: "38",
      status: "Good",
    },
    {
      id: 13,
      title: "Overdue Tasks",
      value: "7",
      status: "Attention",
    },
    {
      id: 14,
      title: "Average Completion",
      value: "76%",
      status: "Good",
    },
    {
      id: 15,
      title: "Project Success Rate",
      value: "89%",
      status: "Excellent",
    },
    {
      id: 16,
      title: "User Activity Rate",
      value: "82%",
      status: "Good",
    },
    {
      id: 17,
      title: "Comments Added",
      value: "245",
      status: "Good",
    },
    {
      id: 18,
      title: "Files Uploaded",
      value: "156",
      status: "Good",
    },
    {
      id: 19,
      title: "Reports Generated",
      value: "32",
      status: "Good",
    },
    {
      id: 20,
      title: "Overall Performance",
      value: "91%",
      status: "Excellent",
    },
  ];

  const handleActionClick = (action) => {
    setFormData({
      name: "",
      email: "",
      projectName: "",
      taskName: "",
      description: "",
    });

    if (action.id === 4) {
      setReports(true);
    } else {
      setSelectedAction(action);
    }
  };

  const handleClose = () => {
    setSelectedAction(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =========================================
     ADD USER
  ========================================= */

  const handleAddUser = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please fill all user details.");
      return;
    }

    const initials = formData.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      status: "Active",
      initials: initials,
    };

    onAddUser(newUser);

    setSelectedAction(null);
  };

  /* =========================================
     ADD PROJECT
  ========================================= */

  const handleAddProject = (e) => {
    e.preventDefault();

    if (!formData.projectName || !formData.description) {
      alert("Please fill all project details.");
      return;
    }

    onAddProject({
      name: formData.projectName,
      description: formData.description,
    });

    setSelectedAction(null);
  };

  /* =========================================
     ADD TASK
  ========================================= */

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!formData.taskName || !formData.description) {
      alert("Please fill all task details.");
      return;
    }

    onAddTask({
      name: formData.taskName,
      description: formData.description,
    });

    setSelectedAction(null);
  };

  return (
    <>
      {/* =========================================
          QUICK ACTION BUTTONS
      ========================================= */}

      <div className="quickActions">
        {actions.map((action) => (
          <button
            className="quickAction"
            key={action.id}
            onClick={() => handleActionClick(action)}
          >
            <div className="quickActionIcon">
              {action.icon}
            </div>

            <div className="quickActionContent">
              <h4>{action.title}</h4>

              <p>{action.description}</p>
            </div>

            <span className="actionArrow">
              →
            </span>
          </button>
        ))}
      </div>

      {/* =========================================
          ADD USER / PROJECT / TASK MODAL
      ========================================= */}

      {selectedAction && (
        <div
          className="quickActionModalOverlay"
          onClick={handleClose}
        >
          <div
            className="quickActionModal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}

            <div className="quickActionModalHeader">
              <div className="quickActionModalTitle">
                <div className="quickActionModalIcon">
                  {selectedAction.icon}
                </div>

                <div>
                  <h2>{selectedAction.title}</h2>

                  <p>
                    {selectedAction.description}
                  </p>
                </div>
              </div>

              <button
                className="closeModalButton"
                onClick={handleClose}
              >
                ×
              </button>
            </div>

            {/* ===============================
                ADD USER FORM
            =============================== */}

            {selectedAction.id === 1 && (
              <form
                className="quickActionForm"
                onSubmit={handleAddUser}
              >
                <div className="formGroup">
                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter user name"
                  />
                </div>

                <div className="formGroup">
                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                  />
                </div>

                <div className="quickActionModalFooter">
                  <button
                    type="button"
                    className="cancelButton"
                    onClick={handleClose}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="saveButton"
                  >
                    Add User
                  </button>
                </div>
              </form>
            )}

            {/* ===============================
                ADD PROJECT FORM
            =============================== */}

            {selectedAction.id === 2 && (
              <form
                className="quickActionForm"
                onSubmit={handleAddProject}
              >
                <div className="formGroup">
                  <label>Project Name</label>

                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleInputChange}
                    placeholder="Enter project name"
                  />
                </div>

                <div className="formGroup">
                  <label>Description</label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter project description"
                    rows="4"
                  ></textarea>
                </div>

                <div className="quickActionModalFooter">
                  <button
                    type="button"
                    className="cancelButton"
                    onClick={handleClose}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="saveButton"
                  >
                    Add Project
                  </button>
                </div>
              </form>
            )}

            {/* ===============================
                ADD TASK FORM
            =============================== */}

            {selectedAction.id === 3 && (
              <form
                className="quickActionForm"
                onSubmit={handleAddTask}
              >
                <div className="formGroup">
                  <label>Task Name</label>

                  <input
                    type="text"
                    name="taskName"
                    value={formData.taskName}
                    onChange={handleInputChange}
                    placeholder="Enter task name"
                  />
                </div>

                <div className="formGroup">
                  <label>Description</label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter task description"
                    rows="4"
                  ></textarea>
                </div>

                <div className="quickActionModalFooter">
                  <button
                    type="button"
                    className="cancelButton"
                    onClick={handleClose}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="saveButton"
                  >
                    Add Task
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =========================================
          REPORTS MODAL
      ========================================= */}

      {reports && (
        <div
          className="quickActionModalOverlay"
          onClick={() => setReports(false)}
        >
          <div
            className="reportModal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* REPORT HEADER */}

            <div className="quickActionModalHeader">
              <div className="quickActionModalTitle">
                <div className="quickActionModalIcon">
                  📊
                </div>

                <div>
                  <h2>Project Reports</h2>

                  <p>
                    Overall application report details
                  </p>
                </div>
              </div>

              <button
                className="closeModalButton"
                onClick={() => setReports(false)}
              >
                ×
              </button>
            </div>

            {/* REPORT LIST */}

            <div className="reportList">
              {reportData.map((report) => (
                <div
                  className="reportItem"
                  key={report.id}
                >
                  <div>
                    <h4>
                      {report.title}
                    </h4>

                    <span>
                      Report #{report.id}
                    </span>
                  </div>

                  <strong>
                    {report.value}
                  </strong>

                  <span
                    className={`reportStatus ${report.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {report.status}
                  </span>
                </div>
              ))}
            </div>

            {/* REPORT FOOTER */}

            <div className="quickActionModalFooter">
              <span className="reportCount">
                20 report details found
              </span>

              <button
                className="closeActivityButton"
                onClick={() => setReports(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}