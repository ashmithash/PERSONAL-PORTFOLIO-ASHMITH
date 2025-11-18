// src/components/Hobbies.jsx

import React from 'react';

const hobbiesList = [
  {
    name: "Photography",
    description: "I enjoy capturing landscapes and cityscapes, focusing on composition and light to tell a visual story."
  },
  {
    name: "Reading Sci-Fi/Fantasy",
    description: "Exploring new worlds and complex narratives helps me think creatively and expand my perspective."
  },
  {
    name: "Homebrewing",
    description: "A blend of chemistry and patience, homebrewing is a rewarding hobby that teaches process control and experimentation."
  }
];

function Hobbies() {
  return (
    <section className="hobbies-section">
      <h2>🎨 Hobbies & Interests</h2>
      <ul>
        {hobbiesList.map((hobby, index) => (
          <li key={index}>
            **{hobby.name}:** {hobby.description}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Hobbies;