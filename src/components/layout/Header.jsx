// File: src/components/layout/Header.jsx
import React from 'react';
import { RiMenuLine } from 'react-icons/ri';
import { useAuth } from '../../context/AuthContext';

function Header({ onMenuClick }) {
  const { user } = useAuth();
  return (
    <header className="bg-white shadow-sm md:hidden"> {/* Header ini hanya tampil di mobile */}
      <div className="flex items-center justify-between p-6">
        <div>
          <p className="text-xl font-bold text-gray-800">Trasolve</p>
        </div>
        <div className="flex items-center">
          <span className="mr-4 text-gray-600">Hi, {user?.name.split(' ')[0]}</span>
          <button onClick={onMenuClick} className="text-gray-600">
            <RiMenuLine className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
export default Header;