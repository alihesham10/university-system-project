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
    <div style={styles.page}>
      {/* Background decoration */}
      <div style={styles.bgCircle1} />
      <div style={styles.bgCircle2} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoRow}>
            <div style={styles.logoIcon}>🎓</div>
            <div>
              <h1 style={styles.title}>GUC Internship System</h1>
              <p style={styles.subtitle}>German University in Cairo — Internship & Project Platform</p>
            </div>
          </div>
          <p style={styles.instructions}>Select your role to proceed to the login page</p>
        </div>

        {/* Role Cards */}
        <div style={styles.rolesGrid}>
          <button style={{ ...styles.roleCard, ...styles.roleStudent }} onClick={() => setRole("student")}>
            <div style={styles.roleIconWrap}>🎒</div>
            <h3 style={styles.roleTitle}>Student</h3>
            <p style={styles.roleDesc}>Create projects, apply for internships, manage your portfolio and collaborate with peers</p>
            <div style={styles.roleArrow}>→</div>
          </button>

          <button style={{ ...styles.roleCard, ...styles.roleEmployer }} onClick={() => setRole("employer")}>
            <div style={styles.roleIconWrap}>🏢</div>
            <h3 style={styles.roleTitle}>Employer</h3>
            <p style={styles.roleDesc}>Post internships, review applicants, and discover talented GUC students</p>
            <div style={styles.roleArrow}>→</div>
          </button>

          <button style={{ ...styles.roleCard, ...styles.roleInstructor }} onClick={() => setRole("instructor")}>
            <div style={styles.roleIconWrap}>🎓</div>
            <h3 style={styles.roleTitle}>Instructor</h3>
            <p style={styles.roleDesc}>Review student projects, provide feedback, manage courses and send invitations</p>
            <div style={styles.roleArrow}>→</div>
          </button>

          <button style={{ ...styles.roleCard, ...styles.roleAdmin }} onClick={() => setRole("admin")}>
            <div style={styles.roleIconWrap}>🛡️</div>
            <h3 style={styles.roleTitle}>Admin</h3>
            <p style={styles.roleDesc}>Manage users, courses, employers, approve companies and moderate content</p>
            <div style={styles.roleArrow}>→</div>
          </button>
        </div>

        {/* Demo credentials hint */}
        <div style={styles.hint}>
          <strong>Demo Credentials:</strong>&nbsp;
          Student: mariam.khalil@guc.edu.eg / 123 &nbsp;|&nbsp;
          Instructor: ahmed.hassan@guc.edu.eg / 123 &nbsp;|&nbsp;
          Admin: admin@guc.edu.eg / admin123
        </div>
      </div>
    </div>
  );
}

export default App;

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f4ff",
    fontFamily: "system-ui, sans-serif",
    padding: 24,
    position: "relative",
    overflow: "hidden",
  },
  bgCircle1: {
    position: "fixed", top: -120, right: -120,
    width: 400, height: 400, borderRadius: "50%",
    backgroundColor: "rgba(59,130,246,0.1)",
    pointerEvents: "none",
  },
  bgCircle2: {
    position: "fixed", bottom: -100, left: -100,
    width: 350, height: 350, borderRadius: "50%",
    backgroundColor: "rgba(139,92,246,0.08)",
    pointerEvents: "none",
  },
  container: {
    maxWidth: 920,
    width: "100%",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: 48,
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginBottom: 16,
  },
  logoIcon: {
    fontSize: 56,
  },
  title: {
    margin: "0 0 4px",
    color: "#0f172a",
    fontSize: 34,
    fontWeight: 800,
    letterSpacing: -0.5,
  },
  subtitle: {
    margin: 0,
    color: "#64748b",
    fontSize: 15,
  },
  instructions: {
    margin: 0,
    color: "#94a3b8",
    fontSize: 14,
  },
  rolesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 20,
    marginBottom: 32,
  },
  roleCard: {
    padding: "28px 24px",
    border: "2px solid transparent",
    borderRadius: 20,
    backgroundColor: "white",
    cursor: "pointer",
    textAlign: "left",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    transition: "transform 0.15s, box-shadow 0.15s",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  roleStudent: { borderTopColor: "#3b82f6" },
  roleEmployer: { borderTopColor: "#10b981" },
  roleInstructor: { borderTopColor: "#8b5cf6" },
  roleAdmin: { borderTopColor: "#6366f1" },
  roleIconWrap: {
    fontSize: 36,
  },
  roleTitle: {
    margin: 0,
    color: "#0f172a",
    fontSize: 20,
    fontWeight: 700,
  },
  roleDesc: {
    margin: 0,
    color: "#64748b",
    fontSize: 13,
    lineHeight: 1.6,
    flex: 1,
  },
  roleArrow: {
    position: "absolute",
    right: 20,
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: 18,
    color: "#cbd5e1",
  },
  hint: {
    textAlign: "center",
    fontSize: 12,
    color: "#94a3b8",
    backgroundColor: "white",
    padding: "12px 20px",
    borderRadius: 10,
    border: "1px solid #e2e8f0",
  },
};
