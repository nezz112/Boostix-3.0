import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/Button';
import { Swords, LogOut, Plus, LayoutDashboard, ShieldAlert } from 'lucide-react';

export const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="glass rounded-2xl p-4 mb-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center neon-blue">
              <span className="font-bold text-xl text-white">BG</span>
            </div>
            <span className="font-display font-black text-2xl tracking-tight text-glow-blue">
              BOOSTIX<span className="text-neon-purple ml-1">GAMING</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/marketplace" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              MARKETPLACE
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Button variant="outline" size="sm" onClick={() => navigate('/add-account')} className="hidden sm:inline-flex">
                  <Plus className="w-4 h-4 mr-2" />
                  SELL ACCOUNT
                </Button>
                {isAdmin ? (
                  <Button variant="ghost" size="sm" onClick={() => navigate('/admin')}>
                    <ShieldAlert className="w-4 h-4 mr-2 text-neon-purple" />
                    ADMIN
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    DASHBOARD
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <Button size="sm" onClick={() => navigate('/login')}>
                LOGIN
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
