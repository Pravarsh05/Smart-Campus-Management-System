import React, { useState, useEffect } from "react";
import AuthService from "../services/auth.service";
import axios from "axios";

const AdminDashboard = () => {
  const currentUser = AuthService.getCurrentUser();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/admin/stats", {
        headers: { Authorization: `Bearer ${currentUser.accessToken}` },
      })
      .then((res) => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load stats.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="dashboard">
      <div className="glass-card p-6">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {currentUser.username}!</p>

        <div className="mt-4">
          <h3>System Overview</h3>
          <p>You have full access to manage users, courses, and facilities.</p>

          {loading && <p style={{ marginTop: "1rem", opacity: 0.6 }}>Loading stats…</p>}
          {error && <p style={{ color: "var(--error)", marginTop: "1rem" }}>{error}</p>}

          {stats && (
            <>
              <div className="grid-cards mt-4">
                <div className="glass-card stat-card">
                  <h4>Total Users</h4>
                  <h2>{stats.totalUsers}</h2>
                </div>
                <div className="glass-card stat-card">
                  <h4>Active Courses</h4>
                  <h2>{stats.totalCourses}</h2>
                </div>
                <div className="glass-card stat-card">
                  <h4>System Status</h4>
                  <h2 style={{ color: "var(--success)" }}>{stats.systemStatus}</h2>
                </div>
              </div>

              <div className="grid-cards mt-4">
                <div className="glass-card stat-card">
                  <h4>Students</h4>
                  <h2>{stats.studentCount}</h2>
                </div>
                <div className="glass-card stat-card">
                  <h4>Faculty</h4>
                  <h2>{stats.facultyCount}</h2>
                </div>
                <div className="glass-card stat-card">
                  <h4>Admins</h4>
                  <h2>{stats.adminCount}</h2>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
