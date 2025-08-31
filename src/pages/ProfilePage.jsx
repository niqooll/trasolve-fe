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
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);
    
    try {
      await updateMe({ name, email });
      await refreshUser();
      setMessage('Profil berhasil diperbarui!');
    } catch (error) {
      setMessage('Gagal memperbarui profil.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNameChange = (e) => {
    console.log("DEBUG: name changed =>", e.target.value);
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    console.log("DEBUG: email changed =>", e.target.value);
    setEmail(e.target.value);
  };

  if (!user) return <div className="p-4">Memuat profil...</div>;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 px-4 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Profil Saya</h1>
        <p className="text-gray-500 mt-1">Kelola informasi akun Anda di sini.</p>
      </header>

      <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-md max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label 
              htmlFor="fullname"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Nama Lengkap
            </label>
            <Input
              id="fullname"
              name="fullname"
              type="text"
              value={name}
              onChange={handleNameChange}
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>
          
          <div>
            <label 
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Alamat Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Masukkan alamat email"
              required
            />
          </div>

          {message && (
            <div className={`text-sm p-3 rounded-lg ${
              message.includes('berhasil') 
                ? 'text-green-700 bg-green-50 border border-green-200' 
                : 'text-red-700 bg-red-50 border border-red-200'
            }`}>
              {message}
            </div>
          )}

          <div className="pt-2">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;