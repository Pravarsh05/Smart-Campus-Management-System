import React, { useState, useEffect } from "react";
import AuthService from "../services/auth.service";
import axios from "axios";

const FacultyDashboard = () => {
  const currentUser = AuthService.getCurrentUser();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/faculty/dashboard", {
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
        <h1>Faculty Dashboard</h1>
        <p>Welcome, Professor {currentUser.username}!</p>

        <div className="mt-4">
          <h3>My Classes</h3>

          {loading && <p style={{ marginTop: "1rem", opacity: 0.6 }}>Loading courses…</p>}
          {error && <p style={{ color: "var(--error)", marginTop: "1rem" }}>{error}</p>}

          {data && (
            <>
              <p style={{ marginTop: "0.5rem", opacity: 0.7 }}>
                You are teaching <strong>{data.totalCourses}</strong> course(s).
              </p>
              <div className="grid-cards mt-4">
                {data.courses.map((course) => (
                  <div className="glass-card stat-card" key={course.id}>
                    <h4>{course.name}</h4>
                    <p style={{ fontSize: "0.85rem", opacity: 0.6, marginBottom: "0.5rem" }}>
                      {course.code}
                    </p>
                    <h2>{course.enrolledStudents}</h2>
                    <p style={{ fontSize: "0.8rem", opacity: 0.6 }}>Students Enrolled</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {data && data.courses.length === 0 && (
            <p style={{ marginTop: "1rem", opacity: 0.6 }}>No courses assigned yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
