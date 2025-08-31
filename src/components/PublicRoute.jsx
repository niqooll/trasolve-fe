// File: src/components/PublicRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function PublicRoute() {
  const { isAuthenticated } = useAuth();

  // Jika pengguna sudah login, alihkan ke dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Jika belum, izinkan akses ke halaman login/register
  return <Outlet />;
}

export default PublicRoute;