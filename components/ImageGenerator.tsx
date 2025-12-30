
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { GeminiService } from '../services/geminiService';
import { STYLE_PRESETS, ASPECT_RATIOS } from '../constants';
import { GenerationSettings } from '../types';
import { useNavigate } from 'react-router-dom';

const ImageGenerator: React.FC = () => {
  const { user, deductCredit, addToHistory } = useAuth();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [aspectRatio, setAspectRatio] = useState<any>('1:1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.credits <= 0) {
      setError("Insufficient credits. Please purchase more.");
      return;
    }

    if (!prompt.trim()) {
      setError("Please enter a description for your image.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const settings: GenerationSettings = {
        prompt,
        style,
        aspectRatio,
        quality: 'high'
      };

      const imageUrl = await GeminiService.generateImage(settings);
      
      // Successfully generated, deduct credit and update history
      deductCredit();
      addToHistory({ prompt, style, aspectRatio });
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `vihan-tech-ai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-12">
      {/* Settings Column */}
      <div className="lg:col-span-4 space-y-8">
        <div>
          <h2 className="text-2xl font-brand font-bold mb-6">CONFIGURE</h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Style Preset</label>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_PRESETS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`px-3 py-2 text-xs font-semibold rounded-sm border transition-all ${
                      style === s 
                      ? 'bg-white text-black border-white' 
                      : 'bg-transparent text-zinc-400 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Aspect Ratio</label>
              <div className="flex flex-wrap gap-2">
                {ASPECT_RATIOS.map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-4 py-2 text-xs font-semibold rounded-sm border transition-all ${
                      aspectRatio === ratio 
                      ? 'bg-white text-black border-white' 
                      : 'bg-transparent text-zinc-400 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Column */}
      <div className="lg:col-span-8 space-y-6">
        <div className="relative group">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your vision in detail..."
            className="w-full h-40 bg-zinc-900/50 border border-zinc-800 rounded-lg p-6 text-xl text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-all resize-none"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`absolute bottom-6 right-6 px-8 py-3 rounded-full font-bold transition-all ${
              isGenerating 
              ? 'bg-zinc-700 text-zinc-400 cursor-not-allowed' 
              : 'bg-white text-black hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
            }`}
          >
            {isGenerating ? 'GENESIS IN PROGRESS...' : 'GENERATE (1 Credit)'}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-900/20 border border-red-900/50 text-red-400 text-sm rounded-lg flex items-center gap-2">
            <span className="text-lg">⚠</span> {error}
          </div>
        )}

        <div className="aspect-square w-full bg-zinc-900/30 border border-dashed border-zinc-800 rounded-xl flex items-center justify-center overflow-hidden relative group">
          {isGenerating ? (
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-zinc-800 border-t-white rounded-full animate-spin mx-auto" />
              <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Crafting your masterpiece...</p>
            </div>
          ) : generatedImage ? (
            <>
              <img src={generatedImage} alt="Generated result" className="w-full h-full object-contain" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                 <button 
                  onClick={handleDownload}
                  className="px-6 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
                 >
                   DOWNLOAD IMAGE
                 </button>
                 <p className="text-[10px] uppercase font-bold text-white/50 tracking-widest">Saved locally temporarily</p>
              </div>
            </>
          ) : (
            <div className="text-center text-zinc-600 px-8">
              <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm">Enter a prompt and hit generate to see the magic happen.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
