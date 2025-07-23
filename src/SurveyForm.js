// src/SurveyForm.js
import React, { useState } from "react";
import { db, auth } from "./firebase";
import { doc, setDoc } from "firebase/firestore";

const SurveyForm = () => {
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
      alert("Survey saved!");
    } catch (err) {
      console.error(err);
      alert("Error saving survey");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="survey-form">
      <h2>Internship Survey</h2>

      <label>Desired Internship Field:</label>
      <select name="field" onChange={handleChange} required>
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

      <label>Internship Location:</label>
      <select name="location" onChange={handleChange} required>
        <option value="">Select</option>
        <option value="Local">Local</option>
        <option value="Remote">Remote</option>
        <option value="Either">Either</option>
      </select>

      <label>Availability (Select all months):</label>
      {months.map((month) => (
        <div key={month}>
          <input
            type="checkbox"
            name="availability"
            value={month}
            onChange={handleChange}
          />
          {month}
        </div>
      ))}

      <label>Hours per Week:</label>
      <select name="hours" onChange={handleChange} required>
        <option value="">Select</option>
        <option value="5-10">5–10 hours</option>
        <option value="10-15">10–15 hours</option>
        <option value="15-20">15–20 hours</option>
        <option value="20-25">20–25 hours</option>
        <option value="Any">Any</option>
      </select>

      <label>Paid:</label>
      <div>
        <input
          type="radio"
          name="paid"
          value="Yes"
          checked={formData.paid === "Yes"}
          onChange={handleChange}
        /> Yes
        <input
          type="radio"
          name="paid"
          value="No"
          checked={formData.paid === "No"}
          onChange={handleChange}
        /> No
      </div>

      <label>Company Size:</label>
      <div>
        <input
          type="checkbox"
          name="companySize"
          value="Small"
          onChange={handleChange}
        /> Small
        <input
          type="checkbox"
          name="companySize"
          value="Medium"
          onChange={handleChange}
        /> Medium
        <input
          type="checkbox"
          name="companySize"
          value="Large"
          onChange={handleChange}
        /> Large
      </div>

      <label>Year:</label>
      <select name="year" onChange={handleChange} required>
        <option value="">Select</option>
        <option value="Freshman">Freshman</option>
        <option value="Sophomore">Sophomore</option>
        <option value="Junior">Junior</option>
        <option value="Senior">Senior</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
};

export default SurveyForm;
