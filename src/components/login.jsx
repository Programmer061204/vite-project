import React, { useState } from "react";
import "./login.css";

export default function RideDashboard() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [rideType, setRideType] = useState("bike");

  const handleBookRide = () => {
    if (!pickup || !drop) {
      alert("Please enter both pickup and drop locations!");
      return;
    }
    alert(`Ride booked! Type: ${rideType}, From: ${pickup} To: ${drop}`);
  };

  return (
    <div className="dashboard">
      {/* Top Bar */}
      <div className="top-bar">
        <h2>Welcome, Rider 🚖</h2>
        <button className="profile-btn">Profile</button>
      </div>

      {/* Map Placeholder */}
      <div className="map">
        <p>🗺 Map will appear here</p>
      </div>

      {/* Ride Form */}
      <div className="ride-form">
        <input
          type="text"
          placeholder="Pickup Location"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
        />
        <input
          type="text"
          placeholder="Drop Location"
          value={drop}
          onChange={(e) => setDrop(e.target.value)}
        />

        {/* Ride Type Selection */}
        <div className="ride-types">
          <label>
            <input
              type="radio"
              name="rideType"
              value="bike"
              checked={rideType === "bike"}
              onChange={(e) => setRideType(e.target.value)}
            />
            🚴 Bike
          </label>
          <label>
            <input
              type="radio"
              name="rideType"
              value="auto"
              checked={rideType === "auto"}
              onChange={(e) => setRideType(e.target.value)}
            />
            🛺 Auto
          </label>
          <label>
            <input
              type="radio"
              name="rideType"
              value="car"
              checked={rideType === "car"}
              onChange={(e) => setRideType(e.target.value)}
            />
            🚗 Car
          </label>
        </div>

        {/* Book Ride Button */}
        <button className="book-btn" onClick={handleBookRide}>
          Book Ride
        </button>
      </div>
    </div>
  );
}
