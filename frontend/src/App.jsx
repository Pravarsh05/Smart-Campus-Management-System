import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthService from "./services/auth.service";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import FacultyDashboard from "./components/FacultyDashboard";
import "./App.css";

const App = () => {
  const [currentUser, setCurrentUser] = useState(undefined);

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    setCurrentUser(undefined);
  };

  return (
    <Router>
      <div>
        {currentUser && (
          <nav className="glass-nav">
            <div className="nav-brand">Smart Campus</div>
            <div className="nav-user">
              <span>{currentUser.username}</span>
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            </div>
          </nav>
        )}

        <div className="container mt-3">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login onLogin={() => setCurrentUser(AuthService.getCurrentUser())} />} />
            <Route path="/signup" element={<Signup />} />
            <Route 
              path="/admin" 
              element={currentUser?.roles.includes("ROLE_ADMIN") ? <AdminDashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/student" 
              element={currentUser?.roles.includes("ROLE_STUDENT") ? <StudentDashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/faculty" 
              element={currentUser?.roles.includes("ROLE_FACULTY") ? <FacultyDashboard /> : <Navigate to="/login" />} 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
