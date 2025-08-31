// File: src/pages/DashboardPage.jsx - Modern & Responsive Dashboard
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getHistory } from '../services/apiService';
import { 
  RiQrCodeLine, 
  RiArrowUpCircleLine, 
  RiArrowDownCircleLine,
  RiRecycleLine,
  RiGiftLine
} from 'react-icons/ri';

function DashboardPage() {
  const { user } = useAuth();
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalDeposits: 0,
    thisMonthPoints: 0,
    recycledItems: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const historyData = await getHistory();
        
        // Ambil 4 transaksi terakhir
        const recent = historyData.slice(0, 4);
        setRecentTransactions(recent);
        
        // Hitung statistik
        const totalDeposits = historyData
          .filter(tx => tx.type === 'DEPOSIT')
          .reduce((sum, tx) => sum + tx.amount, 0);
          
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        const thisMonthPoints = historyData
          .filter(tx => {
            const txDate = new Date(tx.createdAt);
            return txDate.getMonth() === currentMonth && 
                   txDate.getFullYear() === currentYear &&
                   tx.type === 'DEPOSIT';
          })
          .reduce((sum, tx) => sum + tx.amount, 0);
          
        const recycledItems = totalDeposits;
        
        setStats({
          totalDeposits,
          thisMonthPoints,
          recycledItems
        });
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setRecentTransactions([
          { id: 1, type: 'DEPOSIT', amount: 250, createdAt: new Date().toISOString(), status: 'COMPLETED' },
          { id: 2, type: 'WITHDRAWAL', amount: -5000, createdAt: new Date().toISOString(), status: 'COMPLETED' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 15) return 'Selamat Siang';
    if (hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  if (!user) {
    return <div className="p-4">Memuat data...</div>;
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Header Section */}
      <header className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 sm:p-8 rounded-3xl shadow-lg">
        <div>
          <p className="text-sm sm:text-lg opacity-90 mb-1">{getGreeting()}</p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
            {user.name.split(' ')[0]}!
          </h1>
          <p className="text-sm sm:text-base opacity-90">
            Saldo Poin Anda:{' '}
            <span className="font-bold text-xl sm:text-2xl">
              {user.points.toLocaleString('id-ID')}
            </span>
          </p>
        </div>
      </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-gradient-to-br from-green-50 to-green-100/70 backdrop-blur-lg p-4 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col items-center text-center">
            <RiRecycleLine className="w-8 h-8 sm:w-10 sm:h-10 text-green-600 mb-2 sm:mb-3" />
            <p className="text-lg sm:text-2xl font-extrabold text-gray-800">
                {stats.totalDeposits.toLocaleString('id-ID')}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Total Setoran</p>
            </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100/70 backdrop-blur-lg p-4 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col items-center text-center">
            <RiGiftLine className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 mb-2 sm:mb-3" />
            <p className="text-lg sm:text-2xl font-extrabold text-gray-800">
                {stats.thisMonthPoints.toLocaleString('id-ID')}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Poin Bulan Ini</p>
            </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-green-100/70 backdrop-blur-lg p-4 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col items-center text-center">
            <span className="text-xl sm:text-2xl">🌱</span>
            <p className="text-lg sm:text-2xl font-extrabold text-gray-800">
                {Math.floor(stats.recycledItems / 20)}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Pohon Diselamatkan</p>
            </div>
        </div>
        </div>


      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Action Cards */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            
            <Link 
              to="/scan" 
              className="group bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-md hover:shadow-lg border border-green-100 hover:border-green-200 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="text-center sm:text-left">
                <div className="bg-green-100 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto sm:mx-0 mb-4 group-hover:bg-green-200 transition-colors duration-300">
                  <RiQrCodeLine className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Setor Plastik</h3>
                <p className="text-sm text-gray-600">Scan QR untuk mulai recycle</p>
                <div className="mt-3 text-xs text-green-600 font-medium">+50-200 poin</div>
              </div>
            </Link>
            
            <Link 
              to="/exchange" 
              className="group bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-md hover:shadow-lg border border-blue-100 hover:border-blue-200 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="text-center sm:text-left">
                <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto sm:mx-0 mb-4 group-hover:bg-blue-200 transition-colors duration-300">
                  <RiGiftLine className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Tukar Poin</h3>
                <p className="text-sm text-gray-600">Cairkan ke e-wallet</p>
                <div className="mt-3 text-xs text-blue-600 font-medium">Minimum 10.000 poin</div>
              </div>
            </Link>
          </div>

          {user.points >= 10000 && (
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 sm:p-8 rounded-3xl shadow-lg">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">Poin Anda Sudah Cukup! 🎉</h3>
                  <p className="text-sm opacity-90">Cairkan sekarang dan nikmati hasilnya</p>
                </div>
                <Link 
                  to="/exchange"
                  className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 w-full sm:w-auto text-center"
                >
                  Tukar Sekarang
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <div className="bg-white/80 backdrop-blur-md p-4 sm:p-6 rounded-3xl shadow-md border border-gray-100">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">Aktivitas Terakhir</h2>
            
            <div className="space-y-3 sm:space-y-4">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                        <div>
                          <div className="h-3 bg-gray-200 rounded w-24 mb-1"></div>
                          <div className="h-2 bg-gray-200 rounded w-16"></div>
                        </div>
                      </div>
                      <div className="h-3 bg-gray-200 rounded w-12"></div>
                    </div>
                  </div>
                ))
              ) : recentTransactions.length === 0 ? (
                <div className="text-center py-8">
                  <RiRecycleLine className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm sm:text-base text-gray-500">Belum ada aktivitas</p>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">Mulai recycle untuk mendapat poin!</p>
                </div>
              ) : (
                recentTransactions.map((tx) => (
                  <div 
                    key={tx.id} 
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all duration-300"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className={`w-10 h-10 flex items-center justify-center rounded-full ${
                        tx.type === 'DEPOSIT' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-blue-100 text-blue-600'
                      }`}>
                        {tx.type === 'DEPOSIT' ? (
                          <RiArrowUpCircleLine className="w-5 h-5" />
                        ) : (
                          <RiArrowDownCircleLine className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-gray-800 truncate">
                          {tx.type === 'DEPOSIT' ? 'Setoran Plastik' : 'Penarikan Dana'}
                        </p>
                        <p className="text-xs text-gray-500">{formatDate(tx.createdAt)}</p>
                        {tx.status && (
                          <span className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
                            tx.status === 'COMPLETED' 
                              ? 'bg-green-100 text-green-700' 
                              : tx.status === 'PENDING'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {tx.status}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className={`font-bold text-sm ${
                      tx.amount > 0 ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {tx.amount > 0 ? '+' : ''}{Math.abs(tx.amount).toLocaleString('id-ID')}
                    </p>
                  </div>
                ))
              )}
            </div>
             
            {recentTransactions.length > 0 && (
              <Link 
                to="/history" 
                className="block text-center text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover mt-6 p-2 hover:bg-green-50 rounded-lg transition-colors duration-200"
              >
                Lihat Semua Riwayat →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
