import React, { useEffect } from "react";

export default function BestsellersBookShowcase({ onBack }) {
  useEffect(() => {
    const handleMessage = (event) => {
      console.log("Received message in React:", event.data);
      if (event.data && event.data.type === "GO_BACK") {
        console.log("Triggering onBack from React!");
        if (onBack) onBack();
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onBack]);

  return (
    <div className="bestsellers-wrapper" style={{ width: "100%", height: "100svh", overflow: "hidden" }}>
      <iframe
        src={`/landing-pages/bestsellers-book-showcase.html?t=${Date.now()}`}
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

