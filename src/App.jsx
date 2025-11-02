import React from "react";
import TravelCard from "./components/TravelCard";
import data from "./data";

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="container">
          <div className="logo">my travel journal.</div>
        </div>
      </header>

      <main className="container cards">
        {data.map((item) => (
          <TravelCard key={item.id} item={item} />
        ))}
      </main>
    </div>
  );
}
