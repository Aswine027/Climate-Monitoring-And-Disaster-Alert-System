import axios from 'axios';

const API_URL = 'http://localhost:5000/api';  // Replace with your backend URL

export async function signupUser(email, password) {
  const response = await axios.post(`${API_URL}/auth/signup`, { email, password });
  return response.data;  // expects JWT token or success message
}

export async function loginUser(email, password) {
  const response = await axios.post(`${API_URL}/auth/login`, { email, password });
  return response.data;  // expects JWT token and user info
}
