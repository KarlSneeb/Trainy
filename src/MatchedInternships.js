// src/MatchedInternships.js
import React from 'react';
import InternshipCard from './InternshipCard';

const MatchedInternships = () => {
  const internships = [
    {
      title: "Tech Intern at ByteWave",
      imageUrl: "https://via.placeholder.com/300x150.png?text=ByteWave+Tech",
      description: "Work on front-end React projects with mentorship from senior developers.",
      link: "https://bytewave.com/apply",
    },
    {
      title: "Finance Intern at GreenCap",
      imageUrl: "https://via.placeholder.com/300x150.png?text=GreenCap+Finance",
      description: "Assist with portfolio analysis and market research in a dynamic environment.",
      link: "https://greencap.com/intern",
    },
    {
      title: "Athletics Intern at Strive",
      imageUrl: "https://via.placeholder.com/300x150.png?text=Strive+Athletics",
      description: "Support coaching staff and sports management at high school events.",
      link: "https://striveathletics.com/internships",
    }
  ];

  return (
    <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
      {internships.map((internship, index) => (
        <InternshipCard
          key={index}
          title={internship.title}
          imageUrl={internship.imageUrl}
          description={internship.description}
          link={internship.link}
        />
      ))}
    </div>
  );
};

export default MatchedInternships;
