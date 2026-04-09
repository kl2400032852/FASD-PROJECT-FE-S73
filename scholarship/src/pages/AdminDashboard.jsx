import "./Admin.css";
import { useState, useEffect } from "react";
import API from "../api/axios"; // ✅ use ONLY API (with token)

const AdminDashboard = () => {

  // ✅ STATES
  const [scholarships, setScholarships] = useState([]);
  const [applications, setApplications] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    provider: "",
    amount: "",
    deadline: ""
  });

  // ✅ FETCH SCHOLARSHIPS
  const fetchScholarships = async () => {
    try {
      const res = await API.get("/scholarships");
      setScholarships(res.data);
    } catch (err) {
      console.error("Scholarship Error:", err);
    }
  };

  // ✅ FETCH APPLICATIONS
  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications/all");
      console.log("APPLICATIONS 👉", res.data);
      setApplications(res.data);
    } catch (err) {
      console.error("Application Error:", err);
    }
  };

  // ✅ LOAD DATA
  useEffect(() => {
    fetchScholarships();
    fetchApplications();
  }, []);

  // ✅ STATS
  const pendingApplications = applications.filter(
    (app) => app.status === "PENDING"
  );

  const totalFunds = scholarships.reduce(
    (sum, s) => sum + Number(s.amount || 0),
    0
  );

  // ✅ ADD / UPDATE SCHOLARSHIP
  const handleSubmit = async () => {
    try {
      if (editId) {
        await API.put(`/scholarships/${editId}`, formData);
        alert("Updated Successfully ✅");
      } else {
        await API.post("/scholarships", formData);
        alert("Added Successfully ✅");
      }

      setFormData({
        title: "",
        description: "",
        provider: "",
        amount: "",
        deadline: ""
      });

      setShowForm(false);
      setEditId(null);
      fetchScholarships();

    } catch (err) {
      console.error(err);
    }
  };

  // ✅ DELETE SCHOLARSHIP
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await API.delete(`/scholarships/${id}`);
      fetchScholarships();
    }
  };

  // ✅ APPROVE APPLICATION
  const handleApprove = async (id) => {
    try {
      await API.put(`/applications/approve/${id}`);
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ REJECT APPLICATION
  const handleReject = async (id) => {
    try {
      await API.put(`/applications/reject/${id}`);
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p className="subtitle">
        Manage scholarships and review applications
      </p>

      {/* ✅ STATS */}
      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Scholarships</p>
          <h2>{scholarships.length}</h2>
        </div>

        <div className="stat-card">
          <p>Applications</p>
          <h2>{applications.length}</h2>
        </div>

        <div className="stat-card">
          <p>Pending Review</p>
          <h2>{pendingApplications.length}</h2>
        </div>

        <div className="stat-card">
          <p>Total Funds</p>
          <h2>₹{totalFunds.toLocaleString()}</h2>
        </div>
      </div>

      {/* ✅ SCHOLARSHIPS */}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>Scholarships</h2>
          <button onClick={() => setShowForm(true)}>+ Add</button>
        </div>

        {/* FORM */}
        {showForm && (
          <div style={{ marginTop: "10px" }}>
            <input placeholder="Title" value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })} />

            <input placeholder="Description" value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })} />

            <input placeholder="Provider" value={formData.provider}
              onChange={(e) => setFormData({ ...formData, provider: e.target.value })} />

            <input type="number" placeholder="Amount" value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />

            <input type="date" value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })} />

            <button onClick={handleSubmit}>
              {editId ? "Update" : "Add"}
            </button>
          </div>
        )}

        {/* LIST */}
        <ul style={{ marginTop: "15px" }}>
          {scholarships.map((s) => (
            <li key={s.id}>
              <b>{s.title}</b> — ₹{s.amount}

              <button onClick={() => {
                setShowForm(true);
                setEditId(s.id);
                setFormData(s);
              }}>
                Edit
              </button>

              <button style={{ color: "red" }}
                onClick={() => handleDelete(s.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ✅ APPLICATIONS */}
      <div className="card">
        <h2>Applications</h2>

        {applications.length === 0 ? (
          <p>No applications found</p>
        ) : (
          <ul>
            {applications.map((app) => (
              <li key={app.id}>
                {/* ✅ FINAL FIX */}
                <b>{app.studentName || app.userEmail}</b> — {app.scholarshipName} — {app.status}

                <button style={{ color: "green" }}
                  onClick={() => handleApprove(app.id)}>
                  Approve
                </button>

                <button style={{ color: "red" }}
                  onClick={() => handleReject(app.id)}>
                  Reject
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;