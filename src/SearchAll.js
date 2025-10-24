import React, { useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, query } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import "./searchall.css";

const SearchAll = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    field: "",
    location: "",
    availability: [],
    shiftHours: "",
    paid: [],
    companySize: [],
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
    navigate("/mainpage");
  };

  const goToHome = () => {
    navigate("/mainpage");
  };

  return (
    <div className="searchall-page">
      <div className="searchall-container">
        <div className="searchall-header">
          <div className="searchall-title-container">
            <h2 className="searchall-title">Search All Internships</h2>
            <button className="home-button" onClick={goToHome}>
              <Home className="home-icon" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="searchall-form">
          <div className="searchall-field">
            <label>Desired internship field:</label>
            <select name="field" value={formData.field} onChange={handleChange}>
              <option value="">Select</option>
              {[
                "Tech",
                "Business",
                "Medicine",
                "Law",
                "Journalism",
                "Engineering",
                "Finance",
                "Public Policy",
                "Athletics",
                "Volunteering",
                "Other",
              ].map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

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

          <div className="searchall-field">
            <label>Availability:</label>
            <div className="pillbox-group">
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

          <div className="searchall-field">
            <label>Shift hours:</label>
            <div className="pillbox-group">
              {["One Period", "Two Periods", "Three Periods"].map((h) => (
                <label key={h} className="pillbox">
                  <input
                    type="radio"
                    name="shiftHours"
                    value={h}
                    onChange={handleChange}
                  />
                  {h}
                </label>
              ))}
            </div>
          </div>

          <div className="searchall-field">
            <label>Paid:</label>
            <div className="pillbox-group">
              {["Yes", "No"].map((p) => (
                <label key={p} className="pillbox">
                  <input
                    type="checkbox"
                    name="paid"
                    value={p}
                    onChange={handleChange}
                  />
                  {p}
                </label>
              ))}
            </div>
          </div>

          <div className="searchall-field">
            <label>Company size:</label>
            <div className="pillbox-group">
              {["Small", "Medium", "Large"].map((size) => (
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

          <p className="survey-description">
            This survey searches our full internship library — independent of
            your profile preferences.
          </p>

          <button type="submit" className="searchall-button">
            Let&apos;s Go!
          </button>
        </form>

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
