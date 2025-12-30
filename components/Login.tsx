
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email);
      navigate('/generate');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-6 transform rotate-45">
             <div className="w-8 h-8 bg-black rounded-full" />
          </div>
          <h2 className="font-brand text-4xl font-black mb-2 tracking-tighter">WELCOME BACK</h2>
          <p className="text-zinc-500">Sign in to continue creating.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-sm px-4 py-4 focus:outline-none focus:border-white transition-colors"
              placeholder="name@example.com"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Password</label>
              <button type="button" className="text-xs font-bold text-white hover:opacity-50 transition-opacity">Forgot?</button>
            </div>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-sm px-4 py-4 focus:outline-none focus:border-white transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-white text-black font-bold tracking-widest uppercase rounded-sm hover:bg-zinc-200 transition-colors"
          >
            Sign In
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-zinc-500">
          Don't have an account? <button className="text-white font-bold hover:underline">Sign up for 25 free credits</button>
        </p>

        <div className="mt-12 p-4 bg-zinc-900/50 border border-zinc-800 rounded-sm text-center">
            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-2">Demo Credentials</p>
            <p className="text-xs text-zinc-400">User: <code className="text-white">user@vihan.tech</code> | Admin: <code className="text-white">admin@vihan.tech</code></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
