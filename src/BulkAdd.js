// BulkAdd.js
import React from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

const BulkAdd = () => {
  const internships = [
    {
      title: "American Identity Solutions",
      description:
        "Looking to provide a Highschool Senior with a paid internship. They provide fingerprinting and background checks.",
      field: "Medicine",
      location: "Local",
      companySize: ["Medium(50-100)"], // ✅ array
      paid: ["Yes"], // ✅ array
      availability: ["January", "February", "March"], // ✅ array
      shiftHours: "15", // ✅ match surveyResponses "hours" format
      imageUrl: "https://example.com/logo.png",
      link: "https://americanidentitysolutions.com"
    },
    {
      title: "Tech Future Labs",
      description: "Internship for students interested in AI and robotics.",
      field: "Tech",
      location: "Remote",
      companySize: ["Large(500+)"], // ✅ array
      paid: ["No"], // ✅ array
      availability: ["June", "July", "August"], // ✅ array
      shiftHours: "5",
      imageUrl: "https://example.com/techlabs.png",
      link: "https://techfuturelabs.org/apply"
    }
  ];

  const addInternships = async () => {
    try {
      for (const internship of internships) {
        await addDoc(collection(db, "internships"), internship);
      }
      alert("Internships added!");
    } catch (error) {
      console.error("Error adding internships:", error);
    }
  };

  return <button onClick={addInternships}>Bulk Add Internships</button>;
};

export default BulkAdd;
