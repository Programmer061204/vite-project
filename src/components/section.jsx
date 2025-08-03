import React from 'react'
import bikebg from '../assets/bike.jpg';
import taxibg from '../assets/taxi.jpg';
import cabbg from '../assets/cab.jpg';
import './section.css'
export default function section() {
  return (
  
      <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel" style={{}}>
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={bikebg} className="d-block w-100" alt="..." style={{objectPosition:'center',objectFit:'contain'}}/>
      <div className="carousel-caption d-none d-md-block" style={{color:'orange'}}>
        <h5>First slide label</h5>
        <p>Some representative placeholder content for the first slide.</p>
      </div>
    </div>
    <div className="carousel-item">
          <img src={taxibg} className="d-block w-100" alt="..." style={{objectPosition:'center',objectFit:'contain'}}/>

      <div className="carousel-caption d-none d-md-block"  style={{color:'orange'}}>
        <h5>Second slide label</h5>
        <p>Some representative placeholder content for the second slide.</p>
      </div>
    </div>
    <div className="carousel-item">
          <img src={cabbg} className="d-block w-100" alt="..." style={{objectPosition:'center',objectFit:"contain"}}/>

      <div className="carousel-caption d-none d-md-block text-danger"  style={{color:'orange'}}>
        <h5>Third slide label</h5>
        <p>Some representative placeholder content for the third slide.</p>
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    
  )
}



