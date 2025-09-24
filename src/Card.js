import React, { useState } from "react";
import "./card.css";

const Card = ({ internship }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card">
      {/* Internship Image */}
      {internship.image && (
        <div className="card-image-wrapper">
          <img
            src={internship.image}
            alt={internship.title || "Internship"}
            className="card-image"
          />
        </div>
      )}

      {/* Internship Info */}
      <div className="card-content">
        <h2 className="card-title">
          {internship.title || "Untitled Internship"}
        </h2>

        <p className={`card-description ${expanded ? "expanded" : ""}`}>
          {internship.description || "No description available."}
        </p>

        {/* Read More toggle */}
        {internship.description && internship.description.length > 100 && (
          <button
            className="read-more"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Read Less" : "Read More"}
          </button>
        )}

        <div className="card-tags">
          {internship.field && <span className="tag">📂 {internship.field}</span>}
          {internship.location && <span className="tag">📍 {internship.location}</span>}
          {internship.companySize && (
            <span className="tag">🏢 {internship.companySize}</span>
          )}
          {internship.paid && <span className="tag">💰 {internship.paid}</span>}
        </div>

        {/* ✅ Connect Me Button (opens contact link if available) */}
        {internship.link ? (
          <a
            href={internship.link}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-btn"
          >
            Connect Me
          </a>
        ) : (
          <button className="connect-btn" disabled>
            No Contact Info
          </button>
        )}
      </div>
    </div>
  );
};

export default Card;
