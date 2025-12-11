import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Temporary: directly log in without backend for testing 
    if (email && password) {
      login({ email }, 'dummyToken');
      navigate('/dashboard');
    } else {
      setErrorMsg('Please enter email and password');
    }
  };

  return (
    <div className="auth-container" style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', backgroundColor: '#1f1f1f', borderRadius: '12px', color: '#e0e0e0', boxShadow: '0 0 15px #0a74da' }}>
      <h2 style={{ color: '#0a74da', marginBottom: '1rem', textAlign: 'center' }}>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
        <input 
          type="email" 
          placeholder="Email"
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
          style={{ marginBottom: '15px', padding: '10px', borderRadius: '6px', border: 'none', backgroundColor: '#2b2b2b', color: '#e0e0e0' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required 
          style={{ marginBottom: '15px', padding: '10px', borderRadius: '6px', border: 'none', backgroundColor: '#2b2b2b', color: '#e0e0e0' }}
        />
        <button type="submit" style={{ padding: '10px', borderRadius: '6px', border: 'none', backgroundColor: '#0a74da', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Login</button>
      </form>
      {errorMsg && <p style={{color: 'red', marginTop: '15px', textAlign: 'center'}}>{errorMsg}</p>}
      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        Don't have an account? <Link to="/signup" style={{ color: '#0a74da', textDecoration: 'none' }}>Sign Up</Link>
      </p>
    </div>
  );
}

export default Login;
