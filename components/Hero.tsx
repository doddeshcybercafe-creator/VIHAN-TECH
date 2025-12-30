
import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-zinc-800/20 to-transparent blur-[120px] -z-10" />
      
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Powered by Gemini 2.5
        </div>
        
        <h1 className="font-brand text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
          IMAGINATION <br /> 
          <span className="text-zinc-600">UNLEASHED.</span>
        </h1>
        
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Create breathtaking AI visuals with Vihan Tech. Professional grade generation, 
          privacy-focused approach, and seamless credits system.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/generate" 
            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-sm hover:bg-zinc-200 transition-all transform hover:scale-105"
          >
            Start Generating
          </Link>
          <Link 
            to="/pricing" 
            className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white font-bold border border-zinc-800 rounded-sm hover:bg-zinc-800 transition-all"
          >
            View Plans
          </Link>
        </div>
      </div>

      <div className="mt-20 max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-square bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden relative group">
            <img src={`https://picsum.photos/seed/${i + 20}/600/600`} alt="Sample" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
