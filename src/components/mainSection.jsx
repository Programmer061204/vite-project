import React from 'react';
import bgImage from '../assets/mainbg.jpg';
import './main.css';

export default function MainSection({ setShowLogin }) {
  let main = {
    height: '100vh',
    backgroundImage: `url(${bgImage})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '20px',
    alignItems: 'center',
    display: "flex",
    justifyContent: 'space-evenly',
    position: 'relative',
    zIndex: 1
  };

  return (
    <main className='container-fluid' style={main}>
      <div className="exploreBox">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
        <button>Explore Now</button>
      </div>

      <div className="loginbox">
        <label>Email:</label>
        <input type="text" />
        <label>Password:</label>
        <input type="password" />
        <input
          type="button"
          value="Login Now"
          onClick={() => setShowLogin(true)} // ✅ yahi se state change
        />
      </div>
    </main>
  );
}
