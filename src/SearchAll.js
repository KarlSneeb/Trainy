import React, { useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, query } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./searchall.css";

const SearchAll = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    field: "",
    location: "",
    availability: [],
    shiftHours: "",
    paid: [],
    companySize: []
  });

  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        const updated = checked
          ? [...prev[name], value]
          : prev[name].filter((v) => v !== value);
        return { ...prev, [name]: updated };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const internshipsRef = collection(db, "internships");
    const q = query(internshipsRef);
    const querySnapshot = await getDocs(q);
    const filtered = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      filtered.push({ id: doc.id, ...data });
    });

    setResults(filtered);
    navigate("/main"); // You can pass results via context or global state
  };

  const goToHome = () => {
    navigate("/main");
  };

  return (
    <div className="searchall-page">
      <div className="searchall-container">
        <div className="searchall-header">
          <div className="searchall-title-container">
            <h2 className="searchall-title">Search All Internships</h2>
            <button className="home-button" onClick={goToHome}>
              <img src="/home-icon.png" alt="Home" className="home-icon" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="searchall-form">
          {/* Desired Field */}
          <div className="searchall-field">
            <label>Desired internship field:</label>
            <select
              name="field"
              value={formData.field}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Tech">Tech</option>
              <option value="Business">Business</option>
              <option value="Medicine">Medicine</option>
              <option value="Law">Law</option>
              <option value="Journalism">Journalism</option>
              <option value="Engineering">Engineering</option>
              <option value="Finance">Finance</option>
              <option value="Public Policy">Public Policy</option>
              <option value="Athletics">Athletics</option>
              <option value="Volunteering">Volunteering</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Location */}
          <div className="searchall-field">
            <label>Internship location:</label>
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Local">Local</option>
              <option value="Remote">Remote</option>
              <option value="Either">Either</option>
            </select>
          </div>

          {/* Availability */}
          <div className="searchall-field">
            <label>Availability:</label>
            <div className="pillbox-group">
              {[
                "January","February","March","April","May","June",
                "July","August","September","October","November","December"
              ].map((month) => (
                <label key={month} className="pillbox">
                  <input
                    type="checkbox"
                    name="availability"
                    value={month}
                    onChange={handleChange}
                  />
                  {month}
                </label>
              ))}
            </div>
          </div>

          {/* Shift Hours */}
          <div className="searchall-field">
            <label>Shift hours:</label>
            <div className="pillbox-group">
              <label className="pillbox">
                <input
                  type="radio"
                  name="shiftHours"
                  value="One Period"
                  onChange={handleChange}
                />
                One Period
              </label>
              <label className="pillbox">
                <input
                  type="radio"
                  name="shiftHours"
                  value="Two Periods"
                  onChange={handleChange}
                />
                Two Periods
              </label>
              <label className="pillbox">
                <input
                  type="radio"
                  name="shiftHours"
                  value="Three Periods"
                  onChange={handleChange}
                />
                Three Periods
              </label>
            </div>
          </div>

          {/* Paid */}
          <div className="searchall-field">
            <label>Paid:</label>
            <div className="pillbox-group">
              <label className="pillbox">
                <input
                  type="checkbox"
                  name="paid"
                  value="Yes"
                  onChange={handleChange}
                />
                Yes
              </label>
              <label className="pillbox">
                <input
                  type="checkbox"
                  name="paid"
                  value="No"
                  onChange={handleChange}
                />
                No
              </label>
            </div>
          </div>

          {/* Company Size */}
          <div className="searchall-field">
            <label>Company size:</label>
            <div className="pillbox-group">
              {["Small","Medium","Large"].map((size) => (
                <label key={size} className="pillbox">
                  <input
                    type="checkbox"
                    name="companySize"
                    value={size}
                    onChange={handleChange}
                  />
                  {size}
                </label>
              ))}
            </div>
          </div>

          {/* Description above button */}
          <p className="survey-description">
            The ‘Search all Internships’ survey filters through our entire database 
            for internships that match your imputed selection, disregarding your 
            profile preferences!
          </p>

          <button type="submit" className="searchall-button">
            Let&apos;s Go!
          </button>
        </form>

        {/* Scrollable internship grid */}
        <div className="searchall-results">
          {results.map((item) => (
            <div key={item.id} className="internship-card">
              <h3>{item.title || item.id}</h3>
              <p>{item.description || "No description available."}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchAll;
