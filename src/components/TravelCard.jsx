import React from "react";

export default function TravelCard({ item }) {
  return (
    <div className="card">
      <img className="card-img" src={item.img} alt={item.place} />
      <div className="card-body">
        <div className="meta">
          <span className="pin">📍</span>
          <span className="country">{item.country}</span>
          <a className="map-link" href={item.mapLink} target="_blank" rel="noreferrer">
            View on Google Maps
          </a>
        </div>
        <h2 className="place">{item.place}</h2>
        <p className="dates">{item.dates}</p>
        <p className="desc">{item.description}</p>
      </div>
    </div>
  );
}
