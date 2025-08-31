// File: src/services/authService.js
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/auth';

const register = async (name, email, password) => {
  try {
    const response = await axios.post(`${API_URL}/register`, {
      name,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response.data.message || 'Terjadi kesalahan saat registrasi';
  }
};

const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      password,
    });
    if (response.data.data.token) {
      localStorage.setItem('user_token', response.data.data.token);
    }
    return response.data;
  } catch (error) {
    throw error.response.data.message || 'Terjadi kesalahan saat login';
  }
};

const logout = () => {
  localStorage.removeItem('user_token');
};

const authService = {
  register,
  login,
  logout,
};

export default authService;