// import React, { useState } from "react";

// function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState([
//     { id: 1, sender: "bot", text: "Hello! How can I assist you today?" }
//   ]);
//   const [input, setInput] = useState("");

//   const toggleChatbot = () => setIsOpen(!isOpen);

//   const sendMessage = () => {
//     if (!input.trim()) return;
//     setMessages([...messages, { id: Date.now(), sender: "user", text: input }]);
//     setInput("");

//     setTimeout(() => {
//       setMessages((prev) => [
//         ...prev,
//         { id: Date.now() + 1, sender: "bot", text: "Thanks for your message! I'm here to help." }
//       ]);
//     }, 1000);
//   };

//   return (
//     <div
//       style={{
//         position: "fixed",
//         right: 20,
//         bottom: 20,
//         width: isOpen ? 320 : 60,
//         height: isOpen ? 420 : 60,
//         backgroundColor: "#1f1f1f",
//         borderRadius: 12,
//         boxShadow: "0 0 15px #0a74a",
//         color: "#e0e0e0",
//         display: "flex",
//         flexDirection: "column",
//         transition: "width 0.3s, height 0.3s",
//         overflow: "hidden",
//         zIndex: 1000
//       }}
//     >
//       <div
//         onClick={toggleChatbot}
//         style={{
//           backgroundColor: "#0a74a",
//           padding: 10,
//           cursor: "pointer",
//           fontWeight: "bold",
//           textAlign: "center",
//           userSelect: "none"
//         }}
//       >
//         {isOpen ? "Close" : "Chat"}
//       </div>
//       {isOpen && (
//         <>
//           <div style={{ flex: 1, padding: 10, overflowY: "auto", fontSize: 14 }}>
//             {messages.map((msg) => (
//               <div
//                 key={msg.id}
//                 style={{
//                   marginBottom: 10,
//                   textAlign: msg.sender === "user" ? "right" : "left"
//                 }}
//               >
//                 <span
//                   style={{
//                     background: msg.sender === "user" ? "#0a74a" : "#333",
//                     padding: "8px 12px",
//                     borderRadius: 15,
//                     display: "inline-block",
//                     maxWidth: "80%",
//                     wordWrap: "break-word"
//                   }}
//                 >
//                   {msg.text}
//                 </span>
//               </div>
//             ))}
//           </div>
//           <div
//             style={{
//               padding: 10,
//               borderTop: "1px solid #333",
//               display: "flex"
//             }}
//           >
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//               placeholder="Type your message"
//               style={{
//                 flex: 1,
//                 borderRadius: 20,
//                 border: "none",
//                 padding: "8px 15px",
//                 marginRight: 8,
//                 backgroundColor: "#2b2b2b",
//                 color: "#e0e0e0",
//                 outline: "none"
//               }}
//             />
//             <button
//               onClick={sendMessage}
//               style={{
//                 backgroundColor: "#0a74a",
//                 border: "none",
//                 borderRadius: 20,
//                 color: "#fff",
//                 padding: "8px 16px",
//                 cursor: "pointer"
//               }}
//             >
//               Send
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Chatbot;
import React, { useState, useEffect } from "react";

