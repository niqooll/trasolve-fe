// File: src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import { getMe } from '../services/apiService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('user_token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('user_token');
      if (token) {
        try {
          const userData = await getMe(); // Gunakan getMe di sini
          setUser(userData);
          setToken(token);
        } catch (error) {
          authService.logout();
          setUser(null);
          setToken(null);
        }
      }
      setIsLoading(false);
    };
    initializeAuth();
  }, []);

  const refreshUser = async () => {
    try {
      const userData = await getMe();
      setUser(userData);
    } catch (error) {
      console.error("Gagal refresh user:", error);
      logout(); // Logout jika token tidak valid lagi
    }
  };

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    setToken(data.data.token); // Ini akan memicu useEffect untuk mengambil data user
    return data;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setToken(null);
  };

  const value = {
    user,
    refreshUser,
    isLoading,
    login,
    logout,
    isAuthenticated: !!token,
  };

  if (isLoading) {
    return <div>Loading Application...</div>;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};