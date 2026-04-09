import { useEffect, useState } from "react";
import API from "../api/axios";
import "./StudentDashboard.css";

const StudentDashboard = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await API.get(`/applications/user/${user.id}`);
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Dynamic Counts
  const totalApplications = applications.length;
  const pending = applications.filter(a => a.status === "PENDING").length;
  const approved = applications.filter(a => a.status === "APPROVED").length;

  return (
    <div className="dashboard">

      {/* HEADER */}
      <h1>Welcome, Students who searching for Perfect scholarships 😇</h1>
      <p className="subtitle">Your scholarship overview at a glance</p>

      {/* STATS */}
      <div className="stats">

        {/* If you have scholarships API, replace this later */}
        <div className="stat-card">
          <h3>Available Scholarships</h3>
          <span>--</span>
        </div>

        <div className="stat-card">
          <h3>My Applications</h3>
          <span>{totalApplications}</span>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <span>{pending}</span>
        </div>

        <div className="stat-card">
          <h3>Approved</h3>
          <span>{approved}</span>
        </div>

      </div>

      {/* UPCOMING DEADLINES */}
      <div className="deadlines-card">
        <div className="deadlines-header">
          <h2>Upcoming Deadlines</h2>
          <button className="view-all">View All</button>
        </div>

        {/* 🔥 Dynamic Deadlines (from applications) */}
        {applications.length === 0 ? (
          <p>No deadlines available</p>
        ) : (
          applications.slice(0, 3).map((app) => (
            <div key={app.id} className="deadline-item">
              <div>
                <h4>{app.scholarshipName}</h4>
                <p>{app.amount || "N/A"} · {app.category || "General"}</p>
              </div>
              <span className="date">
                {app.deadline || "N/A"}
              </span>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default StudentDashboard;