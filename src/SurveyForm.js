// src/SurveyForm.js
import React, { useState } from "react";
import { db, auth } from "./firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./survey.css";

const SurveyForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    field: "",
    location: "",
    availability: [],
    shiftHours: "",
    paid: [],
    companySize: [],
  });

  const handleCheckboxChange = (e, field) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      if (checked) {
        return { ...prev, [field]: [...prev[field], value] };
      } else {
        return { ...prev, [field]: prev[field].filter((v) => v !== value) };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (user) {
      await setDoc(doc(db, "surveyResponses", user.uid), formData);
      navigate("/mainpage");
    }
  };

  return (
    <div className="survey-container">
      <form onSubmit={handleSubmit}>
        <h2>Internship Survey</h2>

        {/* Field */}
        <label>Desired internship field:</label>
        <select
          value={formData.field}
          onChange={(e) => setFormData({ ...formData, field: e.target.value })}
        >
          <option value="">Select a field</option>
          <option value="Tech">Tech</option>
          <option value="Business">Business</option>
          <option value="Medicine">Medicine</option>
          <option value="Law">Law</option>
          <option value="Journalism">Journalism</option>
          <option value="Engineering">Engineering</option>
          <option value="Finance">Finance</option>
          <option value="Public Policy">Public Policy</option>
          <option value="Athletics">Athletics</option>
          <option value="Volunteering">Volunteering</option> {/* ✅ new */}
          <option value="Other">Other</option> {/* ✅ new */}
        </select>

        {/* Location */}
        <label>Internship location:</label>
        <select
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
        >
          <option value="">Select a location</option>
          <option value="Local">Local</option>
          <option value="Remote">Remote</option>
          <option value="Either">Either</option>
        </select>

        {/* Availability */}
        <label>Availability (select all that apply):</label>
        <div className="checkbox-group">
          {[
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ].map((month) => (
            <label key={month}>
              <input
                type="checkbox"
                value={month}
                checked={formData.availability.includes(month)}
                onChange={(e) => handleCheckboxChange(e, "availability")}
              />
              {month}
            </label>
          ))}
        </div>

        {/* Shift Hours */}
        <label>Shift hours:</label>
        <select
          value={formData.shiftHours}
          onChange={(e) =>
            setFormData({ ...formData, shiftHours: e.target.value })
          }
        >
          <option value="">Select shift hours</option>
          <option value="One Period">One Period = 5 hrs/week or 75 hrs/semester</option>
          <option value="Two Periods">Two Periods = 10 hrs/week or 150 hrs/semester</option>
          <option value="Three Periods">Three Periods = 15 hrs/week or 225 hrs/semester</option>
        </select>

        {/* Paid */}
        <label>Paid:</label>
        <div className="checkbox-group">
          {["Yes", "No"].map((option) => (
            <label key={option}>
              <input
                type="checkbox"
                value={option}
                checked={formData.paid.includes(option)}
                onChange={(e) => handleCheckboxChange(e, "paid")}
              />
              {option}
            </label>
          ))}
        </div>

        {/* Company Size */}
        <label>Company size:</label>
        <div className="checkbox-group">
          {["Small", "Medium", "Large"].map((size) => (
            <label key={size}>
              <input
                type="checkbox"
                value={size}
                checked={formData.companySize.includes(size)}
                onChange={(e) => handleCheckboxChange(e, "companySize")}
              />
              {size}
            </label>
          ))}
        </div>

        <button type="submit" className="submit-btn">
          Let's Go
        </button>
      </form>
    </div>
  );
};

export default SurveyForm;
