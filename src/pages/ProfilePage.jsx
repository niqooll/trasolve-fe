// File: src/pages/ProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateMe } from '../services/apiService';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await updateMe({ name, email });
      await refreshUser();
      setMessage('Profil berhasil diperbarui!');
    } catch (error) {
      setMessage('Gagal memperbarui profil.');
    }
  };

  if (!user) return <div className="p-4">Memuat profil...</div>;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Profil Saya</h1>
        <p className="text-gray-500">Kelola informasi akun Anda di sini.</p>
      </header>

      <div className="bg-white p-8 rounded-2xl shadow-md max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Lengkap
            </label>
            <Input
              type="text"
              value={name}
              onChange={(e) => {
                console.log("DEBUG: name changed =>", e.target.value);
                setName(e.target.value);
              }}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Alamat Email
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => {
                console.log("DEBUG: email changed =>", e.target.value);
                setEmail(e.target.value);
              }}
              required
            />
          </div>

          {message && <p className="text-sm text-green-600">{message}</p>}

          <div className="pt-2">
            <Button type="submit">Simpan Perubahan</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;
