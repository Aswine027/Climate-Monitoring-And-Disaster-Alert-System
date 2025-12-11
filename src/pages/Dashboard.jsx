// import React from "react";
// // import Dashboard from "./Dashboard";
// import CoastalGuardApp from "./CoastalGuardApp";
// import Chatbot from "../components/Chatbot";
// import Navbar from "../components/Navbar";
// import AlertsList from "../components/AlertsList";
// import "../styles/Dashboard.css";

//  function Dashboard() {
//   return (
//     <div
//      style={{
//         display: "flex",
//          flexDirection: "row",
//          alignItems: "flex-start",
//         minHeight: "100vh",
//                  paddingTop: "80px", 
//         backgroundColor: "#121212",
//         position: "relative",
//       }}
//     >
        
//       {}
//       <div style={{ flex: 1, minWidth: "450px", maxWidth: "450px" }}>
//         <Navbar/>
//         <AlertsList/>


//       </div>
//       {}
//       <div style={{ flex: 2 }}>
//         <CoastalGuardApp />
//       </div>
//        {}
//       <Chatbot />
//      </div>
//    );
//  }

//  export default Dashboard;


// import React, { useState } from "react";
// import Chatbot from "../components/Chatbot"; 
// import "../styles/DarkTheme.css";        
// import CoastalGuardApp from "./CoastalGuardApp";
// function Dashboard() {
//   const [recentAlerts, setRecentAlerts] = useState([
     
//     {
//       title: "Flood Warning",
//       severity: "High",
//       location: "City A",
//       time: "2025-09-12 14:00",
//       description: "",
//     },
//     {
//       title: "Earthquake Alert",
//       severity: "Medium",
//       location: "City B",
//       time: "2025-09-12 10:30",
//       description: "",
//     },
//     {
//       title: "Storm Incoming",
//       severity: "Low",
//       location: "City C",
//       time: "2025-09-11 18:00",
//       description: "",
//     },
//   ]);

//   const [weatherInfo, setWeatherInfo] = useState(null);

//   return (
//     <>
//       <div className="dashboard-row">
//         {}
//         <div className="dashboard-alerts-panel">
//           <h2 className="alerts-title">Your Recent Alerts</h2>
//           {recentAlerts.length === 0 ? (
//             <p style={{ color: "#aaa", padding: "12px" }}>
//               No recent weather alerts.
//             </p>
//           ) : (
//             recentAlerts.map((alert, idx) => (
//               <div className="alert-item" key={idx}>
//                 <strong>{alert.title}</strong> - {alert.severity}
//                 <br />
//                 Location: {alert.location}
//                 <br />
//                 Time: {alert.time}
//                 <br />
//                 {alert.description}
//               </div>
//             ))
//           )}
//         </div>

//         {}
//         <div className="map-container">
//           <div id="map" style={{ width: "100%", height: "100%" }}>
//             {}
//           </div>
//           {weatherInfo && (
//             <div id="weather-result" role="region" aria-live="polite">
//               {weatherInfo.error ? (
//                 <p>Error: {weatherInfo.error}</p>
//               ) : (
//                 <>
//                   <h4>Weather in {weatherInfo.name}</h4>
//                   <p>Temperature: {weatherInfo.main.temp}°C</p>
//                   <p>Weather: {weatherInfo.weather[0].description}</p>
//                 </>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
       
//       {}
//       <CoastalGuardApp/>
//       <Chatbot />
//     </>
//   );
// }

// export default Dashboard;

// main code 
// import React, { useState } from "react";
// import CoastalGuardApp from "./CoastalGuardApp"; 
// import Chatbot from "../components/Chatbot";      
// import "../styles/Dashboard.css";                  

// function Dashboard() {
  
//   const [recentAlerts] = useState([
//     {
//       title: "Flood Warning",
//       severity: "High",
//       location: "City A",
//       time: "2025-09-12 14:00",
//       description: "",
//     },
//     {
//       title: "Earthquake Alert",
//       severity: "Medium",
//       location: "City B",
//       time: "2025-09-12 10:30",
//       description: "",
//     },
//     {
//       title: "Storm Incoming",
//       severity: "Low",
//       location: "City C",
//       time: "2025-09-11 18:00",
//       description: "",
//     },
//   ]);

//   return (
//     <>
//     <header className="dashboard-header">
//     <h1>Disaster Alert & Community Safety Platform</h1>
//   </header>
//       <div className="dashboard-row">
//         {}
//         <div className="dashboard-alerts-panel">
//           <h2 className="alerts-title">Your Recent Alerts</h2>
//           {recentAlerts.length === 0 ? (
//             <p style={{ color: "#aaa", padding: "12px" }}>
//               No recent weather alerts.
//             </p>
//           ) : (
//             recentAlerts.map((alert, idx) => (
//               <div className="alert-item" key={idx}>
//                 <strong>{alert.title}</strong> - {alert.severity}
//                 <br />
//                 Location: {alert.location}
//                 <br />
//                 Time: {alert.time}
//                 <br />
//                 {alert.description}
//               </div>
//             ))
//           )}
//         </div>

//         {}
//         <div className="map-container">
//           <CoastalGuardApp />
//         </div>
//       </div>

//       {}
//       <Chatbot />
//     </>
//   );
// }

// export default Dashboard;
import React, { useState } from "react";
import CoastalGuardApp from "./CoastalGuardApp";
import Chatbot from "../components/Chatbot";
import "../styles/DarkTheme.css";

function Dashboard() {
  const [recentAlerts, setRecentAlerts] = useState([
    {
      title: "Flood Warning",
      severity: "High",
      location: "City A",
      time: "2025-09-12 14:00",
      description: "",
    },
    {
      title: "Earthquake Alert",
      severity: "Medium",
      location: "City B",
      time: "2025-09-12 10:30",
      description: "",
    },
    {
      title: "Storm Incoming",
      severity: "Low",
      location: "City C",
      time: "2025-09-11 18:00",
      description: "",
    },
  ]);

  function addWeatherAlert(city, temp, description) {
    const alertTitle = "Weather Alert";
    const severity = description.toLowerCase().includes("rain")
      ? "High"
      : description.toLowerCase().includes("mist")
      ? "Medium"
      : temp < 10
      ? "Low"
      : "Info";
    const time = new Date().toISOString().slice(0, 16).replace("T", " ");
    const alertDescription = `Temperature: ${temp}°C, Weather: ${description}`;

    // Prevent duplicate weather alerts for same city and description (optional)
    const alreadyExists = recentAlerts.some(
      (alert) =>
        alert.title === alertTitle &&
        alert.location === city &&
        alert.description === alertDescription
    );
    if (!alreadyExists) {
      setRecentAlerts((prev) => [
        { title: alertTitle, severity, location: city, time, description: alertDescription },
        ...prev,
      ]);
    }
  }

  return (
    <>
      <div className="dashboard-row">
        <div className="dashboard-alerts-panel">
          <h2 className="alerts-title">Your Recent Alerts</h2>
          {recentAlerts.length === 0 ? (
            <p style={{ color: "#aaa", padding: "12px" }}>No recent weather alerts.</p>
          ) : (
            recentAlerts.map((alert, idx) => (
              <div className="alert-item" key={idx}>
                <strong>{alert.title}</strong> - {alert.severity}
                <br />
                Location: {alert.location}
                <br />
                Time: {alert.time}
                <br />
                {alert.description}
              </div>
            ))
          )}
        </div>
        <div className="map-container">
          <CoastalGuardApp addWeatherAlert={addWeatherAlert} />
        </div>
      </div>
      <Chatbot />
    </>
  );
}

export default Dashboard;
