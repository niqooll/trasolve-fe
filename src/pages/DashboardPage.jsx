// File: src/pages/DashboardPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RiQrCodeLine, RiArrowLeftRightLine } from 'react-icons/ri';

const dummyTransactions = [
    { id: 1, type: 'DEPOSIT', amount: 250, date: '30 Agu 2025' },
    { id: 2, type: 'WITHDRAWAL', amount: -5000, date: '28 Agu 2025' },
    { id: 3, type: 'DEPOSIT', amount: 150, date: '27 Agu 2025' },
];

function DashboardPage() {
  const { user } = useAuth(); 

  if (!user) {
    return <div className="p-4">Memuat data...</div>;
  }

  return (
    // Container utama dengan lebar maksimal untuk layar besar
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Beranda</h1>
        <p className="text-gray-500">Selamat datang kembali, {user.name}!</p>
      </header>

      {/* Layout Grid: 1 kolom di mobile, 3 kolom di layar besar (lg) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8 gap-6">
        
        {/* Kolom Kiri (Konten Utama) - Mengambil 2 dari 3 kolom di layar besar */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white p-8 rounded-2xl shadow-lg">
            <p className="text-md opacity-90">Total Saldo Poin</p>
            <p className="text-5xl font-bold mt-2">{user.points.toLocaleString('id-ID')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <Link to="/scan" className="flex items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <RiQrCodeLine className="w-10 h-10 text-primary mr-5" />
                <div>
                  <span className="font-bold text-lg text-gray-800">Setor Plastik</span>
                  <p className="text-sm text-gray-500">Scan QR di mesin</p>
                </div>
             </Link>
             <Link to="/exchange" className="flex items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <RiArrowLeftRightLine className="w-10 h-10 text-primary mr-5" />
                <div>
                  <span className="font-bold text-lg text-gray-800">Tukar Poin</span>
                  <p className="text-sm text-gray-500">Cairkan poin Anda</p>
                </div>
             </Link>
          </div>
        </div>

        {/* Kolom Kanan (Riwayat) - Mengambil 1 dari 3 kolom di layar besar */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Aktivitas Terakhir</h2>
          <div className="space-y-4">
            {dummyTransactions.map(tx => (
              <div key={tx.id} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{tx.type === 'DEPOSIT' ? 'Setoran Poin' : 'Penarikan Dana'}</p>
                  <p className="text-sm text-gray-400">{tx.date}</p>
                </div>
                <p className={`font-bold text-lg ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('id-ID')}
                </p>
              </div>
            ))}
             <Link to="/history" className="text-sm font-semibold text-primary hover:underline pt-2 block text-center">
                Lihat Semua Riwayat
             </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DashboardPage;