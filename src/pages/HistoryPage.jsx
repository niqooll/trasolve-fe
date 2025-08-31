// File: src/pages/HistoryPage.jsx
import React, { useState, useEffect } from 'react';
import { getHistory } from '../services/apiService';
import { RiArrowDownCircleLine, RiArrowUpCircleLine } from 'react-icons/ri';

function HistoryPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const historyData = await getHistory();
        setTransactions(historyData);
      } catch (err) {
        setError('Gagal memuat riwayat transaksi.');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <div className="p-4">Memuat riwayat...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Riwayat Transaksi</h1>
        <p className="text-gray-500">Semua catatan setoran dan penarikan poin Anda.</p>
      </header>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <p className="text-center text-gray-500">Belum ada transaksi.</p>
          ) : (
            transactions.map(tx => (
              <div key={tx.id} className="flex items-center justify-between border-b pb-4 last:border-b-0">
                <div className="flex items-center">
                  {tx.type === 'DEPOSIT' ? (
                    <RiArrowUpCircleLine className="w-8 h-8 text-green-500 mr-4" />
                  ) : (
                    <RiArrowDownCircleLine className="w-8 h-8 text-red-500 mr-4" />
                  )}
                  <div>
                    <p className="font-semibold">{tx.type === 'DEPOSIT' ? 'Setoran Poin' : 'Penarikan Dana'}</p>
                    <p className="text-sm text-gray-400">
                      {new Date(tx.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-lg ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('id-ID')}
                  </p>
                  <p className="text-xs text-gray-400 capitalize">{tx.status.toLowerCase()}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default HistoryPage;