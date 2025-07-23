// src/MainPage.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MainPage.css';
import InternshipCard from './InternshipCard';
import { auth, db } from './firebase';
import { doc, getDoc, collection, getDocs } from 'firebase/firestore';

const MainPage = () => {
  const [userName, setUserName] = useState('');
  const [matchedInternships, setMatchedInternships] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const uid = auth.currentUser?.uid;
      if (!uid) return;

      // Check if the user has submitted the survey
      const surveyDoc = await getDoc(doc(db, 'surveyResponses', uid));
      if (!surveyDoc.exists()) {
        navigate('/survey-choice');
        return;
      }

      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserName(data.name || '');

        const allInternships = await getDocs(collection(db, 'internships'));
        const matched = [];

        allInternships.forEach((doc) => {
          const internship = doc.data();
          if (
            internship.field === data.field ||
            internship.location === data.location
          ) {
            matched.push({ id: doc.id, ...internship });
          }
        });

        setMatchedInternships(matched);
      }
    };

    fetchUserData();
  }, [navigate]);

  return (
    <div className="main-container">
      <div className="top-bar">
        <button className="search-btn">Search All Internships</button>
        <div className="welcome">Welcome, {userName || 'Student'} 👤</div>
      </div>

      <h2 className="section-title">My Matched Internship Opportunities</h2>

      <div className="internship-grid">
        {matchedInternships.map((item) => (
          <InternshipCard
            key={item.id}
            title={item.title}
            image={item.image}
            description={item.description}
            link={item.link}
          />
        ))}
      </div>
    </div>
  );
};

export default MainPage;
