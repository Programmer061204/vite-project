// src/App.jsx
import React, { useState } from 'react';
import Navbar from './components/navbar.jsx';
import Main from './components/mainSection.jsx';
import Section from './components/section.jsx';
import Login from './components/login.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

function App() {
  const [showLogin, setShowLogin] = useState(false); // ✅ state

  return (
    <>
      {showLogin ? (
        <Login /> // ✅ sirf login page
      ) : (
        <>
          <Navbar />
          <Main setShowLogin={setShowLogin} /> {/* ✅ pass function */}
          <Section />
        </>
      )}
    </>
  );
}

export default App;
