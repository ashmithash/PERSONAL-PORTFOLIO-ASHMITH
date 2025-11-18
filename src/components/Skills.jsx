// src/components/Skills.jsx

import React from 'react';

const skillsList = [
  "JavaScript (ES6+)",
  "React & Redux",
  "HTML5 & CSS3",
  "Node.js & Express",
  "Git/GitHub",
  "Communication (Soft Skill)"
];

function Skills() {
  return (
    <section className="skills-section">
      <h2>🛠️ Technical & Non-Technical Skills</h2>
      <div className="skills-grid">
        {skillsList.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
    </section>
  );
}

export default Skills;