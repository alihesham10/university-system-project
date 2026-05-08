// App.jsx
import React, { useState } from "react";
import StudentDashboard from "./components/StudentDashboard";
import EmployerDashboard from "./components/EmployerDashboard";

function App() {
  const [role, setRole] = useState("");

  if (role === "student") {
    return <StudentDashboard />;
  }

  if (role === "employer") {
    return <EmployerDashboard />;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>GUC Internship System</h1>
      <button style={styles.btn} onClick={() => setRole("student")}>
        Student
      </button>
      <button style={styles.btn} onClick={() => setRole("employer")}>
        Employer
      </button>
    </div>
  );
}

export default App;

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    gap: 20,
  },
  title: {
    color: "#1e3a8a",
  },
  btn: {
    width: 200,
    padding: 15,
    border: "none",
    borderRadius: 10,
    backgroundColor: "#3b82f6",
    color: "white",
    fontSize: 16,
    cursor: "pointer",
  },
};