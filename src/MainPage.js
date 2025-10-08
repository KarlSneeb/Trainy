// MainPage.js
import React, { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import { collection, getDocs, doc, getDoc, addDoc } from "firebase/firestore";
// removed unused useNavigate import
import Papa from "papaparse"; // ✅ npm install papaparse
import "./MainPage.css";
import Card from "./Card";

const MainPage = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [csvFile, setCsvFile] = useState(null);
  const [uploadMsg, setUploadMsg] = useState("");
  // removed unused navigate variable

  // --- DATA SHAPE CHECK ---
  useEffect(() => {
    const checkDataShape = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const userDoc = await getDoc(doc(db, "surveyResponses", user.uid));
        if (!userDoc.exists()) return;

        const snapshot = await getDocs(collection(db, "internships"));
        if (snapshot.empty) return;

        console.log("Sample internship:", snapshot.docs[0].data());
      } catch (err) {
        console.error("Error checking data shape:", err.message || err, err.code || "");
      }
    };

    checkDataShape();
  }, []);

  // --- FETCH FILTERED INTERNSHIPS ---
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          setLoading(false);
          return;
        }

        const userDoc = await getDoc(doc(db, "surveyResponses", user.uid));
        const filters = userDoc.exists() ? userDoc.data() : {};

        const querySnapshot = await getDocs(collection(db, "internships"));
        const matched = [];

        querySnapshot.forEach((docSnap) => {
          const internship = docSnap.data();
          if (matchesEnough(filters, internship)) {
            matched.push({ id: docSnap.id, ...internship });
          }
        });

        setInternships(matched);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching internships:", error.message || error, error.code || "");
        setLoading(false);
      }
    };

    fetchInternships();
  }, []);

  // --- MATCHING LOGIC ---
  const matchesEnough = (filters, internship) => {
    if (!filters || !internship) return false;

    const toArray = (val) => {
      if (!val && val !== 0) return [];
      if (Array.isArray(val)) return val.map((v) => String(v).trim());
      if (typeof val === "string") {
        if (val.includes(",")) return val.split(",").map((s) => s.trim());
        if (val.includes(";")) return val.split(";").map((s) => s.trim());
        return [val.trim()];
      }
      return [String(val).trim()];
    };

    const getShiftKey = (val, fallbackObj = {}) => {
      let v = val ?? fallbackObj.shiftHours ?? fallbackObj.hours ?? "";
      if (v === null || v === undefined) return null;
      const digits = String(v).replace(/[^\d]/g, "");
      const num = parseInt(digits, 10);
      if (!Number.isNaN(num)) {
        if (num <= 6) return "one";    // 5 hrs
        if (num <= 12) return "two";   // 10 hrs
        return "three";                // 15+
      }
      const s = String(v).toLowerCase();
      if (s.includes("one") || s.includes("5")) return "one";
      if (s.includes("two") || s.includes("10")) return "two";
      if (s.includes("three") || s.includes("15")) return "three";
      return null;
    };

    let score = 0;
    let fieldMatch = false;

    if (filters.field && internship.field && String(internship.field) === String(filters.field)) {
      score++;
      fieldMatch = true;
    }
    if (filters.location && internship.location &&
        String(internship.location) === String(filters.location)) {
      score++;
    }
    const filterShift = getShiftKey(filters.shiftHours, filters);
    const internshipShift = getShiftKey(internship.shiftHours ?? internship.hours, internship);
    if (filterShift && internshipShift && filterShift === internshipShift) {
      score++;
    }
    const fAvail = toArray(filters.availability);
    const iAvail = toArray(internship.availability);
    if (fAvail.length && iAvail.length) {
      const overlap = fAvail.some((v) => iAvail.includes(v));
      if (overlap) score++;
    }
    const fPaid = toArray(filters.paid);
    const iPaid = toArray(internship.paid);
    if (fPaid.length && iPaid.length) {
      const overlap = fPaid.some((v) => iPaid.includes(v));
      if (overlap) score++;
    }
    const fSize = toArray(filters.companySize);
    const iSize = toArray(internship.companySize);
    if (fSize.length && iSize.length) {
      const match = fSize.some((fs) =>
        iSize.some((is) => {
          const a = String(is).toLowerCase();
          const b = String(fs).toLowerCase();
          return a.includes(b) || b.includes(a);
        })
      );
      if (match) score++;
    }

    return fieldMatch && score >= 3;
  };

  // --- CSV Upload ---
  const handleFileChange = (e) => {
    setCsvFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!csvFile) {
      setUploadMsg("Please select a CSV file first.");
      return;
    }

    Papa.parse(csvFile, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const colRef = collection(db, "internships");
          for (let row of results.data) {
            if (row.availability) row.availability = row.availability.split(",").map((s) => s.trim());
            if (row.paid) row.paid = row.paid.split(",").map((s) => s.trim());
            if (row.companySize) row.companySize = row.companySize.split(",").map((s) => s.trim());
            await addDoc(colRef, row);
          }
          setUploadMsg("✅ CSV uploaded successfully!");
        } catch (err) {
          console.error(err);
          setUploadMsg("❌ Error uploading CSV.");
        }
      },
      error: (err) => {
        console.error(err);
        setUploadMsg("❌ Error parsing CSV.");
      },
    });
  };

  if (loading) return <p>Loading internships...</p>;

  return (
    <div className="mainpage-container">
      <h1 className="mainpage-title">Recommended Internships</h1>

      {/* Admin Upload Section - only for your UID */}
      {auth.currentUser?.uid === "gku7gt4lvKMm9rfMcirtMR9JMII2" && (
        <div className="admin-upload-container">
          <h2>Admin Upload</h2>
          <input type="file" accept=".csv" onChange={handleFileChange} />
          <button className="upload-btn" onClick={handleUpload}>
            Upload Internships from CSV
          </button>
          {uploadMsg && <p className="upload-msg">{uploadMsg}</p>}
        </div>
      )}

      <div className="internship-grid">
        {internships.length > 0 ? (
          internships.map((internship) => (
            <Card key={internship.id} internship={internship} />
          ))
        ) : (
          <p>No internships match your preferences yet.</p>
        )}
      </div>
    </div>
  );
};

export default MainPage;
