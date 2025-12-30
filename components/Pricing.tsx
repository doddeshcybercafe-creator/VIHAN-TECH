
import React, { useState } from 'react';
import { CREDIT_PLANS } from '../constants';
import { useAuth } from '../context/AuthContext';

const Pricing: React.FC = () => {
  const { addCredits, user } = useAuth();
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handlePurchase = (plan: typeof CREDIT_PLANS[0]) => {
    if (!user) {
      alert("Please login first");
      return;
    }
    // Simulation of payment success
    addCredits(plan.credits, 'RAZORPAY');
    setSuccessMsg(`Successfully added ${plan.credits} credits to your account!`);
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h2 className="font-brand text-4xl md:text-5xl font-black mb-4">CREDIT PLANS</h2>
        <p className="text-zinc-500">Refill your balance and keep creating. No hidden fees.</p>
      </div>

      {successMsg && (
        <div className="max-w-md mx-auto mb-10 p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-lg text-center animate-bounce">
          {successMsg}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-8">
        {CREDIT_PLANS.map((plan) => (
          <div key={plan.id} className="p-8 bg-zinc-900 border border-zinc-800 rounded-sm flex flex-col items-center hover:border-white transition-all group">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">{plan.name}</h3>
            <div className="text-5xl font-brand font-black mb-4">{plan.credits} <span className="text-sm font-normal text-zinc-600">CREDITS</span></div>
            <div className="text-2xl font-bold mb-8">₹{plan.price}</div>
            
            <ul className="space-y-4 mb-8 text-sm text-zinc-400 w-full">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                High Quality Images
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Commercial Rights
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Instant Delivery
              </li>
            </ul>

            <button 
              onClick={() => handlePurchase(plan)}
              className="w-full py-4 bg-white text-black font-bold text-sm tracking-widest uppercase rounded-sm group-hover:scale-105 transition-transform"
            >
              Get Credits
            </button>
          </div>
        ))}
      </div>

      <div className="mt-20 p-12 bg-white/5 border border-dashed border-zinc-800 rounded-sm text-center">
        <h3 className="font-brand text-2xl font-bold mb-4">Manual UPI Payment</h3>
        <p className="text-zinc-500 mb-8 max-w-xl mx-auto">
          Prefer manual transfer? Send payment to <span className="text-white font-mono">vihan-tech@upi</span> and 
          share your transaction ID in the dashboard.
        </p>
        <div className="flex justify-center gap-4">
          <div className="w-16 h-16 bg-white p-2 rounded-sm flex items-center justify-center">
             {/* Simulating a QR code */}
             <div className="w-full h-full bg-black flex items-center justify-center text-[6px] text-white font-bold leading-none text-center">
               MOCK QR<br/>CODE
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
