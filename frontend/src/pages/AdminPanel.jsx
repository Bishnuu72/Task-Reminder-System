import React from "react";
import { FaTasks, FaUsers, FaInfoCircle } from "react-icons/fa";

const AdminPanel = () => {
  return (
    <>
      {/* Stats Cards */}
      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card text-white bg-success mb-3">
            <div className="card-body d-flex justify-content-between">
              <div>
                <h6>Active Task Reminders</h6>
                <h3>4</h3>
              </div>
              <FaTasks size={30} />
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-dark bg-light mb-3">
            <div className="card-body d-flex justify-content-between">
              <div>
                <h6>Inactive Task Reminders</h6>
                <h3>0</h3>
              </div>
              <FaInfoCircle size={30} />
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body d-flex justify-content-between">
              <div>
                <h6>Users</h6>
                <h3>3</h3>
              </div>
              <FaUsers size={30} />
            </div>
          </div>
        </div>
      </div>

      {/* Today's Task */}
      <div className="card mt-4">
        <div className="card-body">
          <h5>Your Today's Task(s)</h5>
          <div className="border p-3 mt-3">
            <a href="#" className="text-primary fw-bold">
              Sample Task 101
            </a>
            <p className="mb-0 text-muted">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Vestibulum quis nisi tincidunt...
            </p>
          </div>
          <button className="btn btn-primary mt-3">
            View All Task Reminders
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminPanel;