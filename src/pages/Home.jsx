import React from "react";
import Chatbot from "../components/Chatbot";

function Home() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#121212", color: "#e0e0e0", paddingTop: 70 }}>
      <div style={{ maxWidth: 900, margin: "auto", padding: 20 }}>
        <h1>Welcome to Disaster Alert Platform</h1>
        {/* Add more homepage content here */}
      </div>
      <Chatbot />
    </div>
  );
}

export default Home;
