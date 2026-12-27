import React, { useState } from 'react';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('woodcraft_admin');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLoginSuccess = (userData) => {
    setAdminUser(userData);
    localStorage.setItem('woodcraft_admin', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('woodcraft_admin');
  };

  return (
    <div className="min-h-screen w-full bg-[#FBF8F3] text-[#2B190E]">
      {adminUser ? (
        <AdminDashboard
          adminUser={adminUser}
          onLogout={handleLogout}
        />
      ) : (
        <AdminLoginPage onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}
