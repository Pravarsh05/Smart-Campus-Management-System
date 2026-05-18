import React, { useState, useEffect } from "react";
import AuthService from "../services/auth.service";
import axios from "axios";

const StudentDashboard = () => {
  const currentUser = AuthService.getCurrentUser();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/student/dashboard", {
        headers: { Authorization: `Bearer ${currentUser.accessToken}` },
      })
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load your courses.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="dashboard">
      <div className="glass-card p-6">
        <h1>Student Dashboard</h1>
        <p>Welcome, {currentUser.username}!</p>

        <div className="mt-4">
          <h3>My Enrolled Courses</h3>

          {loading && <p style={{ marginTop: "1rem", opacity: 0.6 }}>Loading courses…</p>}
          {error && <p style={{ color: "var(--error)", marginTop: "1rem" }}>{error}</p>}

          {data && (
            <>
              <p style={{ marginTop: "0.5rem", opacity: 0.7 }}>
                You are enrolled in <strong>{data.totalEnrolled}</strong> course(s).
              </p>
              <ul style={{ marginTop: "1rem", paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {data.enrolledCourses.map((course) => (
                  <li
                    key={course.id}
                    style={{
                      background: "var(--glass-bg)",
                      border: "1px solid var(--glass-border)",
                      borderRadius: "10px",
                      padding: "0.75rem 1rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <strong>{course.name}</strong>
                      <span style={{ marginLeft: "0.75rem", fontSize: "0.8rem", opacity: 0.6 }}>
                        {course.code}
                      </span>
                    </div>
                    <span style={{ fontSize: "0.85rem", opacity: 0.7 }}>
                      👤 {course.faculty}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {data && data.enrolledCourses.length === 0 && (
            <p style={{ marginTop: "1rem", opacity: 0.6 }}>You are not enrolled in any courses yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
