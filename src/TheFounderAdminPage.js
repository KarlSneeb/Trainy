// TheFounderAdminPage.js
import React, { useState } from "react";
import { auth, db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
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
          const colRef = collection(db, "internships");
          for (let row of results.data) {
            // Convert availability and paid to arrays if needed
            if (row.availability) row.availability = row.availability.split(",");
            if (row.paid) row.paid = row.paid.split(",");
            await addDoc(colRef, row);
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
    <div
