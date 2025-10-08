// TheFounderAdminPage.js
import React, { useState } from "react";
import { auth, db } from "./firebase";
import { collection, doc, getDoc, setDoc } from "firebase/firestore";
import Papa from "papaparse"; // npm install papaparse
import { useNavigate } from "react-router-dom";

const TheFounderAdminPage = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Restrict access
  if (auth.currentUser?.uid !== "gku7gt4lvKMm9rfMcirtMR9JMII2") {
    return <div>Access Denied</div>;
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) {
      setMessage("Please select a CSV file first.");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          for (let row of results.data) {
            // Convert availability and paid to arrays
            if (row.availability) row.availability = row.availability.split(",");
            if (row.paid) row.paid = row.paid.split(",");

            // Generate a deterministic unique ID for the internship
            const id = row.title.replace(/\s+/g, "_").toLowerCase(); // can customize if needed
            const docRef = doc(db, "internships", id);

            const docSnap = await getDoc(docRef);
            if (!docSnap.exists()) {
              // If it doesn't exist, create it
              await setDoc(docRef, row);
            } else {
              // Only update if any field changed
              const existing = docSnap.data();
              let changed = false;
              for (let key in row) {
                if (JSON.stringify(row[key]) !== JSON.stringify(existing[key])) {
                  changed = true;
                  break;
                }
              }
              if (changed) await setDoc(docRef, row);
            }
          }

          setMessage("CSV uploaded successfully!");
        } catch (err) {
          console.error(err);
          setMessage("Error uploading CSV.");
        }
      },
      error: (err) => {
        console.error(err);
        setMessage("Error parsing CSV.");
      },
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Upload Page</h1>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button onClick={handleUpload} style={{ marginLeft: "10px" }}>
        Upload CSV
      </button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default TheFounderAdminPage;
