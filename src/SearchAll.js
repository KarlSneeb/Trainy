// SearchAll.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./searchall.css";
import { Home } from "lucide-react"; // ✅ sleek icon

function SearchAll() {
  const [formData, setFormData] = useState({
    field: "",
    location: "",
    availability: [],
    shiftHours: "",
    paid: [],
    companySize: [],
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => {
        const current = prev[name] || [];
        return {
          ...prev,
          [name]: checked
            ? [...current, value]
            : current.filter((v) => v !== value),
        };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/mainpage", { state: { filters: formData } });
  };

  return (
    <div className="searchall-container">
      <div className="searchall-topbar">
        <button className="home-btn" onClick={() => navigate("/mainpage")}>
          <Home size={24} className="home-icon" />
          <span>Home</span>
        </button>
        <h1 className="searchall-title">Search All Internships</h1>
      </div>

      <form className="searchall-form" onSubmit={handleSubmit}>
        {/* Field */}
        <div className="form-section">
          <label>Desired Internship Field</label>
          <select
            name="field"
            value={formData.field}
            onChange={handleChange}
            className="pillbox"
          >
            <option value="">Select</option>
            <option>Tech</option>
            <option>Business</option>
            <option>Medicine</option>
            <option>Law</option>
            <option>Journalism</option>
            <option>Engineering</option>
            <option>Finance</option>
            <option>Public Policy</option>
            <option>Athletics</option>
          </select>
        </div>

        {/* Location */}
        <div className="form-section">
          <label>Internship Location</label>
          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="pillbox"
          >
            <option value="">Select</option>
            <option>Local</option>
            <option>Remote</option>
            <option>Either</option>
          </select>
        </div>

        {/* Availability */}
        <div className="form-section">
          <label>Availability</label>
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
              <label key={month} className="checkbox-pill">
                <input
                  type="checkbox"
                  name="availability"
                  value={month}
                  checked={formData.availability.includes(month)}
                  onChange={handleChange}
                />
                {month}
              </label>
            ))}
          </div>
        </div>

        {/* Shift Hours */}
        <div className="form-section">
          <label>Shift Hours</label>
          <div className="radio-group">
            {[
              "One Period (5 hrs/week or 75 hrs/semester)",
              "Two Periods (10 hrs/week or 150 hrs/semester)",
              "Three Periods (15 hrs/week or 225 hrs/semester)",
            ].map((option) => (
              <label key={option} className="radio-pill">
                <input
                  type="radio"
                  name="shiftHours"
                  value={option}
                  checked={formData.shiftHours === option}
                  onChange={handleChange}
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        {/* Paid */}
        <div className="form-section">
          <label>Paid</label>
          <div className="checkbox-group">
            {["Yes", "No"].map((option) => (
              <label key={option} className="checkbox-pill">
                <input
                  type="checkbox"
                  name="paid"
                  value={option}
                  checked={formData.paid.includes(option)}
                  onChange={handleChange}
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        {/* Company Size */}
        <div className="form-section">
          <label>Company Size</label>
          <div className="checkbox-group">
            {["Small", "Medium", "Large"].map((size) => (
              <label key={size} className="checkbox-pill">
                <input
                  type="checkbox"
                  name="companySize"
                  value={size}
                  checked={formData.companySize.includes(size)}
                  onChange={handleChange}
                />
                {size}
              </label>
            ))}
          </div>
        </div>

        <button type="submit" className="go-btn">
          Let's Go
        </button>
      </form>
    </div>
  );
}

export default SearchAll;
