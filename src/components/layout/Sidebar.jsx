// File: src/components/layout/Sidebar.jsx - Auto close on menu click
import React from 'react';
import { NavLink } from 'react-router-dom';
import { RiHomeLine, RiFileList2Line, RiArrowLeftRightLine, RiUserLine, RiLogoutBoxLine, RiCloseLine } from 'react-icons/ri';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';

const NavItem = ({ to, icon: Icon, label, onClick }) => (
  <NavLink
    to={to}
    end={to === '/dashboard'} // Gunakan 'end' hanya untuk dashboard
    onClick={onClick} // Tambahkan onClick handler
    className={({ isActive }) =>
      `flex items-center w-full px-4 py-3 text-gray-600 rounded-lg transition-colors duration-200 ${
        isActive ? 'bg-primary text-white font-semibold' : 'hover:bg-green-50'
      }`
    }
  >
    <Icon className="w-6 h-6 mr-4" />
    <span>{label}</span>
  </NavLink>
);

function Sidebar({ isMobileOpen, onMenuClick }) {
  const { logout } = useAuth();
  
  // Handler untuk menutup sidebar saat menu diklik di mobile
  const handleMenuItemClick = () => {
    // Tutup sidebar hanya di layar mobile
    if (window.innerWidth < 768) { // md breakpoint
      onMenuClick();
    }
  };

  const handleLogout = () => {
    // Tutup sidebar dulu sebelum logout
    if (window.innerWidth < 768) {
      onMenuClick();
    }
    logout();
  };
  
  return (
    <aside className={`w-64 h-full flex-shrink-0 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      {/* Header Sidebar */}
      <div className="h-20 flex items-center justify-between p-4 border-b shrink-0">
        <img src={logo} alt="Trasolve Logo" className="h-12" />
        <button 
          onClick={onMenuClick} 
          className="md:hidden text-gray-500 hover:text-gray-800 p-2 rounded-lg hover:bg-gray-100"
          aria-label="Tutup menu"
        >
          <RiCloseLine className="w-6 h-6" />
        </button>
      </div>

      {/* Navigasi Utama */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        <NavItem 
          to="/dashboard" 
          icon={RiHomeLine} 
          label="Beranda" 
          onClick={handleMenuItemClick}
        />
        <NavItem 
          to="/history" 
          icon={RiFileList2Line} 
          label="Riwayat" 
          onClick={handleMenuItemClick}
        />
        <NavItem 
          to="/exchange" 
          icon={RiArrowLeftRightLine} 
          label="Tukar Poin" 
          onClick={handleMenuItemClick}
        />
        <NavItem 
          to="/profile" 
          icon={RiUserLine} 
          label="Profil" 
          onClick={handleMenuItemClick}
        />
      </nav>

      {/* Tombol Logout di Bawah */}
      <div className="px-4 py-6 border-t shrink-0">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-3 text-gray-600 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors duration-200 min-h-[44px]"
        >
          <RiLogoutBoxLine className="w-6 h-6 mr-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;