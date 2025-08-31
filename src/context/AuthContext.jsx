// File: src/context/AuthContext.jsx - Fix authentication flow
import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import { getMe } from '../services/apiService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      setIsLoading(true);
      const storedToken = localStorage.getItem('user_token');
      
      if (storedToken) {
        try {
          setToken(storedToken); // Set token dulu
          const userData = await getMe();
          setUser(userData);
        } catch (error) {
          console.error("Token tidak valid:", error);
          // Clear invalid token
          localStorage.removeItem('user_token');
          setUser(null);
          setToken(null);
        }
      }
      setIsLoading(false);
    };
    
    initializeAuth();
  }, []);

  const refreshUser = async () => {
    if (!token) return;
    
    try {
      const userData = await getMe();
      setUser(userData);
    } catch (error) {
      console.error("Gagal refresh user:", error);
      logout();
    }
  };

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      const newToken = response.data.token;
      
      // Set token dan ambil user data
      setToken(newToken);
      localStorage.setItem('user_token', newToken);
      
      // Fetch user data setelah login
      const userData = await getMe();
      setUser(userData);
      
      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setToken(null);
    // Force reload untuk memastikan state bersih
    window.location.href = '/login';
  };

  const value = {
    user,
    token,
    refreshUser,
    isLoading,
    login,
    logout,
    isAuthenticated: !!token && !!user, // Pastikan token DAN user ada
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Application...</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};