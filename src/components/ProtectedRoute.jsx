// File: src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth(); // Ambil status login dari "ransel"

  // Jika pengguna sudah login (punya token)
  if (isAuthenticated) {
    return <Outlet />; // Tampilkan halaman yang diminta (misal: Dashboard)
  }

  // Jika tidak, alihkan paksa ke halaman login
  return <Navigate to="/login" replace />;
}

export default ProtectedRoute;