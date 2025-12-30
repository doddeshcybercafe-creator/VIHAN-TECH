
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-900 pt-20 pb-10 mt-auto bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-white flex items-center justify-center rounded-sm">
                 <div className="w-3 h-3 bg-black rounded-full" />
              </div>
              <span className="font-brand text-lg tracking-tight font-bold">VIHAN<span className="font-normal opacity-50 ml-1">TECH</span></span>
            </Link>
            <p className="text-zinc-500 max-w-sm mb-8">
              The premium destination for secure, credit-based AI image generation. 
              Pushing the boundaries of digital creativity.
            </p>
            <div className="flex gap-4">
               {['Twitter', 'Instagram', 'Discord', 'LinkedIn'].map(social => (
                 <a key={social} href="#" className="text-zinc-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">{social}</a>
               ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><Link to="/generate" className="hover:text-white transition-colors">Generator</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">User Dashboard</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Roadmap</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-zinc-700 tracking-widest uppercase">
          <p>© 2024 VIHAN TECH AI IMAGES. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
             <span>SECURE PAYMENTS BY RAZORPAY</span>
             <span>POWERED BY GEMINI AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
