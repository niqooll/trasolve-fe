// File: src/pages/ExchangePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { requestWithdrawal } from '../services/apiService';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

function ExchangePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [amount, setAmount] = useState('');
  const [destination, setDestination] = useState('DANA');
  const [account, setAccount] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await requestWithdrawal({ amount: Number(amount), destination, account });
      alert('Permintaan penarikan berhasil! Admin akan segera memprosesnya.');
      navigate('/history');
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="p-4">Memuat data...</div>;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Tukar Poin</h1>
        <p className="text-gray-500">Cairkan poin Anda menjadi uang sungguhan.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold mb-6">Formulir Penarikan</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                Jumlah Poin yang Ditarik
              </label>
              <Input
                id="amount"
                name="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Contoh: 10000"
                autoComplete="off"
                disabled={loading}
                required
              />
            </div>
            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
                Tujuan Penarikan
              </label>
              <select
                id="destination"
                name="destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-3 mt-1 bg-gray-50 border border-gray-300 rounded-lg shadow-sm 
                          focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none
                          min-h-[44px] touch-manipulation text-base sm:text-sm
                          disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontSize: '16px' }}
              >
                <option value="DANA">DANA</option>
                <option value="GoPay">GoPay</option>
                <option value="OVO">OVO</option>
              </select>
            </div>
            <div>
              <label htmlFor="account" className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Akun/Telepon
              </label>
              <Input
                id="account"
                name="account"
                type="tel"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="Contoh: 08123456789"
                autoComplete="tel"
                disabled={loading}
                required
              />
            </div>
            {error && (
              <div className="text-sm text-center text-red-600 p-3 bg-red-50 rounded-lg">
                {error}
              </div>
            )}
            <div className="pt-2">
              <Button type="submit" disabled={loading}>
                {loading ? 'Memproses...' : 'Ajukan Penarikan'}
              </Button>
            </div>
          </form>
        </div>
        
        <div className="lg:col-span-1 bg-gradient-to-br from-gray-800 to-gray-900 text-white p-8 rounded-2xl shadow-lg flex flex-col justify-center items-center text-center">
          <p className="text-lg opacity-80">Saldo Anda Saat Ini</p>
          <p className="text-4xl sm:text-5xl font-bold mt-2">
            {user.points.toLocaleString('id-ID')}
          </p>
          <p className="opacity-80 mt-1">Poin</p>
        </div>
      </div>
    </div>
  );
}
export default ExchangePage;