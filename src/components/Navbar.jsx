import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
  backgroundColor: '#121212',
  padding: '10px 40px',
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',  // Center horizontally
  alignItems: 'center',
  color: '#e0e0e0',
  boxShadow: '0 2px 4px #0a74da',
  position: 'fixed',          // Fix to top
  top: 0,
  left: 0,
  width: '100%',
  zIndex: 10,
}}>
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '30px'           // Space out nav items
  }}>
    <span style={{fontWeight: 'bold', fontSize: '1.6rem', color: '#0a74da'}}>
      Disaster Alert Platform
    </span>
    <Link to="/dashboard" style={{color: '#e0e0e0', fontWeight: 'bold', textDecoration: 'none'}}>Dashboard</Link>
    {user ? (
      <>
        <span style={{marginLeft: '10px'}}>Hello, {user.email}</span>
        <button onClick={handleLogout} style={{
          backgroundColor: '#0a74da',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '6px',
          color: 'white',
          cursor: 'pointer',
          marginLeft: '20px'
        }}>Logout</button>
      </>
    ) : (
      <>
        <Link to="/login" style={{color: '#0a74da', marginLeft: '20px'}}>Login</Link>
        <Link to="/signup" style={{color: '#0a74da', marginLeft: '15px'}}>Sign Up</Link>
      </>
    )}
  </div>
</nav>

  );
}

export default Navbar;
