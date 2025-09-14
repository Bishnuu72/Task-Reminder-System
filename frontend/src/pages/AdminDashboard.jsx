import React from "react";
import { FaTasks, FaUsers, FaInfoCircle } from "react-icons/fa";
import { Link, NavLink, Outlet } from "react-router-dom"; // Add NavLink and Outlet

const AdminDashboard = () => {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div className="bg-dark text-white p-3" style={{ width: "250px" }}>
        <h4 className="text-center border-bottom pb-3">TRS</h4>
        <ul className="nav flex-column mt-3">
          <li className="nav-item">
            <NavLink to="/admin-panel" className="nav-link text-white"> {/* NavLink for active styling */}
              Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/admin-panel/task-reminders" className="nav-link text-white">
              Task Reminders
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/admin-panel/user-list" className="nav-link text-white">
              User List
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/admin-panel/system-info" className="nav-link text-white">
              System Information
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        {/* Topbar */}
        <div className="d-flex justify-content-between align-items-center bg-white p-3 rounded shadow-sm">
          <h5>
            Welcome, <span className="text-primary">Administrator Admin!</span>
          </h5>
          <div className="d-flex align-items-center">
            <span className="me-2">Administrator Admin</span>
            <img
              src="https://i.pravatar.cc/40"
              alt="Admin"
              className="rounded-circle"
            />
          </div>
        </div>

        {/* This is where nested route content will render */}
        <Outlet />

        {/* You can keep or remove your existing stats cards and today's task section.
           If you want them only on the dashboard home, move them into a separate component for the index route. */}
      </div>
    </div>
  );
};

export default AdminDashboard;