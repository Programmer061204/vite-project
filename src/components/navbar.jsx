import React from 'react'
import './navbar.css'
function navbar() {


  const navbar = {

   
    position: "fixed",
    top: 0,
    left: 0,
    width:'100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: "space-between",
    padding: '20px',
    backgroundColor: "orange",
      zIndex: '1000', /* Navbar sabse upar */
    width:'100vw'
  }
  const links = {

    display: 'flex',
    gap: '50px',
  }
  return (
    <>

      <nav className="navbar" style={navbar}>
        <div className="logo">Ride-It</div>
        <div className="links" style={links}>
          <a href="" className="links">home</a><a href="" className="links">About</a><a href="" className="links">Contact</a><a href="" className="links">Services</a>
        </div>
      </nav>
    </>
  )
}

export default navbar
