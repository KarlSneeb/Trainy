// src/SurveyChoiceScreen.js
import React from "react";
import { useNavigate } from "react-router-dom";

const SurveyChoiceScreen = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Let’s personalize your internship experience</h2>
        <p style={styles.subtitle}>Choose how you’d like to get started:</p>
        <button style={styles.button} onClick={() => navigate("/survey")}>
          🎯 Take the Survey
        </button>
        <button style={{ ...styles.button, backgroundColor: "#ccc", color: "#333" }} onClick={() => navigate("/main")}>
          🔍 Skip and Browse Internships
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "90%",
    maxWidth: "400px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "14px",
    marginBottom: "25px",
  },
  button: {
    display: "block",
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    fontSize: "16px",
    fontWeight: "600",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

export default SurveyChoiceScreen;