// Sample knowledge base for demonstration.
// Add lat, lon, phone, timings for hospitals.
const knowledgeBase = {
  thiruvallur: {
    hospitals: [
      { name: "ESI Hospital Thiruvallur", phone: "044-27690000", timings: "24/7", lat: 13.1752, lon: 79.9782 },
      { name: "Government Hospital Thiruvallur", phone: "044-27691234", timings: "24/7", lat: 13.1770, lon: 79.9790 },
    ],
    hotels: [
      { name: "Hotel Grand Chennai", phone: "044-27693333", timings: "24/7" },
    ],
    restaurants: [
      { name: "Thiruvallur Veg Delight", phone: "044-27695555", timings: "7am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  chennai: {
    hospitals: [
      { name: "Apollo Hospital", phone: "044-2829 3333", timings: "24/7", lat: 13.067439, lon: 80.237617 },
      { name: "Fortis Malar Hospital", phone: "044-2433 2222", timings: "24/7", lat: 13.040999, lon: 80.234566 },
      { name: "MIOT International", phone: "044-2450 3333", timings: "24/7", lat: 13.010101, lon: 80.230230 },
    ],
    hotels: [
      { name: "ITC Grand Chola", phone: "044-6611 1234", timings: "24/7" },
      { name: "The Leela Palace", phone: "044-2820 3030", timings: "24/7" },
    ],
    restaurants: [
      { name: "Dakshin", phone: "044-2434 5678", timings: "10am - 10pm" },
      { name: "Southern Spice", phone: "044-2827 2827", timings: "11am - 11pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  kancheepuram: {
    hospitals: [
      { name: "Kanchipuram Government Hospital", phone: "044-27222333", timings: "24/7", lat: 12.8342, lon: 79.7036 },
      { name: "KMC Hospital", phone: "044-27220000", timings: "9am - 9pm", lat: 12.8370, lon: 79.7045 },
    ],
    hotels: [
      { name: "Hotel Kanchipuram Residency", phone: "044-27229999", timings: "24/7" },
    ],
    restaurants: [
      { name: "Kanchipuram Tiffin Center", phone: "044-27228888", timings: "7am - 10pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  villupuram: {
    hospitals: [
      { name: "Villupuram Government Hospital", phone: "04146-220000", timings: "24/7", lat: 11.7590, lon: 79.4900 },
    ],
    hotels: [
      { name: "Hotel Sri Cholan", phone: "04146-220111", timings: "24/7" },
    ],
    restaurants: [
      { name: "Sri Annapoorna Veg Restaurant", phone: "04146-220222", timings: "7am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  cuddalore: {
    hospitals: [
      { name: "Cuddalore Government Hospital", phone: "04142-221111", timings: "24/7", lat: 11.7448, lon: 79.7652 },
    ],
    hotels: [
      { name: "Hotel Palm Tree", phone: "04142-221222", timings: "24/7" },
    ],
    restaurants: [
      { name: "Cuddalore Tasty Bites", phone: "04142-221333", timings: "8am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  nagapatinam: {
    hospitals: [
      { name: "Nagapattinam Govt Hospital", phone: "04365-220012", timings: "24/7", lat: 10.7632, lon: 79.8387 },
    ],
    hotels: [
      { name: "Hotel Seaside", phone: "04365-220111", timings: "24/7" },
    ],
    restaurants: [
      { name: "Nagapattinam Veg Restaurant", phone: "04365-220222", timings: "7am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  thiruvarur: {
    hospitals: [
      { name: "Thiruvarur Hospital", phone: "04366-220123", timings: "24/7", lat: 10.7777, lon: 79.6333 },
    ],
    hotels: [
      { name: "Hotel Tiru Palace", phone: "04366-220321", timings: "24/7" },
    ],
    restaurants: [
      { name: "Tiru Veg Delight", phone: "04366-220456", timings: "7am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  pudukkottai: {
    hospitals: [
      { name: "Pudukkottai Govt Hospital", phone: "04322-226789", timings: "24/7", lat: 10.3820, lon: 78.8206 },
    ],
    hotels: [
      { name: "Hotel Pudu Inn", phone: "04322-226999", timings: "24/7" },
    ],
    restaurants: [
      { name: "Pudukkottai Meals", phone: "04322-227111", timings: "7am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  ramanathapuram: {
    hospitals: [
      { name: "Ramanathapuram Hospital", phone: "04567-230111", timings: "24/7", lat: 9.3762, lon: 78.8290 },
    ],
    hotels: [
      { name: "Hotel Raman", phone: "04567-230222", timings: "24/7" },
    ],
    restaurants: [
      { name: "Raman Pattinam Restaurant", phone: "04567-230333", timings: "8am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  thoothukudi: {
    hospitals: [
      { name: "Thoothukudi Medical Hospital", phone: "0461-235111", timings: "24/7", lat: 8.7730, lon: 78.1348 },
    ],
    hotels: [
      { name: "Hotel Madurai", phone: "0461-235222", timings: "24/7" },
    ],
    restaurants: [
      { name: "Thoothukudi Food Corner", phone: "0461-235333", timings: "7am - 10pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  tirunelveli: {
    hospitals: [
      { name: "Tirunelveli Medical Centre", phone: "0462-238111", timings: "24/7", lat: 8.7322, lon: 77.7000 },
    ],
    hotels: [
      { name: "Hotel Tirunelveli Towers", phone: "0462-238222", timings: "24/7" },
    ],
    restaurants: [
      { name: "Tirunelveli Famous Cuisine", phone: "0462-238333", timings: "7am - 10pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
  kanniyakumari: {
    hospitals: [
      { name: "Kanyakumari Medical Hospital", phone: "04652-220111", timings: "24/7", lat: 8.0883, lon: 77.5385 },
    ],
    hotels: [
      { name: "Hotel Sea View", phone: "04652-220222", timings: "24/7" },
    ],
    restaurants: [
      { name: "Kanyakumari Local Foods", phone: "04652-220333", timings: "7am - 9pm" },
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "Ambulance", phone: "102" },
      { name: "Fire Brigade", phone: "101" },
    ],
  },
};


const toRad = (value) => (value * Math.PI) / 180;

// Haversine formula to calculate distance in km between two lat/lon
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; 
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: "bot", text: "Hello! How can I assist you today?" }
  ]);
  const [input, setInput] = useState("");
  const [lastCity, setLastCity] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    if (isOpen && !userLocation) {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation({
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            });
          },
          () => {
            // User denied or error, ignore gracefully
            setUserLocation(null);
          }
        );
      }
    }
  }, [isOpen, userLocation]);

  const toggleChatbot = () => setIsOpen(!isOpen);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userInput = input.trim().toLowerCase();
    setMessages([...messages, { id: Date.now(), sender: "user", text: input }]);
    setInput("");

    setTimeout(() => {
      let reply = "Thanks for your message! I'm here to help.";

      const cities = Object.keys(knowledgeBase);
      let foundCity = null;
      for (const city of cities) {
        if (userInput.includes(city)) {
          foundCity = city;
          setLastCity(city);
          break;
        }
      }

      const activeCity = foundCity || lastCity;

      if (activeCity && knowledgeBase[activeCity]) {
        const cityInfo = knowledgeBase[activeCity];

        if (userInput.includes("hospital")) {
          if (userLocation) {
            const hospitalsWithDist = cityInfo.hospitals.map((h) => {
              if (h.lat && h.lon) {
                const distance = getDistanceFromLatLonInKm(
                  userLocation.lat,
                  userLocation.lon,
                  h.lat,
                  h.lon
                ).toFixed(2);
                return { ...h, distance };
              }
              return { ...h, distance: null };
            });
            hospitalsWithDist.sort((a, b) => (a.distance || 9999) - (b.distance || 9999));
            const hospitalList = hospitalsWithDist
              .map(
                (h) =>
                  `${h.name} (Phone: ${h.phone}, Open: ${h.timings}${
                    h.distance ? `, ${h.distance} km away` : ""
                  })`
              )
              .join("; ");
            reply = `Nearby Hospitals in ${capitalize(activeCity)}: ${hospitalList}`;
          } else {
            const hospitalList = cityInfo.hospitals
              .map((h) => `${h.name} (Phone: ${h.phone}, Open: ${h.timings})`)
              .join("; ");
            reply = `Hospitals in ${capitalize(activeCity)}: ${hospitalList}`;
          }
        } else if (userInput.includes("hotel")) {
          const hotelList = cityInfo.hotels
            .map((h) => `${h.name}${h.phone ? ` (Phone: ${h.phone})` : ""}`)
            .join("; ");
          reply = `Popular Hotels in ${capitalize(activeCity)}: ${hotelList}`;
        } else if (userInput.includes("restaurant")) {
          const restaurantList = cityInfo.restaurants
            .map((r) => `${r.name}${r.phone ? ` (Phone: ${r.phone})` : ""}`)
            .join("; ");
          reply = `Famous Restaurants in ${capitalize(activeCity)}: ${restaurantList}`;
        } else if (
          userInput.includes("emergency") ||
          userInput.includes("contact") ||
          userInput.includes("police") ||
          userInput.includes("ambulance") ||
          userInput.includes("fire")
        ) {
          const contactsList = cityInfo.emergencyContacts
            .map((c) => `${c.name}: ${c.phone}`)
            .join("; ");
          reply = `Emergency Contacts in ${capitalize(activeCity)}: ${contactsList}`;
        } else if (foundCity) {
          reply = `In ${capitalize(activeCity)}, you can ask about hospitals, hotels, restaurants, or emergency contacts.`;
        }
      } else if (
        userInput.includes("hospital") ||
        userInput.includes("hotel") ||
        userInput.includes("restaurant") ||
        userInput.includes("emergency")
      ) {
        reply = "Please mention a city (e.g., 'hospitals in Chennai').";
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: "bot", text: reply }]);
    }, 900);
  };

  return (
    <div
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        width: isOpen ? 320 : 60,
        height: isOpen ? 420 : 60,
        backgroundColor: "#1f1f1f",
        borderRadius: 12,
        boxShadow: "0 0 15px #0a74a",
        color: "#e0e0e0",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.3s, height 0.3s",
        overflow: "hidden",
        zIndex: 1000,
      }}
    >
      <div
        onClick={toggleChatbot}
        style={{
          backgroundColor: "#0a74a",
          padding: 10,
          cursor: "pointer",
          fontWeight: "bold",
          textAlign: "center",
          userSelect: "none",
        }}
      >
        {isOpen ? "Close" : "Chat"}
      </div>
      {isOpen && (
        <>
          <div style={{ flex: 1, padding: 10, overflowY: "auto", fontSize: 14 }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  marginBottom: 10,
                  textAlign: msg.sender === "user" ? "right" : "left",
                }}
              >
                <span
                  style={{
                    background: msg.sender === "user" ? "#0a74a" : "#333",
                    padding: "8px 12px",
                    borderRadius: 15,
                    display: "inline-block",
                    maxWidth: "80%",
                    wordWrap: "break-word",
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              padding: 10,
              borderTop: "1px solid #333",
              display: "flex",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your message"
              style={{
                flex: 1,
                borderRadius: 20,
                border: "none",
                padding: "8px 15px",
                marginRight: 8,
                backgroundColor: "#2b2b2b",
                color: "#e0e0e0",
                outline: "none",
              }}
            />
            <button
              onClick={sendMessage}
              style={{
                backgroundColor: "#0a74a",
                border: "none",
                borderRadius: 20,
                color: "#fff",
                padding: "8px 16px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Chatbot;
