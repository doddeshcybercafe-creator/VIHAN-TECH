
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user, history } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Profile Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-sm">
            <div className="w-20 h-20 bg-white text-black rounded-full flex items-center justify-center text-2xl font-brand font-black mb-6">
              {user.email.charAt(0).toUpperCase()}
            </div>
            <h3 className="text-xl font-bold mb-1 truncate">{user.email}</h3>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-6">Premium Creator</p>
            
            <div className="pt-6 border-t border-zinc-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Available Credits</p>
                <p className="text-3xl font-brand font-black">{user.credits}</p>
              </div>
              <Link to="/pricing" className="px-4 py-2 bg-white text-black text-xs font-bold rounded-sm hover:bg-zinc-200 transition-all">REFILL</Link>
            </div>
          </div>

          <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-sm space-y-4">
             <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Settings</h4>
             <button className="w-full text-left text-sm hover:text-white transition-colors text-zinc-400">Change Password</button>
             <button className="w-full text-left text-sm hover:text-white transition-colors text-zinc-400">Manage Subscription</button>
             <button className="w-full text-left text-sm hover:text-red-400 transition-colors text-zinc-400">Delete Account</button>
          </div>
        </div>

        {/* History */}
        <div className="lg:col-span-8">
           <div className="flex items-center justify-between mb-8">
             <h2 className="text-3xl font-brand font-black">GENERATION <span className="text-zinc-700">HISTORY</span></h2>
             <Link to="/generate" className="text-sm font-bold border-b border-white">Create New Image</Link>
           </div>

           {history.length > 0 ? (
             <div className="space-y-4">
               {history.map((h) => (
                 <div key={h.id} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-sm flex items-start justify-between gap-6 hover:border-zinc-700 transition-colors group">
                   <div className="space-y-2">
                     <p className="text-white text-lg font-medium line-clamp-2 leading-tight">"{h.prompt}"</p>
                     <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                       <span className="px-2 py-0.5 border border-zinc-800 rounded">{h.style}</span>
                       <span className="px-2 py-0.5 border border-zinc-800 rounded">{h.aspectRatio}</span>
                       <span>{new Date(h.timestamp).toLocaleDateString()}</span>
                     </div>
                   </div>
                   <button className="opacity-0 group-hover:opacity-100 px-4 py-2 text-xs font-bold border border-zinc-800 rounded hover:bg-white hover:text-black transition-all">REUSE PROMPT</button>
                 </div>
               ))}
             </div>
           ) : (
             <div className="py-20 text-center border border-dashed border-zinc-800 rounded-lg">
               <p className="text-zinc-500">Your prompt history will appear here.</p>
               <Link to="/generate" className="mt-4 inline-block px-8 py-3 bg-white text-black font-bold rounded-sm">Generate your first image</Link>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
