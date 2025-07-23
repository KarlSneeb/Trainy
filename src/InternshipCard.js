// src/InternshipCard.js
import React from 'react';
import './InternshipCard.css';

const InternshipCard = ({ title, imageUrl, description, link }) => {
  return (
    <div className="internship-card">
      <img src={imageUrl} alt={title} className="internship-img" />
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <button className="connect-btn">Connect</button>
      </a>
    </div>
  );
};

export default InternshipCard;
