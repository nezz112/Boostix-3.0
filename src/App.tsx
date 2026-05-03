import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';

// Pages
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Marketplace } from './pages/Marketplace';
import { AddAccount } from './pages/AddAccount';
import { Checkout } from './pages/Checkout';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="mesh-bg"></div>
        <div className="min-h-screen flex flex-col relative z-10 w-full h-full p-4 md:p-6">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/add-account" element={<AddAccount />} />
              <Route path="/checkout/:id" element={<Checkout />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
        </div>
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#121217',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)'
          }
        }} />
      </BrowserRouter>
    </AuthProvider>
  );
}
