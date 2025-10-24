// src/SurveyChoiceScreen.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./SurveyChoiceScreen.css"; // ✅ external CSS for consistency

const SurveyChoiceScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="choice-container">
      <h1 className="trainy-header">Trainy</h1>

      <div className="choice-card">
        <h2 className="choice-title">Let’s personalize your internship experience</h2>
        <p className="choice-subtitle">Choose how you’d like to get started:</p>

        <button className="choice-btn primary" onClick={() => navigate("/survey")}>
          Take the Survey
        </button>

        <button className="choice-btn secondary" onClick={() => navigate("/mainpage")}>
          Skip and Browse Internships
        </button>
      </div>
    </div>
  );
};

export default SurveyChoiceScreen;
