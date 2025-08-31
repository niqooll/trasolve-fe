// File: src/services/apiService.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('user_token');
  if (!token) throw new Error('No token found');
  return { Authorization: `Bearer ${token}` };
};

export const getMe = async () => {
  const response = await axios.get(`${API_BASE_URL}/users/me`, {
    headers: getAuthHeaders(),
  });
  return response.data.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_BASE_URL}/transactions/history`, {
    headers: getAuthHeaders(),
  });
  return response.data.data;
};

export const requestWithdrawal = async (withdrawalData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/withdrawals`, withdrawalData, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    throw error.response.data.message || 'Gagal membuat permintaan penarikan';
  }
};

export const updateMe = async (userData) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/users/me`, userData, {
      headers: getAuthHeaders(),
    });
    return response.data.data;
  } catch (error) {
    throw error.response.data.message || 'Gagal memperbarui profil';
  }
};