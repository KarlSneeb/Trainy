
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
            <label style={styles.label}>Desired Internship Field: </label>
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
            <label style={styles.label}>Internship Location: </label>
            <select name="location" value={formData.location} onChange={handleChange} style={styles.select} required>
              <option value="">Select</option>
              <option value="Local">Local</option>
              <option value="Remote">Remote</option>
              <option value="Either">Either</option>
            </select>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Availability: </label>
            <div style={styles.checkboxGrid}>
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
                  {month}
                </label>
              ))}
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Hours per Week: </label>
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
            <label style={styles.label}>Paid: </label>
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
                Yes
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
                No
              </label>
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Company Size in Employees: </label>
            <div style={styles.checkboxRow}>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="companySize"
                  value="Small(25-50)"
                  checked={formData.companySize.includes("Small(25-50)")}
                  onChange={handleChange}
                  style={styles.checkbox}
                />
                Small(25-50)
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
                Medium(50-100)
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
                Large(100+)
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
                Any
              </label>
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Year: </label>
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
    alignItems: "center",
    padding: "20px",
    fontFamily: "'Maven Pro', sans-serif",
  },
  card: {
    backgroundColor: "#f0f0f0",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "800px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#333",
    display: "inline-block",
  },
  select: {
    padding: "8px 12px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    backgroundColor: "white",
    width: "150px",
    display: "inline-block",
    marginLeft: "10px",
  },
  checkboxGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px",
    marginTop: "8px",
  },
  checkboxRow: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "8px",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    color: "#333",
    fontStyle: "italic",
  },
  checkbox: {
    margin: 0,
  },
  radioGroup: {
    display: "flex",
    gap: "20px",
    marginTop: "8px",
  },
  radioLabel: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    color: "#333",
  },
  radio: {
    margin: 0,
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
