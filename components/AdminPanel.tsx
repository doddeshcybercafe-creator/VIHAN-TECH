
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const AdminPanel: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'payments' | 'stats'>('stats');

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-brand font-black mb-4">ACCESS DENIED</h2>
          <p className="text-zinc-500">You do not have administrative privileges.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="flex items-center justify-between mb-12">
        <h2 className="font-brand text-4xl font-black">ADMIN <span className="text-zinc-700">CONSOLE</span></h2>
        <div className="flex gap-4">
          {(['stats', 'users', 'payments'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard label="Total Users" value="1,248" change="+12%" />
          <StatCard label="Total Revenue" value="₹48,250" change="+8%" />
          <StatCard label="Images Generated" value="14,203" change="+25%" />
          <StatCard label="Active Sessions" value="42" change="stable" />
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 uppercase tracking-widest text-[10px] font-bold">
                <th className="p-6">User</th>
                <th className="p-6">Credits</th>
                <th className="p-6">Status</th>
                <th className="p-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {[
                { email: 'user@example.com', credits: 45, status: 'Active' },
                { email: 'creative@vihan.tech', credits: 2, status: 'Active' },
                { email: 'test-account@gmail.com', credits: 150, status: 'Blocked' },
              ].map((u, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="p-6 font-medium">{u.email}</td>
                  <td className="p-6">{u.credits}</td>
                  <td className="p-6">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                      u.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {u.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-6">
                    <button className="text-zinc-500 hover:text-white transition-colors mr-4">Edit</button>
                    <button className="text-zinc-500 hover:text-red-400 transition-colors">Reset</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-sm overflow-hidden">
          <div className="p-12 text-center text-zinc-500">
            <svg className="w-12 h-12 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <p>No pending manual UPI verifications.</p>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; change: string }> = ({ label, value, change }) => (
  <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-sm">
    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">{label}</p>
    <div className="text-3xl font-brand font-black mb-2">{value}</div>
    <div className={`text-xs font-bold ${change.includes('+') ? 'text-green-500' : 'text-zinc-500'}`}>{change}</div>
  </div>
);

export default AdminPanel;
