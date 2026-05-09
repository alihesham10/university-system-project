// src/App.jsx
import React, { useState } from "react";
import StudentDashboard from "./components/StudentDashboard";
import EmployerDashboard from "./components/EmployerDashboard";
import InstructorDashboard from "./components/InstructorDashboard";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [role, setRole] = useState("");

  if (role === "student") return <StudentDashboard />;
  if (role === "employer") return <EmployerDashboard />;
  if (role === "instructor") return <InstructorDashboard />;
  if (role === "admin") return <AdminDashboard />;

  return (
    <div style={styles.container}>
      <div style={styles.logoArea}>
        <div style={styles.logoIcon}>🎓</div>
        <h1 style={styles.title}>GUC Internship System</h1>
        <p style={styles.subtitle}>Select your role to continue</p>
      </div>

      <div style={styles.rolesGrid}>
        <button style={{ ...styles.roleCard, borderTop: "4px solid #3b82f6" }} onClick={() => setRole("student")}>
          <div style={styles.roleIcon}>🎒</div>
          <h3 style={styles.roleTitle}>Student</h3>
          <p style={styles.roleDesc}>Manage projects, apply for internships, and explore portfolios</p>
        </button>

        <button style={{ ...styles.roleCard, borderTop: "4px solid #10b981" }} onClick={() => setRole("employer")}>
          <div style={styles.roleIcon}>🏢</div>
          <h3 style={styles.roleTitle}>Employer</h3>
          <p style={styles.roleDesc}>Post internships, review applicants, and discover student talent</p>
        </button>

        <button style={{ ...styles.roleCard, borderTop: "4px solid #8b5cf6" }} onClick={() => setRole("instructor")}>
          <div style={styles.roleIcon}>🎓</div>
          <h3 style={styles.roleTitle}>Instructor</h3>
          <p style={styles.roleDesc}>Review student projects, provide feedback, and manage courses</p>
        </button>

        <button style={{ ...styles.roleCard, borderTop: "4px solid #6366f1" }} onClick={() => setRole("admin")}>
          <div style={styles.roleIcon}>🛡️</div>
          <h3 style={styles.roleTitle}>Admin</h3>
          <p style={styles.roleDesc}>Manage users, courses, employers, and platform settings</p>
        </button>
      </div>
    </div>
  );
}

export default App;

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    gap: 40,
    padding: 24,
  },
  logoArea: {
    textAlign: "center",
  },
  logoIcon: {
    fontSize: 56,
    marginBottom: 12,
  },
  title: {
    margin: "0 0 8px",
    color: "#1e293b",
    fontSize: 32,
    fontWeight: 800,
    letterSpacing: -0.5,
  },
  subtitle: {
    margin: 0,
    color: "#64748b",
    fontSize: 16,
  },
  rolesGrid: {
    display: "flex",
    gap: 20,
    flexWrap: "wrap",
    justifyContent: "center",
    maxWidth: 900,
  },
  roleCard: {
    width: 200,
    padding: "24px 20px",
    border: "1px solid #e2e8f0",
    borderRadius: 16,
    backgroundColor: "white",
    cursor: "pointer",
    textAlign: "center",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    transition: "transform 0.15s, box-shadow 0.15s",
  },
  roleIcon: {
    fontSize: 36,
    marginBottom: 12,
  },
  roleTitle: {
    margin: "0 0 8px",
    color: "#1e293b",
    fontSize: 18,
    fontWeight: 700,
  },
  roleDesc: {
    margin: 0,
    color: "#64748b",
    fontSize: 13,
    lineHeight: 1.5,
  },
};
