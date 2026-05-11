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
      <div style={styles.bgCircle3} />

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
          {/* Student */}
          <button style={{ ...styles.roleCard, ...styles.roleStudent }} onClick={() => setRole("student")}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ ...styles.roleIconWrap, backgroundColor: '#eff6ff' }}>🎒</div>
            <div>
              <h3 style={styles.roleTitle}>Student</h3>
              <p style={styles.roleDesc}>Create projects, apply for internships, manage your portfolio and collaborate with peers</p>
            </div>
            <div style={{ ...styles.roleTag, backgroundColor: '#dbeafe', color: '#1d4ed8' }}>GUC Email required</div>
            <div style={styles.roleArrow}>→</div>
          </button>

          {/* Employer */}
          <button style={{ ...styles.roleCard, ...styles.roleEmployer }} onClick={() => setRole("employer")}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ ...styles.roleIconWrap, backgroundColor: '#f0fdf4' }}>🏢</div>
            <div>
              <h3 style={styles.roleTitle}>Employer</h3>
              <p style={styles.roleDesc}>Post internships, review applicants, and discover talented GUC students for your company</p>
            </div>
            <div style={{ ...styles.roleTag, backgroundColor: '#dcfce7', color: '#166534' }}>External email</div>
            <div style={styles.roleArrow}>→</div>
          </button>

          {/* Instructor */}
          <button style={{ ...styles.roleCard, ...styles.roleInstructor }} onClick={() => setRole("instructor")}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ ...styles.roleIconWrap, backgroundColor: '#faf5ff' }}>🎓</div>
            <div>
              <h3 style={styles.roleTitle}>Instructor</h3>
              <p style={styles.roleDesc}>Review student projects, provide feedback, manage your courses and supervise Bachelor Projects</p>
            </div>
            <div style={{ ...styles.roleTag, backgroundColor: '#ede9fe', color: '#6d28d9' }}>GUC Email required</div>
            <div style={styles.roleArrow}>→</div>
          </button>

          {/* Admin */}
          <button style={{ ...styles.roleCard, ...styles.roleAdmin }} onClick={() => setRole("admin")}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ ...styles.roleIconWrap, backgroundColor: '#eef2ff' }}>🛡️</div>
            <div>
              <h3 style={styles.roleTitle}>Admin</h3>
              <p style={styles.roleDesc}>Manage users, courses, employers, approve companies and moderate platform content</p>
            </div>
            <div style={{ ...styles.roleTag, backgroundColor: '#e0e7ff', color: '#3730a3' }}>Admin account only</div>
            <div style={styles.roleArrow}>→</div>
          </button>
        </div>

        {/* Demo credentials hint */}
        <div style={styles.hint}>
          <strong>🔑 Demo Credentials:</strong>&nbsp;
          Student: <code>mariam.khalil@guc.edu.eg</code> / <code>123</code> &nbsp;|&nbsp;
          Employer: <code>google@gmail.com</code> / <code>123456</code> &nbsp;|&nbsp;
          Instructor: <code>ahmed.hassan@guc.edu.eg</code> / <code>123</code> &nbsp;|&nbsp;
          Admin: <code>admin@guc.edu.eg</code> / <code>admin123</code>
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
    fontFamily: "system-ui, -apple-system, sans-serif",
    padding: 24,
    position: "relative",
    overflow: "hidden",
  },
  bgCircle1: {
    position: "fixed", top: -120, right: -120,
    width: 400, height: 400, borderRadius: "50%",
    backgroundColor: "rgba(59,130,246,0.08)",
    pointerEvents: "none",
  },
  bgCircle2: {
    position: "fixed", bottom: -100, left: -100,
    width: 350, height: 350, borderRadius: "50%",
    backgroundColor: "rgba(16,185,129,0.07)",
    pointerEvents: "none",
  },
  bgCircle3: {
    position: "fixed", top: "50%", left: "50%",
    transform: "translate(-50%,-50%)",
    width: 800, height: 800, borderRadius: "50%",
    backgroundColor: "rgba(139,92,246,0.03)",
    pointerEvents: "none",
  },
  container: {
    maxWidth: 960,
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
    gap: 18,
    marginBottom: 16,
  },
  logoIcon: {
    fontSize: 56,
  },
  title: {
    margin: "0 0 6px",
    color: "#0f172a",
    fontSize: 34,
    fontWeight: 800,
    letterSpacing: -0.5,
    textAlign: "left",
  },
  subtitle: {
    margin: 0,
    color: "#64748b",
    fontSize: 15,
    textAlign: "left",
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
    marginBottom: 28,
  },
  roleCard: {
    padding: "28px 24px",
    border: "2px solid transparent",
    borderRadius: 20,
    backgroundColor: "white",
    cursor: "pointer",
    textAlign: "left",
    boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  roleStudent: { borderTopColor: "#3b82f6" },
  roleEmployer: { borderTopColor: "#10b981" },
  roleInstructor: { borderTopColor: "#8b5cf6" },
  roleAdmin: { borderTopColor: "#6366f1" },
  roleIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    marginBottom: 4,
  },
  roleTitle: {
    margin: "0 0 4px",
    color: "#0f172a",
    fontSize: 20,
    fontWeight: 700,
  },
  roleDesc: {
    margin: 0,
    color: "#64748b",
    fontSize: 13,
    lineHeight: 1.6,
  },
  roleTag: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: 99,
    fontSize: 11,
    fontWeight: 600,
    width: "fit-content",
  },
  roleArrow: {
    position: "absolute",
    right: 20,
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: 20,
    color: "#cbd5e1",
  },
  hint: {
    textAlign: "center",
    fontSize: 12,
    color: "#64748b",
    backgroundColor: "white",
    padding: "14px 20px",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
    lineHeight: 1.8,
  },
};
