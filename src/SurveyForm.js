
import React, { useState } from "react";
import { db, auth } from "./firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const SurveyForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    field: "",
    location: "",
    availability: [],
    hours: "",
    paid: "",
    companySize: [],
    year: "",
  });

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "availability") {
      setFormData((prev) => ({
        ...prev,
        availability: checked
          ? [...prev.availability, value]
          : prev.availability.filter((month) => month !== value),
      }));
    } else if (type === "checkbox" && name === "companySize") {
      setFormData((prev) => ({
        ...prev,
        companySize: checked
          ? [...prev.companySize, value]
          : prev.companySize.filter((size) => size !== value),
      }));
    } else if (type === "radio") {
      setFormData((prev) => ({ ...prev, [name]: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) {
      alert("No user logged in");
      return;
    }

    try {
      await setDoc(doc(db, "surveyResponses", user.uid), formData);
      navigate("/main");
    } catch (err) {
      console.error(err);
      alert("Error saving survey");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Internship Survey</h1>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.fieldGroup}>
            <span style={styles.label}>Desired Internship Field: </span>
            <select name="field" value={formData.field} onChange={handleChange} style={styles.select} required>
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
            </select>
          </div>

          <div style={styles.fieldGroup}>
            <span style={styles.label}>Internship Location: </span>
            <select name="location" value={formData.location} onChange={handleChange} style={styles.select} required>
              <option value="">Select</option>
              <option value="Local">Local</option>
              <option value="Remote">Remote</option>
              <option value="Either">Either</option>
            </select>
          </div>

          <div style={styles.fieldGroup}>
            <div style={styles.label}>Availability: </div>
            <div style={styles.availabilityGrid}>
              {months.map((month) => (
                <label key={month} style={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="availability"
                    value={month}
                    checked={formData.availability.includes(month)}
                    onChange={handleChange}
                    style={styles.checkbox}
                  />
                  <span style={styles.monthText}>{month}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <span style={styles.label}>Hours per Week: </span>
            <select name="hours" value={formData.hours} onChange={handleChange} style={styles.select} required>
              <option value="">Select</option>
              <option value="5-10">5–10 hours</option>
              <option value="10-15">10–15 hours</option>
              <option value="15-20">15–20 hours</option>
              <option value="20-25">20–25 hours</option>
              <option value="Any">Any</option>
            </select>
          </div>

          <div style={styles.fieldGroup}>
            <span style={styles.label}>Paid: </span>
            <div style={styles.radioGroup}>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="paid"
                  value="Yes"
                  checked={formData.paid === "Yes"}
                  onChange={handleChange}
                  style={styles.radio}
                />
                <span>Yes</span>
              </label>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="paid"
                  value="No"
                  checked={formData.paid === "No"}
                  onChange={handleChange}
                  style={styles.radio}
                />
                <span>No</span>
              </label>
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <div style={styles.label}>Company Size in Employees: </div>
            <div style={styles.companySizeRow}>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="companySize"
                  value="Small(25-50)"
                  checked={formData.companySize.includes("Small(25-50)")}
                  onChange={handleChange}
                  style={styles.checkbox}
                />
                <span>Small(25-50)</span>
              </label>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="companySize"
                  value="Medium(50-100)"
                  checked={formData.companySize.includes("Medium(50-100)")}
                  onChange={handleChange}
                  style={styles.checkbox}
                />
                <span>Medium(50-100)</span>
              </label>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="companySize"
                  value="Large(100+)"
                  checked={formData.companySize.includes("Large(100+)")}
                  onChange={handleChange}
                  style={styles.checkbox}
                />
                <span>Large(100+)</span>
              </label>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="companySize"
                  value="Any"
                  checked={formData.companySize.includes("Any")}
                  onChange={handleChange}
                  style={styles.checkbox}
                />
                <span>Any</span>
              </label>
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <span style={styles.label}>Year: </span>
            <select name="year" value={formData.year} onChange={handleChange} style={styles.select} required>
              <option value="">Select</option>
              <option value="Freshman">Freshman</option>
              <option value="Sophomore">Sophomore</option>
              <option value="Junior">Junior</option>
              <option value="Senior">Senior</option>
            </select>
          </div>

          <div style={styles.bottomSection}>
            <p style={styles.description}>
              Our survey links your profile with these preferences, and matches you with internships that fit your description!
            </p>
            <button type="submit" style={styles.submitButton}>
              Let's Go!
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f3f3f3",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
    fontFamily: "'Maven Pro', sans-serif",
  },
  card: {
    backgroundColor: "#f0f0f0",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "900px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  fieldGroup: {
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "16px",
  },
  label: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#333",
    minWidth: "200px",
    paddingTop: "8px",
  },
  select: {
    padding: "6px 8px",
    fontSize: "14px",
    border: "1px solid #999",
    borderRadius: "4px",
    backgroundColor: "white",
    width: "120px",
  },
  availabilityGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px 16px",
    alignItems: "center",
    marginTop: "8px",
  },
  companySizeRow: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
    marginTop: "8px",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "14px",
    color: "#333",
    cursor: "pointer",
  },
  checkbox: {
    margin: 0,
    width: "16px",
    height: "16px",
  },
  monthText: {
    fontStyle: "italic",
  },
  radioGroup: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
    marginTop: "8px",
  },
  radioLabel: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "14px",
    color: "#333",
    cursor: "pointer",
  },
  radio: {
    margin: 0,
    width: "16px",
    height: "16px",
  },
  bottomSection: {
    textAlign: "center",
    marginTop: "40px",
  },
  description: {
    fontSize: "16px",
    color: "#666",
    marginBottom: "30px",
    lineHeight: "1.5",
  },
  submitButton: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "15px 40px",
    fontSize: "18px",
    fontWeight: "600",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default SurveyForm;
