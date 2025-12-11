import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/LoginPage";
// import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard"; // Or your dashboard file
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage/>} />
      <Route path="/signup" element={<SignupPage/>} />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard/>
        
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
