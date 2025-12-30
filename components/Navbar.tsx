
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm group-hover:rotate-45 transition-transform duration-300">
             <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="font-brand text-xl tracking-tight font-bold">VIHAN<span className="font-normal opacity-50 ml-1">TECH</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className={`${isActive('/') ? 'text-white' : 'text-zinc-500'} hover:text-white transition-colors`}>Home</Link>
          <Link to="/generate" className={`${isActive('/generate') ? 'text-white' : 'text-zinc-500'} hover:text-white transition-colors`}>Generator</Link>
          <Link to="/pricing" className={`${isActive('/pricing') ? 'text-white' : 'text-zinc-500'} hover:text-white transition-colors`}>Pricing</Link>
          {user && <Link to="/dashboard" className={`${isActive('/dashboard') ? 'text-white' : 'text-zinc-500'} hover:text-white transition-colors`}>Dashboard</Link>}
          {isAdmin && <Link to="/admin" className="text-yellow-500 hover:text-yellow-400">Admin</Link>}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                <span className="text-xs font-semibold text-zinc-400 mr-2">CREDITS:</span>
                <span className="text-sm font-bold text-white">{user.credits}</span>
              </div>
              <button 
                onClick={logout}
                className="text-xs font-bold uppercase tracking-widest hover:text-zinc-400 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className="px-5 py-2 bg-white text-black text-sm font-bold rounded-sm hover:bg-zinc-200 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
