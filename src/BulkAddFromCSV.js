// BulkAddFromCSV.js
import React from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import Papa from "papaparse";

const BulkAddFromCSV = () => {
  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          for (const row of results.data) {
            // Normalize row data
            const internship = {
              title: row.title || "",
              description: row.description || row.desription || "",
              image: row.imageUrl || "",
              field: row.field || "",
              location: row.location || "",
              companySize: row.companySize ? [row.companySize] : [],
              paid: row.paid ? [row.paid] : [],
              availability: row.availability
                ? row.availability.split(",").map((m) => m.trim())
                : [],
              shiftHours: row.shiftHours || "",
              link: row.link || ""
            };

            await addDoc(collection(db, "internships"), internship);
          }
          alert("CSV uploaded and internships added to Firestore!");
        } catch (error) {
          console.error("Error adding internships:", error);
        }
      },
    });
  };

  return (
    <div>
      <h2>Upload Internship CSV</h2>
      <input type="file" accept=".csv" onChange={handleFileUpload} />
    </div>
  );
};

export default BulkAddFromCSV;
