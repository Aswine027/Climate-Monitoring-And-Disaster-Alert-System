// import React, { useState, useEffect, useRef } from "react";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";
// import "../styles/CoastalGuardApp.css";

// const CoastalGuardApp = () => {
//   const [sidebarVisible, setSidebarVisible] = useState(false);
//   const [weatherInfo, setWeatherInfo] = useState(null);
//   const [searchCity, setSearchCity] = useState("");
//   const mapRef = useRef(null);
//   const mapInstance = useRef(null);

//   useEffect(() => {
//     if (!mapInstance.current) {
      
//       mapInstance.current = L.map(mapRef.current).setView([40.7128, -74.006], 5);

//       L.tileLayer(
//         "https://tile.thunderforest.com/landscape/{z}/{x}/{y}.png?apikey=d9167a98c60f4a84b852053ec4e5ff74",
//         {
//           attribution:
//             '&copy; <a href="https://www.thunderforest.com/">Thunderforest</a> contributors',
//         }
//       ).addTo(mapInstance.current);
//     }

//     // Adjust map size on sidebar toggle
//     setTimeout(() => {
//       mapInstance.current.invalidateSize();
//     }, 300);
//   }, [sidebarVisible]);

  
//   const fetchWeatherData = async (city) => {
//     if (!city) return;
//     const apiKey = "e0d7076dec2cd36a728d92ea2065d87a";
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       if (response.ok) {
//         setWeatherInfo(data);
        
//         mapInstance.current.setView([data.coord.lat, data.coord.lon], 10);
//         L.popup()
//           .setLatLng([data.coord.lat, data.coord.lon])
//           .setContent(
//             `<strong>${data.name}</strong><br>Temperature: ${data.main.temp}°C<br>Weather: ${data.weather[0].description}`
//           )
//           .openOn(mapInstance.current);
//       } else {
//         setWeatherInfo({ error: data.message });
//       }
//     } catch (error) {
//       setWeatherInfo({ error: "Error fetching weather data" });
//     }
//   };

  
//   const handleSearchClick = () => {
//     if (searchCity.trim()) fetchWeatherData(searchCity.trim());
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && searchCity.trim()) {
//       fetchWeatherData(searchCity.trim());
//     }
//   };

//   return (
//     <>
//       {}
//       <nav className="navbar">
//         <i
//           className="fas fa-bars menu-icon"
//           aria-label="Toggle sidebar"
//           onClick={() => setSidebarVisible(!sidebarVisible)}
//           role="button"
//           tabIndex={0}
//           onKeyPress={(e) => {
//             if (e.key === "Enter") setSidebarVisible(!sidebarVisible);
//           }}
//         ></i>
//         <div className="search-container">
//           <input
//             className="search-input"
//             type="text"
//             aria-label="Search city"
//             placeholder="Search"
//             value={searchCity}
//             onChange={(e) => setSearchCity(e.target.value)}
//             onKeyPress={handleKeyPress}
//           />
//           <i
//             className="fas fa-search search-icon"
//             aria-label="Search button"
//             onClick={handleSearchClick}
//             role="button"
//             tabIndex={0}
//             onKeyPress={(e) => {
//               if (e.key === "Enter") handleSearchClick();
//             }}
//           ></i>
//         </div>
//         <div className="navbar-brand">
          
//         </div>
//       </nav>

//       {}
//       <div
//         className={`sidebar${sidebarVisible ? " show" : ""}`}
//         aria-hidden={!sidebarVisible}
//       >
//         <div className="profile-section">
//           <i className="fas fa-user-circle" aria-hidden="true"></i>
//           <p className="profile-name">Name</p>
//         </div>

//         <a href="trynew.html" className="menu-item">
//           <i className="fas fa-sign-in-alt"></i>
//           <span>Sign up/Login</span>
//         </a>
//         <div className="menu-item">
//           <i className="fas fa-bell"></i>
//           <span>Notification</span>
//         </div>
//         <a href="help.html" className="menu-item">
//           <i className="fas fa-question-circle"></i>
//           <span>Help & Support</span>
//         </a>
//         <a href="about.html" className="menu-item">
//           <i className="fas fa-info-circle"></i>
//           <span>About</span>
//         </a>
//       </div>

//       {}
//       {sidebarVisible && (
//         <div
//           className="backdrop show"
//           onClick={() => setSidebarVisible(false)}
//           aria-hidden={!sidebarVisible}
//           tabIndex={-1}
//         ></div>
//       )}

//       {}
//       <div
//         id="map"
//         ref={mapRef}
//         style={{
//           marginLeft: sidebarVisible ? 250 : 0,
//           height: "600px",
//           transition: "margin-left 0.3s ease",
//         }}
//       ></div>

//       {}
//       {weatherInfo && (
//         <div id="weather-result" role="region" aria-live="polite">
//           {weatherInfo.error ? (
//             <p>Error: {weatherInfo.error}</p>
//           ) : (
//             <>
//               <h4>Weather in {weatherInfo.name}</h4>
//               <p>Temperature: {weatherInfo.main.temp}°C</p>
//               <p>Weather: {weatherInfo.weather[0].description}</p>
//             </>
//           )}
//         </div>
//       )}
//     </>
//   );
// };

// export default CoastalGuardApp;

// import React, { useState, useEffect, useRef } from "react";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";
// import "../styles/Dashboard.css"; 

// const CoastalGuardApp = () => {
//   const [sidebarVisible, setSidebarVisible] = useState(true);
//   const [searchCity, setSearchCity] = useState("");
//   const [weatherInfo, setWeatherInfo] = useState(null);
//   const mapRef = useRef(null);
//   const mapInstance = useRef(null);

//   useEffect(() => {
//     if (!mapInstance.current) {
//       mapInstance.current = L.map(mapRef.current).setView([20, 77], 5);
//       L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
//         attribution: "&copy; OpenStreetMap contributors",
//       }).addTo(mapInstance.current);
//     }
//     mapInstance.current.invalidateSize();
//   }, []);

//   const fetchWeatherData = async (city) => {
//     if (!city.trim()) return;
//     const apiKey = "e0d7076dec2cd36a728d92ea2065d87a";
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       if (response.ok) {
//         setWeatherInfo(data);
//         mapInstance.current.setView([data.coord.lat, data.coord.lon], 10);
//         L.popup()
//           .setLatLng([data.coord.lat, data.coord.lon])
//           .setContent(
//             `<strong>${data.name}</strong><br>Temperature: ${data.main.temp}°C<br>Weather: ${data.weather[0].description}`
//           )
//           .openOn(mapInstance.current);
//       } else {
//         setWeatherInfo({ error: data.message });
//       }
//     } catch {
//       setWeatherInfo({ error: "Error fetching weather data" });
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchWeatherData(searchCity);
//   };

//   return (
//     <div className="app-container">
//       <div className={`sidebar${sidebarVisible ? "" : " hidden"}`}>
//         <button type="button" onClick={() => setSidebarVisible(false)} style={{ margin: 10, cursor: "pointer" }}>
//           Close Sidebar
//         </button>
//         <div className="profile-section">
//           <h2>Sidebar Menu</h2>
//           {}
//         </div>
//       </div>

//       <div className="main-content">
//         <nav className="navbar">
//           <button type="button" onClick={() => setSidebarVisible(true)} style={{ cursor: "pointer" }}>
//             Open Sidebar
//           </button>
//           <form onSubmit={handleSearch} className="search-form">
//             <input
//               type="text"
//               placeholder="Search city"
//               value={searchCity}
//               onChange={(e) => setSearchCity(e.target.value)}
//               className="search-input"
//             />
//             <button type="submit" className="search-button">
//               Search
//             </button>
//           </form>
//         </nav>
//         <div ref={mapRef} className="map"></div>
//         {weatherInfo && (
//           <div className="weather-result" role="region" aria-live="polite">
//             {weatherInfo.error ? (
//               <p>Error: {weatherInfo.error}</p>
//             ) : (
//               <>
//                 <h4>Weather in {weatherInfo.name}</h4>
//                 <p>Temperature: {weatherInfo.main.temp} °C</p>
//                 <p>Weather: {weatherInfo.weather[0].description}</p>
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CoastalGuardApp;


// import React, { useState, useEffect, useRef } from "react";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";
// import "../styles/CoastalGuardApp.css";

// const CoastalGuardApp = () => {
//   const [sidebarVisible, setSidebarVisible] = useState(false);
//   const [weatherInfo, setWeatherInfo] = useState(null);
//   const [searchCity, setSearchCity] = useState("");
//   const mapRef = useRef(null);
//   const mapInstance = useRef(null);

//   useEffect(() => {
//     if (!mapInstance.current) {
//       // Initialize the map once
//       mapInstance.current = L.map(mapRef.current).setView([40.7128, -74.006], 5);

//       L.tileLayer(
//         "https://tile.thunderforest.com/landscape/{z}/{x}/{y}.png?apikey=d9167a98c60f4a84b852053ec4e5ff74",
//         {
//           attribution: '&copy; <a href="https://www.thunderforest.com/">Thunderforest</a> contributors',
//         }
//       ).addTo(mapInstance.current);
//     }

//     // Adjust map size on sidebar toggle
//     setTimeout(() => {
//       mapInstance.current.invalidateSize();
//     }, 300);
//   }, [sidebarVisible]); // rerun when sidebar visibility changes

//   // Function to fetch weather data
//   const fetchWeatherData = async (city) => {
//     if (!city) return;
//     const apiKey = "e0d7076dec2cd36a728d92ea2065d87a";
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       if (response.ok) {
//         setWeatherInfo(data);
//         // Move map and set popup
//         mapInstance.current.setView([data.coord.lat, data.coord.lon], 10);
//         L.popup()
//           .setLatLng([data.coord.lat, data.coord.lon])
//           .setContent(
//             `<strong>${data.name}</strong><br>Temperature: ${data.main.temp}°C<br>Weather: ${data.weather[0].description}`
//           )
//           .openOn(mapInstance.current);
//       } else {
//         setWeatherInfo({ error: data.message });
//       }
//     } catch (error) {
//       setWeatherInfo({ error: "Error fetching weather data" });
//     }
//   };

//   // Handlers for search input
//   const handleSearchClick = () => {
//     if (searchCity.trim()) fetchWeatherData(searchCity.trim());
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && searchCity.trim()) {
//       fetchWeatherData(searchCity.trim());
//     }
//   };

//   return (
//     <>
//       {/* Navbar */}
//       <nav className="navbar">
//         <i
//           className="fas fa-bars menu-icon"
//           aria-label="Toggle sidebar"
//           onClick={() => setSidebarVisible(!sidebarVisible)}
//           role="button"
//           tabIndex={0}
//           onKeyPress={(e) => {
//             if (e.key === "Enter") setSidebarVisible(!sidebarVisible);
//           }}
//         ></i>
//         <div className="search-container">
//           <input
//             className="search-input"
//             type="text"
//             aria-label="Search city"
//             placeholder="Search"
//             value={searchCity}
//             onChange={(e) => setSearchCity(e.target.value)}
//             onKeyPress={handleKeyPress}
//           />
//           <i
//             className="fas fa-search search-icon"
//             aria-label="Search button"
//             onClick={handleSearchClick}
//             role="button"
//             tabIndex={0}
//             onKeyPress={(e) => {
//               if (e.key === "Enter") handleSearchClick();
//             }}
//           ></i>
//         </div>
//         <div className="navbar-brand">Disaster Alert And Community Safety Platform</div>
//       </nav>

//       {/* Sidebar */}
//       <div
//         className={`sidebar${sidebarVisible ? " show" : ""}`}
//         aria-hidden={!sidebarVisible}
//       >
//         <div className="profile-section">
//           <i className="fas fa-user-circle" aria-hidden="true"></i>
//           <p className="profile-name">Name</p>
//         </div>

//         <a href="trynew.html" className="menu-item">
//           <i className="fas fa-sign-in-alt"></i>
//           <span>Sign up/Login</span>
//         </a>
//         <div className="menu-item">
//           <i className="fas fa-bell"></i>
//           <span>Notification</span>
//         </div>
//         <a href="help.html" className="menu-item">
//           <i className="fas fa-question-circle"></i>
//           <span>Help & Support</span>
//         </a>
//         <a href="about.html" className="menu-item">
//           <i className="fas fa-info-circle"></i>
//           <span>About</span>
//         </a>
//       </div>

//       {/* Backdrop */}
//       {sidebarVisible && (
//         <div
//           className="backdrop show"
//           onClick={() => setSidebarVisible(false)}
//           aria-hidden={!sidebarVisible}
//           tabIndex={-1}
//         ></div>
//       )}

//       {/* Map Container */}
//       <div
//         id="map"
//         ref={mapRef}
//         style={{
//           marginLeft: sidebarVisible ? 250 : 0,
//           height: "600px",
//           transition: "margin-left 0.3s ease",
//         }}
//       ></div>

//       {/* Weather Result */}
//       {weatherInfo && (
//         <div id="weather-result" role="region" aria-live="polite">
//           {weatherInfo.error ? (
//             <p>Error: {weatherInfo.error}</p>
//           ) : (
//             <>
//               <h4>Weather in {weatherInfo.name}</h4>
//               <p>Temperature: {weatherInfo.main.temp}°C</p>
//               <p>Weather: {weatherInfo.weather[0].description}</p>
//             </>
//           )}
//         </div>
//       )}
//     </>
//   );
// };

// export default CoastalGuardApp;




//main code
// import React, { useState, useEffect, useRef } from "react";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";
// import "../styles/CoastalGuardApp.css"; 

// const CoastalGuardApp = () => {
//   const [searchCity, setSearchCity] = useState("");
//   const [weatherInfo, setWeatherInfo] = useState(null);
//   const mapRef = useRef(null);
//   const mapInstance = useRef(null);

//   useEffect(() => {
//     if (!mapInstance.current) {
//       mapInstance.current = L.map(mapRef.current).setView([20, 77], 5);
//       L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
//         attribution: "&copy; OpenStreetMap contributors",
//       }).addTo(mapInstance.current);
//     }
//     mapInstance.current.invalidateSize();
//   }, []);

//   const fetchWeatherData = async (city) => {
//     if (!city.trim()) return;
//     const apiKey = "e0d7076dec2cd36a728d92ea2065d87a"; // Replace with your key
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       if (response.ok) {
//         setWeatherInfo(data);
//         mapInstance.current.setView([data.coord.lat, data.coord.lon], 10);
//         L.popup()
//           .setLatLng([data.coord.lat, data.coord.lon])
//           .setContent(
//             `<strong>${data.name}</strong><br>Temperature: ${data.main.temp}°C<br>Weather: ${data.weather[0].description}`
//           )
//           .openOn(mapInstance.current);
//       } else {
//         setWeatherInfo({ error: data.message });
//       }
//     } catch {
//       setWeatherInfo({ error: "Error fetching weather data" });
//     }
//   };

//   const handleSearchClick = () => {
//     if (searchCity.trim()) fetchWeatherData(searchCity.trim());
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && searchCity.trim()) {
//       fetchWeatherData(searchCity.trim());
//     }
//   };

//   return (
//     <>
//       <div className="search-bar-container">
//         <input
//           type="text"
//           placeholder="Search city"
//           value={searchCity}
//           onChange={(e) => setSearchCity(e.target.value)}
//           onKeyPress={handleKeyPress}
//           className="search-input-map"
//         />
//         <button onClick={handleSearchClick} className="search-button-map">
//           Search
//         </button>
//       </div>
//       <div ref={mapRef} id="map" style={{ height: "100%", borderRadius: "14px" }} />
//       {weatherInfo && (
//         <div id="weather-result" role="region" aria-live="polite">
//           {weatherInfo.error ? (
//             <p>Error: {weatherInfo.error}</p>
//           ) : (
//             <>
//               <h4>Weather in {weatherInfo.name}</h4>
//               <p>Temperature: {weatherInfo.main.temp}°C</p>
//               <p>Weather: {weatherInfo.weather[0].description}</p>
//             </>
//           )}
//         </div>
//       )}
//     </>
//   );
// };

// export default CoastalGuardApp;

import React, { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../styles/CoastalGuardApp.css";

const CoastalGuardApp = (props) => {
  const [searchCity, setSearchCity] = useState("");
  const [weatherInfo, setWeatherInfo] = useState(null);
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current).setView([20, 77], 5);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(mapInstance.current);
    }
    mapInstance.current.invalidateSize();
  }, []);

  const fetchWeatherData = async (city) => {
    if (!city.trim()) return;
    const apiKey = "e0d7076dec2cd36a728d92ea2065d87a";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (response.ok) {
        setWeatherInfo(data);
        mapInstance.current.setView([data.coord.lat, data.coord.lon], 10);
        L.popup()
          .setLatLng([data.coord.lat, data.coord.lon])
          .setContent(
            `<strong>${data.name}</strong><br>Temperature: ${data.main.temp}°C<br>Weather: ${data.weather[0].description}`
          )
          .openOn(mapInstance.current);

        // Add weather alert to parent dashboard
        if (props.addWeatherAlert) {
          props.addWeatherAlert(data.name, data.main.temp, data.weather[0].description);
        }
      } else {
        setWeatherInfo({ error: data.message });
      }
    } catch {
      setWeatherInfo({ error: "Error fetching weather data" });
    }
  };

  const handleSearchClick = () => {
    if (searchCity.trim()) fetchWeatherData(searchCity.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && searchCity.trim()) {
      fetchWeatherData(searchCity.trim());
    }
  };

  return (
    <>
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search city"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input-map"
        />
        <button onClick={handleSearchClick} className="search-button-map">
          Search
        </button>
      </div>
      <div ref={mapRef} id="map" style={{ height: "100%", borderRadius: "14px" }} />
      {weatherInfo && (
        <div id="weather-result" role="region" aria-live="polite">
          {weatherInfo.error ? (
            <p>Error: {weatherInfo.error}</p>
          ) : (
            <>
              <h4>Weather in {weatherInfo.name}</h4>
              <p>Temperature: {weatherInfo.main.temp}°C</p>
              <p>Weather: {weatherInfo.weather[0].description}</p>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default CoastalGuardApp;
