import React, { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./MainPage.css";

const MainPage = () => {
  const [filteredInternships, setFilteredInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedCards, setExpandedCards] = useState({});
  const navigate = useNavigate();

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

        setFilteredInternships(matched);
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
        if (num <= 6) return "one"; // 5 hrs
        if (num <= 12) return "two"; // 10 hrs
        return "three"; // 15+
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
    if (
      filters.location &&
      internship.location &&
      String(internship.location) === String(filters.location)
    ) {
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

  const toggleExpand = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading) return <div className="loading">Loading internships...</div>;

  return (
    <div className="mainpage-container">
      <div className="top-bar">
        <h2 className="welcome">Welcome to Trainy</h2>
        <button className="search-btn" onClick={() => navigate("/searchall")}>
          Search All Internships
        </button>
      </div>

      <h3 className="section-title">Recommended for You</h3>

      <div className="internship-grid">
        {filteredInternships.map((internship) => {
          const isExpanded = expandedCards[internship.id];
          return (
            <div key={internship.id} className="intern-card">
              {internship.imageUrl && (
                <img src={internship.imageUrl} alt={internship.title} className="intern-img" />
              )}

              <h3 className="intern-title">{internship.title}</h3>
              <p className={`intern-description ${isExpanded ? "expanded" : ""}`}>
                {internship.description}
              </p>

              <button className="read-more" onClick={() => toggleExpand(internship.id)}>
                {isExpanded ? "Show Less" : "Read More"}
              </button>

              <div className="pillbox-container">
                {internship.field && <div className="pillbox">{internship.field}</div>}
                {internship.location && <div className="pillbox">{internship.location}</div>}
                {internship.paid && <div className="pillbox">{internship.paid}</div>}
                {internship.companySize && <div className="pillbox">{internship.companySize}</div>}
                {internship.shiftHours && <div className="pillbox">{internship.shiftHours}</div>}
              </div>

              <button
                className="connect-button"
                onClick={() => window.open(internship.link, "_blank")}
              >
                Connect Me
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MainPage;
