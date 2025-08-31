// File: src/pages/ScanPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { QRCodeSVG } from 'qrcode.react';

function ScanPage() {
  const { user } = useAuth();

  if (!user) {
    return <div className="p-4">Memuat data pengguna...</div>;
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Setor Plastik</h1>
        <p className="text-gray-500">Pindai kode QR di Vending Machine untuk memulai.</p>
      </header>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-white p-8 rounded-2xl shadow-md">
        
        {/* Kolom Kiri: QR Code */}
        <div className="flex flex-col items-center p-6 border border-dashed border-gray-300 rounded-xl">
          <div className="bg-white p-4 rounded-lg">
            <QRCodeSVG
              value={user.id} // Nilai QR Code adalah ID unik pengguna
              size={256}      // Ukuran QR Code dalam piksel
              level={"H"}     // Level koreksi error, 'H' untuk kualitas tertinggi
              includeMargin={true}
            />
          </div>
        </div>

        {/* Kolom Kanan: Instruksi */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
          <p className="text-gray-500 mt-1">Gunakan kode ini untuk menghubungkan akun Anda dengan Vending Machine.</p>
          <div className="mt-6 space-y-4 text-gray-600">
            <div className="flex items-start">
              <span className="font-bold text-primary mr-3">1.</span>
              <p>Dekatkan layar HP Anda ke area pemindai (scanner) pada mesin.</p>
            </div>
            <div className="flex items-start">
              <span className="font-bold text-primary mr-3">2.</span>
              <p>Tunggu hingga mesin memberikan konfirmasi bahwa akun Anda terhubung.</p>
            </div>
            <div className="flex items-start">
              <span className="font-bold text-primary mr-3">3.</span>
              <p>Masukkan sampah plastik sesuai instruksi pada layar mesin.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ScanPage;