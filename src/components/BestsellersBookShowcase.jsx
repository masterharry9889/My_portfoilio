import React from "react";

export default function BestsellersBookShowcase() {
  return (
    <div className="bestsellers-wrapper" style={{ width: "100%", height: "100svh", overflow: "hidden" }}>
      <iframe
        src="/landing-pages/bestsellers-book-showcase.html"
        title="Aniket Verma Portfolio Showcase"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          display: "block",
          backgroundColor: "#29251d" // Matches the iframe ink background
        }}
      />
    </div>
  );
}

