import React, { useState, useEffect } from 'react';
import './SearchAllInternships.css';
import { getDatabase, ref, onValue } from 'firebase/database';

export default function SearchAllInternships() {
  const [searchTerm, setSearchTerm] = useState('');
  const [internships, setInternships] = useState([]);

  // Load internships from Firebase
  useEffect(() => {
    const db = getDatabase();
    const internshipsRef = ref(db, 'internships');

    onValue(internshipsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const parsed = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setInternships(parsed);
      }
    });
  }, []);

  // Filter by internship ID (title match)
  const filteredInternships = internships.filter((internship) =>
    internship.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-container">
      <button className="search-header-button">Full Library Search</button>
      <input
        type="text"
        placeholder="Search all internships"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      <div className="internship-grid">
        {filteredInternships.length > 0 ? (
          filteredInternships.map((internship) => (
            <div key={internship.id} className="internship-box">
              {internship.id}
            </div>
          ))
        ) : (
          <div className="no-results">No internships found.</div>
        )}
      </div>
    </div>
  );
}
