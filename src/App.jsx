// src/App.jsx

import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Hobbies from './components/Hobbies';
import Skills from './components/Skills';
// Ensure you replace the default content if Vite left any
// Also ensure to remove the logo imports if they are still there

function App() {
  return (
    <div className="portfolio-container">
      <Header />
      <main>
        <About />
        <Hobbies />
        <Skills />
      </main>
      <footer style={{ textAlign: 'center', padding: '1rem', borderTop: '1px solid #ccc' }}>
        <p>&copy; {new Date().getFullYear()} Ashmith sudheer. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;